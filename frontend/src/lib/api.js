import { edgeApi } from "./localEngine";

const TOKEN_KEY = "mirra_device_token";
const API_BASE = (import.meta.env.VITE_API_BASE || "").replace(/\/$/, "");
const STATIC_HOST = !API_BASE && /github\.io$|netlify\.app$|pages\.dev$|vercel\.app$/i.test(window.location.hostname);

let transportMode = STATIC_HOST ? "edge" : "server";

export function getTransportMode() {
  return transportMode;
}

function makeRandomToken() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return "dev_" + crypto.randomUUID().replace(/-/g, "");
  }
  return "dev_" + Math.random().toString(36).slice(2) + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function getDeviceToken() {
  let tok = localStorage.getItem(TOKEN_KEY);
  if (!tok || tok.length < 12) {
    tok = makeRandomToken();
    localStorage.setItem(TOKEN_KEY, tok);
  }
  return tok;
}

export function resetDeviceSession() {
  const fresh = makeRandomToken();
  localStorage.setItem(TOKEN_KEY, fresh);
  localStorage.removeItem("mirra_edge_state_v3");
  localStorage.removeItem("mirra_vault_state_v6");
  localStorage.removeItem("mirra_seen_q_v6");
  localStorage.removeItem("mirra_7day_progress_v5");
  sessionStorage.removeItem("mirra_quiz_draft_v3");
  return fresh;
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
      const ct = resp.headers.get("content-type") || "";
      const isJson = ct.includes("application/json");
      const data = isJson ? await resp.json().catch(() => ({})) : {};

      if (resp.status === 402) {
        transportMode = "server";
        return { status: 402, data };
      }

      if (!isJson && (resp.status === 404 || resp.status === 405)) {
        const edgeErr = new Error("EDGE_FALLBACK");
        edgeErr.isEdgeFallback = true;
        edgeErr.permanentStatic = true;
        throw edgeErr;
      }

      if (!resp.ok) {
        const err = new Error(data.detail || data.message || `HTTP ${resp.status}`);
        err.status = resp.status;
        throw err;
      }
      transportMode = "server";
      return { status: resp.status, data };
    } catch (e) {
      lastErr = e;
      if (e.isEdgeFallback) throw e;
      if (e.status && e.status < 500) throw e;
      if (i < retries - 1) await new Promise((r) => setTimeout(r, 900));
    }
  }
  if (!lastErr?.status) {
    lastErr.isEdgeFallback = true;
  }
  throw lastErr;
}

async function runSmart(serverCall, edgeCall) {
  if (STATIC_HOST || transportMode === "edge") {
    return edgeCall();
  }
  try {
    return await serverCall();
  } catch (err) {
    if (err?.isEdgeFallback) {
      // Only lock permanently into Edge mode when running on static hosting without API endpoints
      if (err.permanentStatic) {
        transportMode = "edge";
      }
      return edgeCall();
    }
    throw err;
  }
}

