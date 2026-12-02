import { runRuntimeWorker } from "./runtimeWorker";
import { createEngineClient } from "../../vendor/web-rvc/dist/app/engine-client";
import {
  DEFAULT_CONVERT,
  DEFAULT_SEPARATE,
} from "../../vendor/web-rvc/dist/shared/types";
import { encodeWav } from "./wavEncoder";

export type CommunityEngine = "web-rvc" | "rvc-web-runtime";
export interface CommunityRequest {
  engine: CommunityEngine;
  signal?: AbortSignal;
  timeoutMs?: number;
  model: File;
  samples: Float32Array;
  sampleRate: number;
  pitch: number;
  modelSampleRate?: 32000 | 40000 | 48000;
  modelBaseUrl: string;
  contentVec?: File;
  rmvpe?: File;
  index?: File;
  onProgress: (message: string) => void;
}

export const WEB_RVC_MODELS =
  "https://huggingface.co/trolley/rvc-webgpu/resolve/0afdab883289224320b56cc8091c66f669c31c56/";

export async function convertWithCommunityEngine(
  req: CommunityRequest,
): Promise<Blob> {
  const controller = new AbortController();
  const signal = controller.signal;
  const cancel = () => controller.abort(req.signal?.reason);
  req.signal?.throwIfAborted();
  req.signal?.addEventListener("abort", cancel, { once: true });
  const timer = setTimeout(
    () =>
      controller.abort(
        new Error("Voice conversion timed out. Try a shorter recording."),
      ),
    req.timeoutMs ?? 300000,
  );
  let abort: () => void = () => {};
  const aborted = new Promise<never>((_, reject) => {
    abort = () =>
      reject(
        signal.reason ?? new DOMException("Conversion canceled", "AbortError"),
      );
    signal.addEventListener("abort", abort, { once: true });
  });
  try {
    return await Promise.race([runConversion(req, signal), aborted]);
  } finally {
    clearTimeout(timer);
    req.signal?.removeEventListener("abort", cancel);
    signal.removeEventListener("abort", abort);
    controller.abort();
  }
}

async function runConversion(
  req: CommunityRequest,
  signal: AbortSignal,
): Promise<Blob> {
  if (!Number.isFinite(req.pitch) || req.pitch < -24 || req.pitch > 24)
    throw new Error("Pitch must be between -24 and 24 semitones.");
  if (!req.samples.length) throw new Error("The recording is empty.");
  if (req.engine === "rvc-web-runtime") {
    if (!req.contentVec || !req.rmvpe)
      throw new Error(
        "Choose ContentVec and RMVPE ONNX files for RVC Web Runtime.",
      );
    const result = await runRuntimeWorker(
      {
        model: req.model,
        contentVec: req.contentVec,
        rmvpe: req.rmvpe,
        index: req.index,
        samples: req.samples,
        sampleRate: req.sampleRate,
        pitch: req.pitch,
        onEvent: (event) =>
          req.onProgress(
            event.type === "stage"
              ? event.stage.replaceAll("_", " ")
              : `Chunk ${event.current}/${event.total}`,
          ),
      },
      signal,
    );
    if (result.state === "failed" || !result.outputWav)
      throw new Error(
        result.errorMessage ?? "Voice conversion returned no audio.",
      );
    return result.outputWav;
  }

  const engine = createEngineClient();
  const stop = () => engine.terminate();
  signal.addEventListener("abort", stop, { once: true });
  try {
    req.onProgress("Preparing Web RVC and model catalog…");
    await engine.init({ backend: "auto", modelBaseUrl: req.modelBaseUrl });
    const model = await engine.loadRvcModel(req.model);
    if (model.srUnknown) {
      if (!req.modelSampleRate)
        throw new Error("Select the sample rate for this ONNX voice model.");
      await engine.setOnnxModelSr(model.id, req.modelSampleRate);
    }
    const index = req.index ? await engine.loadIndex(req.index) : undefined;
    const inputId = await engine.setInput(
      {
        sr: req.sampleRate,
        l: req.samples.slice(),
        r: req.samples.slice(),
      },
      {
        name: "KageVox recording",
        size: req.samples.byteLength,
        lastModified: 0,
      },
    );
    const job = {
      inputId,
      mode: "voice" as const,
      modelId: model.id,
      indexId: index?.id ?? model.indexId,
      separate: DEFAULT_SEPARATE,
      convert: { ...DEFAULT_CONVERT, f0UpKey: req.pitch },
    };
    const plan = await engine.plan(job);
    await engine.download(
      plan.filter((item) => !item.cached).map((item) => item.id),
      (p) => req.onProgress(`${p.stage}: ${p.done}/${p.total}`),
    );
    const result = await engine.run(job, (p) =>
      req.onProgress(
        `${p.stage}: ${p.done}/${p.total}${p.backend ? ` (${p.backend})` : ""}`,
      ),
    );
    if (
      !result.converted.data.length ||
      !Number.isFinite(result.converted.sr) ||
      result.converted.sr <= 0 ||
      result.converted.data.some((value) => !Number.isFinite(value))
    ) {
      throw new Error("The voice model returned invalid audio.");
    }
    return encodeWav(result.converted.data, result.converted.sr);
  } finally {
    signal.removeEventListener("abort", stop);
    engine.terminate();
  }
}
