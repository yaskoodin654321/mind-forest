#!/usr/bin/env bash
# 本地 / ECS 啟動腳本
set -e
export PYTHONUTF8=1
cd "$(dirname "$0")/backend"
if ! python3 -c "import fastapi, uvicorn, pydantic" >/dev/null 2>&1; then
  python3 -m pip install -r requirements.txt
fi
exec python3 -m uvicorn app:app --host 0.0.0.0 --port "${PORT:-8000}"
