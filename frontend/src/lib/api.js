const TOKEN_KEY = "mirra_device_token";

export function getDeviceToken() {
  let tok = localStorage.getItem(TOKEN_KEY);
  if (!tok) {
    tok = "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(TOKEN_KEY, tok);
  }
  return tok;
}

async function reqWithRetry(path, options = {}, retries = 3) {
  const headers = {
    "Content-Type": "application/json",
    "X-Device-Token": getDeviceToken(),
    ...(options.headers || {})
  };
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      const resp = await fetch(path, { ...options, headers });
      const data = await resp.json().catch(() => ({}));
      if (resp.status === 402) return { status: 402, data };
      if (!resp.ok) {
        const err = new Error(data.detail || data.message || `HTTP ${resp.status}`);
        err.status = resp.status;
        throw err;
      }
      return { status: resp.status, data };
    } catch (e) {
      lastErr = e;
      if (e.status && e.status < 500) throw e;
      if (i < retries - 1) await new Promise((r) => setTimeout(r, 1200));
    }
  }
  throw lastErr;
}

export const api = {
  getSession: (lang = "vi") => reqWithRetry(`/api/session?lang=${encodeURIComponent(lang)}`, { method: "GET" }).then((r) => r.data),
  patchProfile: (body) => reqWithRetry("/api/profile", { method: "PATCH", body: JSON.stringify(body) }).then((r) => r.data),
  restoreProfile: (recoveryKey) =>
    reqWithRetry("/api/profile/restore", { method: "POST", body: JSON.stringify({ recovery_key: recoveryKey }) }).then((r) => r.data),
  getSynthesis: (lang = "vi") => reqWithRetry(`/api/synthesis?lang=${encodeURIComponent(lang)}`, { method: "GET" }).then((r) => r.data),
  getDaily: () => reqWithRetry("/api/daily", { method: "GET" }).then((r) => r.data),
  postDaily: (moodKey, lang = "vi") =>
    reqWithRetry("/api/daily", { method: "POST", body: JSON.stringify({ mood_key: moodKey, lang }) }).then((r) => r.data),
  assess: (body) => reqWithRetry("/api/assess", { method: "POST", body: JSON.stringify(body) }),
  getAssessment: (id) => reqWithRetry(`/api/assessments/${encodeURIComponent(id)}`, { method: "GET" }).then((r) => r.data),
  getPublicShare: (slug) => reqWithRetry(`/api/share/${encodeURIComponent(slug)}`, { method: "GET" }).then((r) => r.data),
  deleteAssessment: (id) => reqWithRetry(`/api/assessments/${encodeURIComponent(id)}`, { method: "DELETE" }).then((r) => r.data),
  getOrders: () => reqWithRetry("/api/orders", { method: "GET" }).then((r) => r.data),
  getOrder: (id) => reqWithRetry(`/api/orders/${encodeURIComponent(id)}`, { method: "GET" }).then((r) => r.data),
  createCheckout: (body) => reqWithRetry("/api/checkout", { method: "POST", body: JSON.stringify(body) }).then((r) => r.data),
  confirmSandboxOrder: (orderId) =>
    reqWithRetry(`/api/orders/${encodeURIComponent(orderId)}/confirm-sandbox`, { method: "POST" }).then((r) => r.data),
  getMyPairs: () => reqWithRetry("/api/pairs", { method: "GET" }).then((r) => r.data),
  createPair: (body) => reqWithRetry("/api/pairs", { method: "POST", body: JSON.stringify(body) }).then((r) => r.data),
  joinPair: (code, body) =>
    reqWithRetry(`/api/pairs/${encodeURIComponent(code)}/join`, { method: "POST", body: JSON.stringify(body) }).then((r) => r.data),
  getPair: (code) => reqWithRetry(`/api/pairs/${encodeURIComponent(code)}`, { method: "GET" }).then((r) => r.data)
};
