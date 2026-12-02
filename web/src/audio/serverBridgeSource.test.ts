import { describe, expect, it } from "vitest";
import { SERVER_BRIDGE_PROCESSOR, SERVER_BRIDGE_SOURCE } from "./serverBridgeSource";

type BridgeInstance = {
  port: {
    postMessage: (msg: unknown, transfer?: unknown[]) => void;
    onmessage: ((ev: { data: unknown }) => void) | null;
  };
  process: (inputs: Float32Array[][], outputs: Float32Array[][]) => boolean;
  bufferedChunks: () => number;
};

const loadBridge = (): { instance: BridgeInstance; sent: unknown[] } => {
  let registeredName: string | null = null;
  const sent: unknown[] = [];
  class FakeAudioWorkletProcessor {
    port = {
      postMessage: (msg: unknown) => {
        sent.push(msg);
      },
      onmessage: null as ((ev: { data: unknown }) => void) | null,
    };
  }
  const factory = new Function(
    "AudioWorkletProcessor",
    "registerProcessor",
    "sampleRate",
    `${SERVER_BRIDGE_SOURCE}\nreturn KageVoxServerBridge;`,
  ) as (
    base: typeof FakeAudioWorkletProcessor,
    register: (name: string, cls: unknown) => void,
    sampleRate: number,
  ) => new () => BridgeInstance;
  const Cls = factory(
    FakeAudioWorkletProcessor,
    (name) => {
      registeredName = name;
    },
    48000,
  );
  expect(registeredName).toBe(SERVER_BRIDGE_PROCESSOR);
  return { instance: new Cls(), sent };
};

const deliver = (instance: BridgeInstance, data: unknown) => {
  instance.port.onmessage?.({ data });
};

const runQuantum = (instance: BridgeInstance, input: Float32Array) => {
  const output = new Float32Array(128);
  instance.process([[input]], [[output]]);
  return output;
};

describe("serverBridgeSource", () => {
  it("generates syntactically valid processor source", () => {
    expect(() => new Function(SERVER_BRIDGE_SOURCE)).not.toThrow();
  });

  it("emits silence while no converted audio is buffered", () => {
    const { instance } = loadBridge();
    const output = runQuantum(instance, new Float32Array(128).fill(0.5));
    expect(output.every((v) => v === 0)).toBe(true);
  });

  it("forwards accumulated 4096-sample input blocks for conversion", () => {
    const { instance, sent } = loadBridge();
    // 32 quanta of 128 samples = one 4096-sample block.
    for (let q = 0; q < 32; q++) {
      runQuantum(instance, new Float32Array(128).fill(0.25));
    }
    const inputs = sent.filter(
      (m): m is { type: string; samples: ArrayBuffer } =>
        typeof m === "object" && m !== null && (m as { type?: string }).type === "input",
    );
    expect(inputs).toHaveLength(1);
    expect(inputs[0]!.samples.byteLength).toBe(4096 * 4);
  });

  it("plays converted chunks sample-accurately across quantum boundaries", () => {
    const { instance } = loadBridge();
    const converted = new Float32Array(300);
    for (let i = 0; i < converted.length; i++) converted[i] = i / 300;
    deliver(instance, { type: "converted", samples: converted.buffer.slice(0) });

    const out1 = runQuantum(instance, new Float32Array(128));
    expect(out1[0]).toBeCloseTo(0, 6);
    expect(out1[127]).toBeCloseTo(127 / 300, 6);

    const out2 = runQuantum(instance, new Float32Array(128));
    expect(out2[0]).toBeCloseTo(128 / 300, 6);
    expect(out2[127]).toBeCloseTo(255 / 300, 6);

    // Third quantum drains the last 44 samples, then silence.
    const out3 = runQuantum(instance, new Float32Array(128));
    expect(out3[0]).toBeCloseTo(256 / 300, 6);
    expect(out3[43]).toBeCloseTo(299 / 300, 6);
    expect(out3[44]).toBe(0);
    expect(out3[127]).toBe(0);
  });

  it("stops forwarding input while converted audio is buffered", () => {
    const { instance, sent } = loadBridge();
    for (let c = 0; c < 3; c++) {
      deliver(instance, { type: "converted", samples: new Float32Array(4096).buffer.slice(0) });
    }
    expect(instance.bufferedChunks()).toBe(3);
    for (let q = 0; q < 32; q++) {
      runQuantum(instance, new Float32Array(128).fill(0.25));
    }
    const inputs = sent.filter(
      (m) => typeof m === "object" && m !== null && (m as { type?: string }).type === "input",
    );
    expect(inputs).toHaveLength(0);
  });

  it("bypass copies input to output and forwards nothing", () => {
    const { instance, sent } = loadBridge();
    deliver(instance, { type: "set-bypass", bypass: true });
    const input = new Float32Array(128);
    for (let i = 0; i < 128; i++) input[i] = i / 128;
    const output = runQuantum(instance, input);
    for (let i = 0; i < 128; i++) expect(output[i]).toBeCloseTo(input[i]!, 6);
    expect(sent.filter((m) => (m as { type?: string }).type === "input")).toHaveLength(0);
  });

  it("reset clears buffered converted audio", () => {
    const { instance } = loadBridge();
    deliver(instance, { type: "converted", samples: new Float32Array(128).fill(0.9).buffer.slice(0) });
    deliver(instance, { type: "reset" });
    expect(instance.bufferedChunks()).toBe(0);
    const output = runQuantum(instance, new Float32Array(128));
    expect(output.every((v) => v === 0)).toBe(true);
  });
});
