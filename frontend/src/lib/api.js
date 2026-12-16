import { localEngine } from "./localEngine";

const TOKEN_KEY = "mirra_device_token";
const API_BASE = (import.meta.env.VITE_API_BASE || "").replace(/\/$/, "");

export function getDeviceToken() {
  let tok = localStorage.getItem(TOKEN_KEY);
  if (!tok) {
    tok = "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(TOKEN_KEY, tok);
  }
  return tok;
}

let backendPromise = null;

function hasLiveBackend() {
  if (backendPromise) return backendPromise;
  if (!API_BASE && typeof window !== "undefined" && window.location.hostname.endsWith(".github.io")) {
    backendPromise = Promise.resolve(false);
    return backendPromise;
  }
  backendPromise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1400);
    try {
      const resp = await fetch(`${API_BASE}/api/health`, { signal: controller.signal });
      clearTimeout(timer);
      if (!resp.ok) return false;
      const j = await resp.json().catch(() => null);
      return Boolean(j && j.ok && j.service === "mirra");
    } catch {
      clearTimeout(timer);
      return false;
    }
  })();
  return backendPromise;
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
      const resp = await fetch(`${API_BASE}${path}`, { ...options, headers });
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
  getSession: async (lang = "vi") =>
    (await hasLiveBackend())
      ? reqWithRetry(`/api/session?lang=${encodeURIComponent(lang)}`, { method: "GET" }).then((r) => r.data)
      : localEngine.getSession(),

  patchProfile: async (body) =>
    (await hasLiveBackend())
      ? reqWithRetry("/api/profile", { method: "PATCH", body: JSON.stringify(body) }).then((r) => r.data)
      : localEngine.patchProfile(body),

  assess: async (body) =>
    (await hasLiveBackend())
      ? reqWithRetry("/api/assess", { method: "POST", body: JSON.stringify(body) })
      : localEngine.assess(body),

  getAssessment: async (id) =>
    (await hasLiveBackend())
      ? reqWithRetry(`/api/assessments/${encodeURIComponent(id)}`, { method: "GET" }).then((r) => r.data)
      : localEngine.getAssessment(id),

  deleteAssessment: async (id) =>
    (await hasLiveBackend())
      ? reqWithRetry(`/api/assessments/${encodeURIComponent(id)}`, { method: "DELETE" }).then((r) => r.data)
      : localEngine.deleteAssessment(id),

  createCheckout: async (body) =>
    (await hasLiveBackend())
      ? reqWithRetry("/api/checkout", { method: "POST", body: JSON.stringify(body) }).then((r) => r.data)
      : localEngine.createCheckout(body),

  confirmSandboxOrder: async (orderId) =>
    (await hasLiveBackend())
      ? reqWithRetry(`/api/orders/${encodeURIComponent(orderId)}/confirm-sandbox`, { method: "POST" }).then((r) => r.data)
      : localEngine.confirmSandboxOrder(orderId),

  createPair: async (body) =>
    (await hasLiveBackend())
      ? reqWithRetry("/api/pairs", { method: "POST", body: JSON.stringify(body) }).then((r) => r.data)
      : localEngine.createPair(body),

  joinPair: async (code, body) =>
    (await hasLiveBackend())
      ? reqWithRetry(`/api/pairs/${encodeURIComponent(code)}/join`, { method: "POST", body: JSON.stringify(body) }).then((r) => r.data)
      : localEngine.joinPair(code, body),

  getPair: async (code, shareToken = "") =>
    (await hasLiveBackend())
      ? reqWithRetry(`/api/pairs/${encodeURIComponent(code)}`, { method: "GET" }).then((r) => r.data)
      : localEngine.getPair(code, shareToken)
};
