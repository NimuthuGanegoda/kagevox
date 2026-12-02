import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchCachedModelBuffer } from "./onnxRvcEngine";
afterEach(() => {
  vi.unstubAllGlobals();
});
describe("model downloads", () => {
  it("rejects error pages that would otherwise be cached as models", async () => {
    const put = vi.fn();
    vi.stubGlobal("caches", {
      open: async () => ({ match: async () => undefined, put }),
    });
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response("<html>sign in</html>", {
            headers: { "Content-Type": "text/html" },
          }),
        ),
    );
    await expect(
      fetchCachedModelBuffer("https://example.com/voice.onnx"),
    ).rejects.toThrow("page instead of ONNX");
    expect(put).not.toHaveBeenCalled();
  });
  it("reports network failures with a local-file recovery option", async () => {
    vi.stubGlobal("caches", undefined);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
    );
    await expect(
      fetchCachedModelBuffer("https://example.com/voice.onnx"),
    ).rejects.toThrow("upload a local model");
  });
  it("rejects empty downloads", async () => {
    vi.stubGlobal("caches", undefined);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(new Uint8Array())),
    );
    await expect(
      fetchCachedModelBuffer("https://example.com/voice.onnx"),
    ).rejects.toThrow("empty");
  });
  it("does not collide cached multipart models with their first part", async () => {
    const match = vi.fn().mockResolvedValue(undefined);
    const put = vi.fn();
    vi.stubGlobal("caches", { open: async () => ({ match, put }) });
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockImplementation(async () => new Response(new Uint8Array([8, 1]))),
    );
    const bytes = await fetchCachedModelBuffer([
      "https://example.com/a.onnx",
      "https://example.com/b.onnx",
    ]);
    expect(bytes.byteLength).toBe(4);
    const key = new URL(match.mock.calls[0]![0] as string);
    expect(JSON.parse(key.searchParams.get("kagevox-parts")!)).toEqual([
      "https://example.com/a.onnx",
      "https://example.com/b.onnx",
    ]);
    expect(put).toHaveBeenCalledOnce();
  });
});
