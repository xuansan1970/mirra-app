import React, { useMemo, useState } from "react";
import { api } from "../lib/api";
import { APPS, DAILY_MOODS, UI } from "../data/appsData";
import { copyText } from "../lib/clipboard";
import { downloadDnaCardPng } from "../lib/storyExport";
import { buildCrossTestParadoxes, buildSmartCoachAnswer } from "../lib/intelligence";
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassCounter
} from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { AppGlyph, CheckIcon, CopyIcon, DnaIcon, DownloadIcon, ImageIcon, PrintIcon, PulseIcon, SendIcon } from "./Icons";
import { IdentityRadarChart, PulseTimeline } from "./Visuals";
import { AmbientAurora } from "./LiquidBackdrop";

export function SynthesisView({
  lang = "vi",
  dark = false,
  history = [],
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
  const [dnaPrompt, setDnaPrompt] = useState("");
  const [dnaReplies, setDnaReplies] = useState([]);

  const { paradoxes, verdict } = useMemo(() => buildCrossTestParadoxes(history, lang), [history, lang]);

  const dnaQuickPrompts = en
    ? [
        "Why do I attract people who drain my energy?",
        "What is my fastest money or career lever?",
        "How do I stop overthinking under pressure?"
      ]
    : [
        "Vì sao mình hay hút kiểu người làm cạn pin?",
        "Đòn bẩy kiếm tiền / sự nghiệp nhanh nhất của mình?",
        "Làm sao dừng tự gánh & suy nghĩ quá nhiều khi áp lực?"
      ];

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

  function handleAskDna(overrideQ) {
    const q = (overrideQ ?? dnaPrompt).trim();
    if (q.length < 3) return;
    const leadRec = history[0];
    const ans = buildSmartCoachAnswer(
      leadRec?.app_key || "polarity",
      leadRec?.result || { title: synthesis?.archetype || "MIRRA DNA", hero_num: `${synthesis?.overall_index || 78}/100` },
      q,
      history,
      lang
    );
    setDnaReplies((prev) => [{ q, a: ans }, ...prev].slice(0, 4));
    if (!overrideQ) setDnaPrompt("");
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
      {/* 1. SPATIAL LIQUID GLASS DNA HERO (DIMENSIONAL HD PORTRAIT) */}
      <section className="result-stage">
        <AmbientAurora variant="polarity" dark={dark} watermark={completedCount > 0 ? String(synthesis?.overall_index || "") : "DNA"} />

        <GlassCard live blur={3} className="relative z-10 w-full min-w-0 max-w-full p-5 sm:p-8 grid gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono-num text-xs font-semibold uppercase tracking-wider opacity-70">
                MIRRA DNA · {completedCount}/4 {en ? "HD PORTRAIT" : "CHÂN DUNG ĐA CHIỀU"}
              </span>
            </div>
            {completedCount > 0 && (
              <div className="flex flex-wrap gap-2 max-w-full overflow-x-auto no-print">
                <GlassButtonGroup size="sm" aria-label="Export DNA">
                  <GlassButtonGroupItem
                    onClick={() => {
                      downloadDnaCardPng(synthesis, dark, "story");
                      onShowToast?.(en ? "Saved DNA Story 9:16." : "Đã tải ảnh DNA Story 9:16.");
                    }}
                  >
                    <DownloadIcon />
                    <span>9:16</span>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem
                    onClick={() => {
                      downloadDnaCardPng(synthesis, dark, "square");
                      onShowToast?.(en ? "Saved DNA Card 1:1." : "Đã tải ảnh DNA 1:1.");
                    }}
                  >
                    <ImageIcon />
                    <span>1:1</span>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem onClick={copyBlueprint}>
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    <span>{copied ? t.copied : t.copyShort}</span>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem onClick={() => window.print()}>
                    <PrintIcon />
                    <span>PDF</span>
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] items-center">
            <div className="grid gap-3">
              {completedCount > 0 && (
                <div className="text-[58px] leading-none font-bold tracking-[-0.04em]">
                  <GlassCounter value={Number(synthesis?.overall_index || 78)} />
                  <span className="text-2xl opacity-55">/100</span>
                </div>
              )}
              <h1 className="text-[26px] sm:text-[30px] leading-tight font-bold tracking-tight">
                {synthesis?.archetype || t.dnaTitle}
              </h1>
              <p className="text-[15px] leading-relaxed opacity-80">
                {synthesis?.tagline || t.dnaSub}
              </p>
              {completedCount === 0 && (
                <div className="pt-2">
                  <GlassButton
                    size="md"
                    material="tinted"
                    className="bg-[#0088FF] text-white"
                    onClick={() => onStartApp?.("polarity")}
                  >
                    {en ? "Start With Polarity (30s)" : "Bắt đầu đo Polarity (30 giây)"}
                  </GlassButton>
                </div>
              )}
            </div>

            <div className="rounded-[22px] bg-[var(--i-card)]/70 p-4 border border-[var(--i-sep)]">
              <IdentityRadarChart pillars={pillars} />
            </div>
          </div>

          {/* 4-Pillar Progress Bar */}
          <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-4 pt-3 border-t border-current/10">
            {pillars.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => onStartApp?.(p.key)}
                className="text-left rounded-2xl p-3 bg-[var(--i-card)]/65 hover:bg-[var(--i-card)] transition border border-[var(--i-sep)] grid gap-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">{APPS[p.key]?.name}</span>
                  <span className={`font-mono-num font-bold ${p.done ? "text-[#34C759]" : "opacity-45"}`}>
                    {p.done ? `${p.score}` : "—"}
                  </span>
                </div>
                <span className="text-[11px] opacity-70 truncate">{p.done ? p.label : (en ? "Tap to unlock" : "Chạm để đo")}</span>
              </button>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* 2. CO-STAR DAILY VERDICT & 1-TAP MORNING PULSE */}
      <section className="plain-panel">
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
          </div>
        </div>

        {/* Co-Star Style Daily Verdict personalized to DNA */}
        <div className="plain-sub">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
            {en ? "TODAY'S MIRROR VERDICT" : "THÔNG ĐIỆP GƯƠNG HÔM NAY"}
          </span>
          <p className="serif-em text-[20px] leading-snug !text-[var(--i-label)]">“{verdict.headline}”</p>
          <div className="grid gap-3 md:grid-cols-2 pt-2">
            <div className="rounded-2xl bg-[var(--i-card)] p-3.5 border border-[var(--i-sep)] grid gap-1">
              <span className="badge badge-green">{en ? "DO TODAY" : "NÊN LÀM HÔM NAY"}</span>
              <p className="text-sm text-[var(--i-label)]">{verdict.doToday}</p>
            </div>
            <div className="rounded-2xl bg-[var(--i-card)] p-3.5 border border-[var(--i-sep)] grid gap-1">
              <span className="badge badge-red">{en ? "AVOID TODAY" : "TRÁNH HÔM NAY"}</span>
              <p className="text-sm text-[var(--i-label)]">{verdict.dontToday}</p>
            </div>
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

      {/* 3. DIMENSIONAL CROSS-TEST PARADOX ENGINE */}
      {completedCount > 0 && (
        <section className="plain-panel">
          <div className="row-between">
            <div className="grid gap-1">
              <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
                {en ? "CROSS-TEST SYNTHESIS" : "PHÂN TÍCH GIAO THOA ĐA BÀI ĐO"}
              </span>
              <h2 className="t-h2">
                {en ? "Hidden Paradoxes Across Your Profile" : "Nghịch lý ẩn & Thế mạnh giao thoa"}
              </h2>
            </div>
            <span className="badge badge-neu num">{completedCount}/4</span>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="plain-sub">
              <span className="badge badge-green">{en ? "Core Leverage" : "Thế mạnh cốt lõi"}</span>
              <p className="text-sm leading-relaxed text-[var(--i-label)]">{synthesis.superpower}</p>
            </div>
            <div className="plain-sub">
              <span className="badge badge-orange">{en ? "Cross-App Blindspot" : "Điểm mù giao thoa"}</span>
              <p className="text-sm leading-relaxed text-[var(--i-label)]">{synthesis.cross_blindspot}</p>
            </div>
          </div>

          {paradoxes.length > 0 ? (
            <div className="grid gap-3">
              {paradoxes.map((px, idx) => (
                <div key={idx} className="plain-sub border-l-[3px] border-l-[#0088FF]">
                  <span className="font-mono-num text-[11px] font-semibold text-[#0088FF]">{px.pair}</span>
                  <strong className="text-[15px]">{px.title}</strong>
                  <p className="text-sm leading-relaxed text-[var(--i-label2)]">{px.body}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="plain-sub flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[var(--i-label2)]">
                {en
                  ? "Complete 1 more module (e.g. MindMirror or MindAge) to unlock Cross-Test Paradox Detection."
                  : "Hoàn thành thêm 1 bài đo nữa (ví dụ MindMirror hoặc MindAge) để mở khóa bộ phát hiện Nghịch lý giao thoa."}
              </p>
              <GlassButton
                size="sm"
                material="tinted"
                className="bg-[#0088FF] text-white"
                onClick={() => onStartApp?.(pillars.find((p) => !p.done)?.key || "mindmirror")}
              >
                {en ? "Unlock Next Pillar →" : "Đo trụ cột tiếp theo →"}
              </GlassButton>
            </div>
          )}
        </section>
      )}

      {/* 4. UNIFIED "ASK MIRRA DNA" CROSS-PROFILE AI COACH */}
      <section className="plain-panel no-print">
        <div className="row-between">
          <div className="grid gap-0.5">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
              {en ? "ASK YOUR FULL DNA" : "HỎI GƯƠNG MIRRA TOÀN HỒ SƠ"}
            </span>
            <h2 className="t-h2">
              {en ? "Ask anything about love, career, money, or stress" : "Đặt bất kỳ câu hỏi nào về tình cảm, sự nghiệp, tiền bạc"}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {dnaQuickPrompts.map((q, i) => (
            <button
              key={i}
              type="button"
              className="chip-btn !h-auto !py-1.5 text-left !whitespace-normal"
              onClick={() => handleAskDna(q)}
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <div className="grow min-w-0 w-full">
            <GlassInput
              size="md"
              value={dnaPrompt}
              onValueChange={setDnaPrompt}
              placeholder={en ? "Ask your DNA a direct question..." : "Nhập câu hỏi thẳng thắn cho hồ sơ DNA của bạn..."}
              clearLabel={en ? "Clear" : "Xoá"}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAskDna();
                }
              }}
            />
          </div>
          <GlassButton
            size="md"
            material="tinted"
            className="bg-[#0088FF] text-white shrink-0"
            icon={<SendIcon />}
            disabled={dnaPrompt.trim().length < 3}
            onClick={() => handleAskDna()}
          >
            {en ? "Ask DNA" : "Hỏi ngay"}
          </GlassButton>
        </div>

        {dnaReplies.length > 0 && (
          <div className="grid gap-3">
            {dnaReplies.map((item, i) => (
              <div key={i} className="plain-sub">
                <strong className="text-xs text-[var(--i-label)]">{item.q}</strong>
                <p className="text-sm leading-relaxed text-[var(--i-label2)]">{item.a}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
