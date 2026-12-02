export const SERVER_BRIDGE_PROCESSOR = "kagevox-server-bridge";

/**
 * AudioWorklet bridge for AI-server voice conversion.
 *
 * The worklet accumulates microphone input into 4096-sample blocks and
 * forwards them to the main thread for async server conversion (only
 * while fewer than 3 converted chunks are buffered, mirroring the old
 * ScriptProcessor gating). Converted chunks posted back by the main
 * thread are played out sample-accurately; silence is emitted while
 * waiting. Bypass, recording and metering are handled here so the main
 * thread never touches the audio thread.
 *
 * Exported so tests can parse and execute it.
 */
export const SERVER_BRIDGE_SOURCE = `
class KageVoxServerBridge extends AudioWorkletProcessor {
  constructor() {
    super();
    this.queue = [];
    this.current = null;
    this.currentOffset = 0;
    this.pending = new Float32Array(4096);
    this.pendingLen = 0;
    this.bypass = false;
    this.recording = false;
    this.meterFrames = 0;
    this.meterInMax = 0;
    this.meterOutMax = 0;
    this.port.onmessage = (ev) => {
      const d = ev.data;
      if (!d) return;
      if (d.type === "converted" && d.samples instanceof ArrayBuffer) {
        this.queue.push(new Float32Array(d.samples));
        if (this.queue.length > 8) this.queue.shift();
      } else if (d.type === "set-bypass") {
        this.bypass = !!d.bypass;
      } else if (d.type === "set-recording") {
        this.recording = !!d.recording;
      } else if (d.type === "reset") {
        this.queue = [];
        this.current = null;
        this.currentOffset = 0;
        this.pendingLen = 0;
      }
    };
  }

  bufferedChunks() {
    return this.queue.length + (this.current ? 1 : 0);
  }

  process(inputs, outputs) {
    const inCh = inputs[0] && inputs[0][0];
    const outCh = outputs[0] && outputs[0][0];
    if (!outCh) return true;
    const n = outCh.length;

    if (this.bypass) {
      if (inCh) outCh.set(inCh.subarray(0, n));
      else outCh.fill(0);
      return true;
    }

    if (inCh) {
      for (let i = 0; i < n; i++) {
        const a = inCh[i] < 0 ? -inCh[i] : inCh[i];
        if (a > this.meterInMax) this.meterInMax = a;
      }
      // Accumulate into 4096-sample conversion blocks; forward only
      // while the converted-audio buffer is low (bounds latency).
      let offset = 0;
      while (offset < n) {
        const take = Math.min(4096 - this.pendingLen, n - offset);
        this.pending.set(inCh.subarray(offset, offset + take), this.pendingLen);
        this.pendingLen += take;
        offset += take;
        if (this.pendingLen === 4096) {
          if (this.bufferedChunks() < 3) {
            const copy = new Float32Array(this.pending);
            this.port.postMessage({ type: "input", samples: copy.buffer }, [copy.buffer]);
          }
          this.pendingLen = 0;
        }
      }
    }

    let written = 0;
    while (written < n) {
      if (!this.current) {
        this.current = this.queue.shift() || null;
        this.currentOffset = 0;
        if (!this.current) break;
      }
      const avail = this.current.length - this.currentOffset;
      const take = Math.min(avail, n - written);
      outCh.set(this.current.subarray(this.currentOffset, this.currentOffset + take), written);
      written += take;
      this.currentOffset += take;
      if (this.currentOffset >= this.current.length) {
        this.current = null;
        this.currentOffset = 0;
      }
    }
    if (written < n) outCh.fill(0, written);

    for (let i = 0; i < n; i++) {
      const a = outCh[i] < 0 ? -outCh[i] : outCh[i];
      if (a > this.meterOutMax) this.meterOutMax = a;
    }

    if (this.recording) {
      const copy = new Float32Array(outCh);
      this.port.postMessage({ type: "record-chunk", samples: copy.buffer }, [copy.buffer]);
    }

    this.meterFrames += n;
    if (this.meterFrames >= Math.floor(sampleRate / 30)) {
      this.port.postMessage({ type: "meters", inPeak: this.meterInMax, outPeak: this.meterOutMax });
      this.meterFrames = 0;
      this.meterInMax = 0;
      this.meterOutMax = 0;
    }
    return true;
  }
}
registerProcessor("${SERVER_BRIDGE_PROCESSOR}", KageVoxServerBridge);
`;

export const createServerBridgeModuleUrl = (): string => {
  const blob = new Blob([SERVER_BRIDGE_SOURCE], { type: "application/javascript" });
  return URL.createObjectURL(blob);
};
