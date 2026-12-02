# KageVox Manual QA Checklist

**Purpose:** Record hands-on verification of the fixes in PR #39. Complete one result per test, add comments/evidence, and leave blocked or unavailable tests unchecked as **Pass**.

> **Microphone privacy:** Use a test browser profile, a test page, and a disposable/local VCClient server. When the extension is enabled, it intentionally routes every microphone request on that tab—including real-microphone requests—to the configured server. Do not test this with private calls or unrelated sites.
>
> **Neural model caveat:** A successful UI or audio-graph test does not prove neural inference. Neural conversion requires a valid compatible ONNX model. If model download is blocked or no valid model is available, mark neural-inference checks **Blocked** and explain why.

---

## Test run information

| Field | Record |
| --- | --- |
| Tester |  |
| Date / time / timezone |  |
| PR / commit tested |  |
| App version or local branch |  |
| Browser and version |  |
| Operating system / version |  |
| Desktop hardware / GPU (if applicable) |  |
| VCClient server/version (if applicable) |  |
| Model name, source, and validity (if applicable) |  |
| Test profile / notes |  |

### Result key

For each test, tick exactly one result: **Pass**, **Fail**, **Blocked**, or **Not run**. Record the observed result in the comment space. Attach screenshots, console output, or server logs separately and reference them in the comments.

---

# A. Browser live audio

## A1. Live ONNX capture starts and processes audio

**Prerequisites:** Chrome/Edge on `localhost` or HTTPS; microphone permission; a valid, compatible ONNX voice model; working audio input/output.

**Steps**
1. Open the KageVox app and load the valid voice model.
2. Start live voice conversion and allow microphone access.
3. Speak continuously for at least 30 seconds, including a brief pause followed by more speech.
4. Listen to the output and observe any processing/level indicators.

**Expected:** The session starts without an AudioWorklet processor error. Audio continues after the pause; output is audible and processed when neural inference is available; there are no persistent dropouts, runaway delay, or frozen UI.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

## A2. Live controls, stop, and restart

**Steps**
1. While live conversion is active, change pitch/effect controls.
2. Confirm the audible result changes where applicable.
3. Stop the session and verify the microphone indicator/activity stops.
4. Start a new session and speak again.

**Expected:** Control changes are applied without restarting the page; stopping ends capture; restarting works without duplicate audio, stale output, or a stuck session.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

## A3. AI Server Bridge conversion and queue behavior

**Prerequisites:** Connected test VCClient server configured for the bridge; microphone permission; an audio source. Use a test server, not a production service.

**Steps**
1. Connect to the test server and enable the AI Server Bridge.
2. Speak or play a short test signal for at least 30 seconds.
3. Observe output continuity and listen for increasing delay, repeated chunks, or gaps.
4. Toggle bypass on and off while audio is active.

**Expected:** Converted output plays continuously without steadily growing latency or long stalls. Bypass passes audio directly; turning bypass off resumes conversion. The browser console has no worklet processor errors.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

## A4. AI Server Bridge recording and reconnect cleanup

**Steps**
1. With the bridge active, start recording, provide audio, then stop recording.
2. Confirm the resulting recording is available and has the expected duration/content.
3. Disconnect and reconnect the bridge; repeat a short audio check.
4. Stop the bridge and check that audio activity ceases.

**Expected:** Recording starts/stops correctly; reconnect does not leave duplicate audio paths or stale output; stopping disconnects processing cleanly.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

## A5. ScriptProcessor fallback (developer/diagnostic test)

**Note:** This is optional and intended for a local development build. Do not alter a normal user's browser or production environment to force the fallback.

**Steps**
1. In a local build, use DevTools to force the relevant `audioWorklet.addModule(...)` call to reject or throw (for example, with a temporary local test-only code change).
2. Repeat a short live capture and bridge check.
3. Revert the temporary change after the test.

**Expected:** The app falls back to ScriptProcessor and remains usable. A failure to load the worklet should not leave a half-connected graph or prevent stopping the session. Audio may be less smooth than on the worklet path.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence (include how fallback was triggered)**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

---

# B. ONNX model cache and validation

## B1. Model Hub prefetch is reused by the engine

**Prerequisites:** A valid model URL accessible in this environment.

**Steps**
1. Open DevTools → **Application** → **Cache Storage**.
2. Prefetch/download the model through Model Hub.
3. Confirm the cache named `vc-onnx-models-v3` contains the model entry.
4. Load that model in the ONNX engine and observe Network requests/cache activity.

**Expected:** Model Hub and the engine use the same cache identity. Loading after prefetch reuses the cached model rather than downloading the same model again. The model loads successfully.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence (record cache entry/request observation)**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

## B2. Invalid response is rejected and not cached

