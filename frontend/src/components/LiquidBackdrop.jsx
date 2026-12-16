import React from "react";

// Atmospheric Apple VisionOS / iOS Spatial Editorial Canvas.
// Layers same-origin bespoke museum-grade glass photography (./art/*.webp)
// beneath soft directional scrims and drifting luminous orbs so WebGL2 <GlassCard live>
// physically refracts real architectural glass & light with zero CORS taint and zero purple.

const AURORAS = {
  polarity: {
    art: "./art/polarity-hero.webp",
    pos: "72% 48%",
    baseLight: "linear-gradient(135deg, #EAF3FF 0%, #F4F9FF 48%, #FFF6EC 100%)",
    baseDark: "linear-gradient(135deg, #0B1426 0%, #0F1C36 52%, #1B1816 100%)",
    orb1: "radial-gradient(circle, rgba(0,136,255,0.34) 0%, rgba(0,136,255,0.10) 48%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(255,141,40,0.28) 0%, rgba(255,141,40,0.08) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(56,189,248,0.24) 0%, transparent 68%)"
  },
  polarityStress: {
    art: "./art/deck-shadow.webp",
    pos: "68% 44%",
    baseLight: "linear-gradient(135deg, #FFF3E8 0%, #FFF8F2 50%, #FFEBE8 100%)",
    baseDark: "linear-gradient(135deg, #1E1310 0%, #24161A 52%, #141928 100%)",
    orb1: "radial-gradient(circle, rgba(255,141,40,0.44) 0%, rgba(255,141,40,0.14) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(255,56,60,0.32) 0%, rgba(255,141,40,0.10) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(251,191,36,0.26) 0%, transparent 68%)"
  },
  mindmirror: {
    art: "./art/mindmirror-hero.webp",
    pos: "70% 50%",
    baseLight: "linear-gradient(135deg, #E8F2FF 0%, #F2F7FF 48%, #EBF9F2 100%)",
    baseDark: "linear-gradient(135deg, #0A1328 0%, #0E1D34 52%, #0B2120 100%)",
    orb1: "radial-gradient(circle, rgba(0,102,255,0.34) 0%, rgba(0,136,255,0.10) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(52,199,89,0.28) 0%, rgba(0,163,176,0.10) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(14,165,233,0.24) 0%, transparent 68%)"
  },
  firstglance: {
    art: "./art/firstglance-hero.webp",
    pos: "72% 48%",
    baseLight: "linear-gradient(135deg, #E6F7F9 0%, #F2F9FF 50%, #FFF5EB 100%)",
    baseDark: "linear-gradient(135deg, #091D26 0%, #0F1B30 52%, #1C1816 100%)",
    orb1: "radial-gradient(circle, rgba(0,163,176,0.34) 0%, rgba(0,163,176,0.10) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(0,136,255,0.28) 0%, rgba(56,189,248,0.10) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(255,141,40,0.22) 0%, transparent 68%)"
  },
  mindage: {
    art: "./art/mindage-hero.webp",
    pos: "72% 50%",
    baseLight: "linear-gradient(135deg, #E9F9F0 0%, #F3F8FF 50%, #FFF6EC 100%)",
    baseDark: "linear-gradient(135deg, #0B1F1B 0%, #0F1A2E 52%, #1F1912 100%)",
    orb1: "radial-gradient(circle, rgba(52,199,89,0.32) 0%, rgba(52,199,89,0.10) 46%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(0,136,255,0.30) 0%, rgba(0,163,176,0.10) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(255,141,40,0.22) 0%, transparent 68%)"
  },
  dna: {
    art: "./art/dna-atlas.webp",
    pos: "68% 50%",
    baseLight: "linear-gradient(135deg, #EAF4FF 0%, #F2FAFC 52%, #E8F8F5 100%)",
    baseDark: "linear-gradient(135deg, #091529 0%, #0D1E38 52%, #082128 100%)",
    orb1: "radial-gradient(circle, rgba(0,136,255,0.32) 0%, rgba(0,136,255,0.09) 48%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(0,163,176,0.30) 0%, rgba(50,210,220,0.08) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(56,189,248,0.20) 0%, transparent 68%)"
  },
  bonds: {
    art: "./art/bonds-match.webp",
    pos: "70% 50%",
    baseLight: "linear-gradient(135deg, #FFF5EA 0%, #F4F9FF 52%, #EAF3FF 100%)",
    baseDark: "linear-gradient(135deg, #171522 0%, #0E1B33 52%, #1E1712 100%)",
    orb1: "radial-gradient(circle, rgba(255,141,40,0.30) 0%, rgba(255,141,40,0.08) 48%, transparent 72%)",
    orb2: "radial-gradient(circle, rgba(0,136,255,0.32) 0%, rgba(0,136,255,0.08) 50%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(50,210,220,0.20) 0%, transparent 68%)"
  },
  shadow: {
    art: "./art/deck-shadow.webp",
    pos: "65% 45%",
    baseLight: "linear-gradient(135deg, #EEF2F7 0%, #F6F8FB 52%, #E8EFF6 100%)",
    baseDark: "linear-gradient(135deg, #0B1220 0%, #121B2E 52%, #0A1724 100%)",
    orb1: "radial-gradient(circle, rgba(0,136,255,0.26) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(0,163,176,0.22) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(148,163,184,0.18) 0%, transparent 68%)"
  },
  love: {
    art: "./art/deck-love.webp",
    pos: "68% 50%",
    baseLight: "linear-gradient(135deg, #FFF6ED 0%, #FFFBF6 52%, #EFF7FF 100%)",
    baseDark: "linear-gradient(135deg, #1D1512 0%, #161826 52%, #0E1C2D 100%)",
    orb1: "radial-gradient(circle, rgba(255,141,40,0.32) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(255,56,60,0.20) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(0,136,255,0.18) 0%, transparent 68%)"
  },
  money: {
    art: "./art/deck-money.webp",
    pos: "68% 50%",
    baseLight: "linear-gradient(135deg, #EDF9F2 0%, #F5F8FA 52%, #EBF5FF 100%)",
    baseDark: "linear-gradient(135deg, #0A1D18 0%, #101A28 52%, #0B1B24 100%)",
    orb1: "radial-gradient(circle, rgba(52,199,89,0.28) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(0,136,255,0.24) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(0,163,176,0.20) 0%, transparent 68%)"
  },
  genius: {
    art: "./art/deck-genius.webp",
    pos: "68% 50%",
    baseLight: "linear-gradient(135deg, #EEF4FF 0%, #F7F9FC 52%, #FFF7EE 100%)",
    baseDark: "linear-gradient(135deg, #0A1428 0%, #111A30 52%, #1B1914 100%)",
    orb1: "radial-gradient(circle, rgba(0,136,255,0.30) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(255,141,40,0.22) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(56,189,248,0.20) 0%, transparent 68%)"
  },
  social: {
    art: "./art/deck-social.webp",
    pos: "68% 50%",
    baseLight: "linear-gradient(135deg, #EAF6FF 0%, #F4F9FD 52%, #E8F8F8 100%)",
    baseDark: "linear-gradient(135deg, #091728 0%, #0F1D32 52%, #092028 100%)",
    orb1: "radial-gradient(circle, rgba(0,163,176,0.30) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(0,136,255,0.28) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 68%)"
  },
  latenight: {
    art: "./art/deck-latenight.webp",
    pos: "65% 50%",
    baseLight: "linear-gradient(135deg, #E8EFF8 0%, #F1F5FA 52%, #FFF4E8 100%)",
    baseDark: "linear-gradient(135deg, #081020 0%, #0C182D 52%, #1B1612 100%)",
    orb1: "radial-gradient(circle, rgba(0,136,255,0.28) 0%, transparent 70%)",
    orb2: "radial-gradient(circle, rgba(255,141,40,0.26) 0%, transparent 70%)",
    orb3: "radial-gradient(circle, rgba(0,163,176,0.20) 0%, transparent 68%)"
  }
};

export function AmbientAurora({ variant = "polarity", dark = false, watermark = "", artOverride = "" }) {
  const a = AURORAS[variant] || AURORAS.polarity;
  const artSrc = artOverride || a.art;
  return (
    <div
      className="aurora-stage"
      style={{ background: dark ? a.baseDark : a.baseLight }}
      aria-hidden="true"
    >
      {artSrc && (
        <img
          src={artSrc}
          alt=""
          className="aurora-photo"
          style={{ objectPosition: a.pos || "70% 50%" }}
          loading="eager"
          decoding="async"
        />
      )}
      <span className={`aurora-scrim ${dark ? "is-dark" : "is-light"}`} />
      <span className="aurora-orb orb-1" style={{ background: a.orb1 }} />
      <span className="aurora-orb orb-2" style={{ background: a.orb2 }} />
      <span className="aurora-orb orb-3" style={{ background: a.orb3 }} />
      {watermark && (
        <span className="aurora-watermark">{watermark}</span>
      )}
    </div>
  );
}

export const LiquidPillBackdrop = AmbientAurora;
