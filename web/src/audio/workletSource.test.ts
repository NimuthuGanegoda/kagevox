import { describe, expect, it } from "vitest";
import { WORKLET_PROCESSOR_NAME, WORKLET_SOURCE } from "./workletSource";

type WorkletInstance = {
  port: { postMessage: (msg: unknown) => void; onmessage: unknown };
  process: (
    inputs: Float32Array[][],
    outputs: Float32Array[][],
    parameters: Record<string, Float32Array>,
  ) => boolean;
};

const loadProcessor = (): { instance: WorkletInstance; descriptors: Array<{ name: string }> } => {
  let registeredName: string | null = null;
  class FakeAudioWorkletProcessor {
    port = { postMessage: () => {}, onmessage: null as unknown };
  }
  const factory = new Function(
    "AudioWorkletProcessor",
    "registerProcessor",
    "sampleRate",
    `${WORKLET_SOURCE}\nreturn KageVoxDspWorklet;`,
  ) as (
    base: typeof FakeAudioWorkletProcessor,
    register: (name: string, cls: unknown) => void,
    sampleRate: number,
  ) => {
    new (): WorkletInstance;
  };
  const Cls = factory(
    FakeAudioWorkletProcessor,
    (name) => {
      registeredName = name;
    },
    48000,
  );
  expect(registeredName).toBe(WORKLET_PROCESSOR_NAME);
  return {
    instance: new Cls() as unknown as WorkletInstance,
    descriptors: (Cls as unknown as { parameterDescriptors: Array<{ name: string }> })
      .parameterDescriptors,
  };
};

const makeParams = (overrides: Record<string, number> = {}) => {
  const defaults: Record<string, number> = {
    semitones: 3.5,
    gateThresholdDb: -80,
    robotMix: 0,
    echoMix: 0,
    wetMix: 1,
    inputGain: 1,
    outputGain: 1,
    bypass: 0,
  };
  const merged = { ...defaults, ...overrides };
  return Object.fromEntries(
    Object.entries(merged).map(([k, v]) => [k, new Float32Array([v])]),
  ) as Record<string, Float32Array>;
};

const makeSine = (len: number, freq: number, sr = 48000) => {
  const buf = new Float32Array(len);
  for (let i = 0; i < len; i++) buf[i] = 0.35 * Math.sin((2 * Math.PI * freq * i) / sr);
  return buf;
};

describe("workletSource", () => {
  it("generates syntactically valid processor source", () => {
    expect(() => new Function(WORKLET_SOURCE)).not.toThrow();
  });

  it("declares each audio parameter exactly once", () => {
    const { descriptors } = loadProcessor();
    const names = descriptors.map((d) => d.name);
    expect(new Set(names).size).toBe(names.length);
    expect(names).toContain("semitones");
    expect(names).toContain("gateThresholdDb");
  });

  it("passes bypass audio through unchanged", () => {
    const { instance } = loadProcessor();
    const input = makeSine(4096, 440);
    const output = new Float32Array(4096);
    const keep = instance.process([[input]], [[output]], makeParams({ bypass: 1 }));
    expect(keep).toBe(true);
    for (let i = 0; i < input.length; i++) {
      expect(output[i]).toBeCloseTo(input[i]!, 5);
    }
  });

  it("pitch-shifts a sine without throwing or producing non-finite samples", () => {
    const { instance } = loadProcessor();
    const input = makeSine(16384, 300);
    const output = new Float32Array(16384);
    // +12 semitones must exercise the WSOLA path (readCubic / findAlignedOffset).
    instance.process([[input]], [[output]], makeParams({ semitones: 12 }));
    expect(output.every(Number.isFinite)).toBe(true);
    // Skip the initial delay-line fill; the tail must carry energy.
    const tail = output.slice(8192);
    expect(Math.max(...tail.map(Math.abs))).toBeGreaterThan(0.01);
  });

  it("shifts pitch by the requested semitones (worklet matches fallback DSP)", () => {
    const estimateFreqHz = (samples: Float32Array, sr: number): number => {
      const start = Math.floor(samples.length * 0.25);
      let crossings = 0;
      let first = -1;
      let last = -1;
      for (let i = start + 1; i < samples.length; i++) {
        const prev = samples[i - 1] ?? 0;
        const curr = samples[i] ?? 0;
        if (prev <= 0 && curr > 0) {
          if (first < 0) first = i;
          last = i;
          crossings++;
        }
      }
      if (crossings < 2 || last <= first) return 0;
      return ((crossings - 1) * sr) / (last - first);
    };

    const up = loadProcessor().instance;
    const upIn = makeSine(16384, 300);
    const upOut = new Float32Array(16384);
    up.process([[upIn]], [[upOut]], makeParams({ semitones: 12 }));
    const upFreq = estimateFreqHz(upOut, 48000);
    expect(upFreq).toBeGreaterThan(560);
    expect(upFreq).toBeLessThan(640);

    const down = loadProcessor().instance;
    const downIn = makeSine(16384, 600);
    const downOut = new Float32Array(16384);
    down.process([[downIn]], [[downOut]], makeParams({ semitones: -12 }));
    const downFreq = estimateFreqHz(downOut, 48000);
    expect(downFreq).toBeGreaterThan(280);
    expect(downFreq).toBeLessThan(320);
  });

  it("handles silence and empty input without throwing", () => {
    const { instance } = loadProcessor();
    const output = new Float32Array(128);
    instance.process([[new Float32Array(128)]], [[output]], makeParams());
    expect(output.every(Number.isFinite)).toBe(true);
    instance.process([[]], [[output]], makeParams());
    expect(output.every((v) => v === 0)).toBe(true);
  });
});
