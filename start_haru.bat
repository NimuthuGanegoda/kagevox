@echo off
REM Launch open-source Haru (https://github.com/higurashi-ai/Haru, Apache-2.0)
REM locally for KageVox full-duplex 7.5 Hz spoken dialogue & zero-shot voice cloning.
setlocal enabledelayedexpansion

set "ROOT_DIR=%~dp0"
set "HARU_DIR=%ROOT_DIR%haru"
set "MODEL=haru-122b-gguf-iq2"
set "HOST=127.0.0.1"
set "PORT=8998"

if not "%~1"=="" set "MODEL=%~1"
if /I "%MODEL%"=="--model" if not "%~2"=="" set "MODEL=%~2"

if not exist "%HARU_DIR%\.git" (
  echo [KageVox] Cloning open-source higurashi-ai/Haru ^(Apache-2.0^) into "%HARU_DIR%"...
  git clone --depth 1 https://github.com/higurashi-ai/Haru.git "%HARU_DIR%"
  if errorlevel 1 exit /b 1
)

cd /d "%HARU_DIR%"

if not exist ".venv\Scripts\python.exe" (
  echo [KageVox] Creating Python virtual environment for Haru...
  python -m venv .venv
  if errorlevel 1 exit /b 1
)

call ".venv\Scripts\activate.bat"

python -c "import haru, aiortc" >nul 2>&1
if errorlevel 1 (
  echo [KageVox] Installing haru[webrtc] dependencies...
  pip install --upgrade pip
  pip install -e "./haru[webrtc]"
)

if /I "%MODEL%"=="haru-4b" (
  echo [KageVox] Starting Haru-4B full-duplex server on http://%HOST%:%PORT% ...
  python -m haru.server --hf-repo higurashi-ai/Haru-4B --host "%HOST%" --port "%PORT%"
  goto :eof
)

if /I "%MODEL%"=="haru-122b-gguf-nvfp4" (
  python -c "import haru_llama" >nul 2>&1
  if errorlevel 1 (
    pip install -e ./haru_llama
    python -m haru_llama.build
  )
  echo [KageVox] Starting Haru-122B-A10B-Preview ^(GGUF NVFP4^) on http://%HOST%:%PORT% ...
  haru-llama-server --quant NVFP4 --host "%HOST%" --port "%PORT%"
  goto :eof
)

if /I "%MODEL%"=="haru-122b-gguf-iq2" (
  python -c "import haru_llama" >nul 2>&1
  if errorlevel 1 (
    pip install -e ./haru_llama
    python -m haru_llama.build
  )
  echo [KageVox] Starting Haru-122B-A10B-Preview ^(GGUF IQ2_S-IQ4_XS^) on http://%HOST%:%PORT% ...
  haru-llama-server --quant IQ2_S-IQ4_XS --host "%HOST%" --port "%PORT%"
  goto :eof
)

echo [KageVox] For vLLM-Omni ^(haru-122b-nvfp4 / haru-122b-bf16^), run ./start_haru.sh inside Linux or WSL2.
echo [KageVox] Supported Windows presets: haru-122b-gguf-iq2, haru-122b-gguf-nvfp4, haru-4b
endlocal
