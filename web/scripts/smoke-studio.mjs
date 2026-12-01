/** UI smoke test with a fake microphone; intentionally not a neural-model test. */
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
const origin = process.env.STUDIO_URL || "http://127.0.0.1:5173";
const screenshots = process.env.STUDIO_SCREENSHOTS;
if (screenshots) await mkdir(screenshots, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  headless: true,
  args: [
    "--no-sandbox",
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
  ],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    permissions: ["microphone", "camera"],
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // Test the static workspace without triggering external model downloads.
  await page.route("**/*", (route) =>
    route
      .request()
      .url()
      .startsWith(`${new URL(origin).origin}/`) ||
    route.request().url().startsWith("blob:")
      ? route.continue()
      : route.abort(),
  );
  await page.goto(origin, { waitUntil: "domcontentloaded" });
  await page
    .getByRole("heading", { name: "Voice studio", exact: true })
    .waitFor();
  if (
    await page
      .getByText("Windows Desktop Port (Exact RVC v2)", { exact: true })
      .isVisible()
  )
    throw new Error("Desktop promotion is still visible");
  await page
    .getByLabel("Live processor", { exact: true })
    .selectOption("browser");
  await page
    .getByLabel("Voice effect", { exact: true })
    .selectOption("studio-clean");
  await page
    .getByRole("button", { name: "Start microphone", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Stop voice", exact: true })
    .waitFor({ timeout: 20000 });
  await page.getByRole("button", { name: "Stop voice", exact: true }).click();
  await page
    .getByRole("button", { name: "Start microphone", exact: true })
    .waitFor();
  if (screenshots)
    await page.screenshot({
      path: join(screenshots, "studio-desktop.png"),
      fullPage: true,
    });
  await page.getByRole("tab", { name: "Recording tools", exact: true }).click();
  await page
    .getByLabel("Catalog voice", { exact: true })
    .selectOption("TokinaShigure_o");
  if (
    !(await page.locator(".studio-model-note").innerText()).includes(
      "Tokina Shigure",
    )
  )
    throw new Error("Model source identity missing");
  if (
    !(await page
      .getByRole("button", { name: "Convert recording", exact: true })
      .isDisabled())
  )
    throw new Error("Conversion enabled without recording");
  if (screenshots)
    await page.screenshot({
      path: join(screenshots, "studio-voices.png"),
      fullPage: true,
    });
  await page.getByRole("tab", { name: "Live voice", exact: true }).click();
  await page.getByRole("tab", { name: "Recording tools", exact: true }).click();
  if (
    (await page.getByLabel("Catalog voice", { exact: true }).inputValue()) !==
    "TokinaShigure_o"
  )
    throw new Error("Voice selection lost on tab switch");
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const size = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      width: innerWidth,
    }));
    if (size.scroll > size.width + 1)
      throw new Error(`Horizontal overflow at ${width}: ${size.scroll}`);
    if (width <= 900) {
      const rails = await page.evaluate(() => ({
        left: document.querySelector(".kv-rail.left").getBoundingClientRect()
          .bottom,
        right: document.querySelector(".kv-rail.right").getBoundingClientRect()
          .top,
      }));
      if (rails.right < rails.left - 1)
        throw new Error("Mobile controls overlap");
    }
    if (width === 390 && screenshots)
      await page.screenshot({
        path: join(screenshots, "studio-mobile.png"),
        fullPage: true,
      });
  }
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(
    "Studio UI passed: fake microphone start/stop, model identity, preserved selection, and 390/768/1440px layouts.",
  );
} finally {
  await browser.close();
}
