# -*- coding: utf-8 -*-
"""PythonAnywhere WSGI 入口。

PythonAnywhere 的 Web App 只支援 WSGI，不能直接跑 uvicorn。
在 PA 的 Web 設定把 WSGI file 指向本檔即可：

    /home/USERNAME/mind-forest/backend/wsgi.py

本機仍使用 `uvicorn app:app`；此檔不影響本機開發。
"""
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
if str(BASE_DIR) not in sys.path:
    sys.path.insert(0, str(BASE_DIR))

from a2wsgi import ASGIMiddleware  # noqa: E402
from app import app as asgi_app  # noqa: E402

application = ASGIMiddleware(asgi_app)
