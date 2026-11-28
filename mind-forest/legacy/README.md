# 舊版單檔原型

`解憂樹洞.html` 是早期單檔原型，只保留作為設計參考，**不是目前部署入口**。

正式前後端在：

- `frontend/index.html`
- `backend/app.py`

請不要雙擊這個 HTML 當成正式版使用；它沒有 Firebase 登入，也沒有新的 CBT 流程。

`mindforest-demo.db` 是舊版 SQLite 演示資料的封存檔，包含 `acct-demo-*` 與測試帳號；正式後端第一次啟動會建立新的空資料庫，不會使用這個檔案。
