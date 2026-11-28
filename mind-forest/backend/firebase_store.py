# -*- coding: utf-8 -*-
"""Firebase Auth 驗證 + Firestore REST 存取（不依賴 gRPC / service account）。

- ID Token 用 Identity Toolkit 的 accounts:lookup 驗證，避免本地 RSA 依賴。
- Firestore 走 HTTPS REST，PythonAnywhere / Render 都能用。
- 所有請求都用「使用者自己的 ID Token」，權限由 firestore.rules 決定。
"""
import hashlib
import json
import os
import secrets
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Dict, Iterable, List, Optional

PROJECT_ID = os.environ.get("FIREBASE_PROJECT_ID", "").strip()
WEB_API_KEY = os.environ.get("FIREBASE_WEB_API_KEY", "").strip()
ENABLED = bool(PROJECT_ID and WEB_API_KEY)

FIRESTORE_BASE = (
    f"https://firestore.googleapis.com/v1/projects/{PROJECT_ID}/databases/(default)/documents"
)

_token_cache: Dict[str, tuple] = {}
_cache_lock = threading.Lock()
TOKEN_CACHE_SECONDS = 60


class FirebaseError(Exception):
    """Firebase 驗證或 Firestore 存取失敗。"""

    def __init__(self, message: str, status: int = 0):
        super().__init__(message)
        self.status = status


