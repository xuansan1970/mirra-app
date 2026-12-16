// MIRRA Liquid Glass Optical Physics Engine
// Inspired by liquidglass.onemorethink.dev (v3.4):
// - Zero-idle cost: only runs during pointer interaction / transitions
// - Cursor-tracked specular highlight (--gx, --gy)
// - Rubber-band pointer pull & axial gel stretch (--px, --py, --sx, --sy)
// - Optical blue/cyan wave sweepPage() on Light <-> Dark theme switch

let initialized = false;
let activeTarget = null;
let startX = 0;
let startY = 0;
let rectCache = null;

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function resetPull(el) {
  if (!el) return;
  el.classList.remove("lg-pressing");
  el.style.setProperty("--px", "0px");
  el.style.setProperty("--py", "0px");
  el.style.setProperty("--sx", "1");
  el.style.setProperty("--sy", "1");
}

export function initLiquidGlassPhysics() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  // Inject shared SVG gooey droplet filter once
  if (!document.getElementById("lg-svg-defs")) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.id = "lg-svg-defs";
    svg.setAttribute("aria-hidden", "true");
    svg.style.position = "absolute";
    svg.style.width = "0";
    svg.style.height = "0";
    svg.style.pointerEvents = "none";
    svg.innerHTML = `
      <defs>
        <filter id="lg-goo" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    `;
    document.body.appendChild(svg);
  }

  // Cursor-tracked specular reflection highlight on glass controls
  window.addEventListener(
    "pointermove",
    (e) => {
      if (prefersReducedMotion()) return;

      if (activeTarget && rectCache) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const size = Math.min(rectCache.width, rectCache.height);
        const maxPull = size <= 72 ? Math.min(10, 4 + 0.12 * size) : 9;
        const px = Math.max(-maxPull, Math.min(maxPull, dx * 0.45));
        const py = Math.max(-maxPull, Math.min(maxPull, dy * 0.45));
        const magX = Math.min(0.08, (Math.abs(px) / Math.max(40, rectCache.width)) * 0.45);
        const magY = Math.min(0.08, (Math.abs(py) / Math.max(36, rectCache.height)) * 0.45);
        const sx = (1 + magX - magY * 0.45).toFixed(4);
        const sy = (1 + magY - magX * 0.45).toFixed(4);
        activeTarget.style.setProperty("--px", `${px.toFixed(1)}px`);
        activeTarget.style.setProperty("--py", `${py.toFixed(1)}px`);
        activeTarget.style.setProperty("--sx", sx);
        activeTarget.style.setProperty("--sy", sy);
      }

      const host = e.target?.closest?.("[data-glass]");
      if (!host) return;
      const r = host.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const gx = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
      const gy = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
      host.style.setProperty("--gx", `${gx.toFixed(1)}%`);
      host.style.setProperty("--gy", `${gy.toFixed(1)}%`);
    },
    { passive: true }
  );

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (prefersReducedMotion()) return;
      const host = e.target?.closest?.("[data-glass-pull]");
      if (!host || host.disabled) return;
      activeTarget = host;
      startX = e.clientX;
      startY = e.clientY;
      rectCache = host.getBoundingClientRect();
      host.classList.add("lg-pressing");
    },
    { passive: true }
  );

  const release = () => {
    if (activeTarget) {
      resetPull(activeTarget);
      activeTarget = null;
      rectCache = null;
    }
  };
  window.addEventListener("pointerup", release, { passive: true });
  window.addEventListener("pointercancel", release, { passive: true });
  window.addEventListener("blur", release, { passive: true });
}

export function triggerOpticalSweep(toDark) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;
  const existing = document.getElementById("lg-sweep-overlay");
  if (existing) existing.remove();
  const wave = document.createElement("div");
  wave.id = "lg-sweep-overlay";
  wave.className = `lg-sweep-wave ${toDark ? "to-dark" : "to-light"}`;
  wave.setAttribute("aria-hidden", "true");
  document.body.appendChild(wave);
  setTimeout(() => {
    wave.remove();
  }, 640);
}
