# KageVox — agent notes

## Layout

- `web/` — React + Vite + TypeScript studio (main browser app).
- `server/` — FastAPI backend.
- `docs/` — committed production build of `web/` (served as the static site).
- `web/vendor/web-rvc/` — vendored RVC engine. `dist/` is gitignored and rebuilt by `build:engines` (runs automatically via `predev` / `prebuild` / `pretypecheck`).

## Commands (from `web/`)

```bash
npm install
npm run dev -- --port 12000 --host 0.0.0.0
npm run build          # writes ../docs
npm run preview -- --port 12001 --host 0.0.0.0
npm run typecheck
npm test               # vitest
```

Vite `server.allowedHosts` includes `.all-hands.dev` so the studio is reachable through the work hosts.

## ONNX Runtime gotchas

- The live neural path (`src/audio/onnxSession.ts`, `src/audio/onnxRvcEngine.ts`) imports `onnxruntime-web/webgpu`. Its WASM backend is the asyncify build, which does **not** implement `Cast` from float64 and lacks some f16 kernels.
- `canUseWebGpu()` requires the adapter's `shader-f16` feature because the RVC graphs are exported in f16. Without it the app goes straight to CPU and requests the FP32 ContentVec encoder (avoids a 181 MB FP16 download plus a failed warmup).
- The vendored `web-rvc` engine imports `onnxruntime-web/all` because its `rmvpe.onnx` graph contains float64 constants cast to float32. The asyncify build fails with `Could not find an implementation for Cast(13)`; the standard/jsep WASM in `all` handles it.
- Do **not** switch the live app imports to `onnxruntime-web/all` without re-testing the WebGPU→CPU warmup fallback. With `all`, f16 shader validation errors are not surfaced as catchable exceptions, so the fallback does not trigger.
- Model downloads go through `src/audio/modelCache.ts` (`ONNX_MODEL_CACHE_NAME`, `fetchCachedModelBuffer`). Keep cache keys stable or users re-download hundreds of MB.

## Browser verification

- Chromium is at `/usr/bin/chromium`; use `playwright-core` from `web/node_modules`.
- Headless Chromium exposes a WebGPU adapter but not `shader-f16`, which makes it a useful proxy for low-end GPU users.
- Left-rail controls and voice tabs are `role="tab"`; avatar switches are buttons.
