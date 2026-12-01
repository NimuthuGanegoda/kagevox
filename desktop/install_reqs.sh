#!/bin/bash
set -e
cd "$(dirname "$0")"
echo "🌸 EasyVtuber: Elite & Lite Installation 🌸"

# Check for Python
if ! command -v python3 &> /dev/null
then
    echo "❌ Error: Python3 is not installed."
    exit 1
fi

# Use the same local environment as start_launcher.sh, even from an active venv.
if [ ! -x ".venv/bin/python" ]; then
    python3 -m venv .venv
fi
# shellcheck disable=SC1091
source .venv/bin/activate

# Install UV
python3 -m pip install --upgrade pip uv

# Install dependencies using UV for speed
echo "📦 Installing core dependencies..."
python3 -m uv pip install --python .venv/bin/python -r requirements/requirements.txt

# Core selects one ONNX Runtime provider. Installing OpenVINO over it silently
# replaces the same Python module, so alternate providers need a separate venv.

# PyTorch is deliberately not installed: the ONNX runtime does not need it.
# Install requirements/requirements-torch.txt only for the legacy PyTorch poser.

echo "📚 Generating placeholder character assets if missing..."
python3 backend/managers/create_vtuber_placeholders.py

echo ""
echo "🌸 Installation Complete! 🌸"
echo "💡 Activate venv first if needed: source .venv/bin/activate"
echo "💡 To start the launcher: python3 gui/launcher2.py"
echo "💡 To start directly: python3 main.py --character Houshou_Marine"
