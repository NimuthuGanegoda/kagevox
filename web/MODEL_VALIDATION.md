# Browser voice model validation

The browser catalog now uses the upstream voice identity. Tokina Shigure is not
Yae Miko, Tsukuyomi-chan is not Hinata, and the JVNV corpus speakers are not
Makima, Raiden or Gojo. Avatar selection and voice selection are independent by
default. No browser voice is described as an exact anime-character checkpoint.

The nine existing upstream ONNX candidates retain their stable IDs and source
URLs. Their names, source links and terms are available from the voice panel.
Neural weights are not bundled in this repository. Two upstream voice candidates
(`tokina_shigure.onnx` and `jvnv_f1.onnx`) plus the FP16 `contentvec-h.onnx`
encoder passed real HuggingFace download and `onnxruntime-web` execution checks
on 2026-12-03; the remaining seven candidates and perceptual quality remain in
preview status until full live hardware QA is completed.

## Real HuggingFace ONNX validation on 2026-12-03

In commit `533426bb`, the live neural voice pipeline switched its default
ContentVec encoder from FP32 `contentvec-f.onnx` (361 MB) to FP16
`contentvec-h.onnx` (181 MB / `189,425,012` bytes, opset 16, retaining
`contentvec-f.onnx` as fallback), eliminated the peak download RAM spike, and
added VCClient ONNX input schema support (`feats`/`p_len`/`sid`) to the
`web-rvc` clip engine.

The real upstream HuggingFace weights were downloaded and executed end-to-end
against `onnxruntime-web`:

- `contentvec-h.onnx` + `tokina_shigure.onnx`: finite, non-silent output
  (`len=20000`, `bad=0`, `rms=0.1432`).
- `contentvec-h.onnx` + `jvnv_f1.onnx`: finite, non-silent output
  (`len=20000`, `bad=0`, `rms=0.0356`).

On single-threaded CPU WASM (such as GitHub Pages without
`crossOriginIsolated`), live Neural ONNX automatically falls back to VAD
phrase-mode conversion after warmup benchmarking instead of stalling continuous
hops. Full 9/9 catalog verification, perceptual timbre listening checks, and
sustained real-hardware WebGPU latency benchmarks remain open.

## Earlier audit baseline on 2026-12-01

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

## Haru-122B-A10B-Preview & Haru-4B catalog verification (2026-12-10)

Five Apache-2.0 full-duplex speech checkpoints from `higurashi-ai` were added to
`web/src/studio/modelCatalog.ts` (`target: 'haru'`, category `full-duplex`):

- `Haru_122B_A10B_Preview_GGUF_IQ2` (`IQ2_S-IQ4_XS`, 2 GGUF shards + audio head + VibeVoice codec + tokenizer + config)
- `Haru_122B_A10B_Preview_GGUF_NVFP4` (`NVFP4`, 2 GGUF shards + audio head + VibeVoice codec + tokenizer + config)
- `Haru_122B_A10B_Preview_NVFP4` (Blackwell 56-shard vLLM-Omni checkpoint manifest)
- `Haru_122B_A10B_Preview` (BF16 101-shard vLLM-Omni checkpoint manifest)
- `Haru_4B` (dense 4B safetensors checkpoint + tokenizer/config)

All 5 catalog entries (18 upstream Hugging Face URLs total) passed live HTTP
200/206 reachability verification via
`node scripts/fetch_models.mjs --category full-duplex --check`. Full local
122B inference requires dedicated GPU/RAM hardware (`~14 GB VRAM + 48 GB RAM`
minimum for `IQ2_S-IQ4_XS` via `haru_llama`) and remains preview status per
upstream `higurashi-ai/Haru-122B-A10B-Preview`.
