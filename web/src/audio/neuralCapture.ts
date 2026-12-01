export const NEURAL_CAPTURE_PROCESSOR = "kagevox-neural-capture";
export const NEURAL_CAPTURE_SOURCE = `
class NeuralCapture extends AudioWorkletProcessor {
  constructor() { super(); this.block = new Float32Array(1024); this.offset = 0; this.active = true; this.port.onmessage = event => { if (event.data?.type === "stop") this.active = false; }; }
  process(inputs, outputs) {
    if (!this.active) return false;
    for (const output of outputs) for (const channel of output) channel.fill(0);
    const input = inputs[0]?.[0];
    if (input) for (let i = 0; i < input.length; i++) {
      this.block[this.offset++] = input[i];
      if (this.offset === this.block.length) {
        this.port.postMessage(this.block, [this.block.buffer]);
        this.block = new Float32Array(1024); this.offset = 0;
      }
    }
    return true;
  }
}
registerProcessor('${NEURAL_CAPTURE_PROCESSOR}', NeuralCapture);
`;
