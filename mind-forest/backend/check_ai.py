# -*- coding: utf-8 -*-
"""最小 AI 連線檢查：python check_ai.py

只印出狀態與 HTTP 代碼，不印 Key、不印模型完整回覆。
"""
import sys

from fastapi import HTTPException

import app


def main() -> int:
    if not app.API_KEY:
        print("FAIL: 未設定 MAAS_API_KEY")
        return 1
    print(f"engine={app.AI_PROVIDER} model={app.MODEL}")
    print(f"base={app.API_BASE}")
    try:
        raw = app.llm_chat(
            [{"role": "user", "content": '只回覆 JSON：{"ok":true}'}],
            temperature=0,
            max_tokens=20,
        )
    except HTTPException as exc:
        print(f"FAIL: HTTP {exc.status_code} — {exc.detail}")
        return 1
    except Exception as exc:  # noqa: BLE001
        print(f"FAIL: {type(exc).__name__} — {str(exc)[:200]}")
        return 1
    print(f"OK: 收到 {len(raw)} 字元")
    return 0


if __name__ == "__main__":
    sys.exit(main())
