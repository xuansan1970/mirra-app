import React, { useState } from "react";
import { api } from "../lib/api";
import { APPS, DAILY_MOODS, UI } from "../data/appsData";
import { AppGlyph, CheckIcon, CopyIcon, DnaIcon, PrintIcon, PulseIcon } from "./Icons";
import { IdentityRadarChart } from "./Visuals";

export function SynthesisView({
  lang = "vi",
  synthesis = null,
  daily = { today: null, streak: 0, recent: [] },
  onDailyUpdated,
  onStartApp,
  onShowToast
}) {
  const t = UI[lang];
  const en = lang === "en";
  const [busyMood, setBusyMood] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleMoodClick(moodKey) {
    setBusyMood(moodKey);
    try {
      const res = await api.postDaily(moodKey, lang);
      onDailyUpdated?.(res.daily);
      onShowToast?.(en ? "Daily Mirror Pulse logged." : "Đã ghi nhận Nhịp Gương hôm nay.");
    } catch (e) {
      onShowToast?.(e.message || "Error");
    } finally {
      setBusyMood("");
    }
  }

  function copyBlueprint() {
    if (!synthesis) return;
    const text = [
      `MIRRA DNA · ${synthesis.archetype}`,
      synthesis.tagline,
      synthesis.superpower ? `${en ? "Superpower" : "Thế mạnh cốt lõi"}: ${synthesis.superpower}` : "",
      synthesis.cross_blindspot ? `${en ? "Hidden Pattern" : "Điểm mù giao thoa"}: ${synthesis.cross_blindspot}` : "",
      ...(synthesis.weekly_ritual || []).map((r, i) => `${i + 1}. ${r}`)
    ]
      .filter(Boolean)
      .join("\n");
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    onShowToast?.(t.copied);
    setTimeout(() => setCopied(false), 2000);
  }

  const todayEntry = daily?.today;
  const pillars = synthesis?.pillars || [];
  const completedCount = synthesis?.completed_count || 0;

  return (
    <div className="stack-lg">
      {/* Daily Mirror Pulse (10-second check-in retention loop) */}
      <section className="card">
        <div className="row-between">
          <div className="row">
            <div className="app-tab-ic">
              <PulseIcon />
            </div>
            <div className="stack-xs">
              <h2 className="t-h2">{t.dailyTitle}</h2>
              <p className="t-sm">{t.dailySub}</p>
            </div>
          </div>
          <span className="badge badge-blue num">
            <span className="dot" />
            {en ? `${daily?.streak || 0}-day streak` : `Chuỗi ${daily?.streak || 0} ngày`}
          </span>
        </div>

        <div className="mood-grid">
          {DAILY_MOODS[lang].map((m) => {
            const active = todayEntry?.mood_key === m.key;
            return (
              <button
                key={m.key}
                type="button"
                className="mood-btn"
                aria-pressed={active}
                disabled={busyMood === m.key}
                onClick={() => handleMoodClick(m.key)}
              >
                <strong className="t-sm" style={{ color: active ? "var(--accent)" : "var(--i-label)" }}>
                  {m.label}
                </strong>
                <span className="t-xs">{m.desc}</span>
              </button>
            );
          })}
        </div>

        {todayEntry?.insight && (
          <div className="card-accent">
            <div className="row-between">
              <span className="badge badge-blue">{todayEntry.insight.label}</span>
              <span className="t-xs num">{todayEntry.date}</span>
            </div>
            <p className="t-body-strong">{todayEntry.insight.reflection}</p>
            <div className="card-elevated">
              <span className="t-label">{en ? "3-Minute Micro-Action" : "Hành động 3 phút ngay lúc này"}</span>
              <p className="t-sm" style={{ color: "var(--i-label)" }}>{todayEntry.insight.micro_action}</p>
            </div>
          </div>
        )}
      </section>

      {/* Cross-App MIRRA Identity Blueprint */}
      <section className="stage">
        <div className="stage-head">
          <span className="badge badge-blue">
            <span className="dot" />
            MIRRA DNA · {completedCount}/4
          </span>
          {completedCount > 0 && (
            <div className="btn-row no-print">
              <button type="button" className="btn btn-sm btn-outline" onClick={copyBlueprint}>
                {copied ? <CheckIcon /> : <CopyIcon />}
                {copied ? t.copied : t.copyResult}
              </button>
              <button type="button" className="btn btn-sm btn-neu" onClick={() => window.print()}>
                <PrintIcon />
                {t.printPdf}
              </button>
            </div>
          )}
        </div>

        <div className="stage-body">
          <div className="hero-split">
            <div className="stack-md align-start">
              <div className="row">
                <div className="app-tab-ic" style={{ background: "var(--accent)", color: "#FFFFFF" }}>
                  <DnaIcon />
                </div>
                <div className="stack-xs">
                  <span className="t-label">{t.dnaTitle}</span>
                  <h1 className="t-h1">{synthesis?.archetype || t.dnaTitle}</h1>
                </div>
              </div>

              {completedCount > 0 && (
                <div className="row">
                  <strong className="t-score-xl num">{synthesis.overall_index}</strong>
                  <div className="stack-xs">
                    <span className="t-label">{en ? "Identity Sync Index" : "Chỉ số Tổng hợp DNA"}</span>
                    <span className="t-sm">{synthesis.tagline}</span>
                  </div>
                </div>
              )}

              {completedCount === 0 ? (
                <p className="t-body">{synthesis?.tagline || t.dnaSub}</p>
              ) : (
                <div className="stack-sm">
                  <div className="card-soft">
                    <span className="badge badge-green">{en ? "Core Leverage" : "Thế mạnh cốt lõi"}</span>
                    <p className="t-body-strong">{synthesis.superpower}</p>
                  </div>
                  <div className="card-soft">
                    <span className="badge badge-orange">{en ? "Cross-App Blindspot" : "Điểm mù giao thoa"}</span>
                    <p className="t-body-strong">{synthesis.cross_blindspot}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mini-tool">
              <div className="row-between">
                <strong className="t-sm" style={{ color: "var(--i-label)" }}>
                  {en ? "4-Pillar Identity Radar" : "Biểu đồ Radar 4 Trụ Cột"}
                </strong>
                <span className="badge badge-neu num">{completedCount}/4</span>
              </div>
              <IdentityRadarChart pillars={pillars} />
            </div>
          </div>

          {/* 4-App Completion Grid */}
          <div className="dna-pillar-grid">
            {pillars.map((p) => (
              <div key={p.key} className={`dna-pillar ${p.done ? "done" : ""}`}>
                <div className="row-between">
                  <div className="app-tab-ic">
                    <AppGlyph appKey={p.key} />
                  </div>
                  {p.done ? (
                    <span className="badge badge-green num">{p.score}</span>
                  ) : (
                    <span className="badge badge-neu">{en ? "Pending" : "Chưa đo"}</span>
                  )}
                </div>
                <div className="stack-xs">
                  <strong className="t-sm" style={{ color: "var(--i-label)" }}>{APPS[p.key]?.name}</strong>
                  <span className="t-xs">{p.label}</span>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${p.done ? "btn-neu" : "btn-pri"} btn-full no-print`}
                  onClick={() => onStartApp?.(p.key)}
                >
                  {p.done ? (en ? "Retake" : "Đo lại") : (en ? "Start 30s" : "Đo ngay")}
                </button>
              </div>
            ))}
          </div>

          {/* Weekly Ritual */}
          {(synthesis?.weekly_ritual?.length || 0) > 0 && (
            <div className="card-soft stack-sm">
              <strong className="t-h3">{en ? "Your Personalized Weekly Operating Rhythm" : "Nhịp vận hành tuần tối ưu cho hồ sơ của bạn"}</strong>
              <ul className="clean-list">
                {synthesis.weekly_ritual.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