def _post_json(url: str, payload: Dict[str, Any], timeout: int = 20) -> Dict[str, Any]:
    req = urllib.request.Request(
        url,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8", "ignore")
        try:
            detail = json.loads(raw).get("error", {})
        except json.JSONDecodeError:
            detail = {"message": raw[:300]}
        raise FirebaseError(
            str(detail.get("message") or "Firebase 請求失敗")[:200], exc.code
        ) from exc
    except (urllib.error.URLError, TimeoutError) as exc:
        raise FirebaseError("連線 Firebase 失敗") from exc


def verify_id_token(id_token: str) -> Dict[str, Any]:
    """回傳 {uid,email,isAnonymous,displayName}；失敗丟 FirebaseError(401)。"""
    if not ENABLED:
        raise FirebaseError("Firebase 尚未設定", 503)
    if not id_token or len(id_token) > 4096:
        raise FirebaseError("登入憑證格式不正確", 401)
    digest = hashlib.sha256(id_token.encode("utf-8")).hexdigest()
    now = time.time()
    with _cache_lock:
        cached = _token_cache.get(digest)
        if cached and cached[0] > now:
            return dict(cached[1])

    url = (
        "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key="
        + urllib.parse.quote(WEB_API_KEY, safe="")
    )
    data = _post_json(url, {"idToken": id_token})
    users = data.get("users") or []
    if not users:
        raise FirebaseError("登入憑證無效或已過期", 401)
    user = users[0]
    uid = str(user.get("localId") or "")
    if not uid:
        raise FirebaseError("登入憑證缺少 uid", 401)
    providers = [
        str(p.get("providerId") or "")
        for p in (user.get("providerUserInfo") or [])
        if isinstance(p, dict)
    ]
    claims = {
        "uid": uid,
        "email": str(user.get("email") or ""),
        "isAnonymous": not providers,
        "displayName": str(user.get("displayName") or ""),
    }
    with _cache_lock:
        _token_cache[digest] = (now + TOKEN_CACHE_SECONDS, claims)
        if len(_token_cache) > 2000:
            for key, (exp, _) in list(_token_cache.items())[:500]:
                if exp < now:
                    _token_cache.pop(key, None)
    return claims


# ------------------------------------------------------------ firestore ----
def _to_value(value: Any) -> Dict[str, Any]:
    if value is None:
        return {"nullValue": None}
    if isinstance(value, bool):
        return {"booleanValue": value}
    if isinstance(value, int):
        return {"integerValue": str(value)}
    if isinstance(value, float):
        return {"doubleValue": value}
    if isinstance(value, str):
        return {"stringValue": value}
    if isinstance(value, dict):
        return {
            "mapValue": {
                "fields": {str(k): _to_value(v) for k, v in value.items()}
            }
        }
    if isinstance(value, (list, tuple)):
        return {"arrayValue": {"values": [_to_value(v) for v in value]}}
    return {"stringValue": str(value)}


def _from_value(value: Dict[str, Any]) -> Any:
    if not isinstance(value, dict):
        return None
    if "nullValue" in value:
        return None
    if "booleanValue" in value:
        return bool(value["booleanValue"])
    if "integerValue" in value:
        try:
            return int(value["integerValue"])
        except (TypeError, ValueError):
            return 0
    if "doubleValue" in value:
        try:
            return float(value["doubleValue"])
        except (TypeError, ValueError):
            return 0.0
    if "stringValue" in value:
        return str(value["stringValue"])
    if "mapValue" in value:
        return _from_fields((value["mapValue"] or {}).get("fields") or {})
    if "arrayValue" in value:
        return [_from_value(v) for v in (value["arrayValue"] or {}).get("values") or []]
    return None


def _from_fields(fields: Dict[str, Any]) -> Dict[str, Any]:
    return {str(k): _from_value(v) for k, v in (fields or {}).items()}


def _doc_to_dict(document: Dict[str, Any]) -> Dict[str, Any]:
    out = _from_fields(document.get("fields") or {})
    name = str(document.get("name") or "")
    out["id"] = name.rsplit("/", 1)[-1] if name else ""
    return out


class FirestoreClient:
    def __init__(self, id_token: str):
        if not ENABLED:
            raise FirebaseError("Firebase 尚未設定", 503)
        self.token = id_token

    def _request(
        self,
        method: str,
        path: str,
        body: Optional[Dict[str, Any]] = None,
        query: Optional[Dict[str, Any]] = None,
        timeout: int = 20,
    ) -> Dict[str, Any]:
        url = FIRESTORE_BASE + "/" + path.lstrip("/")
        if query:
            url += "?" + urllib.parse.urlencode(query, doseq=True)
        data = (
            json.dumps(body, ensure_ascii=False).encode("utf-8")
            if body is not None
            else None
        )
        req = urllib.request.Request(
            url,
            data=data,
            headers={
                "Authorization": "Bearer " + self.token,
                "Content-Type": "application/json",
            },
            method=method,
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                raw = resp.read().decode("utf-8")
                return json.loads(raw) if raw else {}
        except urllib.error.HTTPError as exc:
            raw = exc.read().decode("utf-8", "ignore")
            try:
                msg = json.loads(raw).get("error", {}).get("message", "")
            except json.JSONDecodeError:
                msg = raw[:200]
            raise FirebaseError(str(msg or "Firestore 請求失敗")[:200], exc.code) from exc
        except (urllib.error.URLError, TimeoutError) as exc:
            raise FirebaseError("連線 Firestore 失敗") from exc

    def get_doc(self, collection: str, doc_id: str) -> Optional[Dict[str, Any]]:
        try:
            data = self._request("GET", f"{collection}/{doc_id}")
        except FirebaseError as exc:
            if exc.status == 404:
                return None
            raise
        return _doc_to_dict(data)

    def _write_doc(
        self, collection: str, doc_id: str, fields: Dict[str, Any], create: bool
    ) -> Dict[str, Any]:
        encoded = {str(k): _to_value(v) for k, v in fields.items()}
        if create:
            try:
                return self._request(
                    "POST",
                    collection,
                    {"fields": encoded},
                    {"documentId": doc_id},
                )
            except FirebaseError as exc:
                if exc.status != 409:
                    raise
        masks = list(encoded.keys())
        return self._request(
            "PATCH",
            f"{collection}/{doc_id}",
            {"fields": encoded},
            {"updateMask.fieldPaths": masks},
        )

    def set_doc(self, collection: str, doc_id: str, fields: Dict[str, Any]) -> None:
        self._write_doc(collection, doc_id, fields, create=False)

    def create_doc(self, collection: str, doc_id: str, fields: Dict[str, Any]) -> None:
        self._write_doc(collection, doc_id, fields, create=True)

    def delete_doc(self, collection: str, doc_id: str) -> None:
        try:
            self._request("DELETE", f"{collection}/{doc_id}")
        except FirebaseError as exc:
            if exc.status != 404:
                raise

    def query_owner(
        self, collection: str, owner_uid: str, limit: int = 100
    ) -> List[Dict[str, Any]]:
        body = {
            "structuredQuery": {
                "from": [{"collectionId": collection}],
                "where": {
                    "fieldFilter": {
                        "field": {"fieldPath": "ownerUid"},
                        "op": "EQUAL",
                        "value": {"stringValue": owner_uid},
                    }
                },
                "limit": limit,
            }
        }
        data = self._request("POST", ":runQuery", body)
        out: List[Dict[str, Any]] = []
        for item in data if isinstance(data, list) else []:
            doc = item.get("document")
            if doc:
                out.append(_doc_to_dict(doc))
        return out

    def list_collection(self, collection: str, limit: int = 500) -> List[Dict[str, Any]]:
        body = {
            "structuredQuery": {
                "from": [{"collectionId": collection}],
                "limit": limit,
            }
        }
        data = self._request("POST", ":runQuery", body)
        out: List[Dict[str, Any]] = []
        for item in data if isinstance(data, list) else []:
            doc = item.get("document")
            if doc:
                out.append(_doc_to_dict(doc))
        return out


# --------------------------------------------------------------- users ----
def new_anon_id() -> str:
    return f"#林間旅人-{secrets.randbelow(900) + 100}"


def ensure_user(
    client: FirestoreClient,
    uid: str,
    email: str = "",
    is_anonymous: bool = False,
    display_name: str = "",
) -> Dict[str, Any]:
    doc = client.get_doc("users", uid)
    if doc:
        # 補齊舊資料缺欄位，不覆蓋 role（輔導員由 Console 設定）
        if not doc.get("anonId") or not doc.get("role"):
            doc["anonId"] = doc.get("anonId") or new_anon_id()
            doc["role"] = doc.get("role") or "student"
            client.set_doc(
                "users",
                uid,
                {
                    "role": doc["role"],
                    "anonId": doc["anonId"],
                    "displayName": doc.get("displayName") or doc["anonId"],
                    "email": doc.get("email") or email,
                    "createdAt": int(doc.get("createdAt") or time.time() * 1000),
                },
            )
        return doc

    anon = new_anon_id()
    fields = {
        "role": "student",
        "anonId": anon,
        "displayName": display_name or anon,
        "email": email,
        "createdAt": int(time.time() * 1000),
    }
    client.create_doc("users", uid, fields)
    fields["id"] = uid
    return fields
