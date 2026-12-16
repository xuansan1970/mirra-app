export async function copyText(text) {
  const str = String(text ?? "");
  if (!str) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(str);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = str;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function buildAppUrl(queryObj = {}) {
  const base = `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams();
  Object.entries(queryObj).forEach(([k, v]) => {
    if (v !== undefined && v !== null && String(v) !== "") {
      params.set(k, String(v));
    }
  });
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function downloadJsonFile(data, filename = "mirra-backup.json") {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
