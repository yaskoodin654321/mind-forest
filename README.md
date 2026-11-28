# 解憂樹洞

> 把混亂的念頭，拆成可以呼吸的句子。

**解憂樹洞** 是一個為中學生設計的私密 CBT 思維梳理空間。它把一次情緒困擾整理成一個可以完成的小流程：寫下原話、分清事實與解釋、換一個角度、選一個五分鐘內做得到的小行動。需要時，學生可以用「雙開關」把卡片授權給輔導員，讓求助不必等於把全部私隱交出去。

前端是原生 HTML／CSS／JavaScript，後端是 FastAPI；登入與雲端鏡像使用 Firebase，AI 由後端呼叫華為雲 MaaS 的 DeepSeek 模型。**API Key 只留在伺服器，前端不持有任何模型金鑰。**

<p>
  <img alt="Python 3.12" src="https://img.shields.io/badge/Python-3.12-3776AB">
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-0.115%2B-009688">
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28">
  <img alt="Frontend" src="https://img.shields.io/badge/Frontend-Vanilla%20JS-F7DF1E">
  <img alt="Version" src="https://img.shields.io/badge/version-v6.0-33513F">
</p>

> **定位很重要**：這是一個比賽演示與可部署的產品原型，不是已通過臨床驗證的醫療產品，也不是急難救助服務。它做的是低強度、結構化的自我覺察，不提供診斷或治療。

---

## 3 分鐘了解

| 問題 | 答案 |
|---|---|
| 這是什麼？ | 一個讓中學生把「我一定完了」拆成「我現在可以先做什麼」的私密工具。 |
| 給誰用？ | 主要使用者是中學生；輔導員只會看到學生主動授權的卡片與求助訊息。 |
| 為什麼不是聊天機器人？ | AI 只執行固定的三階段引導，每次只問一個問題；不能自由閒聊或偏離流程。 |
| 私隱如何保護？ | 預設私密；分享有「身分層級 × 內容粒度」雙開關，可隨時撤回。 |
| 如果 AI 壞了？ | 只有模型回 502／503 且 `AI_FALLBACK=1` 才切換本機引導，介面會明示「本機引導模式」。 |
| 什麼情況下會停止？ | 偵測到自傷／自殺風險語句時，停止一般引導，顯示澳門支援熱線。 |
| 可以部署嗎？ | 可以。Render 一鍵 ASGI；也支援 PythonAnywhere + Cloudflare Worker。 |
| 現在成熟到哪裡？ | v6.0 演示版；有 31 個後端單元測試與手動流程驗證，但尚未做臨床效度或大規模可用性研究。 |

### 如果你是……

- **評審／老師**：先看「產品定位」、「使用流程」、「私隱與安全」、「已知限制」，再讀 [`JUDGE-REVIEW.md`](JUDGE-REVIEW.md)。
- **開發者**：直接跳到「快速開始」、「設定參考」、「API 一覽」、「測試」。
- **輔導員**：看「雙開關授權」與 [`FIREBASE-SETUP.md`](FIREBASE-SETUP.md)；輔導員帳號必須在 Firebase Console 設定角色。
- **學生**：不需要讀這份文件；打開網站，按「匿名進入」即可。
- **研究者／臨床人員**：先讀「它不是什麼」、「安全與臨床聲明」、「已知限制」，不要把它當作療效證據。

### 名詞速查

| 名詞 | 在這份文件的意思 |
|---|---|
| CBT | 認知行為療法（Cognitive Behavioral Therapy）。本專案只借用「想法—情緒—行動」的覺察框架，不是治療。 |
| MaaS | Model-as-a-Service；本專案用華為雲 MaaS 呼叫 DeepSeek 模型。 |
| Firestore | Firebase 的雲端文件資料庫；用於卡片與分享的雲端鏡像。 |
| ID Token | Firebase 登入後取得的短期身分憑證；後端用它驗證每個 `/api` 請求。 |
| 雙開關 | 分享時的「身分層級」與「內容粒度」兩個獨立選擇。 |
| 本機引導模式 | 模型不可用時，由後端規則產生的 CBT 引導；介面會明示，不冒充模型。 |

---

## 目錄

