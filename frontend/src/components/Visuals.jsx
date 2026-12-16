import React from "react";

export function QuadrantChart({ mp = 64, ap = 70, stressed = false, lang = "vi" }) {
  const en = lang === "en";
  // Base coordinate: x = Structure (right) vs Intuition (left), y = Action/Drive (top) vs Reflective (bottom)
  const baseX = 28 + (mp / 100) * 244;
  const baseY = 192 - (ap / 100) * 164;
  // Under stress: polarity flips horizontally toward hidden shadow axis & raises intensity
  const shiftX = 28 + ((100 - mp) / 100) * 244;
  const shiftY = Math.max(28, Math.min(188, baseY + (ap > 55 ? 28 : -28)));
  const cx = stressed ? shiftX : baseX;
  const cy = stressed ? shiftY : baseY;

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <svg viewBox="0 0 300 220" width="100%" style={{ background: "var(--i-card)", borderRadius: 16, border: "0.5px solid var(--i-sep)" }} aria-label="Polarity 4-quadrant map">
        <line x1="150" y1="20" x2="150" y2="200" stroke="var(--i-sep)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="20" y1="110" x2="280" y2="110" stroke="var(--i-sep)" strokeWidth="1" strokeDasharray="3 3" />

        <text x="150" y="14" textAnchor="middle" fill="var(--i-label2)" fontSize="10" fontWeight="600">
          {en ? "ACTIVE DRIVE" : "CHỦ ĐỘNG"}
        </text>
        <text x="150" y="214" textAnchor="middle" fill="var(--i-label2)" fontSize="10" fontWeight="600">
          {en ? "REFLECTIVE" : "LẮNG SÂU"}
        </text>
        <text x="22" y="104" textAnchor="start" fill="var(--i-teal)" fontSize="10" fontWeight="600">
          {en ? "INTUITION" : "TRỰC GIÁC"}
        </text>
        <text x="278" y="104" textAnchor="end" fill="var(--accent)" fontSize="10" fontWeight="600">
          {en ? "STRUCTURE" : "CẤU TRÚC"}
        </text>

        {stressed && (
          <>
            <line
              x1={baseX}
              y1={baseY}
              x2={shiftX}
              y2={shiftY}
              stroke="var(--i-orange)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <circle cx={baseX} cy={baseY} r="5" fill="var(--i-label3)" />
          </>
        )}

        <circle
          cx={cx}
          cy={cy}
          r="15"
          fill={stressed ? "color-mix(in srgb, var(--i-orange) 18%, transparent)" : "color-mix(in srgb, var(--accent) 18%, transparent)"}
          style={{ transition: "all 320ms cubic-bezier(0.22,1,0.36,1)" }}
        />
        <circle
          cx={cx}
          cy={cy}
          r="7"
          fill={stressed ? "var(--i-orange)" : "var(--accent)"}
          stroke="var(--i-card)"
          strokeWidth="2.5"
          style={{ transition: "all 320ms cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div style={{ fontSize: 12, color: "var(--i-label2)", display: "flex", justifyContent: "space-between", gap: 8 }}>
        <span>{stressed ? (en ? "Shadow shift under sudden pressure" : "Dịch chuyển bản năng khi bị dồn áp lực") : (en ? "Baseline daily energy coordinate" : "Toạ độ năng lượng trạng thái bình thường")}</span>
        <strong className="num" style={{ color: stressed ? "var(--i-orange)" : "var(--accent)" }}>
          {stressed ? `${100 - mp}% / ${mp}%` : `${mp}% / ${100 - mp}%`}
        </strong>
      </div>
    </div>
  );
}

export function BellCurveChart({ score = 84, label = "Top 16%", lang = "vi" }) {
  const en = lang === "en";
  const clamped = Math.max(45, Math.min(97, Number(score) || 80));
  // Map score 45..97 onto curve x=115..268
  const t = (clamped - 45) / 52;
  const x = 115 + t * 150;
  // Bell curve approximation y = 172 - 128 * exp(-((x-150)/54)^2)
  const y = 172 - 128 * Math.exp(-Math.pow((x - 150) / 54, 2));

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <svg viewBox="0 0 300 200" width="100%" style={{ background: "var(--i-card)", borderRadius: 16, border: "0.5px solid var(--i-sep)" }} aria-label="Genius percentile bell curve">
        <path
          d="M 20 172 C 65 172, 95 44, 150 44 C 205 44, 235 172, 280 172 L 280 180 L 20 180 Z"
          fill="color-mix(in srgb, var(--accent) 10%, transparent)"
        />
        <path
          d="M 20 172 C 65 172, 95 44, 150 44 C 205 44, 235 172, 280 172"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
        />
        <line x1="20" y1="172" x2="280" y2="172" stroke="var(--i-sep)" strokeWidth="1" />
        <line x1={x} y1={y} x2={x} y2="172" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx={x} cy={y} r="7" fill="var(--accent)" stroke="var(--i-card)" strokeWidth="2.5" />
        <rect x={Math.min(186, Math.max(24, x - 52))} y={Math.max(12, y - 34)} width="104" height="22" rx="11" fill="var(--accent)" />
        <text x={Math.min(238, Math.max(76, x))} y={Math.max(27, y - 19)} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          {label}
        </text>
        <text x="150" y="191" textAnchor="middle" fill="var(--i-label2)" fontSize="10" fontWeight="600">
          {en ? "General Average" : "Trung bình đám đông"}
        </text>
        <text x="274" y="191" textAnchor="end" fill="var(--accent)" fontSize="10" fontWeight="700">
          {en ? "Outlier Zone" : "Vùng đột phá"}
        </text>
      </svg>
    </div>
  );
}

