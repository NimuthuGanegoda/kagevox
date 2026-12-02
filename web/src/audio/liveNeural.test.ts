import { describe, expect, it } from "vitest";
import {
  advanceNeuralContext,
  normalizeNeuralHop,
  prepareNeuralHop,
} from "./liveNeural";
describe("continuous neural audio timing", () => {
  it("supports 80ms streaming windows rather than forcing a 400ms minimum", () => {
    expect(normalizeNeuralHop(1280)).toBe(1280);
    expect(normalizeNeuralHop(2560)).toBe(2560);
    expect(normalizeNeuralHop(1)).toBe(1280);
  });
  it("maintains full left context when each hop is shorter than that context", () => {
    const context = new Float32Array([1, 2, 3, 4]);
    advanceNeuralContext(context, new Float32Array([5, 6]));
    expect([...context]).toEqual([3, 4, 5, 6]);
  });
  it("emits exactly one hop per conversion so crossfades do not shorten speech", () => {
    const sr = 40000,
      hop = 1280,
      context = 2560;
    const window = new Float32Array(((hop + context) / 16000) * sr).fill(0.2);
    let tail: Float32Array | null = null;
    let emitted = 0;
    for (let i = 0; i < 100; i++) {
      const result = prepareNeuralHop(window, sr, hop, context, tail, 1);
      tail = result.tail;
      emitted += result.audio.length;
      expect(
        result.audio.every((value) => value >= 0.199 && value <= 0.201),
      ).toBe(true);
    }
    expect(emitted / sr).toBe(8);
  });
  it("rejects short or corrupt model results instead of scheduling them", () => {
    expect(() =>
      prepareNeuralHop(new Float32Array([NaN]), 40000, 1280, 2560, null, 1),
    ).toThrow("invalid audio");
    expect(() =>
      prepareNeuralHop(new Float32Array(100), 40000, 1280, 2560, null, 1),
    ).toThrow("less audio");
  });
});
