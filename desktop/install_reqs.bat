@echo off
setlocal
cd /d "%~dp0"

python --version >nul 2>&1
if errorlevel 1 (
    echo Python is not installed or is not in PATH. Install Python 3.10 first.
    exit /b 1
)

rem Always use the same local environment that start_launcher.bat selects.
if not exist ".venv\Scripts\python.exe" (
    python -m venv .venv
    if errorlevel 1 goto failed
)
set "DESKTOP_PYTHON=.venv\Scripts\python.exe"
"%DESKTOP_PYTHON%" -m pip install --upgrade pip uv
if errorlevel 1 goto failed
"%DESKTOP_PYTHON%" -m uv pip install --python "%DESKTOP_PYTHON%" -r requirements\requirements-core.txt -r requirements\requirements-windows-optional.txt
if errorlevel 1 goto failed
"%DESKTOP_PYTHON%" backend\managers\create_vtuber_placeholders.py
if errorlevel 1 goto failed

echo.
echo Installation complete. Run start_launcher.bat to use the prepared environment.
echo Optional TensorRT setup: see desktop\README.md.
exit /b 0

:failed
echo Installation failed. Resolve the error above and rerun install_reqs.bat.
exit /b 1
