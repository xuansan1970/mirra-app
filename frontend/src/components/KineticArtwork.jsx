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

/* 1. POLARITY — Full-Bleed Living Magnetic Dual-Orb Field */
export function PolarityOrb({ mp = 66, fp = 34, stressed = false, compact = false }) {
  const mRatio = Math.max(18, Math.min(84, mp));
  const fRatio = 100 - mRatio;
  const rBlue = 25 + (mRatio / 100) * 24;
  const rTeal = 25 + (fRatio / 100) * 24;
  const blueX = stressed ? 236 : 104 + (mRatio / 100) * 34;
  const tealX = stressed ? 124 : 256 - (fRatio / 100) * 26;
  const h = compact ? 156 : 210;

  return (
    <div className="art-canvas" style={{ height: h }}>
      <svg viewBox="0 0 360 176" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-label="Polarity magnetic energy field">
        <defs>
          <radialGradient id="orbBlue" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor={stressed ? "#FFB347" : "#5BB2FF"} />
            <stop offset="55%" stopColor={stressed ? "#FF6B2B" : "#0088FF"} />
            <stop offset="100%" stopColor={stressed ? "#B8291A" : "#003D91"} />
          </radialGradient>
          <radialGradient id="orbTeal" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#7CF6FA" />
            <stop offset="58%" stopColor="#00A3B0" />
            <stop offset="100%" stopColor="#004C54" />
          </radialGradient>
          <radialGradient id="auraBg" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={stressed ? "rgba(255,141,40,0.36)" : "rgba(0,136,255,0.32)"} />
            <stop offset="100%" stopColor="rgba(13,21,38,0)" />
          </radialGradient>
        </defs>

        <rect width="360" height="176" fill="#0D1526" />
        <circle cx="180" cy="88" r="130" fill="url(#auraBg)" />

        <g className={stressed ? "spin-fast" : "spin-slow"} style={{ transformOrigin: "180px 88px" }}>
          <ellipse cx="180" cy="88" rx="134" ry="48" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" strokeDasharray="4 6" />
          <ellipse cx="180" cy="88" rx="92" ry="62" fill="none" stroke={stressed ? "rgba(255,141,40,0.38)" : "rgba(0,136,255,0.32)"} strokeWidth="1.3" />
        </g>

        <path d={`M ${blueX} 88 Q 180 ${stressed ? 34 : 62} ${tealX} 88`} fill="none" stroke={stressed ? "#FF8D28" : "#4DA8FF"} strokeWidth="2.2" strokeDasharray="4 4" opacity="0.78" />
        <path d={`M ${blueX} 88 Q 180 ${stressed ? 142 : 114} ${tealX} 88`} fill="none" stroke="#32D2DC" strokeWidth="1.8" opacity="0.56" />

        <g className="float-a">
          <circle cx={blueX} cy="88" r={rBlue + 12} fill={stressed ? "rgba(255,141,40,0.22)" : "rgba(0,136,255,0.22)"} style={{ transition: "all 420ms cubic-bezier(0.22,1,0.36,1)" }} />
          <circle cx={blueX} cy="88" r={rBlue} fill="url(#orbBlue)" style={{ transition: "all 420ms cubic-bezier(0.22,1,0.36,1)" }} />
          <text x={blueX} y="93" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            {stressed ? `${fRatio}%` : `${mRatio}%`}
          </text>
        </g>

        <g className="float-b">
          <circle cx={tealX} cy="88" r={rTeal + 10} fill="rgba(0,163,176,0.22)" style={{ transition: "all 420ms cubic-bezier(0.22,1,0.36,1)" }} />
          <circle cx={tealX} cy="88" r={rTeal} fill="url(#orbTeal)" style={{ transition: "all 420ms cubic-bezier(0.22,1,0.36,1)" }} />
          <text x={tealX} y="93" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            {stressed ? `${mRatio}%` : `${fRatio}%`}
          </text>
        </g>
      </svg>

      <div className="hud-chip-tl" style={{ color: stressed ? "#FF9F0A" : "#4DA8FF" }}>
        {stressed ? "SHADOW FLIP · ACTIVE" : "POLARITY FIELD"}
      </div>
      <div className="hud-chip-br num" style={{ color: stressed ? "#FF9F0A" : "#34C759" }}>
        {stressed ? `${fRatio}% / ${mRatio}%` : `${mRatio}% / ${fRatio}%`}
      </div>
    </div>
  );
}

