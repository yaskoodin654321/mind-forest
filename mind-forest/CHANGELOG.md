# 版本紀錄

本檔案保留工程與產品層面的變更紀錄；產品定位、安裝與 API 說明請看 [README.md](README.md)。

## v6.0 — 正式命名與體驗復盤

- 全站品牌統一為 **解憂樹洞**；瀏覽器標題、Meta／OG、入口、Header、側欄、底部導覽、分頁標題、PNG 檔名、AI 角色設定與 FastAPI 標題同步更新。
- 前端資源版本升至 `?v=6.0`，避免瀏覽器繼續使用舊品牌快取。
- 靜態小憩頁改為不自動播放的呼吸預覽；只有按下開始才進入 4／2／6 秒導引層。
- 收尾頁改為中性預設值，先更新 slider 與文字再顯示 panel，消除「7 → 4」舊數值閃現。
- 卡片冊空篩選文案分為「完全沒有卡片」與「此篩選沒有卡片」兩種，後者提供「看全部卡片」。
- 重新調整分享時，保留原本的匿名層級、摘要／原文範圍、稱呼、聯絡時段與協助期待。
- 已分享的卡片在拆解收尾頁正確顯示「已授權 · 匿名／半匿名／實名」，不再誤顯示「私密保存」。
- 修正進入拆解室時瀏覽器標題重複品牌名的問題；卡片冊與小憩使用獨立標題。
- Chat 區新增 `#chat-announcer` polite live region，只朗讀最新 AI 回覆。
- 篩選、分享層級與協助期待的按鈕補上 `aria-pressed`；情緒尺補 `:focus-visible`；Modal 補 `role="dialog"` 與 `aria-modal`。
- 後端 `sharedMeta` 加入 `contactInfo`，讓再次調整分享時可以預填聯絡時段。

## v5.x — 接手修復與 AI 真實化

### 致命缺陷

- 修正 `frontend/assets/app.js` 的 `trendHtml()` 缺少括號，前端 JS 原本完全無法解析。
- 修正 `card_row_to_dict(r, conn)` 的呼叫參數，`GET/POST /api/cards` 不再必定 500。
- SQLite 連線改為正確關閉，避免長期執行耗盡檔案描述符。
- 學生端改由卡片 `sharedMeta` 計算「有回信」狀態，紅點不會永遠不出現。
- 輔導員把分享升級至 Lv.3 後，同步更新學生卡片上的 `shared_meta_json`。
- 密碼雜湊迭代由 12 萬提升至 21 萬；`check_secret()` 兼容舊雜湊，既有帳號可繼續登入。

### 安全加固

- Token 改為雜湊儲存；舊明文 token 於啟動後失效。
- 新增登出端點，登出即撤銷伺服器端 token。
- 登入／註冊、AI 引導、分享、回信加入限流與 `Retry-After`。
- API 不再回傳 `ownerAccountId` / `sourceCardId`；錯誤訊息不透露示範 PIN。
- CORS 預設關閉，需 `ALLOWED_ORIGINS` 顯式開啟；加入 CSP 與安全響應頭。
- 所有輸入加入長度、數量與型別上限；代號、郵箱格式校驗；卡片欄位正規化。
- 危機詞庫擴充繁簡與英文；模型輸出先過危機詞，再過固定 schema 白名單；不合格重試一次，仍不合格回 502。
- 模型呼叫加入併發信號量、逾時與 HTTP 錯誤處理；提示詞使用 JSON 資料邊界降低注入風險。
- `SEED_DEMO=0` 且仍使用預設輔導員授權碼時拒絕註冊；啟動時輸出高風險配置警告。
- 新增郵箱與代號唯一索引、查詢索引；輔導員信件列表有 500 筆硬上限。

### AI 真實化與固定流程

- 移除「模板冒充模型」的預設路徑；`fallback_step()` 只在模型呼叫回 502／503 且 `AI_FALLBACK=1` 時啟用，回應帶 `fallback: true`，前端明示「本機引導模式」。
- CBT 改為伺服器狀態機：前端只送 `{sessionId, userInput}`，不能指定 step；越級回 409，逾時回 410。
- 模型輸出固定 schema；前兩階段為 `empathy + question + biasType/biasExplain + quickReplies`，第三階段為 `empathy + summary + microActionOptions`。
- 新增輔導員限定的 `POST /api/ai/selftest` 與 `backend/check_ai.py`，可確認真的呼叫到模型。
- 切換至華為雲 MaaS 標準 API V2（`ap-southeast-1` / `deepseek-v4.1-flash-1017`），加入 `stream:false` 與 `response_format` 兼容重試。
- 新增 `backend/wsgi.py` + `a2wsgi`，支援 PythonAnywhere；`cloudflare/ai-proxy.js` 處理 PA 免費帳號的出站白名單限制。

### 體驗與無障礙

- 桌面改為 1100px 以上固定側欄，平板保留頂部導覽，手機使用底部導覽。
- 書寫入口與對話維持同一條 840px／776px 單欄軌道，不把 CBT 先後邏輯拆成左右兩欄。
- 情緒尺的 10 個刻度、把手與 `01／05／10` 標記對齊。
- 入口不預設分類與張力；收尾不預設改善幅度；微行動不替學生預選。
- 對話可暫停、呼吸、保存離開、找支援或二次確認重來；進度只暫存目前裝置，七天內可接續。
- 分享採雙開關：身分層級（匿名／半匿名／實名）與內容粒度（摘要／原文／兩者）由學生逐次選擇，可撤回。
- 靜態呼吸頁與導引層分離；圓圈、文字與 12 秒循環同步，支援 `prefers-reduced-motion`。
