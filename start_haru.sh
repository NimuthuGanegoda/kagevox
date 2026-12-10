#!/usr/bin/env bash
# Launch open-source Haru (https://github.com/higurashi-ai/Haru, Apache-2.0)
# locally for KageVox full-duplex 7.5 Hz spoken dialogue & zero-shot voice cloning.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
HARU_DIR="${KAGEVOX_HARU_DIR:-$ROOT_DIR/haru}"
MODEL="${KAGEVOX_HARU_MODEL:-haru-122b-gguf-iq2}"
HOST="${KAGEVOX_HARU_HOST:-127.0.0.1}"
PORT="${KAGEVOX_HARU_PORT:-8998}"
VLLM_URL="${KAGEVOX_HARU_VLLM_URL:-http://127.0.0.1:8000}"

usage() {
  cat <<'EOF'
KageVox Haru Full-Duplex Launcher (Apache-2.0)

Usage:
  ./start_haru.sh [--model <preset>] [--host <ip>] [--port <port>] [--vllm-url <url>]

Presets:
  haru-122b-gguf-iq2     Haru-122B-A10B-Preview GGUF IQ2_S-IQ4_XS (~14 GB CUDA VRAM + 48 GB RAM) [default]
  haru-122b-gguf-nvfp4   Haru-122B-A10B-Preview GGUF NVFP4 (~20 GB CUDA VRAM RTX 4090 + 64 GB RAM)
  haru-122b-nvfp4        Haru-122B-A10B-Preview NVFP4 via vLLM-Omni (1x Blackwell GPU)
  haru-122b-bf16         Haru-122B-A10B-Preview BF16 via vLLM-Omni (~250 GB GPU VRAM / multi-GPU)
  haru-4b                Haru-4B dense checkpoint (~12 GB NVIDIA GPU)
EOF
}

while [ "$#" -gt 0 ]; do
  case "$1" in
    --model)
      MODEL="${2:?missing value for --model}"
      shift 2
      ;;
    --host)
      HOST="${2:?missing value for --host}"
      shift 2
      ;;
    --port)
      PORT="${2:?missing value for --port}"
      shift 2
      ;;
    --vllm-url)
      VLLM_URL="${2:?missing value for --vllm-url}"
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "[KageVox] Unknown option: $1" >&2
      usage >&2
      exit 2
      ;;
  esac
done

if [ ! -d "$HARU_DIR/.git" ]; then
  echo "[KageVox] Cloning open-source higurashi-ai/Haru (Apache-2.0) into $HARU_DIR ..."
  git clone --depth 1 https://github.com/higurashi-ai/Haru.git "$HARU_DIR"
fi

cd "$HARU_DIR"

if [ ! -d ".venv" ]; then
  echo "[KageVox] Creating Python virtual environment for Haru..."
  python3 -m venv .venv
fi

# shellcheck disable=SC1091
source .venv/bin/activate

if ! python -c "import haru, aiortc" >/dev/null 2>&1; then
  echo "[KageVox] Installing haru[webrtc] dependencies..."
  pip install --upgrade pip
  pip install -e "./haru[webrtc]"
fi

case "$MODEL" in
  haru-122b-gguf-iq2|haru-122b-gguf-nvfp4)
    if ! python -c "import haru_llama" >/dev/null 2>&1; then
      echo "[KageVox] Installing haru_llama (llama.cpp MoE host-RAM offload)..."
      pip install -e ./haru_llama
      python -m haru_llama.build
    fi
    if [ "$MODEL" = "haru-122b-gguf-iq2" ]; then
      echo "[KageVox] Starting Haru-122B-A10B-Preview (GGUF IQ2_S-IQ4_XS) on http://$HOST:$PORT ..."
      exec haru-llama-server --quant IQ2_S-IQ4_XS --host "$HOST" --port "$PORT"
    else
      echo "[KageVox] Starting Haru-122B-A10B-Preview (GGUF NVFP4) on http://$HOST:$PORT ..."
      exec haru-llama-server --quant NVFP4 --host "$HOST" --port "$PORT"
    fi
    ;;

  haru-122b-nvfp4|haru-122b-bf16)
    if ! python -c "import haru_vllm" >/dev/null 2>&1; then
      echo "[KageVox] Installing haru_vllm plugin..."
      pip install -e ./haru_vllm
    fi
    if [ "$MODEL" = "haru-122b-nvfp4" ]; then
      echo "[KageVox] Ensure vLLM-Omni is running on $VLLM_URL:"
      echo "  vllm serve higurashi-ai/Haru-122B-A10B-Preview-NVFP4 --omni --deploy-config \"\$(python -m haru_vllm.deploy haru_122b_nvfp4)\""
    else
      echo "[KageVox] Ensure vLLM-Omni is serving higurashi-ai/Haru-122B-A10B-Preview on $VLLM_URL"
    fi
    echo "[KageVox] Starting Haru web/WebRTC gateway on http://$HOST:$PORT (vLLM -> $VLLM_URL) ..."
    exec python -m haru.server --backend vllm --vllm-url "$VLLM_URL" --host "$HOST" --port "$PORT"
    ;;

  haru-4b)
    echo "[KageVox] Starting Haru-4B full-duplex server on http://$HOST:$PORT ..."
    exec python -m haru.server --hf-repo higurashi-ai/Haru-4B --host "$HOST" --port "$PORT"
    ;;

  *)
    echo "[KageVox] Unsupported Haru preset: $MODEL" >&2
    usage >&2
    exit 2
    ;;
esac
