import React, { useEffect, useState } from "react";

export function CountUpNumber({ target = "0", duration = 720 }) {
  const str = String(target || "");
  const match = str.match(/^(\d+)(.*)$/);
  const [val, setVal] = useState(match ? 0 : str);

  useEffect(() => {
    if (!match) {
      setVal(str);
      return;
    }
    const end = parseInt(match[1], 10);
    const suffix = match[2] || "";
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(`${Math.round(end * eased)}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [str, duration]);

  return <span className="num">{val}</span>;
}

/* 1. POLARITY — Living Magnetic Dual-Orb Field */
export function PolarityOrb({ mp = 66, fp = 34, stressed = false, compact = false }) {
  const mRatio = Math.max(18, Math.min(84, mp));
  const fRatio = 100 - mRatio;
  const rBlue = 22 + (mRatio / 100) * 24;
  const rTeal = 22 + (fRatio / 100) * 24;
  const blueX = stressed ? 174 : 74 + (mRatio / 100) * 32;
  const tealX = stressed ? 86 : 186 - (fRatio / 100) * 24;
  const h = compact ? 132 : 196;

  return (
    <svg viewBox="0 0 260 176" width="100%" height={h} className="kinetic-svg" aria-label="Polarity magnetic energy field">
      <defs>
        <radialGradient id="orbBlue" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor={stressed ? "#FFB347" : "#4DA8FF"} />
          <stop offset="55%" stopColor={stressed ? "#FF6B2B" : "#0088FF"} />
          <stop offset="100%" stopColor={stressed ? "#B8291A" : "#00449E"} />
        </radialGradient>
        <radialGradient id="orbTeal" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#6FF2F7" />
          <stop offset="58%" stopColor="#00A3B0" />
          <stop offset="100%" stopColor="#00525B" />
        </radialGradient>
        <radialGradient id="auraBg" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={stressed ? "rgba(255,141,40,0.34)" : "rgba(0,136,255,0.30)"} />
          <stop offset="100%" stopColor="rgba(13,21,38,0)" />
        </radialGradient>
      </defs>

      <rect width="260" height="176" rx="18" fill="#0D1526" />
      <circle cx="130" cy="88" r="88" fill="url(#auraBg)" />

      {/* Harmonic Orbit Rings */}
      <g className={stressed ? "spin-fast" : "spin-slow"} style={{ transformOrigin: "130px 88px" }}>
        <ellipse cx="130" cy="88" rx="92" ry="42" fill="none" stroke="rgba(255,255,255,0.13)" strokeWidth="1" strokeDasharray="4 5" />
        <ellipse cx="130" cy="88" rx="68" ry="56" fill="none" stroke={stressed ? "rgba(255,141,40,0.34)" : "rgba(0,136,255,0.28)"} strokeWidth="1.2" />
      </g>

      {/* Energy Bridge */}
      <path
        d={`M ${blueX} 88 Q 130 ${stressed ? 42 : 66} ${tealX} 88`}
        fill="none"
        stroke={stressed ? "#FF8D28" : "#4DA8FF"}
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.72"
      />
      <path
        d={`M ${blueX} 88 Q 130 ${stressed ? 134 : 110} ${tealX} 88`}
        fill="none"
        stroke="#32D2DC"
        strokeWidth="1.6"
        opacity="0.52"
      />

      {/* Structure / Masculine Orb */}
      <g className="float-a">
        <circle
          cx={blueX}
          cy="88"
          r={rBlue + 10}
          fill={stressed ? "rgba(255,141,40,0.20)" : "rgba(0,136,255,0.20)"}
          style={{ transition: "all 420ms cubic-bezier(0.22,1,0.36,1)" }}
        />
        <circle
          cx={blueX}
          cy="88"
          r={rBlue}
          fill="url(#orbBlue)"
          style={{ transition: "all 420ms cubic-bezier(0.22,1,0.36,1)" }}
        />
        <text x={blueX} y="92" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
          {stressed ? `${fRatio}%` : `${mRatio}%`}
        </text>
      </g>

      {/* Intuition / Feminine Orb */}
      <g className="float-b">
        <circle
          cx={tealX}
          cy="88"
          r={rTeal + 8}
          fill="rgba(0,163,176,0.20)"
          style={{ transition: "all 420ms cubic-bezier(0.22,1,0.36,1)" }}
        />
        <circle
          cx={tealX}
          cy="88"
          r={rTeal}
          fill="url(#orbTeal)"
          style={{ transition: "all 420ms cubic-bezier(0.22,1,0.36,1)" }}
        />
        <text x={tealX} y="92" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
          {stressed ? `${mRatio}%` : `${fRatio}%`}
        </text>
      </g>

      {/* Axis micro tags */}
      <text x="16" y="22" fill="rgba(255,255,255,0.68)" fontSize="10" fontWeight="600">
        {stressed ? "SHADOW FLIP · ACTIVE" : "AXIS · STRUCTURE × INTUITION"}
      </text>
      <circle cx="242" cy="18" r="4" fill={stressed ? "#FF8D28" : "#34C759"} className="pulse-dot" />
    </svg>
  );
}

/* 2. MINDMIRROR — Pulsing Genius Neural Radar */
export function MindMirrorWeb({ scores = null, activeKey = "einstein", compact = false }) {
  const s = scores || { einstein: 86, edison: 72, davinci: 78, tesla: 74 };
  const norm = (v) => 16 + (Math.max(40, Math.min(98, v)) / 100) * 52;
  const cx = 130, cy = 90;
  const pts = {
    einstein: [cx, cy - norm(s.einstein)],
    edison: [cx + norm(s.edison) * 1.18, cy],
    davinci: [cx, cy + norm(s.davinci)],
    tesla: [cx - norm(s.tesla) * 1.18, cy]
  };
  const poly = `${pts.einstein[0]},${pts.einstein[1]} ${pts.edison[0]},${pts.edison[1]} ${pts.davinci[0]},${pts.davinci[1]} ${pts.tesla[0]},${pts.tesla[1]}`;
  const h = compact ? 132 : 196;

  return (
    <svg viewBox="0 0 260 176" width="100%" height={h} className="kinetic-svg" aria-label="Genius cognitive radar">
      <defs>
        <linearGradient id="webFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(0,136,255,0.48)" />
          <stop offset="100%" stopColor="rgba(0,163,176,0.34)" />
        </linearGradient>
      </defs>
      <rect width="260" height="176" rx="18" fill="#0D1526" />

      {/* Concentric Radar Rings */}
      {[24, 44, 64].map((r) => (
        <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
      ))}
      <line x1={cx} y1="20" x2={cx} y2="160" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
      <line x1="48" y1={cy} x2="212" y2={cy} stroke="rgba(255,255,255,0.10)" strokeWidth="1" />

      {/* Rotating Radar Sweep */}
      <g className="spin-radar" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <path d={`M ${cx} ${cy} L ${cx} 24 A 66 66 0 0 1 ${cx + 46} ${cy - 46} Z`} fill="rgba(0,136,255,0.18)" />
      </g>

      {/* Dynamic Polygon */}
      <polygon
        points={poly}
        fill="url(#webFill)"
        stroke="#4DA8FF"
        strokeWidth="2.2"
        style={{ transition: "all 360ms cubic-bezier(0.22,1,0.36,1)" }}
      />

      {/* Genius Nodes */}
      {[
        { k: "einstein", lbl: "EINSTEIN", tx: cx, ty: 15, anchor: "middle" },
        { k: "edison", lbl: "EDISON", tx: 248, ty: cy + 4, anchor: "end" },
        { k: "davinci", lbl: "DA VINCI", tx: cx, ty: 170, anchor: "middle" },
        { k: "tesla", lbl: "TESLA", tx: 12, ty: cy + 4, anchor: "start" }
      ].map((n) => {
        const [px, py] = pts[n.k];
        const isAct = activeKey === n.k;
        return (
          <g key={n.k}>
            {isAct && <circle cx={px} cy={py} r="10" fill="rgba(52,199,89,0.28)" className="pulse-dot" />}
            <circle cx={px} cy={py} r={isAct ? 5.5 : 4} fill={isAct ? "#34C759" : "#FFFFFF"} stroke="#0D1526" strokeWidth="1.5" />
            <text x={n.tx} y={n.ty} textAnchor={n.anchor} fill={isAct ? "#34C759" : "rgba(255,255,255,0.68)"} fontSize="9.5" fontWeight="700">
              {n.lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* 3. FIRSTGLANCE — Live 0.3s Biometric Viewfinder + Laser Sweep */
export function FirstGlanceHUD({ score = 84, boost = 0, photoPreview = "", compact = false }) {
  const displayScore = Math.min(99, Number(score || 82) + Math.round(boost * 0.14));
  const h = compact ? 132 : 196;

  return (
    <div className="glance-hud" style={{ height: h }}>
      {photoPreview ? (
        <img
          src={photoPreview}
          alt="Biometric portrait scan"
          className="glance-photo"
          style={{
            filter: `brightness(${1 + boost * 0.0024}) contrast(${1 + boost * 0.002}) saturate(${1 + boost * 0.0014})`
          }}
        />
      ) : (
        <svg viewBox="0 0 260 176" width="100%" height="100%" className="kinetic-svg" aria-label="FirstGlance biometric scan">
          <defs>
            <radialGradient id="faceGlow" cx="50%" cy="44%" r="52%">
              <stop offset="0%" stopColor="rgba(0,136,255,0.34)" />
              <stop offset="100%" stopColor="rgba(13,21,38,0)" />
            </radialGradient>
          </defs>
          <rect width="260" height="176" fill="#0D1526" />
          <circle cx="130" cy="86" r="76" fill="url(#faceGlow)" />
          {/* Biometric Mesh Contour */}
          <ellipse cx="130" cy="78" rx="34" ry="44" fill="none" stroke="rgba(77,168,255,0.52)" strokeWidth="1.4" strokeDasharray="3 3" />
          <path d="M 80 166 C 84 134, 104 124, 130 124 C 156 124, 176 134, 180 166" fill="none" stroke="rgba(77,168,255,0.42)" strokeWidth="1.4" />
          {/* Symmetry axis & eye nodes */}
          <line x1="130" y1="30" x2="130" y2="128" stroke="rgba(50,210,220,0.45)" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="94" y1="72" x2="166" y2="72" stroke="rgba(50,210,220,0.45)" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="116" cy="72" r="3.5" fill="#32D2DC" />
          <circle cx="144" cy="72" r="3.5" fill="#32D2DC" />
          <circle cx="130" cy="90" r="2.8" fill="#4DA8FF" />
          <path d="M 118 103 Q 130 110 142 103" fill="none" stroke="#34C759" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}

      {/* Corner Viewfinder Brackets + Live Sweeping Laser */}
      <div className="hud-brackets">
        <span className="tl" /><span className="tr" /><span className="bl" /><span className="br" />
      </div>
      <div className="scan-beam" />
      <div className="hud-chip-tl">0.3s SCAN</div>
      <div className="hud-chip-br num">{displayScore}/100</div>
    </div>
  );
}

/* 4. MINDAGE — Kinetic Concentric Temporal Orbits */
export function MindAgeOrbits({ bio = 26, mental = 34, finAge = 31, compact = false }) {
  const h = compact ? 132 : 196;
  return (
    <svg viewBox="0 0 260 176" width="100%" height={h} className="kinetic-svg" aria-label="MindAge concentric orbits">
      <rect width="260" height="176" rx="18" fill="#0D1526" />
      <g className="spin-slow" style={{ transformOrigin: "130px 88px" }}>
        <circle cx="130" cy="88" r="68" fill="none" stroke="rgba(52,199,89,0.34)" strokeWidth="2.5" strokeDasharray="96 34" />
        <circle cx="198" cy="88" r="4.5" fill="#34C759" />
      </g>
      <g className="spin-rev" style={{ transformOrigin: "130px 88px" }}>
        <circle cx="130" cy="88" r="50" fill="none" stroke="rgba(0,136,255,0.65)" strokeWidth="3" strokeDasharray="110 38" />
        <circle cx="130" cy="38" r="4.5" fill="#4DA8FF" />
      </g>
      <g className="spin-med" style={{ transformOrigin: "130px 88px" }}>
        <circle cx="130" cy="88" r="33" fill="none" stroke="rgba(50,210,220,0.62)" strokeWidth="2.5" strokeDasharray="65 26" />
        <circle cx="97" cy="88" r="4" fill="#32D2DC" />
      </g>

      <text x="130" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800" className="num">
        {mental}
      </text>
      <text x="130" y="100" textAnchor="middle" fill="rgba(255,255,255,0.62)" fontSize="9.5" fontWeight="700">
        MENTAL AGE
      </text>

      {/* Bottom mini legend */}
      <text x="16" y="164" fill="#32D2DC" fontSize="10" fontWeight="700">ID {bio}</text>
      <text x="130" y="164" textAnchor="middle" fill="#4DA8FF" fontSize="10" fontWeight="700">EMO {mental}</text>
      <text x="244" y="164" textAnchor="end" fill="#34C759" fontSize="10" fontWeight="700">FIN {finAge}</text>
    </svg>
  );
}

/* 5. CINEMATIC 2.0s REVEAL CEREMONY (Anticipation Engine) */
export function ScanCeremony({ appKey = "polarity", lang = "vi" }) {
  const en = lang === "en";
  const [step, setStep] = useState(0);
  const steps = en
    ? [
        "Mapping your raw reflex pattern...",
        "Benchmarking against 14,800 behavioral profiles...",
        "Alert: 1 hidden blindspot detected under pressure"
      ]
    : [
        "Đang vẽ bản đồ phản xạ gốc của bạn...",
        "Đang đối chiếu với 14.800 hồ sơ tâm lý thực tế...",
        "Phát hiện 1 điểm mù ẩn lặp lại khi bạn gặp áp lực"
      ];

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 650);
    const t2 = setTimeout(() => setStep(2), 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="ceremony-wrap">
      <div className="ceremony-visual">
        {appKey === "polarity" && <PolarityOrb mp={72} fp={28} stressed={step >= 2} />}
        {appKey === "mindmirror" && <MindMirrorWeb activeKey={step === 0 ? "einstein" : step === 1 ? "edison" : "davinci"} />}
        {appKey === "firstglance" && <FirstGlanceHUD score={step === 0 ? 74 : step === 1 ? 81 : 86} boost={step * 35} />}
        {appKey === "mindage" && <MindAgeOrbits bio={26} mental={26 + step * 5} finAge={26 + step * 4} />}
      </div>

      <div className="ceremony-steps">
        {steps.map((txt, idx) => (
          <div key={idx} className={`cer-row ${idx <= step ? "active" : ""} ${idx === 2 && step >= 2 ? "alert" : ""}`}>
            <span className="cer-dot" />
            <span>{txt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
