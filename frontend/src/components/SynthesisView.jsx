import React, { useState } from "react";
import { api } from "../lib/api";
import { APPS, DAILY_MOODS, UI } from "../data/appsData";
import { copyText } from "../lib/clipboard";
import { downloadDnaCardPng } from "../lib/storyExport";
import { AppGlyph, CheckIcon, CopyIcon, DnaIcon, DownloadIcon, ImageIcon, PrintIcon, PulseIcon } from "./Icons";
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from "./GlassPrimitives";
import { IdentityRadarChart, PulseTimeline } from "./Visuals";

export function SynthesisView({
  lang = "vi",
  dark = false,
  synthesis = null,
  daily = { today: null, streak: 0, longest_streak: 0, total_checkins: 0, recent: [] },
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

  async function copyBlueprint() {
    if (!synthesis) return;
    const text = [
      `MIRRA DNA — ${synthesis.archetype}`,
      synthesis.tagline,
      synthesis.superpower ? `${en ? "Core Leverage" : "Thế mạnh cốt lõi"}: ${synthesis.superpower}` : "",
      synthesis.cross_blindspot ? `${en ? "Cross-App Blindspot" : "Điểm mù giao thoa"}: ${synthesis.cross_blindspot}` : "",
      ...(synthesis.weekly_ritual || []).map((r, i) => `${i + 1}. ${r}`)
    ]
      .filter(Boolean)
      .join("\n");
    await copyText(text);
    setCopied(true);
    onShowToast?.(t.copied);
    setTimeout(() => setCopied(false), 2000);
  }

  const todayEntry = daily?.today;
  const pillars = synthesis?.pillars || [];
  const completedCount = synthesis?.completed_count || 0;

  return (
    <div className="stack-lg">
      {/* DAILY MIRROR PULSE + 7-DAY TIMELINE */}
      <section className="card rail-frame">
        <span className="rivet rivet-tl" aria-hidden="true" />
        <span className="rivet rivet-tr" aria-hidden="true" />
        <span className="rivet rivet-bl" aria-hidden="true" />
        <span className="rivet rivet-br" aria-hidden="true" />
        <div className="row-between">
          <div className="row">
            <div className="ic-box">
              <PulseIcon />
            </div>
            <div className="stack-xs">
              <h2 className="t-h2">{t.dailyTitle}</h2>
              <p className="t-sm">{t.dailySub}</p>
            </div>
          </div>
          <div className="row-wrap">
            <span className="badge badge-blue num">
              <span className="dot" />
              {en ? `${daily?.streak || 0}-day streak` : `Chuỗi ${daily?.streak || 0} ngày`}
            </span>
            {(daily?.longest_streak || 0) > 1 && (
              <span className="badge badge-neu num">
                {en ? `Best ${daily.longest_streak}d` : `Kỷ lục ${daily.longest_streak} ngày`}
              </span>
            )}
          </div>
        </div>

        <div className="mood-grid">
          {DAILY_MOODS[lang].map((m) => {
            const active = todayEntry?.mood_key === m.key;
            return (
              <button
                key={m.key}
                type="button"
                className="mood-btn"
                data-glass="clear"
                data-glass-pull="1"
                aria-pressed={active}
                disabled={busyMood === m.key}
                onClick={() => handleMoodClick(m.key)}
              >
                <strong className={`t-sm ${active ? "ink-accent" : "ink-strong"}`}>{m.label}</strong>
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
              <p className="t-sm ink-strong">{todayEntry.insight.micro_action}</p>
            </div>
          </div>
        )}

        <PulseTimeline recent={daily?.recent || []} lang={lang} />
      </section>

      {/* CROSS-APP MIRRA DNA BLUEPRINT */}
      <section className="stage tone-cobalt">
        <span className="rivet rivet-tl" aria-hidden="true" />
        <span className="rivet rivet-tr" aria-hidden="true" />
        <span className="rivet rivet-bl" aria-hidden="true" />
        <span className="rivet rivet-br" aria-hidden="true" />
        <div className="stage-head">
          <div className="row-wrap">
            <span className="badge badge-blue">
              <span className="dot" />
              MIRRA DNA ({completedCount}/4)
            </span>
            {completedCount > 0 && (
              <span className="t-xs num">
                {en ? `Average ${synthesis.overall_index}/100` : `Trung bình ${synthesis.overall_index}/100`}
              </span>
            )}
          </div>

          {completedCount > 0 && (
            <div className="btn-row no-print">
              <GlassButton
                material="tinted"
                size="sm"
                className="bg-[#3291ff] text-white"
                icon={copied ? <CheckIcon /> : <CopyIcon />}
                iconPosition="start"
                onClick={copyBlueprint}
              >
                {copied ? t.copied : t.copyResult}
              </GlassButton>
              <div className="export-group-wrap">
                <GlassButtonGroup size="sm" material="clear" aria-label={en ? "Export DNA" : "Xuất bản đồ DNA"}>
                  <GlassButtonGroupItem
                    onClick={() => {
                      downloadDnaCardPng(synthesis, dark, "story");
                      onShowToast?.(en ? "Saved DNA Story 9:16." : "Đã tải ảnh DNA Story 9:16.");
                    }}
                  >
                    <DownloadIcon />
                    <span>
                      <span className="hidden sm:inline">Story </span>9:16
                    </span>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem
                    onClick={() => {
                      downloadDnaCardPng(synthesis, dark, "square");
                      onShowToast?.(en ? "Saved DNA Card 1:1." : "Đã tải ảnh DNA 1:1.");
                    }}
                  >
                    <ImageIcon />
                    <span>
                      <span className="hidden sm:inline">{en ? "Card " : "Ảnh "}</span>1:1
                    </span>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem onClick={() => window.print()}>
                    <PrintIcon />
                    <span>
                      <span className="hidden sm:inline">{en ? "Print " : "In "}</span>PDF
                    </span>
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
            </div>
          )}
        </div>

        <div className="stage-body">
          <div className="hero-split">
            <div className="stack-md align-start">
              <div className="row">
                <div className="ic-box ic-box-solid">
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
                <div className="stack-sm">
                  <p className="t-body">{synthesis?.tagline || t.dnaSub}</p>
                  <button
                    type="button"
                    className="btn btn-md btn-pri btn-fit"
                    onClick={() => onStartApp?.("polarity")}
                  >
                    {en ? "Start With Polarity (30s)" : "Bắt đầu từ Polarity (30 giây)"}
                  </button>
                </div>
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

            <div className="lg-stage-well">
              <div className="row-between">
                <strong className="t-sm ink-strong">
                  {en ? "4-Pillar Identity Radar" : "Biểu đồ Radar 4 Trụ Cột"}
                </strong>
                <span className="badge badge-neu num">{completedCount}/4</span>
              </div>
              <IdentityRadarChart pillars={pillars} />
            </div>
          </div>

          <div className="dna-pillar-grid">
            {pillars.map((p) => {
              const tone = APPS[p.key]?.tone || "cobalt";
              return (
                <div key={p.key} className={`dna-pillar tone-${tone} ${p.done ? "done" : ""}`}>
                  <div className="row-between">
                    <div className="ic-box">
                      <AppGlyph appKey={p.key} />
                    </div>
                    {p.done ? (
                      <span className="badge badge-green num">{p.score}/100</span>
                    ) : (
                      <span className="badge badge-neu">{en ? "Pending" : "Chưa đo"}</span>
                    )}
                  </div>
                  <div className="stack-xs">
                    <strong className="t-sm ink-strong">{APPS[p.key]?.name}</strong>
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
              );
            })}
          </div>

          {(synthesis?.weekly_ritual?.length || 0) > 0 && (
            <div className="card-soft stack-sm">
              <strong className="t-h3">
                {en ? "Your Personalized Weekly Operating Rhythm" : "Nhịp vận hành tuần tối ưu cho hồ sơ của bạn"}
              </strong>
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
