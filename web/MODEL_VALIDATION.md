# Browser voice model validation

The browser catalog now uses the upstream voice identity. Tokina Shigure is not
Yae Miko, Tsukuyomi-chan is not Hinata, and the JVNV corpus speakers are not
Makima, Raiden or Gojo. Avatar selection and voice selection are independent by
default. No browser voice is described as an exact anime-character checkpoint.

The nine existing upstream ONNX candidates retain their stable IDs and source
URLs. Their names, source links and terms are available from the voice panel.
They are marked as previews, not working/verified models. No replacement model
weights have been bundled or downloaded successfully in this environment.

## Actual validation on 2026-12-01

The browser smoke test attempted all nine candidates. Every attempt failed while
fetching weights, before inference. A direct request to huggingface.co was denied
by the Cloud network proxy with HTTP 403. These are **unverified models**, not
nine successful conversion tests and not proven defective graphs.

The UI, fake-device live microphone effects, model selection, and responsive
layouts were checked separately in Chromium. Unit tests cover model-download
error pages, empty responses, network errors, and multipart cache keys. Those
checks do not establish neural model compatibility or audible quality.

## Reproduce the real-model smoke test

Start the Vite server from `web/`, then run:

```bash
npm run verify:voices -- --all --url http://127.0.0.1:5173
# Or test one model:
npm run verify:voices -- --id Tsukuyomi-chan_o --url http://127.0.0.1:5173
```

Use `CHROMIUM_PATH` if Chromium is not at `/usr/bin/chromium`. The test uses an
existing short speech fixture, the actual Web RVC worker, downloaded weights,
and real WAV decoding. A passing result requires finite, non-silent output of
at least 100 ms. It records the voice model's SHA-256, byte size, output duration,
RMS and progress stages in `/tmp/kagevox-voice-verification.json`. A failed fetch
or conversion exits nonzero. This is an execution smoke test; listening and
comparing timbre are still needed for quality assessment.

Cloud verification needs outbound HTTPS access to huggingface.co and its file
hosts (*.huggingface.co and *.hf.co). The required domains are already proposed
in the environment settings draft. Saving a draft alone does not apply network
access to the running machine.
