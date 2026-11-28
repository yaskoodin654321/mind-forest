@echo off
setlocal
chcp 65001 >nul
set PYTHONUTF8=1
pushd "%~dp0backend"
if errorlevel 1 (
  echo [ERROR] Cannot open the backend folder.
  pause
  exit /b 1
)
where python >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Python was not found. Install Python 3.12 and add it to PATH.
  pause
  exit /b 1
)
python -c "import fastapi, uvicorn, pydantic" >nul 2>nul
if errorlevel 1 (
  echo [1/2] Installing Python dependencies...
  python -m pip install -r requirements.txt
  if errorlevel 1 (
    echo [ERROR] pip install failed. Check your network and Python installation.
    popd
    pause
    exit /b 1
  )
) else (
  echo [1/2] Python dependencies already installed.
)
echo [2/2] Starting Mind Forest at http://localhost:8000 ...
echo Press Ctrl+C to stop the server.
python app.py
popd
pause
