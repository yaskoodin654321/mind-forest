# Firebase 設定手冊（給第一次用 Firebase 的你）

> 目前狀態：**Firebase Auth + Firestore 已接入後端**。匿名登入、郵箱登入、註冊與「匿名轉郵箱」都在前端用 Firebase SDK 完成；後端用 ID Token 驗證，並用同一個 Token 透過 Firestore REST 存取。SQLite 只作為本地快取，Render 重啟時會從 Firestore 回填。
>
> 目前已實測：匿名登入 → 存卡片 → 刪掉本機 SQLite → 重新登入，卡片會從 Firestore 回填；`FIREBASE_STRICT=1` 下寫入也回 200。若你之後改規則或換 Firebase 專案，再依第 3 節重新發布。

你的專案設定（已核對）：

| 欄位 | 值 |
|---|---|
| Project ID | `mind-forest-7f52f` |
| Auth domain | `mind-forest-7f52f.firebaseapp.com` |
| Web API Key | `AIzaSyAoZDgLExtsd_yjK1qPoYgJs76KcP7VWUA` |
| App ID | `1:536625416767:web:a53c2e581ef32eb7e1868a` |

Web API Key 是公開識別碼，可以放前端；**Service Account JSON 和華為雲 Key 不行**。

上線前建議到 Google Cloud Console → APIs & Services → Credentials，把這把 browser key 限制到：

- HTTP referrers：`localhost`、你的 Render 網域
- API restrictions：Identity Toolkit API、Cloud Firestore API

這不能防有心人完全盜用（前端金鑰本來就公開），但能大幅降低被拿去刷配額的風險。

## 0. Firebase SDK 已自帶，不依賴 gstatic

`frontend/index.html` 現在載入：

```text
/assets/vendor/firebase-app-compat.js
/assets/vendor/firebase-auth-compat.js
```

不是從 `www.gstatic.com` 載入。這樣即使你的網路無法連 Google CDN（中國大陸常見），登入介面本身仍會出現；只有實際登入時才需要連 `identitytoolkit.googleapis.com`。若你的網路連 Google API 也不通，Firebase 登入仍會失敗，這是網路層問題，不是程式沒載入。

## 1. 啟用登入方式

Firebase Console → Authentication → Sign-in method：

1. **Anonymous**：已啟用（我用你的 Web API Key 測試過，成功拿到 uid）。
2. **Email/Password**：按 Enable。學生的「綁定郵箱」與輔導員登入會用到。

Authentication → Settings → Authorized domains：

- `localhost`（本機）
- `<你的PA用戶名>.pythonanywhere.com`
- 之後若用自訂網域，再加進去。

## 2. 建立 Firestore

Firebase Console → Firestore Database：

- 若還沒建立：Create database → 選 **Production mode**（不要 test mode）→ 地區選香港或新加坡（離澳門/香港近）。
- 你的專案目前已有資料庫，但規則是預設拒絕；下一步貼規則。

## 3. 貼上安全規則

打開 `firebase/firestore.rules`，整份複製到 Console → Firestore → Rules → Publish。

規則的重點：

- 學生只能讀寫 `ownerUid == 自己 uid` 的卡片、分享、AI 階段。
- 輔導員（`users/{uid}.role == "counselor"`）可讀所有 `shares`，但只能改 `reply`。
- 學生不能自己把 `role` 改成 counselor。

> 規則裡的 `isCounselor()` 會讀取自己的 `users/{uid}`；所以輔導員的 user 文件必須先存在，且 role 是 `counselor`。

## 3.5 加入正式網域

Firebase Console → Authentication → Settings → Authorized domains，加入：

- `localhost`（本機通常已在）
- 你的 Render 網址，例如 `mind-forest.onrender.com`

沒加入時，前端會出現 `auth/unauthorized-domain`，登入按鈕看似沒反應。

## 4. 建立輔導員帳號（手動一次）

因為不把管理權限交給前端，輔導員升級只能在 Console 做：

1. Authentication → Users → Add user：填輔導員郵箱與密碼。
2. 複製該用戶的 **UID**。
3. Firestore → `users` → Add document，Document ID 填 UID，欄位：

