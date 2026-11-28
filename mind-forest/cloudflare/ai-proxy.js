/**
 * 華為雲 MaaS 反向代理（Cloudflare Worker）
 *
 * 用途：PythonAnywhere 免費帳號只能訪問白名單域名，
 * `api-ap-southeast-1.modelarts-maas.com` 不在白名單，因此由 Worker 轉發。
 *
 * 部署方式（Cloudflare 控制台，免費）：
 * 1. Workers & Pages → Create → Worker，貼上本檔。
 * 2. Settings → Variables：
 *    - MAAS_API_KEY = 你的華為雲 MaaS API Key（加密）
 *    - PROXY_TOKEN  = 隨機長字串，後端用它證明請求來自本專案
 * 3. Deploy；把 `https://<worker>.<子域>.workers.dev/v2` 填到後端 MAAS_API_BASE。
 * 4. 後端 .env 設 AI_PROXY_TOKEN=同一個 PROXY_TOKEN。
 *
 * 注意：Worker 只轉發 chat/completions，不暴露 /models 或其他管理接口。
 */
const UPSTREAM = "https://api-ap-southeast-1.modelarts-maas.com/v2/chat/completions";
const MAX_BODY = 200_000;

function json(status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return json(405, { error: "method_not_allowed" });
    }
    const url = new URL(request.url);
    if (url.pathname !== "/v2/chat/completions") {
      return json(404, { error: "not_found" });
    }
    if (!env.MAAS_API_KEY) {
      return json(503, { error: "upstream_not_configured" });
    }
    if (env.PROXY_TOKEN && request.headers.get("X-Proxy-Token") !== env.PROXY_TOKEN) {
      return json(401, { error: "unauthorized" });
    }

    const text = await request.text();
    if (text.length > MAX_BODY) {
      return json(413, { error: "payload_too_large" });
    }
    let body;
    try {
      body = JSON.parse(text);
    } catch {
      return json(400, { error: "invalid_json" });
    }
    if (!body || typeof body !== "object" || !Array.isArray(body.messages)) {
      return json(400, { error: "invalid_payload" });
    }

    let upstream;
    try {
      upstream = await fetch(UPSTREAM, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + env.MAAS_API_KEY,
        },
        body: JSON.stringify(body),
      });
    } catch {
      return json(502, { error: "upstream_unreachable" });
    }

    const out = await upstream.text();
    return new Response(out, {
      status: upstream.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  },
};
