/** Live neural timing/math, independent of browser devices and model weights. */
export const normalizeNeuralHop = (samples: number): number =>
  Math.max(1280, Math.min(12800, Math.round(samples / 320) * 320));

export function advanceNeuralContext(
  context: Float32Array,
  hop: Float32Array,
): void {
  if (hop.length >= context.length)
    context.set(hop.subarray(hop.length - context.length));
  else {
    context.copyWithin(0, hop.length);
    context.set(hop, context.length - hop.length);
  }
}

/** Crossfade the same overlapping time region; emit one whole hop to avoid drift. */
export function prepareNeuralHop(
  audio: Float32Array,
  sampleRate: number,
  hop16k: number,
  context16k: number,
  previousTail: Float32Array | null,
  gain: number,
): { audio: Float32Array; tail: Float32Array } {
  if (
    !Number.isFinite(sampleRate) ||
    sampleRate <= 0 ||
    audio.some((value) => !Number.isFinite(value))
  ) {
    throw new Error("Neural model returned invalid audio.");
  }
  const start = Math.round((context16k / 16000) * sampleRate);
  const length = Math.round((hop16k / 16000) * sampleRate);
  if (audio.length < start + length)
    throw new Error(
      "Neural model returned less audio than the capture window.",
    );
  const fade = Math.min(
    Math.round(0.016 * sampleRate),
    Math.floor(length / 4),
    start,
  );
  const shaped = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const value = (audio[start - fade + i] ?? 0) * gain;
    const mix = fade > 1 ? i / (fade - 1) : 1;
    shaped[i] =
      i < fade && previousTail?.length === fade
        ? previousTail[i]! * (1 - mix) + value * mix
        : value;
    shaped[i] = Math.max(-1, Math.min(1, shaped[i]!));
  }
  const tail = Float32Array.from(
    audio.subarray(start + length - fade, start + length),
    (value) => Math.max(-1, Math.min(1, value * gain)),
  );
  return { audio: shaped, tail };
}
