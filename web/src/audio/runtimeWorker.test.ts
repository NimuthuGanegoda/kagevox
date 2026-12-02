import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { runRuntimeWorker } from "./runtimeWorker";
vi.mock("rvc-web-runtime", () => ({
  createRVC: () => ({
    workerUrl: "https://example.com/worker.js",
    wasmBaseUrl: "https://example.com/ort/",
  }),
}));
let workers: FakeWorker[] = [];
class FakeWorker {
  onmessage: ((event: { data: unknown }) => void) | null = null;
  onerror: ((event: { message: string }) => void) | null = null;
  onmessageerror: (() => void) | null = null;
  postMessage = vi.fn();
  terminate = vi.fn();
  constructor() {
    workers.push(this);
  }
}
const request = () => ({
  model: new File(["model"], "voice.onnx"),
  contentVec: new File(["cv"], "contentvec.onnx"),
  rmvpe: new File(["pitch"], "rmvpe.onnx"),
  samples: new Float32Array([0.1]),
  sampleRate: 16000,
  pitch: 3,
  onEvent: vi.fn(),
});
beforeEach(() => {
  workers = [];
  vi.stubGlobal("Worker", FakeWorker);
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response("worker code")),
  );
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test-worker");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
describe("Runtime worker lifecycle", () => {
  it("sends the published protocol, forwards progress and cleans up on completion", async () => {
    const req = request();
    const result = runRuntimeWorker(req, new AbortController().signal);
    await vi.waitFor(() => expect(workers.at(-1)?.postMessage).toHaveBeenCalled());
    expect(workers.at(-1)!.postMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "RUN_PIPELINE",
        options: { pitchShift: 3 },
        fileNames: expect.objectContaining({ model: "voice.onnx" }),
      }),
    );
    workers.at(-1)!.onmessage!({
      data: {
        type: "EVENT",
        event: { type: "stage", stage: "voice_synthesis" },
      },
    });
    expect(req.onEvent).toHaveBeenCalledWith({
      type: "stage",
      stage: "voice_synthesis",
    });
    const output = { state: "success", outputWav: new Blob(["wave"]) };
    workers.at(-1)!.onmessage!({ data: { type: "COMPLETE", result: output } });
    expect(await result).toBe(output);
    expect(workers.at(-1)!.terminate).toHaveBeenCalledOnce();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:test-worker");
  });
  it("terminates and revokes the URL on cancellation", async () => {
    const controller = new AbortController();
    const result = runRuntimeWorker(request(), controller.signal);
    const rejected = expect(result).rejects.toThrow();
    await vi.waitFor(() => expect(workers.at(-1)).toBeDefined());
    controller.abort();
    await rejected;
    expect(workers.at(-1)!.terminate).toHaveBeenCalledOnce();
    expect(URL.revokeObjectURL).toHaveBeenCalledOnce();
  });
  it("reports worker crashes and releases resources", async () => {
    const result = runRuntimeWorker(request(), new AbortController().signal);
    const rejected = expect(result).rejects.toThrow("GPU process crashed");
    await vi.waitFor(() => expect(workers.at(-1)).toBeDefined());
    workers.at(-1)!.onerror!({ message: "GPU process crashed" });
    await rejected;
    expect(workers.at(-1)!.terminate).toHaveBeenCalledOnce();
    expect(URL.revokeObjectURL).toHaveBeenCalledOnce();
  });
  it("does not create a worker if downloading its script fails", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response("not found", { status: 404 }),
    );
    await expect(
      runRuntimeWorker(request(), new AbortController().signal),
    ).rejects.toThrow("404");
    expect(workers.at(-1)).toBeUndefined();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });
});
