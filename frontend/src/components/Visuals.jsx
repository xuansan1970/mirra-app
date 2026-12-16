import React from "react";

export function QuadrantChart({ mp = 64, ap = 70, stressed = false, stressNote = "", lang = "vi" }) {
  const en = lang === "en";
  const baseX = 28 + (mp / 100) * 244;
  const baseY = 192 - (ap / 100) * 164;
  const shiftX = 28 + ((100 - mp) / 100) * 244;
  const shiftY = Math.max(28, Math.min(188, baseY + (ap > 55 ? 28 : -28)));
  const cx = stressed ? shiftX : baseX;
  const cy = stressed ? shiftY : baseY;

  return (
    <div className="stack-xs">
      <div className="chart-surface">
        <svg viewBox="0 0 300 220" width="100%" role="img" aria-label="Polarity 4-quadrant map">
          <line x1="150" y1="22" x2="150" y2="198" stroke="var(--i-sep)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="20" y1="110" x2="280" y2="110" stroke="var(--i-sep)" strokeWidth="1" strokeDasharray="3 3" />

          <text x="150" y="14" textAnchor="middle" fill="var(--i-label2)" fontSize="10" fontWeight="600">
            {en ? "Active Drive" : "Chủ động"}
          </text>
          <text x="150" y="214" textAnchor="middle" fill="var(--i-label2)" fontSize="10" fontWeight="600">
            {en ? "Reflective" : "Lắng sâu"}
          </text>
          <text x="20" y="103" textAnchor="start" fill="var(--i-teal)" fontSize="10" fontWeight="600">
            {en ? "Intuition" : "Trực giác"}
          </text>
          <text x="280" y="103" textAnchor="end" fill="var(--lens-accent)" fontSize="10" fontWeight="600">
            {en ? "Structure" : "Cấu trúc"}
          </text>

          {stressed && (
            <>
              <line x1={baseX} y1={baseY} x2={shiftX} y2={shiftY} stroke="var(--i-orange)" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx={baseX} cy={baseY} r="5" fill="var(--i-label3)" />
            </>
          )}

          <g style={{ transform: `translate(${cx}px, ${cy}px)`, transition: "transform 420ms cubic-bezier(0.22,1,0.36,1)" }}>
            <circle
              cx="0"
              cy="0"
              r="16"
              fill={stressed ? "color-mix(in srgb, var(--i-orange) 18%, transparent)" : "color-mix(in srgb, var(--lens-accent) 18%, transparent)"}
            />
            <circle
              cx="0"
              cy="0"
              r="7"
              fill={stressed ? "var(--i-orange)" : "var(--lens-accent)"}
              stroke="var(--i-card)"
              strokeWidth="2.5"
            />
          </g>
        </svg>
      </div>
      <div className="row-between">
        <span className="t-xs">
          {stressed
            ? (en ? "Shadow shift under sudden pressure" : "Dịch chuyển khi bị dồn áp lực")
            : (en ? "Baseline daily coordinate" : "Toạ độ năng lượng hằng ngày")}
        </span>
        <strong className={`num t-xs ${stressed ? "ink-orange" : "ink-lens"}`}>
          {stressed ? `${100 - mp}% / ${mp}%` : `${mp}% / ${100 - mp}%`}
        </strong>
      </div>
      {stressed && stressNote && <p className="t-xs">{stressNote}</p>}
    </div>
  );
}