/* 2. MINDMIRROR — Full-Bleed Pulsing Genius Neural Radar */
export function MindMirrorWeb({ scores = null, activeKey = "einstein", compact = false }) {
  const s = scores || { einstein: 86, edison: 72, davinci: 78, tesla: 74 };
  const norm = (v) => 18 + (Math.max(40, Math.min(98, v)) / 100) * 52;
  const cx = 180, cy = 88;
  const pts = {
    einstein: [cx, cy - norm(s.einstein)],
    edison: [cx + norm(s.edison) * 1.35, cy],
    davinci: [cx, cy + norm(s.davinci)],
    tesla: [cx - norm(s.tesla) * 1.35, cy]
  };
  const poly = `${pts.einstein[0]},${pts.einstein[1]} ${pts.edison[0]},${pts.edison[1]} ${pts.davinci[0]},${pts.davinci[1]} ${pts.tesla[0]},${pts.tesla[1]}`;
  const h = compact ? 156 : 210;
  const activePct = s[activeKey] || 86;

  return (
    <div className="art-canvas" style={{ height: h }}>
      <svg viewBox="0 0 360 176" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-label="Genius cognitive radar">
        <defs>
          <linearGradient id="webFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(0,136,255,0.52)" />
            <stop offset="100%" stopColor="rgba(0,163,176,0.38)" />
          </linearGradient>
          <radialGradient id="radarAura" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(0,163,176,0.22)" />
            <stop offset="100%" stopColor="rgba(13,21,38,0)" />
          </radialGradient>
        </defs>
        <rect width="360" height="176" fill="#0D1526" />
        <circle cx={cx} cy={cy} r="120" fill="url(#radarAura)" />

        {[26, 46, 66].map((r) => (
          <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        ))}
        <line x1={cx} y1="16" x2={cx} y2="160" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <line x1="72" y1={cy} x2="288" y2={cy} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        <g className="spin-radar" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <path d={`M ${cx} ${cy} L ${cx} 22 A 66 66 0 0 1 ${cx + 48} ${cy - 44} Z`} fill="rgba(0,136,255,0.24)" />
        </g>

        <polygon points={poly} fill="url(#webFill)" stroke="#4DA8FF" strokeWidth="2.4" style={{ transition: "all 360ms cubic-bezier(0.22,1,0.36,1)" }} />

        {[
          { k: "einstein", lbl: "EINSTEIN", tx: cx, ty: 14, anchor: "middle" },
          { k: "edison", lbl: "EDISON", tx: 334, ty: cy + 4, anchor: "end" },
          { k: "davinci", lbl: "DA VINCI", tx: cx, ty: 170, anchor: "middle" },
          { k: "tesla", lbl: "TESLA", tx: 26, ty: cy + 4, anchor: "start" }
        ].map((n) => {
          const [px, py] = pts[n.k];
          const isAct = activeKey === n.k;
          return (
            <g key={n.k}>
              {isAct && <circle cx={px} cy={py} r="11" fill="rgba(52,199,89,0.30)" className="pulse-dot" />}
              <circle cx={px} cy={py} r={isAct ? 6 : 4.2} fill={isAct ? "#34C759" : "#FFFFFF"} stroke="#0D1526" strokeWidth="1.5" />
              <text x={n.tx} y={n.ty} textAnchor={n.anchor} fill={isAct ? "#34C759" : "rgba(255,255,255,0.72)"} fontSize="10" fontWeight="800">
                {n.lbl}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="hud-chip-tl">NEURAL RADAR</div>
      <div className="hud-chip-br num">{activeKey.toUpperCase()} {activePct}%</div>
    </div>
  );
}

/* 3. FIRSTGLANCE — Full-Bleed Live 0.3s Biometric Viewfinder + Laser Sweep */
export function FirstGlanceHUD({ score = 84, boost = 0, photoPreview = "", compact = false }) {
  const displayScore = Math.min(99, Number(score || 82) + Math.round(boost * 0.14));
  const h = compact ? 156 : 210;

  return (
    <div className="art-canvas glance-hud" style={{ height: h }}>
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
        <svg viewBox="0 0 360 176" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-label="FirstGlance biometric scan">
          <defs>
            <radialGradient id="faceGlow" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="rgba(0,136,255,0.36)" />
              <stop offset="100%" stopColor="rgba(13,21,38,0)" />
            </radialGradient>
          </defs>
          <rect width="360" height="176" fill="#0D1526" />
          <circle cx="180" cy="86" r="108" fill="url(#faceGlow)" />
          <ellipse cx="180" cy="78" rx="36" ry="46" fill="none" stroke="rgba(77,168,255,0.58)" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 122 168 C 128 134, 152 124, 180 124 C 208 124, 232 134, 238 168" fill="none" stroke="rgba(77,168,255,0.46)" strokeWidth="1.5" />
          <line x1="180" y1="28" x2="180" y2="128" stroke="rgba(50,210,220,0.45)" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="140" y1="72" x2="220" y2="72" stroke="rgba(50,210,220,0.45)" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="165" cy="72" r="3.8" fill="#32D2DC" />
          <circle cx="195" cy="72" r="3.8" fill="#32D2DC" />
          <circle cx="180" cy="90" r="3" fill="#4DA8FF" />
          <path d="M 167 104 Q 180 112 193 104" fill="none" stroke="#34C759" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      <div className="hud-brackets">
        <span className="tl" /><span className="tr" /><span className="bl" /><span className="br" />
      </div>
      <div className="scan-beam" />
      <div className="hud-chip-tl">0.3s SCAN</div>
      <div className="hud-chip-br num">{displayScore}/100</div>
    </div>
  );
}

/* 4. MINDAGE — Full-Bleed Kinetic Concentric Temporal Orbits */
export function MindAgeOrbits({ bio = 26, mental = 34, finAge = 31, compact = false }) {
  const h = compact ? 156 : 210;
  const cx = 180, cy = 88;
  return (
    <div className="art-canvas" style={{ height: h }}>
      <svg viewBox="0 0 360 176" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-label="MindAge concentric orbits">
        <defs>
          <radialGradient id="ageGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(52,199,89,0.22)" />
            <stop offset="100%" stopColor="rgba(13,21,38,0)" />
          </radialGradient>
        </defs>
        <rect width="360" height="176" fill="#0D1526" />
        <circle cx={cx} cy={cy} r="120" fill="url(#ageGlow)" />

        <g className="spin-slow" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy} r="70" fill="none" stroke="rgba(52,199,89,0.38)" strokeWidth="2.8" strokeDasharray="108 36" />
          <circle cx={cx + 70} cy={cy} r="5" fill="#34C759" />
        </g>
        <g className="spin-rev" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy} r="52" fill="none" stroke="rgba(0,136,255,0.72)" strokeWidth="3.2" strokeDasharray="116 38" />
          <circle cx={cx} cy={cy - 52} r="5" fill="#4DA8FF" />
        </g>
        <g className="spin-med" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy} r="35" fill="none" stroke="rgba(50,210,220,0.68)" strokeWidth="2.6" strokeDasharray="68 28" />
          <circle cx={cx - 35} cy={cy} r="4.5" fill="#32D2DC" />
        </g>

        <text x={cx} y="85" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="800" className="num">
          {mental}
        </text>
        <text x={cx} y="101" textAnchor="middle" fill="rgba(255,255,255,0.68)" fontSize="9.5" fontWeight="700">
          MENTAL AGE
        </text>
      </svg>

      <div className="hud-chip-tl">3-AGE ORBIT</div>
      <div className="hud-chip-br num">ID {bio} · FIN {finAge}</div>
    </div>
  );
}

/* 5. CINEMATIC 1.85s REVEAL CEREMONY (Anticipation Engine) */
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
    const t1 = setTimeout(() => setStep(1), 620);
    const t2 = setTimeout(() => setStep(2), 1240);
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
