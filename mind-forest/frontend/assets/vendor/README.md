# 自帶 Firebase Web SDK

這些檔案是 Firebase JavaScript SDK `10.14.1` 的 compat 版本，從官方 gstatic CDN 下載後放在專案內，避免使用者網路無法連上 `www.gstatic.com`（例如中國大陸網路）時整個登入介面失效。

| 檔案 | 來源 |
|---|---|
| `firebase-app-compat.js` | `https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js` |
| `firebase-auth-compat.js` | `https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js` |

授權：Apache License 2.0（Firebase JS SDK）。

升級時請同時下載兩個檔案並更新版本；不要只換其中一個，compat 版本必須一致。