export function BellCurveChart({ score = 84, label = "Top 16%", lang = "vi" }) {
  const en = lang === "en";
  const clamped = Math.max(42, Math.min(97, Number(score) || 80));
  const t = (clamped - 42) / 55;
  const x = 110 + t * 155;
  const y = 170 - 126 * Math.exp(-Math.pow((x - 150) / 54, 2));

  return (
    <div className="chart-surface">
      <svg viewBox="0 0 300 198" width="100%" role="img" aria-label="Genius percentile bell curve">
        <path
          d="M 20 170 C 65 170, 95 44, 150 44 C 205 44, 235 170, 280 170 L 280 176 L 20 176 Z"
          fill="color-mix(in srgb, var(--lens-accent) 11%, transparent)"
        />
        <path
          d="M 20 170 C 65 170, 95 44, 150 44 C 205 44, 235 170, 280 170"
          fill="none"
          stroke="var(--lens-accent)"
          strokeWidth="2.5"
        />
        <line x1="20" y1="170" x2="280" y2="170" stroke="var(--i-sep)" strokeWidth="1" />
        <line x1={x} y1={y} x2={x} y2="170" stroke="var(--lens-accent)" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx={x} cy={y} r="7" fill="var(--lens-accent)" stroke="var(--i-card)" strokeWidth="2.5" />
        <rect x={Math.min(186, Math.max(24, x - 52))} y={Math.max(10, y - 34)} width="104" height="22" rx="11" fill="var(--lens-accent)" />
        <text x={Math.min(238, Math.max(76, x))} y={Math.max(25, y - 19)} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          {label}
        </text>
        <text x="150" y="190" textAnchor="middle" fill="var(--i-label2)" fontSize="10" fontWeight="600">
          {en ? "General Average" : "Trung bình đám đông"}
        </text>
        <text x="276" y="190" textAnchor="end" fill="var(--lens-accent)" fontSize="10" fontWeight="700">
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

export function MindAgeBars({ bio = 26, mental = 32, finAge = 30, socAge = null, lang = "vi" }) {
  const en = lang === "en";
  const rows = [
    { lbl: en ? "Biological Age (ID)" : "Tuổi giấy tờ", val: bio, cls: "teal" },
    { lbl: en ? "Emotional Age" : "Tuổi cảm xúc", val: mental, cls: "" },
    { lbl: en ? "Financial Maturity" : "Tuổi tài chính", val: finAge, cls: "green" }
  ];
  if (socAge != null) {
    rows.push({ lbl: en ? "Social Pace Age" : "Tuổi giao tiếp", val: socAge, cls: "orange" });
  }
  const maxVal = Math.max(55, ...rows.map((r) => r.val)) + 5;

  return (
    <div className="card-elevated stack-sm">
      {rows.map((r) => (
        <div key={r.lbl} className="stack-xs">
          <div className="row-between">
            <span className="t-label">{r.lbl}</span>
            <strong className="num t-h3">{r.val}</strong>
          </div>
          <div className="bar-bg bar-lg">
            <div className={`bar-fill ${r.cls}`} style={{ width: `${Math.min(100, Math.round((r.val / maxVal) * 100))}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function IdentityRadarChart({ pillars = [] }) {
  const cx = 170;
  const cy = 125;
  const maxR = 66;
  const norm = (idx) => {
    const s = pillars[idx]?.done ? Math.max(20, Math.min(100, pillars[idx].score || 50)) : 18;
    return (s / 100) * maxR;
  };
  const r0 = norm(0);
  const r1 = norm(1);
  const r2 = norm(2);
  const r3 = norm(3);
  const poly = `${cx},${cy - r0} ${cx + r1},${cy} ${cx},${cy + r2} ${cx - r3},${cy}`;

  return (
    <div className="chart-surface">
      <svg viewBox="0 0 340 250" width="100%" role="img" aria-label="MIRRA 4-Pillar Identity Radar">
        {[0.33, 0.66, 1].map((scale) => {
          const r = maxR * scale;
          const pts = `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`;
          return <polygon key={scale} points={pts} fill="none" stroke="var(--i-sep)" strokeWidth="1" />;
        })}
        <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="var(--i-sep)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="var(--i-sep)" strokeWidth="1" strokeDasharray="3 3" />

        <polygon
          points={poly}
          fill="color-mix(in srgb, var(--accent) 16%, transparent)"
          stroke="var(--accent)"
          strokeWidth="2.4"
        />
        {[
          { x: cx, y: cy - r0, done: pillars[0]?.done },
          { x: cx + r1, y: cy, done: pillars[1]?.done },
          { x: cx, y: cy + r2, done: pillars[2]?.done },
          { x: cx - r3, y: cy, done: pillars[3]?.done }
        ].map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="5.5"
            fill={pt.done ? "var(--accent)" : "var(--i-label3)"}
            stroke="var(--i-card)"
            strokeWidth="2"
          />
        ))}

        <text x={cx} y="24" textAnchor="middle" fill="var(--i-label)" fontSize="11" fontWeight="700">
          {pillars[0]?.label || "Polarity"} {pillars[0]?.done ? `(${pillars[0].score})` : ""}
        </text>
        <text x="332" y={cy + 4} textAnchor="end" fill="var(--i-label)" fontSize="11" fontWeight="700">
          {pillars[1]?.label || "Cognition"} {pillars[1]?.done ? `(${pillars[1].score})` : ""}
        </text>
        <text x={cx} y="236" textAnchor="middle" fill="var(--i-label)" fontSize="11" fontWeight="700">
          {pillars[2]?.label || "Presence"} {pillars[2]?.done ? `(${pillars[2].score})` : ""}
        </text>
        <text x="8" y={cy + 4} textAnchor="start" fill="var(--i-label)" fontSize="11" fontWeight="700">
          {pillars[3]?.label || "Composure"} {pillars[3]?.done ? `(${pillars[3].score})` : ""}
        </text>
      </svg>
    </div>
  );
}

export function PulseTimeline({ recent = [], lang = "vi" }) {
  const en = lang === "en";
  const byDate = {};
  recent.forEach((item) => {
    byDate[item.date] = item;
  });

  // Build last 7 days anchored in UTC+7
  const nowUtc7 = Date.now() + 7 * 3600 * 1000;
  const days = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(nowUtc7 - offset * 86400 * 1000);
    const iso = d.toISOString().slice(0, 10);
    const label = `${d.getUTCDate()}/${d.getUTCMonth() + 1}`;
    days.push({ iso, label, entry: byDate[iso] || null });
  }

  const moodName = {
    focused: en ? "Focused" : "Sắc bén",
    inspired: en ? "Inspired" : "Hứng khởi",
    scattered: en ? "Scattered" : "Phân tán",
    drained: en ? "Drained" : "Cạn pin"
  };

  return (
    <div className="stack-xs">
      <div className="row-between">
        <span className="t-label">{en ? "Last 7 Days Energy Rhythm" : "Nhịp năng lượng 7 ngày gần nhất"}</span>
        <span className="t-xs">{en ? "UTC+7" : "Múi giờ Việt Nam"}</span>
      </div>
      <div className="pulse-strip">
        {days.map((d) => (
          <div
            key={d.iso}
            className={`pulse-day ${d.entry ? "filled" : ""}`}
            title={d.entry ? `${d.iso}: ${moodName[d.entry.mood_key] || d.entry.mood_key}` : d.iso}
          >
            <span className="t-xs num">{d.label}</span>
            <span className={`pulse-dot ${d.entry?.mood_key || ""}`} />
            <span className="t-xs truncate">
              {d.entry ? moodName[d.entry.mood_key] : "—"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DeltaComparePanel({ comparison, lang = "vi", onClose }) {
  if (!comparison) return null;
  const en = lang === "en";
  return (
    <div className="card-accent stack-sm">
      <div className="row-between">
        <div className="stack-xs">
          <span className="badge badge-blue">
            <span className="dot" />
            {en ? "Side-by-Side Comparison" : "So sánh giữa 2 lần đo"}
          </span>
          <strong className="t-h3">{comparison.headline}</strong>
        </div>
        {onClose && (
          <button type="button" className="btn btn-sm btn-outline" onClick={onClose}>
            {en ? "Close" : "Đóng"}
          </button>
        )}
      </div>

      <div className="row-between t-xs">
        <span className="num">
          {en ? "Before" : "Lần trước"}: <strong className="ink-strong">{comparison.older.hero_num}</strong> ({String(comparison.older.created_at || "").slice(0, 10)})
        </span>
        <span className="num">
          {en ? "Latest" : "Lần mới"}: <strong className="ink-accent">{comparison.newer.hero_num}</strong> ({String(comparison.newer.created_at || "").slice(0, 10)})
        </span>
      </div>

      <div className="delta-grid">
        {(comparison.deltas || []).map((d) => {
          const cls = d.delta > 0 ? "pos" : d.delta < 0 ? "neg" : "flat";
          const sign = d.delta > 0 ? "+" : "";
          return (
            <div key={d.key} className="delta-card">
              <span className="t-xs">{d.label}</span>
              <div className="row-between">
                <strong className="num t-sm ink-strong">
                  {d.before} → {d.after}
                </strong>
                <span className={`delta-chip num ${cls}`}>
                  {sign}{d.delta}{d.unit}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MatchSyncRing({ score = 84 }) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const r = 56;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - clamped / 100);
  return (
    <svg viewBox="0 0 144 144" width="132" height="132" role="img" aria-label={`Compatibility ${clamped}%`}>
      <circle cx="72" cy="72" r={r} fill="none" stroke="var(--i-fill2)" strokeWidth="11" />
      <circle
        cx="72"
        cy="72"
        r={r}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        transform="rotate(-90 72 72)"
      />
      <text x="72" y="79" textAnchor="middle" fill="var(--i-label)" fontSize="30" fontWeight="700" className="num">
        {clamped}%
      </text>
    </svg>
  );
}

export function SandboxQrSvg({ payload = "VIETQR|MIRRA" }) {
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const cells = [];
  const size = 15;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder = (r < 5 && c < 5) || (r < 5 && c >= size - 5) || (r >= size - 5 && c < 5);
      if (inFinder) continue;
      const bit = ((hash >>> ((r * 7 + c * 13) % 24)) ^ (r * 31 + c * 17)) & 1;
      if (bit) cells.push(<rect key={`${r}-${c}`} x={12 + c * 8} y={12 + r * 8} width="7" height="7" rx="1.2" fill="#0F172A" />);
    }
  }
  const finder = (x, y) => (
    <g key={`f-${x}-${y}`}>
      <rect x={x} y={y} width="38" height="38" rx="6" fill="none" stroke="#0F172A" strokeWidth="5" />
      <rect x={x + 11} y={y + 11} width="16" height="16" rx="3" fill="#1D4ED8" />
    </g>
  );
  return (
    <svg viewBox="0 0 144 144" width="144" height="144" className="qr-svg" role="img" aria-label="VietQR code">
      {finder(12, 12)}
      {finder(94, 12)}
      {finder(12, 94)}
      {cells}
    </svg>
  );
}
