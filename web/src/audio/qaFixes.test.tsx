import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { describeOnnx } from "../../vendor/web-rvc/dist/engine/rvc/net";
import {
  BrowserOnnxRvcEngine,
  CONTENTVEC_FP32_ONNX_URL,
  CONTENTVEC_ONNX_URL,
  fetchCachedModelBuffer,
} from "./onnxRvcEngine";
import * as onnxSession from "./onnxSession";
import { getFetchJobById } from "../studio/modelCatalog";
import { FocusedVoicePanel } from "../components/FocusedVoicePanel";
import type { VoiceStudioApi } from "../hooks/useVoiceStudio";
import { DEFAULT_DSP_PARAMS } from "./dspCore";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("QA regression fixes", () => {
  it("supports VCClient FP16 and JVNV FP32 ONNX schemas in web-rvc describeOnnx", () => {
    const tokina = describeOnnx({
      metadata: {
        metadata: JSON.stringify({
          application: "VC_CLIENT",
          version: "2",
          samplingRate: 40000,
          f0: true,
          embChannels: 768,
        }),
      },
      inputs: [
        { name: "feats", elemType: 10, dims: [1, "feats_dynamic_axes_1", 768] },
        { name: "p_len", elemType: 7, dims: [1] },
        { name: "pitch", elemType: 7, dims: [1, "pitch_dynamic_axes_1"] },
        { name: "pitchf", elemType: 1, dims: [1, "pitchf_dynamic_axes_1"] },
        { name: "sid", elemType: 7, dims: [1] },
      ],
      outputs: [{ name: "audio", elemType: 10, dims: ["d0", 1, "d2"] }],
    });
    expect(tokina).toEqual({
      schema: "vcclient",
      f0: true,
      version: "v2",
      sr: 40000,
    });

    const jvnv = describeOnnx({
      metadata: {
        metadata: JSON.stringify({
          application: "VC_CLIENT",
          version: "3.0",
          samplingRate: 40000,
          f0: 1,
        }),
      },
      inputs: [
        { name: "feats", elemType: 1, dims: [1, "T", 768] },
        { name: "p_len", elemType: 7, dims: [1] },
        { name: "pitch", elemType: 7, dims: [1, "T"] },
        { name: "pitchf", elemType: 1, dims: [1, "T"] },
        { name: "sid", elemType: 7, dims: [1] },
      ],
      outputs: [{ name: "audio", elemType: 1, dims: ["N"] }],
    });
    expect(jvnv).toEqual({
      schema: "vcclient",
      f0: true,
      version: "v2",
      sr: 40000,
    });

    // WebUI schema remains supported
    const webui = describeOnnx({
      metadata: {},
      inputs: [
        { name: "phone", elemType: 1, dims: [1, "T", 256] },
        { name: "phone_lengths", elemType: 7, dims: [1] },
        { name: "ds", elemType: 7, dims: [1] },
        { name: "rnd", elemType: 1, dims: [1, 192, "T"] },
      ],
      outputs: [{ name: "audio", elemType: 1, dims: ["N"] }],
    });
    expect(webui).toEqual({
      schema: "webui",
      f0: false,
      version: "v1",
      sr: undefined,
    });

    // Fixed-length VCClient export is rejected
    expect(() =>
      describeOnnx({
        metadata: {},
        inputs: [
          { name: "feats", elemType: 1, dims: [1, 200, 768] },
          { name: "p_len", elemType: 7, dims: [1] },
          { name: "sid", elemType: 7, dims: [1] },
        ],
        outputs: [],
      }),
    ).toThrow(/fixed-length/);
  });

  it("keeps ContentVec FP16 URL synchronized between engine and Model Hub catalog", () => {
    const job = getFetchJobById("contentvec-f");
    expect(CONTENTVEC_ONNX_URL).toContain("contentvec-h.onnx");
    expect(CONTENTVEC_FP32_ONNX_URL).toContain("contentvec-f.onnx");
    expect(job?.url).toBe(CONTENTVEC_ONNX_URL);
    expect(job?.fallbackUrl).toBe(CONTENTVEC_FP32_ONNX_URL);
  });

  it("streams single-part ONNX downloads into a preallocated buffer and caches cleanly", async () => {
    const put = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("caches", {
      open: async () => ({ match: async () => undefined, put }),
    });
    const partA = new Uint8Array([0x08, 0x07, 0x12, 0x02]);
    const partB = new Uint8Array([0x6f, 0x6b]);
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(partA);
        controller.enqueue(partB);
        controller.close();
      },
    });
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(stream, {
          headers: {
            "Content-Type": "application/octet-stream",
            "Content-Length": String(partA.length + partB.length),
          },
        }),
      ),
    );
    const updates: Array<[number, number | null]> = [];
    const buf = await fetchCachedModelBuffer(
      "https://example.com/model.onnx",
      (loaded, total) => updates.push([loaded, total]),
    );
    expect(Array.from(new Uint8Array(buf))).toEqual([0x08, 0x07, 0x12, 0x02, 0x6f, 0x6b]);
    expect(updates.at(-1)).toEqual([6, 6]);
    expect(put).toHaveBeenCalledOnce();
  });

  it("releases the prior RVC ONNX session when switching voice models", async () => {
    const releaseA = vi.fn().mockResolvedValue(undefined);
    const releaseB = vi.fn().mockResolvedValue(undefined);
    const makeSession = (release: ReturnType<typeof vi.fn>) =>
      ({
        inputNames: ["feats", "p_len", "pitch", "pitchf", "sid"],
        outputNames: ["audio"],
        inputMetadata: [{ isTensor: true, type: "float16", shape: [1, "T", 768] }],
        release,
      }) as unknown as Awaited<ReturnType<typeof onnxSession.createBrowserSession>>;

    const spy = vi
      .spyOn(onnxSession, "createBrowserSession")
      .mockResolvedValueOnce(makeSession(releaseA))
      .mockResolvedValueOnce(makeSession(releaseB));

    const engine = new BrowserOnnxRvcEngine();
    const dummy = new Uint8Array([0x08, 0x08]).buffer;
    await engine.ensureRvcModel("model-a", dummy, 40000);
    expect(releaseA).not.toHaveBeenCalled();

    await engine.ensureRvcModel("model-b", dummy, 40000);
    expect(releaseA).toHaveBeenCalledOnce();
    expect(releaseB).not.toHaveBeenCalled();
    expect(engine.getLoadedRvcKey()).toBe("model-b");
    expect(spy).toHaveBeenCalledTimes(2);
    await engine.dispose();
    expect(releaseB).toHaveBeenCalledOnce();
  });

  it("renders instant AudioWorklet default, visible progress bar when preparing, and live stop state in phrase mode", () => {
    const makeVoice = (overrides: Partial<VoiceStudioApi> = {}): VoiceStudioApi =>
      ({
        mode: "browser",
        source: "mic",
        params: DEFAULT_DSP_PARAMS,
        activePresetId: "studio-clean",
        selectedOnnxId: "TokinaShigure_o",
        onnxCustomName: "",
        onnxTune: 10,
        onnxBusy: false,
        onnxProgress: null,
        onnxStatus: "Ready",
        onnxLiveStreaming: false,
        clipPlaying: false,
        monitorEnabled: true,
        selectedMicId: "",
        mics: [],
        neuralBufferMs: 160,
        lowSpecMode: false,
        errorMsg: null,
        analysers: { input: null, output: null },
        telemetry: {
          running: false,
          inPeak: 0,
          outPeak: 0,
          sampleRate: 48000,
          latencyMs: 0,
          serverRttMs: null,
          engineKind: "Idle",
        },
        setMode: vi.fn(),
        setErrorMsg: vi.fn(),
        setInputVoiceProfile: vi.fn(),
        setOnnxTune: vi.fn(),
        setNeuralBufferMs: vi.fn(),
        setSelectedMicId: vi.fn(),
        setMonitor: vi.fn(),
        selectOnnxModel: vi.fn(),
        applyPreset: vi.fn(),
        updateParams: vi.fn(),
        handleSourceSwitch: vi.fn(),
        handleToggleStart: vi.fn(),
        cancelNeuralPreparation: vi.fn(),
        handleLoadLocalOnnxVoice: vi.fn(),
        handleLoadLocalOnnxEncoder: vi.fn(),
        ...overrides,
      }) as unknown as VoiceStudioApi;

    const initialHtml = renderToStaticMarkup(
      <FocusedVoicePanel voice={makeVoice()} advanced={<div />} />,
    );
    expect(initialHtml).toContain("Instant AudioWorklet");
    expect(initialHtml).toContain("Start microphone");

    const preparingHtml = renderToStaticMarkup(
      <FocusedVoicePanel
        voice={makeVoice({
          mode: "onnx",
          onnxBusy: true,
          onnxProgress: {
            stage: "Downloading ContentVec encoder",
            loadedMb: 60.4,
            totalMb: 181,
            percent: 33,
          },
        })}
        advanced={<div />}
      />,
    );
    expect(preparingHtml).toContain("Downloading ContentVec encoder");
    expect(preparingHtml).toContain("33%");
    expect(preparingHtml).toContain("60.4 / 181 MB");
    expect(preparingHtml).toContain("Cancel preparation");

    const phraseLiveHtml = renderToStaticMarkup(
      <FocusedVoicePanel
        voice={makeVoice({
          mode: "onnx",
          onnxLiveStreaming: true,
        })}
        advanced={<div />}
      />,
    );
    expect(phraseLiveHtml).toContain("Stop voice");
    expect(phraseLiveHtml).toContain(">Live<");
  });
});
