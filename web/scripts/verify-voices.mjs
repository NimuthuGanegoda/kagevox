/** Real browser/model smoke test. Requires a running Vite server and Chromium.
 * npm run verify:voices -- --all [--url http://127.0.0.1:5173]
 * Set CHROMIUM_PATH when Chromium is not installed at /usr/bin/chromium.
 * Does not substitute mocks, disable TLS, or mark failed downloads as passes.
 */
import { chromium } from "playwright-core";
import { writeFile } from "node:fs/promises";
const args = process.argv.slice(2);
const option = (name, fallback) =>
  args.includes(name) ? args[args.indexOf(name) + 1] : fallback;
const url = option("--url", "http://127.0.0.1:5173");
const id = option("--id", "TokinaShigure_o");
const output = option("--output", "/tmp/kagevox-voice-verification.json");
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
  headless: true,
});
const report = {
  checkedAt: new Date().toISOString(),
  engine: "Web RVC",
  voices: [],
};
try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded" });
  const voices = await page.evaluate(async () =>
    (await import("/src/audio/onnxRvcEngine.ts")).BROWSER_ONNX_MODELS.map(
      (m) => ({ id: m.id, name: m.name }),
    ),
  );
  const selected = args.includes("--all")
    ? voices
    : voices.filter((m) => m.id === id);
  if (!selected.length) throw new Error(`Unknown voice: ${id}`);
  for (const voice of selected) {
    const result = await page.evaluate(async ({ id }) => {
      const stages = [];
      try {
        const { BROWSER_ONNX_MODELS, fetchCachedModelBuffer } =
          await import("/src/audio/onnxRvcEngine.ts");
        const { convertWithCommunityEngine, WEB_RVC_MODELS } =
          await import("/src/audio/communityRvc.ts");
        const entry = BROWSER_ONNX_MODELS.find((m) => m.id === id);
        const ctx = new AudioContext();
        try {
          const source = await fetch("/voices/hinata-ref.mp3");
          if (!source.ok)
            throw new Error(`Speech fixture: HTTP ${source.status}`);
          const recording = await ctx.decodeAudioData(
            await source.arrayBuffer(),
          );
          const samples = recording
            .getChannelData(0)
            .slice(0, recording.sampleRate * 2);
          const bytes = await fetchCachedModelBuffer(
            entry.modelUrls ?? entry.modelUrl,
          );
          const hash = Array.from(
            new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
            (v) => v.toString(16).padStart(2, "0"),
          ).join("");
          const blob = await convertWithCommunityEngine({
            engine: "web-rvc",
            model: new File([bytes], `${id}.onnx`),
            samples,
            sampleRate: recording.sampleRate,
            pitch: 0,
            modelSampleRate: entry.sampleRate,
            modelBaseUrl: WEB_RVC_MODELS,
            onProgress: (stage) => stages.push(stage),
          });
          const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
          const pcm = decoded.getChannelData(0);
          let power = 0;
          for (const value of pcm) {
            if (!Number.isFinite(value))
              throw new Error("Non-finite output samples");
            power += value * value;
          }
          if (decoded.duration < 0.1 || Math.sqrt(power / pcm.length) < 0.00001)
            throw new Error("Empty or silent voice output");
          return {
            status: "passed",
            sha256: hash,
            modelBytes: bytes.byteLength,
            duration: decoded.duration,
            rms: Math.sqrt(power / pcm.length),
            stages,
          };
        } finally {
          await ctx.close();
        }
      } catch (error) {
        return { status: "failed", error: String(error), stages };
      }
    }, voice);
    report.voices.push({ ...voice, ...result });
    console.log(
      `${voice.name}: ${result.status}${result.error ? ` — ${result.error}` : ""}`,
    );
  }
} finally {
  await browser.close();
  await writeFile(output, JSON.stringify(report, null, 2) + "\n");
}
if (!report.voices.length || report.voices.some((v) => v.status !== "passed"))
  process.exitCode = 1;
