// Synthetic conversion validates the stream scheduler, not neural voice quality.
import { chromium } from "playwright-core";
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    headless: true,
    args: [
      "--no-sandbox",
      "--use-fake-device-for-media-stream",
      "--use-fake-ui-for-media-stream",
    ],
  });
  const p = await b.newPage({
    viewport: { width: 1440, height: 1000 },
    permissions: ["microphone", "camera"],
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.STUDIO_URL || "http://127.0.0.1:5173/", {
    waitUntil: "domcontentloaded",
  });
  const pipeline = await p.evaluate(async () => {
    const { BrowserVoiceEngine } = await import("/src/audio/voiceEngine.ts");
    const { DEFAULT_DSP_PARAMS, resampleFloat32 } =
      await import("/src/audio/dspCore.ts");
    const snapshots = [];
    let calls = 0;
    const engine = new BrowserVoiceEngine(DEFAULT_DSP_PARAMS, {
      onTelemetry: (s) => snapshots.push(s),
    });
    try {
      await engine.start({
        mode: "onnx",
        source: "mic",
        onnxLiveHop16k: 1280,
        monitorEnabled: false,
        onnxLiveConvert: async (audio, sr) => {
          calls++;
          return {
            audio: resampleFloat32(audio, sr, 40000),
            sampleRate: 40000,
            detectedMedianHz: 120,
            appliedSemitones: 0,
          };
        },
      });
      await new Promise((r) => setTimeout(r, 1800));
      const live = snapshots
        .filter((s) => s.running && s.neuralProcessingMs !== undefined)
        .at(-1);
      if (!calls || !live)
        throw Error("Continuous capture did not process audio");
      const outputTracks =
        engine.getOutputStream()?.getAudioTracks().length ?? 0;
      if (!outputTracks) throw Error("No processed output track");
      await engine.stop();
      const stoppedCalls = calls;
      await new Promise((r) => setTimeout(r, 150));
      if (calls !== stoppedCalls) throw Error("Capture continued after stop");
      await engine.start({
        mode: "onnx",
        source: "mic",
        onnxLiveHop16k: 1280,
        monitorEnabled: false,
        onnxLiveConvert: async (audio, sr) => ({
          audio: resampleFloat32(audio, sr, 40000),
          sampleRate: 40000,
          detectedMedianHz: 120,
          appliedSemitones: 0,
        }),
      });
      await new Promise((r) => setTimeout(r, 250));
      await engine.stop();
      return {
        calls,
        bufferMs: live.neuralBufferMs,
        processingMs: live.neuralProcessingMs,
        estimatedDelay: live.latencyMs,
        outputTracks,
      };
    } finally {
      await engine.dispose();
    }
  });
  await p.getByRole("button", { name: "Live2D", exact: true }).first().click();
  await p
    .getByLabel("Live2D avatar", { exact: true })
    .selectOption("l2d-camellya");
  await p.waitForFunction(
    () =>
      document
        .querySelector(".kv-persona-pill-name")
        ?.textContent?.includes("Camellya"),
    { timeout: 30000 },
  );
  await p
    .getByText("Live2D Expressions (5)", { exact: true })
    .waitFor({ timeout: 30000 });
  if (process.env.LIVE_SCREENSHOT)
    await p.screenshot({ path: process.env.LIVE_SCREENSHOT, fullPage: true });
  console.log(
    JSON.stringify({
      converter: "synthetic passthrough, not a voice model",
      pipeline,
      live2d: "bundled Camellya compiled with five expressions",
      errors,
    }),
  );
  await b.close();
  if (errors.length) process.exitCode = 1;
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