**Safety:** Use a disposable test model URL or a local test server/DevTools response override. Do not replace a real model or modify a production cache.

**Steps**
1. Make a test candidate URL return an HTML error page, JSON error body, or empty response instead of ONNX bytes.
2. Trigger model prefetch/load.
3. Inspect Cache Storage and retry after removing the test override.

**Expected:** The invalid payload is rejected with an actionable failure; it is not stored as a usable model entry. If alternate candidates are configured, the fetcher tries the next candidate. A subsequent valid response can be cached and loaded.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence (candidate URL may be redacted)**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

---

# C. Model merge protection

## C1. Occupied default merge slot is protected

**Prerequisites:** Disposable model set/server with slot 499 occupied. Back up or use throwaway data before testing merges.

**Steps**
1. Verify slot 499 contains a model and record its name.
2. Request a merge without specifying a target slot (legacy default behavior).
3. Inspect the response and confirm slot 499 afterward.

**Expected:** The merge is rejected because slot 499 is occupied. The existing model remains present and unchanged.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence (include target/source slots and response)**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

## C2. Explicit free target succeeds; invalid targets are rejected

**Steps**
1. Request a merge to a known empty, in-range target slot.
2. Verify the result appears in that slot.
3. In a disposable setup, try a target that equals one of the source slots.
4. If safe, try an out-of-range target.

**Expected:** The free target succeeds without modifying unrelated slots. A target that is a source slot and an out-of-range target are rejected; source models remain unchanged.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence (include slots and outcomes)**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

---

# D. Browser extension microphone disclosure and routing

## D1. Disclosure is visible before enabling

**Prerequisites:** Test browser profile, test page that requests audio input, and disposable/local VCClient server. Ensure you understand the privacy notice above.

**Steps**
1. Open the extension popup while the extension is disabled.
2. Locate and read the microphone-routing disclosure.
3. Confirm it explains that while enabled, microphone requests on that tab—including real-microphone requests—are captured and sent to the configured server, and that disabling restores direct mic access.

**Expected:** The disclosure is visible and understandable before enabling the feature.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

## D2. Disabled and enabled tab routing

**Steps**
1. With the extension disabled for the test tab, use the test page to request the microphone.
2. Confirm the page receives direct microphone input and the test server does not receive the extension's conversion request.
3. Enable the extension for that tab and repeat the request.
4. Check the disposable server's request/log output.
5. Disable the extension again and repeat once more.

**Expected:** Disabled: the page uses the microphone directly. Enabled: the tab's audio request is routed through the configured server. Disabled again: direct microphone access is restored. Do not use unrelated tabs or private audio for this test.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence (do not include tokens or private audio)**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

---

# E. Desktop runtime

## E1. ONNX Runtime provider and CPU fallback warning

**Prerequisites:** Desktop build and a valid model. Provider availability depends on OS, hardware, drivers, and installed runtime.

**Steps**
1. Start the app normally and record the reported active ONNX Runtime provider.
2. If a safe test machine/configuration is available, run once where a GPU provider is unavailable or fails to initialize.
3. Check the application log/console and, if deliberately enabled for a diagnostic run, test `KAGEVOX_ORT_STRICT=1`.

**Expected:** The active provider is reported. If a GPU-capable provider was requested but the session uses CPU, a clear warning states that acceleration is unavailable and performance may be slower. Strict mode raises an error instead of silently continuing on CPU. A CPU-only configuration should not produce a misleading GPU-fallback warning.

**Caution:** Do not uninstall drivers or alter a working production setup just to force this scenario. If no safe fallback test is available, mark it Blocked and rely on automated tests.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence (provider, warning, OS, and runtime build)**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

## E2. Face/pose cache shows the correct result after pose changes

**Steps**
1. Run the desktop avatar/runtime with a supported model.
2. Move through several clearly different expressions or poses.
3. Return to an earlier pose after changing expressions, then repeat the sequence.

**Expected:** Each expression/pose renders correctly, including when revisiting a prior pose. No stale face, expression, or frame from another pose is displayed.

**Result:** ☐ Pass  ☐ Fail  ☐ Blocked  ☐ Not run

**Comments / evidence (model/runtime and pose sequence)**

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

---

# F. Overall result and follow-up

## Summary

- Tests passed: ______ / ______ run
- Tests failed: ______
- Tests blocked: ______
- Tests not run: ______

**Overall assessment:** ☐ Accept  ☐ Accept with documented limitations  ☐ Do not accept yet

### Failures, bugs, or follow-up work

| Test ID | Issue / observation | Severity | Screenshot/log reference | Owner / next action |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

### General comments

______________________________________________________________________________

______________________________________________________________________________

______________________________________________________________________________

### Tester sign-off

Name: ______________________________  Date: ______________________________
