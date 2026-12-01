import {
  createRVC,
  type RuntimeContext,
  type PipelineEvent,
} from "rvc-web-runtime";

interface RuntimeRequest {
  model: File;
  contentVec: File;
  rmvpe: File;
  index?: File;
  samples: Float32Array;
  sampleRate: number;
  pitch: number;
  onEvent: (event: PipelineEvent) => void;
}

/** Use the published Runtime worker protocol with explicit cancellation and URL cleanup. */
export async function runRuntimeWorker(
  req: RuntimeRequest,
  signal: AbortSignal,
): Promise<RuntimeContext> {
  signal.throwIfAborted();
  const context = createRVC();
  const [response, model, contentVec, rmvpe, index] = await Promise.all([
    fetch(context.workerUrl, { signal }),
    req.model.arrayBuffer(),
    req.contentVec.arrayBuffer(),
    req.rmvpe.arrayBuffer(),
    req.index?.arrayBuffer(),
  ]);
  if (!response.ok)
    throw new Error(
      `Could not load RVC Web Runtime worker (${response.status}).`,
    );
  const source = await response.text();
  signal.throwIfAborted();
  const url = URL.createObjectURL(
    new Blob([source], { type: "application/javascript" }),
  );
  let worker: Worker;
  try {
    worker = new Worker(url, { type: "module" });
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      worker.terminate();
      URL.revokeObjectURL(url);
      signal.removeEventListener("abort", cancel);
    };
    const fail = (error: unknown) => {
      cleanup();
      reject(error);
    };
    const cancel = () =>
      fail(
        signal.reason ?? new DOMException("Conversion canceled", "AbortError"),
      );
    signal.addEventListener("abort", cancel, { once: true });
    worker.onerror = (event) =>
      fail(new Error(event.message || "Voice worker stopped unexpectedly."));
    worker.onmessageerror = () =>
      fail(new Error("Could not read the voice worker result."));
    worker.onmessage = (event: MessageEvent) => {
      const message = event.data;
      try {
        if (message.type === "EVENT") req.onEvent(message.event);
        else if (message.type === "ERROR")
          fail(new Error(message.error || "Voice conversion failed."));
        else if (message.type === "COMPLETE") {
          cleanup();
          resolve(message.result);
        }
      } catch (error) {
        fail(error);
      }
    };
    try {
      worker.postMessage({
        type: "RUN_PIPELINE",
        wasmBaseUrl: context.wasmBaseUrl,
        audio: { data: req.samples, sampleRate: req.sampleRate },
        files: { model, contentVec, rmvpe, index },
        fileNames: {
          model: req.model.name,
          contentVec: req.contentVec.name,
          rmvpe: req.rmvpe.name,
          index: req.index?.name,
        },
        options: { pitchShift: req.pitch },
      });
    } catch (error) {
      fail(error);
    }
  });
}