1. [產品定位](#1-產品定位)
2. [它做什麼、不做什麼](#2-它做什麼不做什麼)
3. [使用流程](#3-使用流程)
4. [設計原則](#4-設計原則)
5. [系統架構](#5-系統架構)
6. [快速開始](#6-快速開始)
7. [設定參考](#7-設定參考)
8. [Firebase 最小設定](#8-firebase-最小設定)
9. [AI 固定流程與邊界](#9-ai-固定流程與邊界)
10. [私隱、安全與資料](#10-私隱安全與資料)
11. [API 一覽](#11-api-一覽)
12. [部署](#12-部署)
13. [測試與品質](#13-測試與品質)
14. [無障礙與響應式](#14-無障礙與響應式)
15. [疑難排解](#15-疑難排解)
16. [已知限制與下一步](#16-已知限制與下一步)
17. [文件索引](#17-文件索引)
18. [安全與臨床聲明](#18-安全與臨床聲明)
19. [專案背景、授權與致謝](#19-專案背景授權與致謝)

---

## 1. 產品定位

### 1.1 要解決的問題

很多學生不是「不想說」，而是：

- 不知道從哪裡開始說；
- 一開口就被自己的結論淹沒（「我就是很失敗」）；
- 怕被評價、怕被記錄、怕被老師知道全部；
- 情緒上來時沒有力氣填長表格或讀長篇說明。

解憂樹洞把入口做得足夠低：不用註冊、不用選一堆標籤、不用寫完整文章。先寫一句原話，選一個接近的困擾類型，拖一下情緒張力，就可以開始。

### 1.2 產品的一句話

> 先讓學生把念頭放下來，再陪他把念頭拆開；最後把選擇權交回學生。

### 1.3 不是什麼

- **不是自由聊天機器人**：沒有「隨便聊」入口；AI 只問當前 CBT 階段該問的問題。
- **不是心理治療或診斷工具**：不出診斷、不做風險分級、不提供治療建議。
- **不是急難救助系統**：危機時顯示熱線，但沒有 24 小時真人值守。
- **不是全校個案管理系統**：目前只有單一輔導員角色，沒有個案分配、權限分組或校內多租戶。
- **不是匿名到「平台完全不知道你是誰」**：Firebase 仍會建立一個匿名帳號；「匿名」是指學生不必提供姓名或郵箱，且卡片預設不分享。

---

## 2. 它做什麼、不做什麼

### 2.1 核心能力

| 能力 | 說明 |
|---|---|
| 匿名進入 | Firebase Anonymous Auth；不需要先註冊。 |
| 可選郵箱綁定 | 匿名帳號可綁定 Email／Password，換裝置仍能找回同一帳號。 |
| 四段式梳理 | 寫下 → 事實 → 轉個角度 → 小行動；入口與對話始终在同一條單欄軌道。 |
| 三次 AI 引導 | 第一、二階段各問一個問題；第三階段收攏，不再提問。 |
| 透明 AI 備援 | 模型不可用時，若允許備援，明示「本機引導模式」，不冒充模型。 |
| 情緒張力尺 | 1–10，拆解前後各一次；收尾不預設改善幅度。 |
| 思維明信片 | 把原話、事實、視角、行動整理成一張可收藏的卡。 |
| 卡片冊 | 篩選全部／已分享／有回信；時間軸呈現。 |
| 雙開關授權 | 身分層級（匿名／半匿名／實名）× 內容粒度（摘要／原文／兩者）。 |
| 輔導員回信 | 輔導員只讀已授權信件，可回覆；學生可追問或撤回。 |
| 呼吸小憩 | 12 秒循環：吸氣 4 秒、停 2 秒、呼氣 6 秒；靜態頁不自動播放。 |
| 危機攔截 | 前後端同套詞庫；命中即停止一般引導，顯示澳門熱線。 |

### 2.2 明確不做

- 不把 CBT 偏誤標籤當成診斷；介面只說「一個可能的思考慣性」。
- 不替學生選分類、選嚴重程度、選小行動或自動送出答案。
- 不把「有分享」當成「有風險」；分享是學生的主動選擇。
- 不在前端保存模型 API Key。
- 不把本機模板回覆標成 AI 回覆。

---

## 3. 使用流程

### 3.1 入口到卡片

```text
解憂樹洞入口
  │
  ├─ 匿名進入 ──────────────┐
  └─ 郵箱登入／註冊 ────────┤
                            ▼
                    書寫入口（單欄）
              情緒張力 1–10｜五類困擾｜原話
                            │
                            ▼
              AI 引導 step 1：事實與解釋分開
                            │
                            ▼
              AI 引導 step 2：朋友／旁觀角度
                            │
                            ▼
              AI 引導 step 3：收攏，不再提問
                  summary + 2–3 個小行動
                            │
                            ▼
                    思維明信片（私密）
                            │
              ┌─────────────┴─────────────┐
              ▼                           ▼
        私人收藏                    雙開關授權
                                          │
                                          ▼
                                  輔導員看板
                                          │
                                          ▼
                                    輔導員回信
                                          │
                                   ┌──────┴──────┐
                                   ▼             ▼
                                學生追問      學生撤回
```

### 3.2 入口

- 五類困擾：學業考試、人際壓力、家庭期望、自我懷疑、說不清。
- **不預設分類**；學生必須自己選，避免把「說不清」硬塞進某個標籤。
- 情緒張力預設 5／10；可拖動，刻度與把手對齊。
- 原話可以直接寫，也可以點一句範例帶入輸入框；範例不會自動送出。
- 進入前會檢查是否為空；空白原話不會建立 session。

### 3.3 三次引導

| 階段 | 目標 | 模型必須輸出 | 介面行為 |
|---|---|---|---|
| step 1 | 分清「當時發生什麼」與「我怎麼解釋」 | `empathy`、`question`、`biasType`、`biasExplain`、`quickReplies` | 一次只問一個問題；偏誤以「可能」語氣標示 |
| step 2 | 從朋友／旁觀角度找其他可能 | `empathy`、`question`、`quickReplies` | 不重複 step 1；不把安慰朋友當成答案 |
| step 3 | 收攏已說過的事實與角度，選小行動 | `empathy`、`summary`、`microActionOptions` | **不再提問**；行動必須與困擾相關、五分鐘內可做 |

- 快速靈感只把句子起頭放進輸入框，學生可以改寫；不會代答。
- 學生文字以 JSON 資料傳入，提示詞有明確邊界，降低注入風險。
- `biasType` 只有五類：災難化、讀心術、過度概括、非黑即白、應該句式；`biasExplain` 必須含「可能」。
- 第三階段的 `summary` 不得含問號；這不是「AI 幫你下結論」，而是把學生已說過的話整理回去。

### 3.4 收尾與卡片

- 拆解後情緒張力預設沿用拆解前數值；**不製造假改善**。學生自己調整。
- 沒有選小行動時，不能建立卡片；會提示先選一張卡或自己寫一件做得到的事。
- 卡片包含：原話、事實、視角、小行動、分類、偏誤假設、前後張力、時間。
- 已分享的卡片會顯示「已授權 · 匿名／半匿名／實名」；私密卡顯示「私密保存」。
- 可下載 PNG 思維明信片；檔名以「解憂樹洞」開頭。

### 3.5 卡片冊與雙開關

卡片冊提供三種篩選：全部、已分享、有回信。空狀態分兩種：

- 完全沒有卡片：引導寫下第一個念頭；
- 目前篩選沒有卡片：提示「看全部卡片」，避免誤以為資料消失。

分享的兩個開關：

| 開關 | 選項 | 意義 |
|---|---|---|
| 身分層級 | 匿名 / 半匿名 / 實名 | 輔導員看到「一位學生」／暱稱／學生填寫的稱呼 |
| 內容粒度 | 摘要 / 原文 / 兩者 | 只給整理後摘要、只給對話原文，或兩者都給 |

- 學生可填聯絡時段與希望獲得的協助（例如「想預約線下面談」）。
- 分享後可撤回；撤回會刪除分享記錄與雲端鏡像。
- 輔導員看到的分享不含 `ownerAccountId` / `sourceCardId` 等內部識別碼。
- 再次按「調整分享」時，原本的層級、範圍、稱呼、聯絡與備註會保留，不會偷偷重置。

### 3.6 暫停、呼吸與危機

- 對話中的「先停一下」提供：繼續、呼吸、保存離開、找支援、重新開始（二次確認）。
- 對話進度只暫存在目前裝置，七天內重新整理可接續；完成卡片或重設後清除。
- 呼吸頁靜態時只顯示安靜圓形預覽；按下才進入導引，圓圈與文字共用 12 秒循環。
- 危機詞命中時：
  - 停止一般 CBT 引導；
  - 顯示澳門支援熱線：**2852 5222**、**2826 1126**、**999**；
  - 不把危機訊息送去模型；
  - 前端與後端各有同一套詞庫，避免只靠一層。

---

## 4. 設計原則

1. **先降低入口阻力，再談深度**：先寫一句，不先要求完整背景。
2. **一次只做一件事**：入口、對話、收尾都在同一條 840px／776px 單欄軌道，不把 CBT 先後邏輯拆成左右兩欄。
3. **圖示承載資訊**：分類、步驟、卡片篩選、情緒尺都有圖示與短句，減少長段文字。
4. **不替學生做決定**：不預設分類、不預設張力、不預設小行動、不自動送出。
5. **把控制權交回學生**：分享可撤回；對話可暫停；卡片預設私密。
6. **AI 要能被檢查**：固定 schema、伺服器狀態機、`selftest`、備援明示，不靠前端文案假裝。
7. **安全是流程的一部分**：危機攔截、角色隔離、輸入上限、CSP、限流都在同一條路徑上。
8. **桌面不是放大的手機**：1100px 以上使用 236px 固定側欄；手機使用底部導覽。

視覺語言：奶油紙色 `#F4F1E8`、松綠 `#33513F`、陶土與霧灰；紙張感卡片、髮絲分隔、襯線標題。目標是「像一本可以隨手翻開的私人小誌」，不是醫療儀表板。

---

## 5. 系統架構

### 5.1 總覽

```text
┌────────────────────────────────────────────────────────────┐
│ 瀏覽器                                                      │
│ 原生 HTML/CSS/JS + Firebase Web SDK（自帶 compat bundle）   │
│ - Firebase Auth：匿名 / Email / 匿名轉 Email                │
│ - 每次 /api 請求帶 Authorization: Bearer <Firebase ID Token>│
└───────────────────────────┬────────────────────────────────┘
                            │ HTTPS
┌───────────────────────────▼────────────────────────────────┐
│ FastAPI（Render / PythonAnywhere / 本機）                    │
│ - /api 認證與角色檢查                                       │
│ - CBT 伺服器狀態機                                          │
│ - 華為雲 MaaS 呼叫（Key 只在後端）                          │
│ - 危機詞攔截                                                │
│ - 卡片、分享、輔導員回信                                    │
│ - 靜態前端與安全響應頭                                      │
└──────────────┬──────────────────────────┬──────────────────┘
               │                          │
      ┌────────▼────────┐        ┌────────▼────────┐
      │ SQLite          │        │ Firestore       │
      │ 本機快取／熱資料 │        │ 雲端鏡像／回填   │
      │ accounts/tokens │        │ users/cards     │
      │ cards/shared    │        │ shares          │
      │ cbt_sessions    │        │                 │
      └─────────────────┘        └─────────────────┘
               │
      ┌────────▼────────┐
      │ 華為雲 MaaS      │
      │ DeepSeek 模型    │
      └─────────────────┘
```

關鍵取捨：

- **SQLite 不是唯一真相來源**：在本機與 PythonAnywhere 可持久化；Render 免費方案的檔案系統是暫存的，重啟後 SQLite 會消失，登入時從 Firestore 回填。
- **Firestore 不是由前端直接寫卡片**：前端只負責 Firebase Auth；後端用同一個 ID Token 透過 REST 寫入／讀取 Firestore，讓權限與驗證留在後端。
- **沒有 Service Account JSON**：使用 Firebase ID Token + Firestore Security Rules；免費 PythonAnywhere 也能跑。

### 5.2 技術棧

| 層 | 技術 |
|---|---|
| 前端 | 原生 HTML、CSS、JavaScript；無打包步驟；Firebase Web SDK compat 自帶 |
| 後端 | Python 3.12、FastAPI、Pydantic 2、Uvicorn |
| 認證 | Firebase Authentication（Anonymous、Email／Password） |
| 雲端資料 | Cloud Firestore（REST，Security Rules） |
| 本機資料 | SQLite（WAL） |
| AI | 華為雲 MaaS 標準 API V2；`deepseek-v4.1-flash-1017`；`ap-southeast-1` |
| 部署 | Render ASGI；PythonAnywhere WSGI + 可選 Cloudflare Worker |
| 測試 | Python `unittest`；靜態 HTML／CSS／JS 檢查與 headless DOM 流程驗證 |

### 5.3 目錄結構

```text
mind-forest/
├─ backend/
│  ├─ app.py                 # FastAPI：認證、CBT、卡片、分享、危機、安全頭
│  ├─ firebase_store.py      # Firebase ID Token 驗證 + Firestore REST
│  ├─ wsgi.py                # PythonAnywhere WSGI 入口（a2wsgi）
│  ├─ check_ai.py            # 最小模型連線檢查；不印 Key
│  ├─ requirements.txt
│  ├─ .env.example
│  ├─ tests/test_core.py     # 31 個核心單元測試
│  └─ mindforest.db          # 本機 SQLite；不進版本庫
├─ frontend/
│  ├─ index.html             # 入口、對話、卡片、小憩、輔導員看板
│  └─ assets/
│     ├─ app.js              # 前端狀態與 API 呼叫
│     ├─ style.css           # 視覺系統
│     ├─ firebase-config.js  # Firebase Web 配置（公開識別碼）
│     ├─ favicon.svg
│     └─ vendor/             # 自帶 Firebase compat SDK
├─ cloudflare/ai-proxy.js    # PythonAnywhere 免費帳號的 MaaS 反向代理（選用）
├─ firebase/firestore.rules  # Firestore 安全規則
├─ legacy/                   # 舊單檔原型，只供設計參考
├─ render.yaml               # Render Web Service 定義
├─ .env                      # 本機秘密；不進版本庫
├─ run_local.bat / .sh       # 本機啟動腳本
├─ README.md                 # 本文件
├─ CHANGELOG.md              # 版本與修復紀錄
├─ UX-FLOW.md                # 學生視角流程樹與決策點
├─ JUDGE-REVIEW.md           # 評審視角全面復盤
├─ FIREBASE-SETUP.md         # Firebase 主控台操作
├─ RENDER.md                 # Render 部署
└─ PYTHONANYWHERE.md         # PythonAnywhere + Cloudflare 部署
```

---

## 6. 快速開始

### 6.1 先決條件

- **Python 3.12**（Render 使用 3.12.8；本機 3.12 即可）
- 一個 Firebase 專案（Auth + Firestore）
- 華為雲 MaaS API Key（只有要「真實 AI」時必需；沒有 key 可以跑透明備援）
- 現代瀏覽器（Chrome、Edge、Firefox、Safari）

> **只開 `frontend/index.html` 不足以使用完整功能**：登入、CBT、卡片與 Firestore 都要經過後端 `/api`。請用後端服務開啟 `http://localhost:8000`。

### 6.2 安裝

```bash
cd mind-forest

# Windows PowerShell
python -m venv .venv
.venv\Scripts\Activate.ps1

# macOS / Linux
python3 -m venv .venv
source .venv/bin/activate

pip install -r backend/requirements.txt
```

如果 PowerShell 不允許啟用虛擬環境，可改用 `python -m pip install -r backend/requirements.txt`，或執行 `Set-ExecutionPolicy -Scope Process Bypass` 後再啟用。

### 6.3 建立 `.env`

```bash
# Windows
Copy-Item backend\.env.example .env

# macOS / Linux
cp backend/.env.example .env
```

打開根目錄 `.env`，至少填入：

```dotenv
MAAS_API_KEY=你的_MaaS_API_Key
FIREBASE_PROJECT_ID=你的_Firebase_Project_ID
FIREBASE_WEB_API_KEY=你的_Firebase_Web_API_Key
AUTH_MODE=firebase
```

`app.py` 會依序尋找 `backend/.env`、專案根目錄 `.env`、上一層 `.env`；**建議把 `.env` 放在專案根目錄**，不要把真實金鑰提交到版本庫。

### 6.4 Firebase 最小設定

1. Firebase Console → Authentication → Sign-in method：啟用 **Anonymous** 與 **Email/Password**。
2. Authentication → Settings → Authorized domains：加入 `localhost` 與正式網域。
3. Firestore → Rules：貼上 [`firebase/firestore.rules`](firebase/firestore.rules) 並 Publish。
4. 建立輔導員：Authentication 新增郵箱用戶 → 複製 UID → Firestore `users/{uid}` 設 `role: "counselor"`。
5. 若使用自己的 Firebase 專案，同步更新 [`frontend/assets/firebase-config.js`](frontend/assets/firebase-config.js) 與 `.env` 的 Project ID／Web API Key。

完整步驟、規則與常見錯誤見 [`FIREBASE-SETUP.md`](FIREBASE-SETUP.md)。

### 6.5 啟動

最簡單：

```text
Windows：雙擊 run_local.bat
macOS / Linux：bash run_local.sh
```

或手動：

```bash
cd backend
python app.py
```

打開 <http://localhost:8000>。

- `run_local` 會先檢查 FastAPI／Uvicorn／Pydantic；缺少時自動 `pip install`。
- 若 8000 被佔用，設定 `PORT=8001` 後重跑，或直接指定 Uvicorn 的 `--port`。
- 第一次啟動會建立 SQLite 資料表；`SEED_DEMO=1` 會寫入演示資料，正式上線請設 0。

### 6.6 啟動後檢查

```bash
# 1. 健康檢查：應回 ok=true，並顯示 model、authMode、storage
curl http://localhost:8000/api/health

# 2. 後端單元測試
cd backend
python -m unittest discover -s tests -v

# 3. 真實模型連線（需要有效 MAAS_API_KEY）
python check_ai.py
```

- `keyConfigured: false` 表示後端沒有讀到 MaaS Key；此時若 `AI_FALLBACK=1`，AI 會走本機引導。
- `authMode: "firebase"` 且 `firebase: true` 才表示 Firebase 設定已載入。
- `POST /api/ai/selftest` 是輔導員限定的真實模型檢查；它會實際呼叫模型，不是讀前端假文案。

### 6.7 常見啟動錯誤

| 症狀 | 先檢查 |
|---|---|
| 登入按鈕沒反應／`auth/unauthorized-domain` | Firebase Authorized domains 是否含目前網域 |
| `/api/me` 回 503「Firebase 未設定」 | `.env` 是否在根目錄、`FIREBASE_PROJECT_ID`／`FIREBASE_WEB_API_KEY` 是否正確 |
| 登入成功但卡片空白、`storageWarning` | `firestore.rules` 是否已 Publish；`FIREBASE_STRICT` 是否為 1 |
| 畫面一直顯示「本機引導模式」 | MaaS Key／區域是否正確；看 `/api/health` 的 `keyConfigured` |
| 頁面仍是舊品牌或舊樣式 | Ctrl+F5；確認 HTML 使用 `?v=6.0` |
| `pip install` 失敗 | Python 版本、網路、是否需要公司代理 |

---

## 7. 設定參考

### 7.1 最小必要設定

| 變數 | 必填 | 說明 |
|---|---|---|
| `MAAS_API_KEY` | 真實 AI 必填 | 華為雲 MaaS Key；只放後端。沒有 key 時可跑備援，但不會有真實模型回覆。 |
| `FIREBASE_PROJECT_ID` | 是 | Firebase 專案 ID。 |
| `FIREBASE_WEB_API_KEY` | 是 | Firebase Web API Key；公開識別碼，不是服務帳號金鑰。 |
| `AUTH_MODE` | 建議 | `firebase`（預設）；`legacy` 只保留給舊資料／本機遷移，不是正式登入路徑。 |

### 7.2 完整環境變數

| 變數 | 預設 | 用途 |
|---|---|---|
| `MAAS_API_KEY` | 空 | 華為雲 MaaS API Key；亦接受 `DS_API`／`DEEPSEEK_API_KEY` 舊名。 |
| `MAAS_API_BASE` | `https://api-ap-southeast-1.modelarts-maas.com/v2` | MaaS 標準 API V2；PA 免費帳號可指向 Worker `/v2`。 |
| `MAAS_MODEL` | `deepseek-v4.1-flash-1017` | 模型名稱。 |
| `AI_PROVIDER` | `huawei-maas` | 健康檢查與前端顯示的引擎名稱。 |
| `AI_PROXY_TOKEN` | 空 | 只有走 Cloudflare Worker 代理時填；需與 Worker 的 `PROXY_TOKEN` 相同。 |
| `AI_FALLBACK` | `1` | 502／503 時是否切換本機引導；`0` 則直接回錯誤。 |
| `PORT` | `8000` | 服務埠。 |
| `HOST` | `0.0.0.0` | 直接執行 `app.py` 時的綁定位址；容器／ECS 用。 |
| `DB_PATH` | `backend/mindforest.db` | SQLite 路徑；Render 建議 `/tmp/mindforest.db`。 |
| `MAX_BODY_BYTES` | `1000000` | 單一 API 請求體上限（1 MB）。 |
| `SEED_DEMO` | `1` | 是否寫入演示帳號與示範信件；正式上線設 `0`。 |
| `COUNSELOR_CODE` | `COUNSELOR2026` | 舊 `AUTH_MODE=legacy` 的輔導員註冊碼；Firebase 模式不使用。 |
| `TOKEN_TTL` | `604800` | 舊式 token 有效期（秒，7 天）。 |
| `LLM_TIMEOUT` | `60` | 模型請求逾時秒數。 |
| `LLM_MAX_CONCURRENCY` | `8` | 同時呼叫模型的上限。 |
| `FIREBASE_PROJECT_ID` | 空 | Firebase 專案 ID。 |
| `FIREBASE_WEB_API_KEY` | 空 | Firebase Web API Key。 |
| `AUTH_MODE` | `firebase`（有 Firebase 時） | `firebase` 或 `legacy`。 |
| `FIREBASE_STRICT` | `1` | Firestore 寫入失敗是否回 502；本機第一次跑可設 `0`。 |
| `ALLOWED_ORIGINS` | 空 | 前後端分離時允許的來源，逗號分隔；同源部署留空。 |
| `TRUST_PROXY` | `0` | 只在可信反向代理後設 `1`；否則可偽造 `X-Forwarded-For` 繞過限流。 |
| `CSP_POLICY` | 內建嚴格策略 | 自訂 CSP；覆寫前先確認 Firebase Auth 需要的網域。 |

> **不要把 `.env`、`*.db`、Firebase Service Account JSON 或真實 MaaS Key 提交到 GitHub。** `.gitignore` 已涵蓋常見檔案，但仍請在提交前檢查。

---

## 8. Firebase 最小設定

本專案使用「Firebase ID Token + Firestore Rules」，**不需要下載 Service Account JSON**。

### 8.1 必須完成的五件事

1. **Authentication → Sign-in method**：Anonymous、Email/Password 都啟用。
2. **Authentication → Settings → Authorized domains**：`localhost` 與正式網域。
3. **Firestore → Rules**：發布 [`firebase/firestore.rules`](firebase/firestore.rules)。
4. **建立輔導員 user 文件**：`users/{uid}` 的 `role` 必須是 `counselor`；前端不能自我升級。
5. **對齊前端配置**：`frontend/assets/firebase-config.js` 的 `projectId`、`authDomain`、`apiKey`、`appId` 要與 `.env` 同一個專案。

### 8.2 角色與資料

```text
users/{uid}
  role: "student" | "counselor"
  anonId, displayName, createdAt

cards/{cardId}
  ownerUid, category, biasType, preStress, postStress,
  card, transcript, sharedId, sharedMeta, createdAt

shares/{shareId}
  ownerUid, identityLevel, scope, displaySender,
  contactInfo, helpPreference, card, transcript,
  reply, followUp, createdAt
```

規則重點：

- 學生只能讀寫自己的 `cards` 與 `shares`；
- 輔導員可讀所有 `shares`，但只能改 `reply`；
- 學生不能把自己的 `role` 改成 `counselor`；
- 所有學生寫入都要求 `ownerUid == request.auth.uid`；輔導員唯一的例外是更新 `shares.reply`。

完整的 Console 操作、規則貼法與 demo 帳號說明見 [`FIREBASE-SETUP.md`](FIREBASE-SETUP.md)。

---

## 9. AI 固定流程與邊界

### 9.1 為什麼不是閒聊

一般聊天機器人會順著學生任意延伸，這對 CBT 流程是風險：問題可能重複、跳到結論、或把假設說成診斷。解憂樹洞把 AI 限制在一個**伺服器端狀態機**裡：

```text
POST /api/cbt/start
  { category, initialThought, preStress }
  → 後端建立 cbt_sessions（step=1）
  → 呼叫模型，驗證 stage 1 schema
  → 回 { sessionId, step:1, reply, biasType, biasExplain, quickReplies }

POST /api/cbt/step
  { sessionId, userInput }
  → 後端從 SQLite 讀目前 step；前端不能指定 step
  → 呼叫模型，驗證下一階段 schema
  → 條件更新 step（避免同一階段被併發推進）
  → 回 { step, reply, quickReplies | microActionOptions, readyForStep4 }
```

- 前端只持有 `sessionId`；越級或重複推進會被 409 擋下。
- session 兩小時未更新會回 410，需重新開始。
- 模型只被允許輸出固定 JSON；`reply` 由後端組合 `empathy + "\n\n" + question`（step 3 為 `empathy + "\n\n" + summary`），模型不能自由聊天。

### 9.2 每階段的硬性檢查

| 階段 | 檢查 |
|---|---|
| step 1 | 問題必須聚焦具體發生的事；不得出現「支持／證明原本結論」；`biasType` 只能是五類之一；`biasExplain` 必須含「可能」。 |
| step 2 | 問題必須同時包含「朋友／旁觀角度」與「其他可能／忽略／證據」；不能只安慰朋友。 |
| step 3 | **不得有問號**；必須有 `summary` 與 2–3 個 `microActionOptions`；行動要與困擾相關、五分鐘內可做。 |

不合格時：

1. 先重試一次；
2. 仍不合格回 502；
3. 若 `AI_FALLBACK=1`，才切換本機引導；
4. 回應帶 `fallback: true`、`engine: "local-fallback"`、`notice`；
5. 前端顯示「本機引導模式」，不把模板文案冒充成模型生成。

### 9.3 備援的正確說法

- **有真實模型時**：`engine` 為 `huawei-maas`，`fallback` 不存在或為 false。
- **備援時**：`fallback: true`，`engine: "local-fallback"`；這是規則式引導，不是 AI 生成。
- **`AI_FALLBACK=0`**：模型失敗直接回 502，前端停在原步驟，不產生假回覆。

### 9.4 如何驗證「真的 AI」

```bash
# 方法一：最小連線檢查
cd backend
python check_ai.py

# 方法二：輔導員登入後呼叫
curl -X POST http://localhost:8000/api/ai/selftest \
  -H "Authorization: Bearer <FIREBASE_ID_TOKEN>"
```

`selftest` 會回 `ok`、`engine`、`model`、`latencyMs`、`sampleChars`；它會實際呼叫模型。若回 401，先更換 MaaS Key；若回 503，檢查 Key 與網路。

---

## 10. 私隱、安全與資料

### 10.1 雙開關授權

分享不是一個「開／關」，而是兩個獨立維度：

| 維度 | 選項 | 學生控制什麼 |
|---|---|---|
| 身分 | 匿名 / 半匿名 / 實名 | 輔導員看到多少身分資訊 |
| 內容 | 摘要 / 原文 / 兩者 | 輔導員看到整理後內容還是完整對話 |

- 分享時可填「希望獲得的協助」與聯絡時段。
- 卡片頁會顯示目前授權狀態，不會把已分享的卡誤標為私密。
- 撤回分享會刪除分享記錄，並同步刪除 Firestore 鏡像。
- 輔導員 API 不回傳 `ownerAccountId`、`sourceCardId` 等內部識別碼。

### 10.2 資料存放

| 資料 | 位置 | 說明 |
|---|---|---|
| Firebase 登入狀態 | 瀏覽器（SDK 管理） | 由 Firebase SDK 持久化；XSS 仍是風險。 |
| 對話快照 | 目前裝置 `localStorage` | 七天內可接續；完成卡片或重設後清除。 |
| CBT session | SQLite `cbt_sessions` | 兩小時 TTL；只在目前後端。 |
| 帳號／卡片／分享 | SQLite + Firestore | SQLite 為熱資料／快取；Firestore 為雲端鏡像。 |
| 輔導員回信 | SQLite + Firestore `shares.reply` | 只有已授權分享可見。 |
| 模型 API Key | 後端環境變數 | 不出現在前端、日誌或 API 回應。 |

> Render 免費方案的 `/tmp` 會在重啟後消失；不要把 SQLite 當唯一備份。登入時 `/api/me` 會嘗試從 Firestore 回填。

### 10.3 安全措施

- **金鑰只在後端**：`MAAS_API_KEY` 只由 `app.py` 讀取；前端只呼叫同源 `/api`。
- **Firebase ID Token 驗證**：後端用 Identity Toolkit `accounts:lookup` 驗證，不自行解碼信任。
- **角色隔離**：學生只能讀自己的卡片；輔導員只能讀已授權分享。
- **危機詞雙層攔截**：前端與後端同套詞庫；模型輸出也會再檢查一次。
- **輸入上限**：訊息、歷史、卡片、回信長度與數量都有限制；請求體上限 1 MB。
- **限流**：認證路由（legacy）每 IP 每分鐘 12 次；AI 引導每帳號每分鐘 30 次；分享與回信各自限流。
- **瀏覽器防護**：CSP、`X-Content-Type-Options`、`X-Frame-Options`、`Referrer-Policy`；API 回應 `no-store`。
- **CORS 預設同源**：只有顯式設定 `ALLOWED_ORIGINS` 才開放跨域。
- **Token 雜湊儲存**：舊式 token 不以明文保存在 SQLite。
- **密碼雜湊**：PBKDF2（新帳號 21 萬迭代；兼容舊 12 萬迭代）。

### 10.4 安全邊界與誠實限制

- 前端仍持有 Firebase 登入狀態；CSP 與全量轉義降低 XSS 風險，但不能保證絕對安全。
- 限流在單一進程記憶體中；重啟即清空，不適合大規模多實例。
- 郵箱註冊未做驗證信流程；目前是演示級別。
- 匿名帳號只存在目前裝置；未綁定郵箱前，換裝置無法找回。
- 單一輔導員角色可以看到所有已授權信件；沒有「個案分配」或校內隔離。
- 目前沒有完整的帳號刪除／資料匯出自助流程。

---

## 11. API 一覽

### 11.1 認證方式

除了 `GET /api/health` 與只在 legacy 模式使用的 `/api/auth/*`，其餘 `/api` 在 Firebase 模式下都需要：

```http
Authorization: Bearer <Firebase ID Token>
```

ID Token 由前端 Firebase SDK 取得；後端會呼叫 `accounts:lookup` 驗證。`AUTH_MODE=legacy` 只保留給舊資料遷移，不是正式登入路徑。

### 11.2 端點

| 方法 | 路徑 | 角色 | 用途 |
|---|---|---|---|
| `GET` | `/api/health` | 公開 | 健康檢查、模型／認證／儲存狀態 |
| `GET` | `/api/me` | 已登入 | 取得帳號；Firebase 模式下會同步 Firestore |
| `POST` | `/api/cbt/start` | 學生 | 建立 CBT session，回 step 1 |
| `POST` | `/api/cbt/step` | 學生 | 推進下一階段；前端不能指定 step |
| `GET` | `/api/cards` | 學生 | 列出自己的卡片 |
| `POST` | `/api/cards` | 學生 | 新建或更新卡片 |
| `POST` | `/api/share` | 學生 | 建立或調整雙開關分享 |
| `DELETE` | `/api/share/{shared_id}` | 學生 | 撤回分享 |
| `POST` | `/api/share/{shared_id}/followup` | 學生 | 對輔導員回信追問 |
| `GET` | `/api/counselor/letters` | 輔導員 | 讀取已授權信件 |
| `POST` | `/api/counselor/letters/{shared_id}/reply` | 輔導員 | 回信 |
| `POST` | `/api/ai/selftest` | 輔導員 | 真實模型連線檢查 |

補充：

- 危機命中時，`/api/cbt/start` 或 `/api/cbt/step` 會回 `{ "crisis": true }`，不是一般引導結果。
- `POST /api/cards` 若帶 `crisis` 內容，會回 `{ "crisis": true }`，不寫入卡片。
- `GET /api/health` 會回 `ok`、`engine`、`model`、`keyConfigured`、`aiFallback`、`demoMode`、`authMode`、`firebase`、`storage`、`version`。
- 舊 `/api/auth/*`、`/api/account/pin` 只在 legacy 模式或有遷移需求時使用；Firebase 模式下不是前端登入路徑。

### 11.3 最小請求示例

```bash
# 開始一次拆解（需先把 <ID_TOKEN> 換成 Firebase ID Token）
curl -X POST http://localhost:8000/api/cbt/start \
  -H "Authorization: Bearer <ID_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "category": "學業考試",
    "initialThought": "這次考砸了，我肯定考不上。",
    "preStress": 7
  }'
```

```json
{
  "sessionId": "cbt_...",
  "step": 1,
  "reply": "聽起來這次結果讓你很緊繃。先不急著下結論：當時實際發生、看得到或聽得到的事情是什麼？",
  "biasType": "災難化",
  "biasExplain": "可能是把一次結果放大成整個未來。",
  "quickReplies": ["我看到的實際情況是……", "當時具體發生的是……"]
}
```

---

## 12. 部署

### 12.1 Render（建議）

[`render.yaml`](render.yaml) 已定義：

- Python 3.12.8；
- `pip install -r backend/requirements.txt`；
- `cd backend && uvicorn app:app --host 0.0.0.0 --port $PORT`；
- health check `/api/health`；
- `DB_PATH=/tmp/mindforest.db`；
- `SEED_DEMO=0`、`FIREBASE_STRICT=1`、`TRUST_PROXY=1`。

部署步驟與環境變數見 [`RENDER.md`](RENDER.md)。重點：

1. 在 Render 設定 `MAAS_API_KEY`（secret）與 Firebase 相關變數。
2. 把 Render 網域加入 Firebase Authorized domains。
3. 發布 Firestore Rules。
4. 確認 `/api/health` 回 200。
5. 用真實帳號完成一次匿名登入、拆解、收藏、分享、回信。

> Render 免費方案磁碟是暫存的：重啟後 SQLite 會重置。這是為什麼卡片與分享要鏡像到 Firestore；不要把 `/tmp` 當唯一資料來源。

### 12.2 PythonAnywhere + Cloudflare（可選）

免費 PythonAnywhere 的出站白名單不包含 `modelarts-maas.com`；此路線需要：

- `backend/wsgi.py` + `a2wsgi`；
- Cloudflare Worker [`cloudflare/ai-proxy.js`](cloudflare/ai-proxy.js) 代理 MaaS；
- `MAAS_API_BASE` 指向 Worker 的 `/v2`；
- Worker Secret 保存真實華為 Key，PA 只持有 `AI_PROXY_TOKEN`。

完整步驟見 [`PYTHONANYWHERE.md`](PYTHONANYWHERE.md)。

### 12.3 上線前檢查清單

- [ ] `SEED_DEMO=0`；不要在正式站保留演示帳號與示範信件。注意：`SEED_DEMO=0` 不會刪除舊 DB 內已存在的 `acct-demo-*`／`seed-*`，上線前請用全新資料庫或手動清除。
- [ ] `MAAS_API_KEY` 使用中國-香港區域，`POST /api/ai/selftest` 回 200。
- [ ] Firebase Anonymous 與 Email/Password 已啟用；正式網域已加入 Authorized domains。
- [ ] `firebase/firestore.rules` 已發布；輔導員 `users/{uid}.role` 已設為 `counselor`。
- [ ] `FIREBASE_STRICT=1`，且 Firestore 寫入成功。
- [ ] 已設定 HTTPS；`TRUST_PROXY=1` 只在可信反向代理後使用。
- [ ] 前端與後端分離時，`ALLOWED_ORIGINS`、`API_BASE`、CSP `connect-src` 同步。
- [ ] `.env`、`*.db`、Service Account JSON 未進版本庫。
- [ ] 知道 Render `/tmp` 的限制，並確認 Firestore 可回填。
- [ ] 用真實帳號走過危機攔截、撤回分享與輔導員回信。

### 12.4 上傳 GitHub 前的最後檢查

- [ ] `.env` 不在 `git status` 的清單中；MaaS Key 只存在本機 `.env`。
- [ ] `backend/mindforest.db`、`legacy/*.db`、`__pycache__/` 不在上傳清單中。
- [ ] 用 GitHub 網頁拖拽上傳時，**不要整包資料夾拖進去**；`.gitignore` 不會保護網頁拖拽。請用 `git add`／GitHub Desktop，或先手動移除 `.env`、`*.db`、`__pycache__`。
- [ ] `backend/.env.example` 只放範例值；不要把真實 MaaS Key 填入範例檔。
- [ ] 確認 `frontend/assets/firebase-config.js` 的 Firebase Web API Key 已在 Google Cloud Console 限制 HTTP referrer 與 API；它是公開識別碼，但仍應限制使用範圍。
- [ ] `FIREBASE-SETUP.md`／`render.yaml` 內若含 Firebase Web API Key，確認它不是服務帳號金鑰；Service Account JSON 不可上傳。
- [ ] 選好授權方式；目前專案沒有 `LICENSE`，預設保留所有權利。
- [ ] 上傳後打開 GitHub 的檔案清單，再次確認沒有 `.env`、`.db`、`.pyc`、`__pycache__`。

---

## 13. 測試與品質

### 13.1 後端單元測試

```bash
cd backend
python -m unittest discover -s tests -v
```

目前 **31 個測試**，涵蓋：

- 危機詞（繁簡、英文、零寬字元規避）；
- 密碼雜湊與舊雜湊兼容；
- token 摘要；
- 固定流程 schema；
- CBT 提問邊界（不得支持原結論、step 3 不得提問）；
- 提示詞注入隔離；
- 模型重試；
- 本機備援；
- 失敗不降級。

### 13.2 真實模型檢查

```bash
cd backend
python check_ai.py
```

或輔導員登入後打 `/api/ai/selftest`。**看到前端有 AI 文案，不等於模型真的被呼叫**；以這兩個檢查為準。

### 13.3 手動端到端

建議每次改動至少走一次：

1. 匿名進入；
2. 選分類、拖張力、寫原話；
3. 完成 step 1、step 2、step 3；
4. 不選小行動按建立卡片 → 應被擋下；
5. 選一個小行動 → 卡片建立成功；
6. 卡片冊篩選「全部／已分享／有回信」；
7. 分享 Lv.3／兩者 → 重新打開調整 → 數值保留；
8. 輔導員登入 → 看到分享 → 回信；
9. 學生看到回信紅點 → 追問；
10. 撤回分享 → 輔導員不再看到；
11. 危機詞 → 停止一般引導並顯示熱線；
12. 桌面與手機各看一次水平溢出。

目前沒有 CI 或自動化瀏覽器 E2E；上述流程是手動驗證。評審視角的完整復盤與剩餘風險見 [`JUDGE-REVIEW.md`](JUDGE-REVIEW.md)。

---

## 14. 無障礙與響應式

- **桌面**：1100px 以上固定 236px 側欄；主要內容 840px 外軌、776px 內軌。
- **平板**：保留頂部導覽，不硬塞側欄。
- **手機**：單欄、底部導覽；入口 CTA 在部分較矮螢幕仍需小幅滾動（已知限制）。
- **鍵盤**：情緒尺有 `:focus-visible`；呼吸層有 focus trap 與返回；Modal 有 Escape。
- **螢幕閱讀器**：步驟條使用 list 語意與 `aria-current`；chat 有 polite live region；篩選與分享層級有 `aria-pressed`。
- **減少動態**：`prefers-reduced-motion` 下關閉非必要動畫；靜態呼吸頁不自動播放。
- **對比與字級**：以奶油紙色與松綠為主；尚未完成 WCAG 2.2 AA 全套審計，不應宣稱已完全合規。

---

## 15. 疑難排解

| 問題 | 可能原因 | 處理 |
|---|---|---|
| 頁面空白／JS 錯誤 | 快取舊檔、HTML 損壞 | Ctrl+F5；確認 `?v=6.0`；`node --check frontend/assets/app.js` |
| 登入沒反應 | Authorized domains 未加、Firebase Auth 未啟用 | 到 Firebase Console 補網域與 Sign-in method |
| `/api/me` 503 | `.env` 沒被讀到、Project ID／Web Key 缺失 | 確認根目錄 `.env`；看 `/api/health` 的 `firebase` |
| 登入成功但卡片空白 | Firestore Rules 未發布、`FIREBASE_STRICT=1` 寫入失敗 | 發布規則；本機可先設 `FIREBASE_STRICT=0` 排查 |
| 一直「本機引導模式」 | MaaS Key 缺失／錯誤、模型 timeout | `python check_ai.py`；看 `/api/health` 的 `keyConfigured` |
| MaaS 401 | Key 錯誤或區域不對 | 到中國-香港區域重建 Key；不要用其他區域 |
| PythonAnywhere 404／連不上 MaaS | 免費出站白名單 | 使用 Cloudflare Worker，`MAAS_API_BASE` 指向 `/v2` |
| 輔導員看不到信件 | `users/{uid}.role` 不是 `counselor`，或學生未分享 | 檢查 Firestore user 文件與分享狀態 |
| 卡片在 Render 重啟後消失 | `/tmp` 暫存、Firestore 未鏡像 | 確認 `FIREBASE_STRICT=1` 與 Firestore 寫入；登入後回填 |
| 危機詞誤攔 | 詞庫比對的是文字，不是語意 | 可調整詞庫，但不要為了演示關掉攔截 |
| `database is locked` | 同時寫入過多／長交易 | 確認只有單一程序；正式多實例改用外部資料庫 |
| 中文亂碼 | 檔案不是 UTF-8 | 所有 HTML／JS／CSS／Markdown 以 UTF-8 儲存 |

---

## 16. 已知限制與下一步

### 16.1 現在的限制

- **沒有臨床效度研究**：這是一個產品原型，不能聲稱改善憂鬱、焦慮或自傷風險。
- **沒有大規模可用性測試**：目前是設計演練與 headless DOM 驗證，不是 5–8 位學生的正式測試。
- **單一輔導員角色**：所有已授權信件都可被同一角色看到；沒有個案分配或校內隔離。
- **匿名有限**：Firebase 仍建立匿名帳號；換裝置前需綁定郵箱。
- **沒有完整帳號刪除／資料匯出**：目前只有分享撤回與卡片層級操作。
- **限流只在單進程記憶體**：多實例部署需 Redis 等共享儲存。
- **郵箱註冊未驗證**：演示級別。
- **Render SQLite 不持久**：依賴 Firestore 回填。
- **手機入口 CTA**：在 844px 高裝置仍需小幅滾動。
- **Modal 焦點**：呼吸層有完整 focus trap／return；其他 modal 尚未統一。
- **沒有 CI／E2E**：目前靠單元測試與手動流程。

### 16.2 下一步優先級

1. 以有效 MaaS Key 做三次真實 CBT 對話與 schema 驗證，留下可重現紀錄。
2. 補 CI（`unittest` + JS syntax + HTML stack）與 Playwright 流程測試。
3. 做 5–8 位學生的可用性測試，特別是手機入口 CTA 與暫停流程。
4. 帳號刪除／資料匯出；輔導員個案分配；多校隔離。
5. 完整 WCAG 2.2 AA 審計與鍵盤／螢幕閱讀器測試。
6. 把限流改為 Redis；把 SQLite 換成正式資料庫（若多實例）。

---

## 17. 文件索引

| 文件 | 給誰看 | 內容 |
|---|---|---|
| [`UX-FLOW.md`](UX-FLOW.md) | 產品／設計／評審 | 學生視角流程樹、決策點、每個畫面的心理狀態 |
| [`JUDGE-REVIEW.md`](JUDGE-REVIEW.md) | 評審／產品 | 十個維度的全面復盤、已修問題、剩餘風險、驗收腳本 |
| [`CHANGELOG.md`](CHANGELOG.md) | 開發／維護 | v6.0 與 v5.x 的修復紀錄 |
| [`FIREBASE-SETUP.md`](FIREBASE-SETUP.md) | 第一次用 Firebase 的人 | Auth、Firestore、Rules、輔導員角色、常見錯誤 |
| [`RENDER.md`](RENDER.md) | 部署 | GitHub + Render 免費方案、環境變數、注意事項 |
| [`PYTHONANYWHERE.md`](PYTHONANYWHERE.md) | 部署（替代路線） | PA WSGI、virtualenv、Cloudflare Worker |
| [`firebase/firestore.rules`](firebase/firestore.rules) | 安全／部署 | 可直接貼上的 Firestore 規則 |
| [`cloudflare/ai-proxy.js`](cloudflare/ai-proxy.js) | 部署（PA） | MaaS 反向代理 Worker |

---

## 18. 安全與臨床聲明

### 18.1 不是醫療服務

解憂樹洞是低強度、結構化的自我覺察工具，**不是**：

- 心理治療、精神科診斷或藥物建議；
- 危機評估、風險分級或急難救助；
- 取代輔導員、醫生或可信任成人的專業判斷。

如果你或身邊的人正處於立即危險，請聯絡當地緊急服務。澳門相關熱線包括：

- **2852 5222**
- **2826 1126**
- **999**

### 18.2 AI 的限制

- AI 可能誤解文本、給出不合適的整理，或漏掉重要的臨床訊號。
- 偏誤標籤只是「一個可能的思考慣性」，不是診斷。
- 備援模式是規則式引導，不是模型生成；介面會明示。
- 不要把人與 AI 的對話當作唯一支持來源。

### 18.3 安全披露

請勿在公開 issue、截圖或聊天中貼出：

- 真實 MaaS API Key；
- Firebase Service Account JSON；
- 學生的真實姓名、學校、個案內容；
- 任何可識別的輔導記錄。

若發現安全問題，請先私下聯絡維護者，不要在公開 issue 貼出可利用細節。

---

## 19. 專案背景、授權與致謝

### 19.1 專案背景

本專案源自 **華為 ICT 大賽 2026–2027 澳門站 · AI 創新賽道（高中組 · 題目二）** 的產品原型，目標是把「AI 引導 + CBT 思維梳理 + 有限度師生共感」做成一個可演示、可部署、可檢查的系統。

它不是一個只靠前端假文案的 demo：

- AI 由後端真實呼叫；
- 失敗時有明確標示的備援；
- 卡片與分享有伺服器端狀態；
- 危機詞有前後端雙層攔截；
- 有一個可重複執行的測試與驗收流程。

### 19.2 授權

本專案目前**沒有附上 `LICENSE` 檔**，因此預設保留所有權利。若你要把這個專案開源、商用或再發布，請先由維護者補上合適的授權條款，不要直接假設可以任意使用。

### 19.3 致謝

- 華為雲 MaaS（DeepSeek 模型）提供 AI 推理；
- Firebase Authentication／Firestore 提供登入與雲端資料；
- FastAPI、Pydantic、Uvicorn 與開源社群提供後端基礎；
- 所有參與流程演練、設計回饋與安全檢查的人。

---

<p align="center">
  <sub>解憂樹洞 · 先讓念頭放下來，再陪它慢慢鬆開。</sub>
</p>