export function BentoGrid({ items = [] }) {
  const cls = items.length > 4 ? "bento-6" : "bento-4";
  return (
    <div className={cls}>
      {items.map((item, idx) => (
        <div key={idx} className="bento-tile">
          <span className="bento-lbl">{item.l}</span>
          <strong className="bento-val num">{item.v}</strong>
          <div className="bar-bg">
            <div className={`bar-fill ${item.c || ""}`} style={{ width: `${Math.min(100, Math.max(8, item.p || 50))}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function MindAgeBars({ bio = 26, mental = 32, finAge = 30, lang = "vi" }) {
  const en = lang === "en";
  const maxVal = Math.max(55, bio, mental, finAge) + 5;
  const rows = [
    { lbl: en ? "Biological Age (ID)" : "Tuổi giấy tờ", val: bio, cls: "teal" },
    { lbl: en ? "Emotional Age" : "Tuổi cảm xúc", val: mental, cls: "" },
    { lbl: en ? "Financial Maturity Age" : "Tuổi tài chính", val: finAge, cls: "green" }
  ];
  return (
    <div style={{ display: "grid", gap: 14, background: "var(--i-card)", padding: 16, borderRadius: 16, border: "0.5px solid var(--i-sep)" }}>
      {rows.map((r) => (
        <div key={r.lbl} style={{ display: "grid", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "var(--i-label2)", fontWeight: 600 }}>{r.lbl}</span>
            <strong className="num" style={{ fontSize: 16 }}>{r.val}</strong>
          </div>
          <div className="bar-bg" style={{ height: 10 }}>
            <div className={`bar-fill ${r.cls}`} style={{ width: `${Math.min(100, Math.round((r.val / maxVal) * 100))}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SandboxQrSvg({ payload = "VIETQR|MIRRA" }) {
  // Deterministic crisp vector QR pattern for PayOS VietQR sandbox preview
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const cells = [];
  const size = 15;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder =
        (r < 5 && c < 5) ||
        (r < 5 && c >= size - 5) ||
        (r >= size - 5 && c < 5);
      if (inFinder) continue;
      const bit = ((hash >>> ((r * 7 + c * 13) % 24)) ^ (r * 31 + c * 17)) & 1;
      if (bit) cells.push(<rect key={`${r}-${c}`} x={12 + c * 8} y={12 + r * 8} width="7" height="7" rx="1.2" fill="#0F1422" />);
    }
  }
  const finder = (x, y) => (
    <g key={`f-${x}-${y}`}>
      <rect x={x} y={y} width="38" height="38" rx="6" fill="none" stroke="#0F1422" strokeWidth="5" />
      <rect x={x + 11} y={y + 11} width="16" height="16" rx="3" fill="#0088FF" />
    </g>
  );
  return (
    <svg viewBox="0 0 144 144" width="144" height="144" style={{ background: "#FFFFFF", borderRadius: 14, padding: 4, border: "1px solid var(--i-sep)", margin: "0 auto" }} aria-label="VietQR code">
      {finder(12, 12)}
      {finder(94, 12)}
      {finder(12, 94)}
      {cells}
    </svg>
  );
}