export const api = {
  getSession: (lang = "vi") =>
    runSmart(
      () => reqWithRetry(`/api/session?lang=${encodeURIComponent(lang)}`, { method: "GET" }).then((r) => r.data),
      () => edgeApi.getSession(lang)
    ),
  patchProfile: (body) =>
    runSmart(
      () => reqWithRetry("/api/profile", { method: "PATCH", body: JSON.stringify(body) }).then((r) => r.data),
      () => edgeApi.patchProfile(body)
    ),
  restoreProfile: (recoveryKey) =>
    runSmart(
      () => reqWithRetry("/api/profile/restore", { method: "POST", body: JSON.stringify({ recovery_key: recoveryKey }) }).then((r) => r.data),
      () => edgeApi.restoreProfile(recoveryKey)
    ),
  getSynthesis: (lang = "vi") =>
    runSmart(
      () => reqWithRetry(`/api/synthesis?lang=${encodeURIComponent(lang)}`, { method: "GET" }).then((r) => r.data),
      () => edgeApi.getSynthesis(lang)
    ),
  getDaily: () =>
    runSmart(
      () => reqWithRetry("/api/daily", { method: "GET" }).then((r) => r.data),
      () => edgeApi.getDaily()
    ),
  postDaily: (moodKey, lang = "vi") =>
    runSmart(
      () => reqWithRetry("/api/daily", { method: "POST", body: JSON.stringify({ mood_key: moodKey, lang }) }).then((r) => r.data),
      () => edgeApi.postDaily(moodKey, lang)
    ),
  assess: (body) =>
    runSmart(
      () => reqWithRetry("/api/assess", { method: "POST", body: JSON.stringify(body) }),
      () => edgeApi.assess(body)
    ),
  getAssessment: (id, lang) =>
    runSmart(
      () => reqWithRetry(`/api/assessments/${encodeURIComponent(id)}`, { method: "GET" }).then((r) => r.data),
      () => edgeApi.getAssessment(id, lang)
    ),
  saveNote: (id, note) =>
    runSmart(
      () => reqWithRetry(`/api/assessments/${encodeURIComponent(id)}/note`, { method: "PATCH", body: JSON.stringify({ note }) }).then((r) => r.data),
      () => edgeApi.saveNote(id, note)
    ),
  askFollowup: (id, question, lang = "vi") =>
    runSmart(
      () => reqWithRetry(`/api/assessments/${encodeURIComponent(id)}/ask`, { method: "POST", body: JSON.stringify({ question, lang }) }),
      () => edgeApi.askFollowup(id, question, lang)
    ),
  compareAssessments: (aId, bId, lang = "vi") =>
    runSmart(
      () => reqWithRetry(`/api/assessments/compare?a=${encodeURIComponent(aId)}&b=${encodeURIComponent(bId)}&lang=${encodeURIComponent(lang)}`, { method: "GET" }).then((r) => r.data),
      () => edgeApi.compareAssessments(aId, bId, lang)
    ),
  exportData: (lang = "vi") =>
    runSmart(
      () => reqWithRetry(`/api/export?lang=${encodeURIComponent(lang)}`, { method: "GET" }).then((r) => r.data),
      () => edgeApi.exportData(lang)
    ),
  getPublicShare: (slug) =>
    runSmart(
      () => reqWithRetry(`/api/share/${encodeURIComponent(slug)}`, { method: "GET" }).then((r) => r.data),
      () => edgeApi.getPublicShare(slug)
    ),
  deleteAssessment: (id, lang) =>
    runSmart(
      () => reqWithRetry(`/api/assessments/${encodeURIComponent(id)}`, { method: "DELETE" }).then((r) => r.data),
      () => edgeApi.deleteAssessment(id, lang)
    ),
  getOrders: () =>
    runSmart(
      () => reqWithRetry("/api/orders", { method: "GET" }).then((r) => r.data),
      () => edgeApi.getOrders()
    ),
  getOrder: (id) =>
    runSmart(
      () => reqWithRetry(`/api/orders/${encodeURIComponent(id)}`, { method: "GET" }).then((r) => r.data),
      () => edgeApi.getOrder(id)
    ),
  createCheckout: (body) =>
    runSmart(
      () => reqWithRetry("/api/checkout", { method: "POST", body: JSON.stringify(body) }).then((r) => r.data),
      () => edgeApi.createCheckout(body)
    ),
  confirmSandboxOrder: (orderId) =>
    runSmart(
      () => reqWithRetry(`/api/orders/${encodeURIComponent(orderId)}/confirm-sandbox`, { method: "POST" }).then((r) => r.data),
      () => edgeApi.confirmSandboxOrder(orderId)
    ),
  getMyPairs: (lang) =>
    runSmart(
      () => reqWithRetry("/api/pairs", { method: "GET" }).then((r) => r.data),
      () => edgeApi.getMyPairs(lang)
    ),
  createPair: (body) =>
    runSmart(
      () => reqWithRetry("/api/pairs", { method: "POST", body: JSON.stringify(body) }).then((r) => r.data),
      () => edgeApi.createPair(body)
    ),
  joinPair: (code, body) =>
    runSmart(
      () => reqWithRetry(`/api/pairs/${encodeURIComponent(code)}/join`, { method: "POST", body: JSON.stringify(body) }).then((r) => r.data),
      () => edgeApi.joinPair(code, body)
    ),
  getPair: (code) =>
    runSmart(
      () => reqWithRetry(`/api/pairs/${encodeURIComponent(code)}`, { method: "GET" }).then((r) => r.data),
      () => edgeApi.getPair(code)
    )
};
