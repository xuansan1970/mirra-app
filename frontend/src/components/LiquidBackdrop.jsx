import React from "react";

// Atmospheric Apple VisionOS / iOS Wallpaper-grade luminous light field.
// Uses pure radial gradients + soft drifting luminous orbs + subtle editorial numeral
// so the real WebGL2 GlassCard refracts light organically with zero visual noise or purple.

const AURORAS = {
  polarity: {
    baseLight: "linear-gradient(135deg, #EAF3FF 0%, #F4F9FF 48%, #E6F8F7 100%)",
    baseDark: "linear-gradient(135deg, #0B1426 0%, #0F1C36 52%, #0A2029 100%)",
    orb1: "radial-gradient(circle, rgba(0,136,255,0.52) 0%, rgba(0,136,255,0.16) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(0,163,176,0.46) 0%, rgba(50,210,220,0.14) 48%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(56,189,248,0.34) 0%, transparent 68%)"
  },
  polarityStress: {
    baseLight: "linear-gradient(135deg, #FFF3E8 0%, #FFF8F2 50%, #FFEBE8 100%)",
    baseDark: "linear-gradient(135deg, #1E1310 0%, #24161A 52%, #141928 100%)",
    orb1: "radial-gradient(circle, rgba(255,141,40,0.56) 0%, rgba(255,141,40,0.18) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(255,56,60,0.42) 0%, rgba(255,141,40,0.12) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(251,191,36,0.34) 0%, transparent 68%)"
  },
  mindmirror: {
    baseLight: "linear-gradient(135deg, #E8F2FF 0%, #F2F7FF 48%, #EBF9F2 100%)",
    baseDark: "linear-gradient(135deg, #0A1328 0%, #0E1D34 52%, #0B2120 100%)",
    orb1: "radial-gradient(circle, rgba(0,102,255,0.50) 0%, rgba(0,136,255,0.16) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(52,199,89,0.40) 0%, rgba(0,163,176,0.14) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(14,165,233,0.36) 0%, transparent 68%)"
  },
  firstglance: {
    baseLight: "linear-gradient(135deg, #E6F7F9 0%, #F2F9FF 50%, #FFF5EB 100%)",
    baseDark: "linear-gradient(135deg, #091D26 0%, #0F1B30 52%, #1C1816 100%)",
    orb1: "radial-gradient(circle, rgba(0,163,176,0.52) 0%, rgba(0,163,176,0.16) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(0,136,255,0.44) 0%, rgba(56,189,248,0.14) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(255,141,40,0.30) 0%, transparent 68%)"
  },
  mindage: {
    baseLight: "linear-gradient(135deg, #E9F9F0 0%, #F3F8FF 50%, #FFF6EC 100%)",
    baseDark: "linear-gradient(135deg, #0B1F1B 0%, #0F1A2E 52%, #1F1912 100%)",
    orb1: "radial-gradient(circle, rgba(52,199,89,0.48) 0%, rgba(52,199,89,0.14) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(0,136,255,0.46) 0%, rgba(0,163,176,0.14) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(255,141,40,0.32) 0%, transparent 68%)"
  }
};

export function AmbientAurora({ variant = "polarity", dark = false, watermark = "" }) {
  const a = AURORAS[variant] || AURORAS.polarity;
  return (
    <div
      className="aurora-stage"
      style={{ background: dark ? a.baseDark : a.baseLight }}
      aria-hidden="true"
    >
      <span className="aurora-orb orb-1" style={{ background: a.orb1 }} />
      <span className="aurora-orb orb-2" style={{ background: a.orb2 }} />
      <span className="aurora-orb orb-3" style={{ background: a.orb3 }} />
      {watermark && (
        <span className="aurora-watermark">{watermark}</span>
      )}
    </div>
  );
}

// Keep backwards compatibility if imported elsewhere
export const LiquidPillBackdrop = AmbientAurora;
