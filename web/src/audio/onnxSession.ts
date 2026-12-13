import * as ort from "onnxruntime-web/webgpu";

/** navigator.gpu may exist even when no usable adapter is available. */
export const canUseWebGpu = async (): Promise<boolean> => {
  if (typeof navigator === "undefined" || !globalThis.isSecureContext) return false;
  const gpu = (navigator as Navigator & {
    gpu?: { requestAdapter(): Promise<unknown | null> };
  }).gpu;
  if (!gpu) return false;
  try {
    const adapter = (await gpu.requestAdapter()) as {
      features?: { has(name: string): boolean };
    } | null;
    if (!adapter) return false;
    // The RVC graphs are exported in f16; without shader-f16 the WebGPU EP
    // compiles invalid shaders and fails at warmup, so use CPU from the start.
    return adapter.features?.has("shader-f16") ?? false;
  } catch {
    return false;
  }
};

/**
 * Detect failures that mean the WebGPU execution provider cannot run a graph
 * on this device (unsupported f16 shaders, operator lowering, driver issues).
 * Such graphs still work on the WASM provider, so callers can retry on CPU.
 */
export const isWebGpuRuntimeError = (error: unknown): boolean => {
  const message = error instanceof Error ? error.message : String(error);
  return /webgpu|shader|GenerateSourceCode|requires f16|float16|device does not support|no available adapters?/i.test(
    message,
  );
};

/**
 * Fall back per graph when operators, drivers or GPU memory prevent
 * initialization. `forceWasm` skips WebGPU entirely after a runtime failure.
 */
export const createBrowserSession = async (
  bytes: ArrayBuffer,
  options: ort.InferenceSession.SessionOptions = {},
  forceWasm = false,
): Promise<ort.InferenceSession> => {
  if (!forceWasm && (await canUseWebGpu())) {
    try {
      return await ort.InferenceSession.create(bytes, {
        ...options, executionProviders: ["webgpu", "wasm"],
      });
    } catch {
      // Retry on CPU; propagate the CPU error if the model itself is invalid.
    }
  }
  return ort.InferenceSession.create(bytes, { ...options, executionProviders: ["wasm"] });
};
