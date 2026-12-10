# KageVox

An avatar studio with microphone effects and experimental browser voice conversion.
Choose an illustrated, Live2D, VRM, or procedural avatar; adjust your microphone
sound; and record or capture the stage. The website does not require a personal
server for live DSP effects or browser model inference.

[Web Studio](https://nimuthuganegoda.github.io/kagevox/) ·
[Developer guide](README_dev.md) · [Desktop guide](desktop/README.md) ·
[Audit findings](AUDIT.md)

## Web workflows

- **Live voice** starts on instant zero-download AudioWorklet microphone effects
  by default, with an opt-in experimental **Neural ONNX** mode on the visitor's
  GPU through WebGPU (with automatic CPU WASM phrase-mode fallback). Neural
  models run in a dedicated worker with a live download/warmup progress bar,
  half-size FP16 `contentvec-h.onnx` (181 MB) default, processing time, and
  overload reporting. Actual model quality and end-to-end latency are not yet
  certified.
- **Recording tools** uses Web RVC (automatic WebGPU/CPU, including VCClient
  `feats`/`p_len`/`sid` ONNX schema support across catalog voices) or RVC Web
  Runtime (published CPU engine) to convert a recording. First-use model
  downloads are large; these clip tools are distinct from the live microphone
  path.
- **Avatar stage** starts with a real bundled Live2D Cubism rig and expressions.
  Imported Live2D/VRM models and illustration previews are also available.
- **Advanced voice tools** contains native server integration, self-hosted
  Fish Speech zero-shot cloning, **Haru-122B-A10B-Preview** (and **Haru-4B**)
  full-duplex 7.5 Hz WebRTC spoken dialogue with live avatar lip-sync, and
  detailed tuning. Desktop and full-duplex integrations require their own local
  runtimes, model files, and hardware.

Voice models and avatars are independent by default. Tokina Shigure,
Tsukuyomi-chan, Kikoto, Amitaro, and JVNV are source voice identities; they are
not checkpoints trained on Yae Miko, Hinata, Makima, or the other avatar artwork.

**Model status:** two of the nine upstream ONNX candidates
(`tokina_shigure.onnx` and `jvnv_f1.onnx`) plus FP16 `contentvec-h.onnx` passed
real HuggingFace download and `onnxruntime-web` inference verification on
2026-12-03 (`533426bb`), producing finite non-silent output. The remaining seven
candidates, perceptual timbre quality, and sustained WebGPU latency are still
unverified preview status. See [model validation](web/MODEL_VALIDATION.md) for
the validation record, real-browser reproduction command, and remaining
limitations. Individual model and character terms still apply.

## Models and dependencies

The model hub lists upstream assets and source terms. Models are downloaded
separately, not bundled in this repository. The fetch CLI uses the same catalog:

```bash
node scripts/fetch_models.mjs --list
node scripts/fetch_models.mjs --kind voice --target browser --check
node scripts/fetch_models.mjs --category full-duplex --check
```

### Haru-122B-A10B-Preview (Full-Duplex 7.5 Hz Spoken Dialogue)

KageVox includes catalog metadata, a loopback-safe FastAPI signaling proxy
(`/api/haru/*`), a WebRTC full-duplex browser client (with live 24 kHz avatar
lip-sync and DataChannel transcript/emotion streaming), and local launchers for
[`higurashi-ai/Haru-122B-A10B-Preview`](https://huggingface.co/higurashi-ai/Haru-122B-A10B-Preview)
(Apache-2.0, continually pretrained from `Qwen3.5-122B-A10B`, 122B total / 10B
active parameters) and [`higurashi-ai/Haru-4B`](https://huggingface.co/higurashi-ai/Haru-4B):

| Preset (`./start_haru.sh --model ...`) | Checkpoint | Local Hardware |
| :--- | :--- | :--- |
| `haru-122b-gguf-iq2` *(default)* | `Haru-122B-A10B-Preview-GGUF` (`IQ2_S-IQ4_XS`) via `haru_llama` | ~14 GB CUDA VRAM + 48 GB RAM |
| `haru-122b-gguf-nvfp4` | `Haru-122B-A10B-Preview-GGUF` (`NVFP4`) via `haru_llama` | ~20 GB CUDA VRAM (RTX 4090) + 64 GB RAM |
| `haru-122b-nvfp4` | `Haru-122B-A10B-Preview-NVFP4` via `vLLM-Omni` | 1× Blackwell GPU (RTX PRO 6000 / B200 / B300 / DGX Spark) |
| `haru-122b-bf16` | `Haru-122B-A10B-Preview` (BF16) via `vLLM-Omni` | ~250 GB GPU VRAM (B300 or multi-GPU TP) |
| `haru-4b` | `Haru-4B` dense via `haru` / `haru_mlx` | ~12 GB NVIDIA GPU or Apple Silicon |

```bash
# Start local Haru-122B-A10B-Preview full-duplex server on http://127.0.0.1:8998
./start_haru.sh --model haru-122b-gguf-iq2
```

Then open **Model Hub → Voice Models → Full-Duplex Speech (Haru-122B)** (or
**Voice Studio → Advanced voice tools → Neural TTS & Haru-122B Full-Duplex**),
pick any 3 s+ voice reference clip, customize the character card, and click
**Start Full-Duplex Call**. Haru checkpoints are Apache-2.0 research previews
downloaded locally by `start_haru.sh` / `scripts/fetch_models.mjs`, never
bundled in this repository.

The native Python server and EasyVtuber desktop renderer remain optional for the
web demo. They need their own environments and do not gain WebGPU support from
the website. For setup, use the developer and desktop guides linked above.

## Repository Layout

| Directory / File | Role |
| :--- | :--- |
| `web/` -> `docs/` | Unified **KageVox Web Studio** (React 19, Vite 8, TypeScript, Three.js/`three-vrm`, MediaPipe, `onnxruntime-web`, AudioWorklet DSP) built into `docs/` for GitHub Pages and `/studio/` |
| `server/` | **KageVox AI Voice Server** Python FastAPI + Socket.IO AI voice server (`MMVCServerSIO.py`, RVC v2/SVC/MMVC/DDSP-SVC/Beatrice, Soundboard, Presets, ONNX exporter) |
| `desktop/` | **KageVox Desktop** Python backend, wxPython Studio Launcher (`desktop/gui/launcher2.py`), `ezvtuber-rt` TensorRT/ONNX runtime, anime portrait pack, and MJPEG receiver (`desktop/index.html`) |
| `client/` | Classic KageVox AI Voice Client React/Webpack frontend (served at `/` on the local voice server) |
| `extension/` | Chrome unpacked virtual microphone extension (`VCClient Virtual Mic`) |
| `start_kagevox.sh` / `start_kagevox.bat` | **Unified KageVox Launchers** (`--both`, `--voice`, `--vtuber`, `--vtuber-web`) |
| `start_haru.sh` / `start_haru.bat` | **Haru-122B-A10B-Preview / Haru-4B Full-Duplex Launchers** (`haru_llama` GGUF, `haru_vllm`, `haru[webrtc]`) |
| `start_fish_speech.sh` / `start_fish_speech.bat` | Self-hosted Fish Speech zero-shot local voice cloning launchers |
| `start_local.sh` / `start_local.bat` / `install_windows.bat` | Voice server launchers & Windows zero-Python bootstrapper |
| `setup_virtual_mic_linux.sh` / `setup_virtual_mic_windows.ps1` | One-command Linux PipeWire/PulseAudio & Windows VB-Cable virtual mic setup |
| `scripts/fetch_models.mjs` / `models/` | Catalog-driven CLI downloader for VRM avatars + voice models (writes to git-ignored `models/`) |
| `KageVox.spec` / `installer/KageVox.nsi` | PyInstaller Windows EXE & Nullsoft NSIS installer specs (`KageVoxSetup.exe` / `KageVox.exe` + `LICENSE-NULLSOFT`) |

---

## Quickstart

### Option 1 — Instant Browser Studio (Zero Install)
Open **[https://nimuthuganegoda.github.io/kagevox/](https://nimuthuganegoda.github.io/kagevox/)**:
- Face tracking (`MediaPipe`), 3D VRM / Studio 2D / PNGTuber rendering, live AudioWorklet DSP voice changing, and client-side Neural ONNX RVC all run **100% locally in your browser**.

### Option 2 — Unified Local Desktop + GPU AI Suite

#### Linux / macOS
```bash
# 1. KageVox AI Voice Server environment (Python 3.10+ recommended)
python3 -m venv venv
source venv/bin/activate
pip install -r server/requirements.txt

# 2. (Optional) EasyVtuber Desktop THA4/ONNX backend
(cd desktop && bash install_reqs.sh)

# 3. Launch unified KageVox Studio (Voice Server :18888 + /studio/ + Desktop VTuber :8000)
bash start_kagevox.sh
```
Open **`http://127.0.0.1:18888/studio/`** for the unified KageVox Web Studio (same-origin local AI server access!), or **`http://127.0.0.1:18888/`** for the classic VC Client UI.

Launcher modes:
- `bash start_kagevox.sh --both` — Start Voice Server + EasyVtuber Desktop Web Output (default)
- `bash start_kagevox.sh --voice` — Start only the KageVox AI Server
- `bash start_kagevox.sh --vtuber` — Launch KageVox Desktop wxPython GUI
- `bash start_kagevox.sh --vtuber-web` — Start only KageVox Desktop MJPEG feed (`:8000`)

#### Windows
- **Zero-Python Install:** Run `install_windows.bat` (auto-installs Python 3.10 + `venv`), optionally run `desktop\install_reqs.bat`, then run **`start_kagevox.bat`**.
- **Prebuilt Releases (Nullsoft NSIS):** Download `KageVoxSetup.exe` / `KageVox.exe` (bundles Python + PyTorch/DirectML/CUDA RVC v2 + `/studio/` UI + `LICENSE-NULLSOFT.txt`) from [GitHub Releases](https://github.com/NimuthuGanegoda/kagevox/releases) (`v2.3.0-beta.2` includes the Windows x64 installer and standalone EXE with SHA-256 checksums; the optional `KageVoxVtuberClient.exe` desktop companion is not yet bundled in `v2.3.0-beta.2`).

### Option 3 — Developing the Unified Web Studio
```bash
cd web
npm install
npm run dev          # Hot-reload dev server
npm run typecheck    # Strict TypeScript checks
npm run lint         # ESLint
npm test             # Vitest (195 unit tests across VTuber + Voice + Haru + Personas + QA)
npm run build        # Rebuilds production bundle into ../docs/
```

---

## Using KageVox with OBS Studio & Discord

### Video (VTuber Avatar -> OBS / Discord)
1. **OBS Pop-Out (Recommended):** Pick `Chroma Green` or `Chroma Blue` in the **Stage** tab, click **Pop-Out**, and add an OBS **Window Capture** targeting `KageVox — OBS Stage` with a Chroma Key filter.
2. **OBS Browser Source:** Open **OBS Guide** in the header to copy a clean URL such as `?clean=1&bg=transparent&avatar=yae-miko`.
3. **Discord / Zoom:** Click **Start Virtual Camera** in OBS Studio (or use EasyVtuber Desktop's `--output_virtual_cam` / Spout2 output).

### Audio (Converted Voice -> Discord / Games / OBS)
- **Browser apps (Discord Web, Google Meet) — no driver needed:** Load `extension/` via `chrome://extensions` ("Load unpacked"), start the local server, enable the extension on the tab, and pick **VCClient Virtual Mic**.
- **Windows desktop apps (Discord, OBS, games):** Run `setup_virtual_mic_windows.ps1` (Admin) to install [VB-Cable](https://vb-audio.com/Cable/), set VC output to **CABLE Input**, and pick **CABLE Output** as your microphone.
- **Linux (PipeWire / PulseAudio):** Run `bash setup_virtual_mic_linux.sh` (add `--autostart` for systemd persistence) to create `KageVoxMic` (`KageVoxMic.monitor`).

---

## Low-Spec / Older Hardware Preset (Local AI Voice Server)

| Setting | Value | Why |
| :--- | :--- | :--- |
| CHUNK | `192–256` | Lower latency; raise if crackling occurs |
| EXTRA | `2048` | Halves per-chunk compute vs 4096 |
| F0 Det. | `rmvpe_onnx` or `fcpe` | Fastest accurate pitch extractors |
| GPU | Your GPU if listed, else `-1` (CPU) | DirectML covers AMD/Intel/NVIDIA on Windows; CUDA used automatically on NVIDIA |
| SilenceFront | `on` | Skips compute on lookahead silence |
| Model | ONNX (use `Export -> Browser .onnx` or upload `.onnx`) | Faster on CPU & DirectML and runnable directly in-browser |

---

## Docker & Legacy Server Notes

- To run the voice server in Docker, see [docker_vcclient/README_en.md](docker_vcclient/README_en.md) and [README_dev.md](README_dev.md).
- Supported local AI Voice Conversion engines: [RVC](https://github.com/liujing04/Retrieval-based-Voice-Conversion-WebUI), [MMVC](https://github.com/isletennos/MMVC_Trainer), [so-vits-svc](https://github.com/svc-develop-team/so-vits-svc), [DDSP-SVC](https://github.com/yxlllc/DDSP-SVC), and [Beatrice](https://prj-beatrice.com/) (non-MIT; see `server/voice_changer/Beatrice/`).
- Local server conveniences: `GET /api/health` public health probe, `/studio/` unified KageVox Web Studio mount, `/` classic VC Client UI, Soundboard upload/play/stop, local OS TTS, and saved server presets.

---

## Acknowledgments

KageVox stands on the shoulders of two remarkable open-source ecosystems:

- **Voice Changer & Full-Duplex Speech Ecosystem:**
  - [higurashi-ai/Haru](https://github.com/higurashi-ai/Haru) (`Haru-122B-A10B-Preview` & `Haru-4B`, Apache-2.0) — Full-duplex 7.5 Hz spoken dialogue and zero-shot voice cloning
  - [w-okada/voice-changer (VC Client)](https://github.com/w-okada/voice-changer) — Real-time AI Voice Conversion foundation
  - [Tsukuyomi-chan Corpus (CV. Yumesaki Rei)](https://tyc.rei-yumesaki.net/material/corpus/) (`Copyright. Rei Yumesaki`)
  - [Amitaro's Onsozai kobo](https://amitaro.net/)
  - [Replica doll (Kikoto Mahiro / Kikoto Kurage)](https://kikyohiroto1227.wixsite.com/kikoto-utau)
  - Community RVC v2 anime model creators (`Kuma6`, `Tsuinzues`, `Tre2003`, `gorogorogorochan`, `Kamsaka`, `liilliliiiliil`, `mikasa3939`)
- **EasyVtuber Ecosystem:**
  - [EasyVtuber](https://github.com/NimuthuGanegoda/EasyVtuber) — Unified Web + Desktop VTuber Studio
  - [Pramook Khungurn — Talking Head Anime 3/4](https://github.com/pkhungurn/talking-head-anime-4-demo)
  - [zpeng11/ezvtuber-rt](https://github.com/zpeng11/ezvtuber-rt) — TensorRT / ONNX VTuber inference runtime
  - [GunwooHan](https://github.com/GunwooHan) — Desktop launcher architecture
  - [Google MediaPipe FaceLandmarker](https://github.com/google-ai-edge/mediapipe), [Pixiv `@pixiv/three-vrm`](https://github.com/pixiv/three-vrm), and [Kalidokit](https://github.com/yeemachine/kalidokit)

## Terms of Use

In accordance with the Tsukuyomi-chan Corpus Terms of Use, converted voices from Tsukuyomi-chan must not be used for criticizing/attacking individuals, advocating/opposing specific political positions/religions/ideologies, unzoned strongly stimulating expressions, or publicly redistributing secondary voice materials. See also the terms of use for [Amitaro's koe-sozai kobo](https://amitaro.net/voice/faq/#index_id6) and [Replica doll (Kikoto Mahiro)](https://kikyohiroto1227.wixsite.com/kikoto-utau/ter%EF%BD%8Ds-of-service).

## Disclaimer

We are not liable for any direct, indirect, consequential, incidental, or special damages arising out of or in any way connected with the use or inability to use this software.
