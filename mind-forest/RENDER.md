# GitHub + Render 部署手冊（免費方案）

Render 直接支援 ASGI，所以不需要 PythonAnywhere 的 WSGI 轉接，也不受 PA 的出站白名單限制；華為雲 MaaS 可以直連。

## 0. 先知道免費方案的三個限制

| 限制 | 影響 | 對策 |
|---|---|---|
| 免費 Web Service 15 分鐘無流量會休眠 | 下次開啟冷啟動約 30–60 秒 | 比賽演示前先開一次 `/api/health` 喚醒 |
| 免費方案磁碟是**暫存**的 | 重新部署/重啟後 SQLite 的卡片、信件消失 | 正式資料必須接 Firestore；SQLite 只當 demo 快取 |
| 免費方案 CPU/RAM 較小 | AI 併發與長時間請求要保守 | 已限制模型併發數；`LLM_TIMEOUT=60` |

> 這代表：**如果不上 Firebase，Render 免費版只適合演示，不適合真的保存學生卡片。**

## 1. 推到 GitHub

在 `mind-forest` 目錄：

```bash
git init
git add .
git commit -m "mind-forest: strict AI flow + Render deploy"
git branch -M main
git remote add origin https://github.com/<你的帳號>/mind-forest.git
git push -u origin main
```

推送前確認：

```bash
git status --short
```

不應該看到 `.env`、`*.db`、`secrets/`、`firebase-service-account*.json`。本專案的 `.gitignore` 已擋掉。

## 2. 在 Render 建立 Web Service

1. 登入 <https://render.com>，用 GitHub 授權。
2. New → Web Service → 選你的 repo。
3. Render 會讀到根目錄的 `render.yaml`；若沒有，手動填：
   - Runtime：Python
   - Build Command：`pip install -r backend/requirements.txt`
   - Start Command：`cd backend && uvicorn app:app --host 0.0.0.0 --port $PORT`
   - Health Check Path：`/api/health`
   - Plan：Free
4. 在 Environment 補 `sync: false` 的秘密：
   - `MAAS_API_KEY`：你的華為雲 MaaS API Key（中國-香港）
   - Firebase 的 `FIREBASE_PROJECT_ID` 與 `FIREBASE_WEB_API_KEY` 已在 `render.yaml`，不是秘密，但可在 Dashboard 覆核。
   - `AUTH_MODE=firebase`、`FIREBASE_STRICT=1` 也已在 `render.yaml`。
5. Deploy。部署後把 `https://<service-name>.onrender.com` 加到 Firebase Authorized domains。

第一次部署完成後開：

```
https://<service-name>.onrender.com/api/health
```

應看到 `engine: huawei-maas`、`keyConfigured: true`、`authMode: firebase`、`storage: firebase+sqlite`。

## 3. 驗證 AI 不是假的

用輔導員帳號登入後：

```bash
curl -X POST https://<service>.onrender.com/api/ai/selftest \
  -H "Authorization: Bearer <你的登入 token>"
```

或在本機後端目錄跑：

```bash
python check_ai.py
```

回 200 才代表真的呼叫到模型。回 401 就是 Key 要重生成，和 Render 無關。

## 4. 環境變數建議

| 變數 | 建議 |
|---|---|
| `SEED_DEMO` | 演示 `1`；正式 `0` |
| `DB_PATH` | `/tmp/mindforest.db`（免費方案暫存） |
| `TRUST_PROXY` | `1`（Render 在反向代理後面） |
| `LLM_TIMEOUT` | `60` |
| `ALLOWED_ORIGINS` | 前後端同源留空 |
| `MAAS_API_BASE` | 直連 `https://api-ap-southeast-1.modelarts-maas.com/v2` |

## 5. 自訂網域（可選）

Render → Settings → Custom Domains，加你的網域，照指示設 CNAME。  
完成後把網域加進 Firebase Authentication → Authorized domains。

## 6. Firebase：已接，但規則要你發布

Render 免費磁碟不持久，所以 Firebase 是保存資料的必要條件，不是加分項。

- 前端：匿名登入／郵箱登入／匿名轉郵箱已接 Firebase Auth。
- 後端：用 ID Token + Firestore REST，不靠 Service Account。
- **必做**：把 `firebase/firestore.rules` 貼到 Console → Firestore → Rules → Publish。
- 規則未發布前，登入可用但 `/api/me` 會回 `storageWarning`，寫卡片在 `FIREBASE_STRICT=1` 時會回 502。
- 發布後，重新整理並登入；卡片會同時寫 Firestore，Render 重啟後會回填。

## 7. 常見錯誤

| 症狀 | 原因 |
|---|---|
| Build 失敗 `No module named ...` | `requirements.txt` 沒裝到；看 Render build log |
| 502 / 冷啟動很久 | 免費服務休眠；先打 `/api/health` |
| `502 AI 引擎回應異常（HTTP 401）` | 華為 Key 無效或不是中國-香港 |
| 登入後資料不見 | 重新部署了；SQLite 在 `/tmp`，需接 Firestore |
| `Permission denied` 寫 DB | `DB_PATH` 指到唯讀目錄；保持 `/tmp/mindforest.db` |
| 前端 404 | Start Command 沒 `cd backend`，或 repo 根目錄不是 `mind-forest` |
