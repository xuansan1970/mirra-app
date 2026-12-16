import React from "react";

// Vivid zero-purple pill tracks gliding behind Liquid Glass cards so the WebGL2 SDF rim
// genuinely bends, stretches, and magnifies vibrant color bands (inspired by liquidglass.onemorethink.dev).

const PALETTES = {
  polarity: [
    ["#0088FF", "#00A3B0", "#34C759", "#38BDF8"],
    ["#00A3B0", "#0284C7", "#FF8D28", "#0088FF"]
  ],
  polarityStress: [
    ["#FF8D28", "#FF383C", "#F59E0B", "#EA580C"],
    ["#FF383C", "#FF8D28", "#0088FF", "#F97316"]
  ],
  mindmirror: [
    ["#0066FF", "#00A3B0", "#0EA5E9", "#34C759"],
    ["#34C759", "#0088FF", "#06B6D4", "#FF8D28"]
  ],
  firstglance: [
    ["#00A3B0", "#0088FF", "#10B981", "#38BDF8"],
    ["#FF8D28", "#00A3B0", "#0088FF", "#34C759"]
  ],
  mindage: [
    ["#34C759", "#00A3B0", "#0088FF", "#FF8D28"],
    ["#0088FF", "#10B981", "#FF8D28", "#0EA5E9"]
  ]
};

export function LiquidPillBackdrop({ variant = "polarity", compact = false }) {
  const rows = PALETTES[variant] || PALETTES.polarity;
  const pillH = compact ? 38 : 50;

  return (
    <div className="lg-pills-stage" aria-hidden="true">
      <div className="lg-pill-track lg-track-a">
        {[...rows[0], ...rows[0]].map((color, i) => (
          <span
            key={`a-${i}`}
            className="lg-color-pill"
            style={{
              height: pillH,
              width: i % 2 === 0 ? (compact ? 112 : 148) : (compact ? 78 : 104),
              background: color
            }}
          />
        ))}
      </div>
      <div className="lg-pill-track lg-track-b">
        {[...rows[1], ...rows[1]].map((color, i) => (
          <span
            key={`b-${i}`}
            className="lg-color-pill"
            style={{
              height: pillH,
              width: i % 2 === 0 ? (compact ? 88 : 118) : (compact ? 124 : 162),
              background: color
            }}
          />
        ))}
      </div>
    </div>
  );
}
