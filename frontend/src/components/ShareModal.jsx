import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { APPS } from "../data/appsData";
import { CloseIcon, SparkIcon } from "./Icons";
import { GlassButton } from "./GlassPrimitives";
import { BentoGrid } from "./Visuals";

export function ShareModal({ shareData, lang = "vi", onClose, onTryApp }) {
  useEffect(() => {
    if (!shareData) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [shareData, onClose]);

  if (!shareData) return null;
  const en = lang === "en";
  const r = shareData.result;
  const appDef = APPS[shareData.app_key];
  const appName = appDef?.name || shareData.app_key;

  return createPortal(
    <div
      className="sheet-bg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`sheet tone-${appDef?.tone || "cobalt"}`}>
        <div className="sheet-scroll">
          <div className="sheet-grab" />
        <div className="sheet-hd">
          <span className="badge badge-lens">
            <span className="dot" />
            MIRRA / {appName}
          </span>
          <button type="button" className="cbtn" onClick={onClose} aria-label={en ? "Close" : "Đóng"}>
            <CloseIcon />
          </button>
        </div>

        <div className="stack-sm">
          <div className="t-score-xl num">{r.hero_num}</div>
          <span className="t-label">{r.hero_sub}</span>
          <h2 id="share-modal-title" className="t-h1">{r.title}</h2>
          <p className="t-body">{r.half_free}</p>
          <div className="cliffhanger">{r.cliffhanger}</div>
        </div>

        <BentoGrid items={(r.bento || []).slice(0, 4)} />

        <GlassButton
          material="tinted"
          size="lg"
          pull={false}
          className="w-full justify-center bg-[#3291ff] text-white"
          icon={<SparkIcon />}
          iconPosition="start"
          onClick={() => onTryApp(shareData.app_key)}
        >
          {en ? `Measure Your ${appName} Score (30s)` : `Đo ngay kết quả ${appName} của bạn (30 giây)`}
        </GlassButton>
        </div>
      </div>
    </div>,
    document.body
  );
}
