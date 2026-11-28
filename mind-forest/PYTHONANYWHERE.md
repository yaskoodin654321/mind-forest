# PythonAnywhere 上線手冊（免費帳號）

本專案後端是 ASGI（FastAPI），PythonAnywhere 的 Web App 只支援 WSGI，因此用 `a2wsgi` 轉接。入口檔已準備好：`backend/wsgi.py`。

## 0. 先確認兩個免費帳號限制

| 目標 | 免費 PA 是否可行 | 說明 |
|---|---|---|
| 跑 FastAPI | 可以 | 用 `a2wsgi` + `wsgi.py` |
| Firebase Auth / Firestore | 可以 | `*.googleapis.com`、`*.firebaseapp.com` 在允許清單；Firestore 請用 HTTPS REST，不要用 gRPC |
| 直連華為雲 MaaS | **不行** | `api-ap-southeast-1.modelarts-maas.com` 不在免費白名單 |
| 經 Cloudflare Worker 連 MaaS | 可以 | `*.workers.dev` 在允許清單 |

所以免費 PA 的 AI 路線是：

```
PA (FastAPI) → https://<worker>.workers.dev/v2/chat/completions → 華為雲 MaaS
```

Worker 程式在 `cloudflare/ai-proxy.js`。若不接受代理，就只能升級 PA 付費方案或向 PA 申請加入網域白名單（不保證通過）。

## 1. 上傳程式

在 PA 的 Bash console：

```bash
cd ~
git clone <你的 repo> mind-forest
# 或上傳 zip 後 unzip
cd mind-forest
mkdir -p data secrets
```

## 2. 建立虛擬環境並安裝依賴

```bash
cd ~/mind-forest
mkvirtualenv --python=/usr/bin/python3.10 mf-env
pip install -r backend/requirements.txt
```

若 `python3.10` 不存在，先 `ls /usr/bin/python3*` 選一個 3.10 以上的版本。

## 3. 設定環境變數

把 `backend/.env.example` 複製成 `mind-forest/.env`，至少填：

```env
MAAS_API_BASE=https://<你的-worker>.workers.dev/v2
MAAS_API_KEY=<Worker 的 PROXY_TOKEN>
AI_PROXY_TOKEN=<同一個 PROXY_TOKEN>
MAAS_MODEL=deepseek-v4.1-flash-1017
AI_PROVIDER=huawei-maas
DB_PATH=/home/<你的PA用戶名>/mind-forest/data/mindforest.db
SEED_DEMO=0
COUNSELOR_CODE=<強隨機字串>
LLM_TIMEOUT=60
```

真實的華為雲 API Key **只放在 Cloudflare Worker 的 `MAAS_API_KEY` 加密變數**，不要放進 PA 的 `.env`。這樣即使 PA 環境外洩，模型金鑰仍不在裡面。

## 4. 設定 Web App

PA 控制台 → Web → Add a new web app：

- 選 **Manual configuration**，Python 版本選 3.10 以上。
- Source code：`/home/<用戶名>/mind-forest`
- Working directory：`/home/<用戶名>/mind-forest`
- Virtualenv：`/home/<用戶名>/.virtualenvs/mf-env`

把 WSGI configuration file 的內容改成：

```python
import sys
sys.path.insert(0, "/home/<用戶名>/mind-forest/backend")
from wsgi import application
```

Reload 後開 `https://<用戶名>.pythonanywhere.com/`。

## 5. 建資料庫

第一次請求會自動 `init_db()`。若出現權限錯誤：

```bash
cd ~/mind-forest
python - <<'PY'
import sqlite3
conn = sqlite3.connect("data/mindforest.db")
conn.execute("PRAGMA journal_mode=WAL")
conn.close()
PY
chmod 600 data/mindforest.db
```

## 6. 驗證

1. `/api/health` 應回 `engine: huawei-maas`、`keyConfigured: true`。
2. 用輔導員帳號登入後打 `POST /api/ai/selftest`；回 200 才代表真的呼叫到模型。
3. 學生走一輪 CBT，確認 step 1→2→3，且切斷 Worker（把 Worker 變數改錯）後 API 回 502、前端不再出現假回覆。

## 7. 常見錯誤

| 症狀 | 原因 | 處理 |
|---|---|---|
| `502 AI 引擎回應異常（HTTP 401）` | 華為 Key 無效／過期／不是中國-香港 | 到 MaaS 控制台重建 API Key，更新 Worker secret |
| `502 ... HTTP 403` | Worker 的 PROXY_TOKEN 與 PA 不一致 | 兩邊填同一個值 |
| `502 ... HTTP 404` | `MAAS_API_BASE` 少了 `/v2` 或 Worker 路徑錯 | 改成 `https://xxx.workers.dev/v2` |
| 頁面 500 / `a2wsgi` 找不到 | 依賴沒裝進 virtualenv | 在 PA 的 virtualenv 重新 `pip install -r` |
| 資料庫 locked | 多個 worker 同時寫 SQLite | PA 免費只有單一 worker，通常不會；避免長時間交易 |

## 8. 上線前必做

- `SEED_DEMO=0`，並用全新資料庫（或清掉 `acct-demo-*` / `seed-*`）。
- `COUNSELOR_CODE` 改強隨機，不要用 `COUNSELOR2026`。
- 確認 `.env`、`*.db`、Firebase service account 都沒有進 Git。
- 在 PA 開啟 HTTPS（預設已提供）。
- 定期備份 `data/mindforest.db`；若之後切到 Firestore，SQLite 只當快取。
