import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ONNX_MODEL_CACHE_NAME,
  isValidJsonBytes,
  isValidOnnxBytes,
  onnxModelCacheKey,
} from "./modelCache";
import { fetchCachedModelBuffer } from "./onnxRvcEngine";
import { isJobCached, prefetchModel } from "../studio/modelFetcher";
import type { FetchJob } from "../studio/modelCatalog";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const onnxJob = (overrides: Partial<FetchJob> = {}): FetchJob =>
  ({
    id: "test-voice",
    kind: "voice",
    target: "browser",
    format: "onnx",
    name: "Test Voice",
    url: "https://huggingface.co/test/voice.onnx",
    license: "test",
    credit: "test",
    description: "test",
    sizeLabel: "1 MB",
    ...overrides,
  }) as FetchJob;

describe("modelCache", () => {
  it("uses the v3 cache name shared by fetcher and engine", () => {
    expect(ONNX_MODEL_CACHE_NAME).toBe("vc-onnx-models-v3");
  });

  it("keys single-part models on the URL and multipart models distinctly", () => {
    expect(onnxModelCacheKey(["https://example.com/a.onnx"])).toBe(
      "https://example.com/a.onnx",
    );
    const multi = onnxModelCacheKey(["https://example.com/a.onnx", "https://example.com/b.onnx"]);
    expect(multi).not.toBe("https://example.com/a.onnx");
    expect(JSON.parse(new URL(multi).searchParams.get("kagevox-parts")!)).toEqual([
      "https://example.com/a.onnx",
      "https://example.com/b.onnx",
    ]);
  });

  it("recognises ONNX protobuf payloads and rejects pages/JSON/empty data", () => {
    expect(isValidOnnxBytes(new Uint8Array([0x08, 0x01, 0x02]))).toBe(true);
    expect(isValidOnnxBytes(new TextEncoder().encode("<html>sign in</html>"))).toBe(false);
    expect(isValidOnnxBytes(new TextEncoder().encode('{"error":1}'))).toBe(false);
    expect(isValidOnnxBytes(new Uint8Array())).toBe(false);
    expect(isValidOnnxBytes(new Uint8Array([0x08]))).toBe(false);
  });

  it("recognises JSON payloads", () => {
    expect(isValidJsonBytes(new TextEncoder().encode('{"a":1}'))).toBe(true);
    expect(isValidJsonBytes(new Uint8Array([0x08, 0x01]))).toBe(false);
  });

  it("engine and prefetcher open the same cache and use the same key", async () => {
    const opened: string[] = [];
    const put = vi.fn(async () => {});
    const match = vi.fn(async () => undefined);
    vi.stubGlobal("caches", {
      open: async (name: string) => {
        opened.push(name);
        return { match, put, delete: vi.fn(async () => true) };
      },
    });
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(new Uint8Array([0x08, 0x01, 0x02, 0x03]))),
    );
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");

    const job = onnxJob();
    await prefetchModel(job);
    expect(opened).toContain(ONNX_MODEL_CACHE_NAME);
    expect(put).toHaveBeenCalledWith(onnxModelCacheKey([job.url]), expect.anything());

    opened.length = 0;
    put.mockClear();
    await fetchCachedModelBuffer(job.url);
    expect(opened).toContain(ONNX_MODEL_CACHE_NAME);
    expect(put).toHaveBeenCalledWith(onnxModelCacheKey([job.url]), expect.anything());
  });

  it("engine rejects and does not cache non-ONNX payloads", async () => {
    const put = vi.fn();
    vi.stubGlobal("caches", {
      open: async () => ({ match: async () => undefined, put }),
    });
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(new TextEncoder().encode("<html>oops</html>"))),
    );
    await expect(fetchCachedModelBuffer("https://example.com/voice.onnx")).rejects.toThrow(
      "not a valid ONNX",
    );
    expect(put).not.toHaveBeenCalled();
  });

  it("engine evicts a poisoned cache entry and re-downloads", async () => {
    const del = vi.fn(async () => true);
    vi.stubGlobal("caches", {
      open: async () => ({
        match: async () => new Response(new TextEncoder().encode("<html>stale</html>")),
        put: vi.fn(async () => {}),
        delete: del,
      }),
    });
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(new Uint8Array([0x08, 0x01]))),
    );
    const bytes = await fetchCachedModelBuffer("https://example.com/voice.onnx");
    expect(bytes.byteLength).toBe(2);
    expect(del).toHaveBeenCalledWith("https://example.com/voice.onnx");
  });

  it("prefetcher falls through to the next candidate when the first serves an invalid payload", async () => {
    const job = onnxJob({ fallbackUrl: "https://example.com/fallback.onnx" });
    vi.stubGlobal("caches", {
      open: async () => ({
        match: async () => undefined,
        put: vi.fn(async () => {}),
        delete: vi.fn(async () => true),
      }),
    });
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(new TextEncoder().encode("<html>error</html>")))
      .mockResolvedValueOnce(new Response(new Uint8Array([0x08, 0x01, 0x02])));
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");
    await expect(prefetchModel(job)).resolves.toBe("blob:test");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("isJobCached finds an entry stored under the engine key", async () => {
    const job = onnxJob();
    const store = new Map<string, Response>();
    store.set(onnxModelCacheKey([job.url]), new Response(new Uint8Array([0x08, 0x01])));
    vi.stubGlobal("caches", {
      open: async () => ({
        match: async (key: string) => store.get(key),
        put: vi.fn(async () => {}),
        delete: vi.fn(async () => true),
      }),
    });
    await expect(isJobCached(job)).resolves.toBe(true);
  });
});
