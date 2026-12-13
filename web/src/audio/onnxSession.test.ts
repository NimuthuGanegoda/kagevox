import { afterEach, describe, expect, it, vi } from "vitest";
import * as ort from "onnxruntime-web/webgpu";
import { createBrowserSession, isWebGpuRuntimeError } from "./onnxSession";

vi.mock("onnxruntime-web/webgpu", () => ({ InferenceSession: { create: vi.fn() } }));
const create = vi.mocked(ort.InferenceSession.create);
const bytes = new ArrayBuffer(8);
const session = {} as ort.InferenceSession;
const setGpu = (
  requestAdapter = vi.fn().mockResolvedValue({
    features: { has: (feature: string) => feature === "shader-f16" },
  }),
) => {
  vi.stubGlobal("isSecureContext", true);
  vi.stubGlobal("navigator", { gpu: { requestAdapter } });
};
afterEach(() => { vi.unstubAllGlobals(); vi.resetAllMocks(); });

describe("browser ONNX provider selection", () => {
  it("prefers GPU with CPU operator fallback and preserves memory options", async () => {
    setGpu();
    create.mockResolvedValue(session);
    expect(await createBrowserSession(bytes, { enableMemPattern: false })).toBe(session);
    expect(create).toHaveBeenCalledExactlyOnceWith(bytes, {
      enableMemPattern: false, executionProviders: ["webgpu", "wasm"],
    });
  });
  it.each([null, new Error("adapter denied")])("uses CPU when adapter lookup fails: %s", async (result) => {
    setGpu(result instanceof Error ? vi.fn().mockRejectedValue(result) : vi.fn().mockResolvedValue(result));
    create.mockResolvedValue(session);
    await createBrowserSession(bytes);
    expect(create).toHaveBeenCalledExactlyOnceWith(bytes, { executionProviders: ["wasm"] });
  });
  it("uses CPU when WebGPU is absent", async () => {
    vi.stubGlobal("navigator", {});
    vi.stubGlobal("isSecureContext", true);
    create.mockResolvedValue(session);
    await createBrowserSession(bytes);
    expect(create).toHaveBeenCalledExactlyOnceWith(bytes, { executionProviders: ["wasm"] });
  });
  it("does not request an adapter in insecure contexts", async () => {
    const request = vi.fn();
    setGpu(request);
    vi.stubGlobal("isSecureContext", false);
    create.mockResolvedValue(session);
    await createBrowserSession(bytes);
    expect(request).not.toHaveBeenCalled();
    expect(create).toHaveBeenCalledExactlyOnceWith(bytes, { executionProviders: ["wasm"] });
  });
  it("uses CPU when the adapter lacks shader-f16", async () => {
    setGpu(vi.fn().mockResolvedValue({ features: { has: () => false } }));
    create.mockResolvedValue(session);
    await createBrowserSession(bytes);
    expect(create).toHaveBeenCalledExactlyOnceWith(bytes, { executionProviders: ["wasm"] });
  });
  it("retries rejected GPU graphs on CPU", async () => {
    setGpu();
    create.mockRejectedValueOnce(new Error("unsupported operator")).mockResolvedValueOnce(session);
    expect(await createBrowserSession(bytes)).toBe(session);
    expect(create).toHaveBeenNthCalledWith(2, bytes, { executionProviders: ["wasm"] });
  });
  it("propagates CPU errors for invalid models", async () => {
    setGpu();
    create.mockRejectedValueOnce(new Error("GPU failed")).mockRejectedValueOnce(new Error("invalid model"));
    await expect(createBrowserSession(bytes)).rejects.toThrow("invalid model");
  });

  it("skips WebGPU entirely when forced to WASM after a runtime failure", async () => {
    const request = vi.fn().mockResolvedValue({});
    setGpu(request);
    create.mockResolvedValue(session);
    await createBrowserSession(bytes, { enableMemPattern: false }, true);
    expect(request).not.toHaveBeenCalled();
    expect(create).toHaveBeenCalledExactlyOnceWith(bytes, {
      enableMemPattern: false, executionProviders: ["wasm"],
    });
  });
});

describe("WebGPU runtime error detection", () => {
  it("recognizes the f16 Gather shader failure that aborts warmup", () => {
    expect(
      isWebGpuRuntimeError(
        new Error(
          "failed to call OrtRun(). ERROR_CODE: 1, ERROR_MESSAGE: Non-zero status code returned while running Gather node. Name:'/enc_p/emb_pitch/Gather' Status Message: shader_helper.cc:471 GenerateSourceCode Program Gather requires f16 but the device does not support it.",
        ),
      ),
    ).toBe(true);
  });

  it("recognizes adapter and provider messages", () => {
    expect(isWebGpuRuntimeError(new Error("WebGPU backend failed to initialize"))).toBe(true);
    expect(isWebGpuRuntimeError(new Error("no available adapters"))).toBe(true);
    expect(isWebGpuRuntimeError(new Error("float16 is unsupported"))).toBe(true);
  });

  it("does not treat unrelated model or input errors as GPU failures", () => {
    expect(isWebGpuRuntimeError(new Error("ContentVec output 'unit12' missing."))).toBe(false);
    expect(isWebGpuRuntimeError(new Error("Load ContentVec and an RVC .onnx voice model first."))).toBe(false);
    expect(isWebGpuRuntimeError("Microphone permission denied")).toBe(false);
  });
});