```
role: "counselor"        (string)
anonId: "#輔導員-A"       (string)
displayName: "輔導員 A"   (string)
createdAt: 1730000000000 (number)
```

學生的 `users/{uid}` 文件由後端在第一次登入時建立（`role: "student"`）。

## 5. 實際架構（已接好，免 Service Account）

本專案採用「前端 ID Token + 規則」模式，不需要下載 Service Account JSON：

1. 前端用 Firebase SDK 登入（匿名或郵箱）。
2. 每個 `/api` 請求帶 `Authorization: Bearer <ID Token>`。
3. 後端用 `accounts:lookup` 驗證 Token，取得 uid。
4. 後端用**同一個 Token** 呼叫 Firestore REST；權限由 `firestore.rules` 決定。
5. 卡片／信件寫入 SQLite 後，立即鏡像到 Firestore；登入時再從 Firestore 回填 SQLite。
6. Render 重啟後 SQLite 消失，但登入時會從 Firestore 取回卡片與信件。

限制：後端不能替你升 counselor；那個欄位只能在 Console 手動改（見第 4 節）。

## 6. 接取後的資料模型

```
users/{uid}
  role, anonId, displayName, email, createdAt

cards/{cardId}
  ownerUid, anonId, category, biasType, preStress, postStress,
  card (map), transcript (array), sharedId, sharedMeta (map), createdAt

shares/{shareId}
  ownerUid, anonId, identityLevel, displaySender, contactInfo, scope,
  category, biasType, preStress, postStress, helpPreference,
  card (map), transcript (array), reply (map|null), followUp (map|null), createdAt

cbtSessions/{sessionId}
  ownerUid, category, initialThought, preStress, step, history (array),
  createdAt, updatedAt
```

## 7. 怎麼確認規則真的生效

最簡單：先用瀏覽器匿名登入，拿 ID Token，再用 `curl` 讀自己的 `users/{uid}`。

在 Firebase 專案的网页 Console → Authentication → Users 先看到匿名 uid；或在本機用這段 Python 取得 token（不印出 token）：

```python
import json, urllib.request
API_KEY = "AIzaSyAoZDgLExtsd_yjK1qPoYgJs76KcP7VWUA"
req = urllib.request.Request(
    f"https://identitytoolkit.googleapis.com/v1/accounts:signUp?key={API_KEY}",
    data=json.dumps({"returnSecureToken": True}).encode(),
    headers={"Content-Type": "application/json"},
)
with urllib.request.urlopen(req) as r:
    data = json.loads(r.read())
print("uid:", data["localId"])   # 只印 uid，不印 token
```

把 token 存到環境變數後：

```bash
curl -s \
  -H "Authorization: Bearer $ID_TOKEN" \
  "https://firestore.googleapis.com/v1/projects/mind-forest-7f52f/databases/(default)/documents/users/$UID"
```

- 200：規則與文件都正確。
- 403：規則沒 publish，或文件 ownerUid 不符。
- 404：文件不存在（先由後端建立）。

## 8. 常見坑

| 症狀 | 原因 |
|---|---|
| `auth/operation-not-allowed` | Email/Password 或 Anonymous 沒 Enable |
| `auth/unauthorized-domain` | 當前網域不在 Authorized domains |
| Firestore 403 `Missing or insufficient permissions` | 規則未 publish，或查詢沒有帶 ownerUid |
| 規則編譯錯誤 | 貼上時漏了最外層 `service cloud.firestore { ... }` |
| 輔導員看不到信件 | `users/{uid}.role` 不是 `counselor`，或 UID 貼錯 |
| PA 上 Firestore 連不上 | 用了 gRPC；改成 REST（`googleapis.com` 在 PA 白名單） |

## 9. 免費額度

Spark（免費）方案目前提供：

- Firestore：每日免費讀取/寫入/刪除配額，對校內 demo 足夠。
- Authentication：電子郵件/匿名登入免費。
- 不要在迴圈裡逐筆讀取；列表一次查詢、前端分頁，避免一天用完配額。
