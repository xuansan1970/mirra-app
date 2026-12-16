import React from "react";
import { createPortal } from "react-dom";
import { APPS } from "../data/appsData";
import { CloseIcon, SparkIcon } from "./Icons";
import { BentoGrid } from "./Visuals";

export function ShareModal({ shareData, lang = "vi", onClose, onTryApp }) {
  if (!shareData) return null;
  const en = lang === "en";
  const r = shareData.result;
  const appName = APPS[shareData.app_key]?.name || shareData.app_key;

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
      <div className="sheet">
        <div className="sheet-grab" />
        <div className="sheet-hd">
          <span className="badge badge-blue">
            <span className="dot" />
            MIRRA · {appName}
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

        <button
          type="button"
          className="btn btn-lg btn-pri btn-full"
          onClick={() => onTryApp(shareData.app_key)}
        >
          <SparkIcon />
          {en ? `Discover Your ${appName} Score (30s)` : `Đo ngay kết quả ${appName} của bạn (30 giây)`}
        </button>
      </div>
    </div>,
    document.body
  );
}
