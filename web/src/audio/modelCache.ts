/**
 * Shared Cache API identity for browser ONNX model downloads.
 *
 * The Model Hub prefetcher (`studio/modelFetcher.ts`) and the inference
 * engine (`audio/onnxRvcEngine.ts`) MUST use the same cache name and the
 * same request keys, otherwise prefetched weights are invisible to the
 * engine and every model is re-downloaded (hundreds of MB). Keep all
 * cache access going through this module.
 */
export const ONNX_MODEL_CACHE_NAME = "vc-onnx-models-v3";

/**
 * Canonical cache key for a (possibly multipart) model download.
 * Single-part models key on the model URL itself; multipart models key
 * on the first part plus the full part list so they never collide with
 * a single-part download of the first part.
 */
export const onnxModelCacheKey = (urls: string[]): string => {
  const cacheUrl = new URL(urls[0]!);
  if (urls.length > 1) cacheUrl.searchParams.set("kagevox-parts", JSON.stringify(urls));
  return cacheUrl.href;
};

/**
 * Cheap structural check that bytes look like an ONNX ModelProto.
 *
 * An ONNX file is a protobuf encoding of `ModelProto`, whose first
 * field is `ir_version` (field 1, varint) — so every valid ONNX file
 * starts with the protobuf tag byte 0x08. HTML error pages ('<'),
 * JSON ('{') and empty/truncated payloads all fail this check. This is
 * not a substitute for ORT session creation, but it stops obviously
 * wrong payloads from being persisted to the cache.
 */
export const isValidOnnxBytes = (bytes: ArrayBuffer | Uint8Array): boolean => {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return view.length >= 2 && view[0] === 0x08;
};

/** Same check for JSON payloads (e.g. Piper voice config files). */
export const isValidJsonBytes = (bytes: ArrayBuffer | Uint8Array): boolean => {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (view.length === 0) return false;
  try {
    JSON.parse(new TextDecoder().decode(view));
    return true;
  } catch {
    return false;
  }
};
