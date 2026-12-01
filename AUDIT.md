# Audit and remediation — 2026-12-01

This pass reviewed the web workspace, voice adapters/downloads, FastAPI auxiliary
routes and auth integration, desktop installers/provider selection, classic
client/extension checks, and CI/build definitions. It is not a claim that every
model, operating system or hardware path has been executed.

## Fixed findings

| Finding | Change and evidence |
| --- | --- |
| Unrelated voice models were advertised as anime character checkpoints; the browser catalog was labeled verified without execution evidence. | Corrected source names and Hololive tags, turned default avatar/voice pairing off, removed promotional claims, and added the real-model browser smoke test. All nine models remain unverified. |
| The default website exposed duplicate controls, native installer promotions, multiple engine workflows and unrelated Live2D lists together. | Focused avatar/voice layout, live effects versus clip conversion, optional advanced panels, conditional Live2D list, smaller stage toolbar, responsive layout fixes. Chromium checks at 390/768/1440px include no horizontal overflow or overlapping rails. |
| Browser model downloads could cache an HTML/JSON error page or empty file; multipart models shared a cache key with their first part. | Response/content checks, actionable network errors, and distinct multipart cache keys. Four regression tests pass. |
| Browser conversions could remain stuck after a worker failure or outlive their panel; Runtime worker blob URLs were not released by the upstream client. | Conversion deadline and AbortSignal support, Cancel action, worker termination, and Runtime worker bridge with cleanup on success/error/cancel. Unit lifecycle tests and an actual Chromium stalled-request cancellation check pass with no conversion worker left alive. |
| Fish Speech accepted arbitrary remote URLs and could forward local reference audio to a caller-selected host. | Loopback targets or the explicitly configured server URL only; rejects credentials, malformed ports, query strings and fragments. Boundary tests failed before the change and pass afterwards. Remote Fish Speech installations must use KAGEVOX_FISH_SPEECH_URL. |
| Local model exports and reference discovery followed file symlinks outside configured folders; transcript sidecars could also be symlinks. | Skip symlinks during discovery, transcript reading, directory walking and ZIP export. Regression tests verify external file contents are excluded. Explicitly configured root directories remain supported. |
| The supposed two-level model scan did not prune os.walk descendants. | Actually stops descent after two levels; regression test covers deep model metadata. |
| Windows desktop setup depended on the caller's working directory, did not reliably create a venv, and continued after installation failures. | Uses its own .venv interpreter, changes to its script directory, and returns nonzero on failures. Linux setup now uses the same local venv as its launcher. Actual batch execution still requires Windows. |
| Desktop requirements installed CPU, DirectML and OpenVINO ONNX Runtime distributions together; MediaPipe's protobuf range conflicted with the pin, and two OpenCV distributions shared cv2. | Exactly one platform-specific ORT provider, compatible protobuf 3.20.3, and one pinned opencv-contrib-python. Windows/Python 3.10 dependency resolution succeeds for 83 packages; provider selection regressions pass. |
| DirectML session options enabled unsupported memory-pattern optimization, causing a silent CPU fallback. | Disable memory patterns for DirectML, keep sequential execution, and remove misplaced provider options. The regression reproduces the prior fallback and now retains DirectML in the test provider. Physical GPU execution remains untested. |

## Live-first follow-up

The requested product is a browser real-time voice changer and professional
VTuber workspace, not a clip converter. Live neural controls are now primary;
recording conversion is secondary. The live path uses a dedicated ONNX worker,
AudioWorklet capture, configurable 80/160/320 ms hops, and per-chunk processing
telemetry. Capture durations are not end-to-end latency promises. Crossfading
now emits a full hop instead of shortening every chunk. Models are warmed before
the microphone starts, persistent processing overload stops the stream with an
actionable error, and stream generations
prevent late inference results from an old session playing after restart.

The default avatar is a real bundled Live2D Cubism rig; restored user assets and
explicit avatar routes take precedence. Chromium compiled the bundled Camellya
rig with five expressions. A synthetic conversion callback validated continuous
capture/scheduling and stop/restart behavior; that is not neural voice inference.
A real ONNX worker initialized and rejected a deliberately invalid graph. Valid
voice execution and GPU quality/performance remain blocked by model downloads.

## Validation

- Web: 161 tests passed; typecheck, lint and production build passed.
- Server: 124 tests passed, one runtime-backed test module skipped; the lightweight
  environment does not include PyTorch or the full voice runtime.
- Desktop: 91 tests passed and fatal Python lint passed. The dependency resolver
  succeeded for Windows/Python 3.10; that is not a Windows EXE smoke test.
- Classic client: 19 Jest tests and 9 extension tests passed; typecheck, lint and
  production build passed.
- Chromium: fake-device microphone effects start/stop; source-name selection,
  disabled conversion without input, responsive layout, and real worker
  cancellation/error reporting checked. The production bundle also rendered the
  bundled Live2D rig and initialized its neural worker/ORT runtime, which rejected
  a deliberately invalid graph correctly. Test microphone use is not a physical
  audio-device check.
- npm audit --omit=dev: no reported production dependency advisories for the
  web or root workspaces at audit time. Python dependency vulnerabilities were
  not independently scanned by an advisory service.
- Shell syntax checked for the documented launch/install scripts.

## Unresolved execution limits

1. All nine real ONNX voice checks failed during download. The Cloud network
   proxy returns HTTP 403 for Hugging Face, so no voice output, graph compatibility
   or GPU latency has been certified. Apply the already proposed Hugging Face
   network permissions and rerun web's `verify:voices` command.
2. Windows EXEs, NSIS installers, real webcams/microphones, GPU/NPU inference,
   TensorRT, Spout and virtual-camera output need the corresponding machines,
   drivers and valid model files. Their existing CI definitions were inspected;
   GitHub Actions were not triggered or observed by this audit.
3. Camera tracking also needs MediaPipe assets from storage.googleapis.com. That
   host has been added to the saved network draft; live camera tracking and
   physical device behavior were not certified by the synthetic tests.
4. Full Python server imports and runtime-backed tests were not executed in the
   lightweight environment. The existing CI runtime-import and Docker smoke jobs
   remain the checks for those paths; Docker/GPU runtime readiness is not claimed.

The checked-in web bundle includes the updated application. No production
hosting settings, model files, or GitHub releases are changed by this audit.

Repeatable browser checks (with Vite running) are `npm --prefix web run
smoke:studio` and `npm --prefix web run smoke:live`. Set STUDIO_URL to the local
server origin and CHROMIUM_PATH when needed. The live smoke explicitly uses a
synthetic converter and must not be reported as a successful voice-model test.
