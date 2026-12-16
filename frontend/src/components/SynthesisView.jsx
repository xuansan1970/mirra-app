import React, { useMemo, useState } from "react";
import { api } from "../lib/api";
import { APPS, DAILY_MOODS, UI } from "../data/appsData";
import { ARCHETYPE_GALLERY, NUANCED_MOODS } from "../data/questionVault";
import { copyText } from "../lib/clipboard";
import { downloadDnaCardPng } from "../lib/storyExport";
import { buildCrossTestParadoxes, buildSmartCoachAnswer } from "../lib/intelligence";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassCounter,
  GlassTabs
} from "@/components/liquid-glass";
import { GlassButton } from "./GlassPrimitives";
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
  vaultState = null,
  onDailyUpdated,
  onStartApp,
  onShowToast
}) {
  const t = UI[lang];
  const en = lang === "en";
  const [busyMood, setBusyMood] = useState("");
  const [moodMode, setMoodMode] = useState("quick"); // quick (4) | ruler (12)
  const [pickedNuance, setPickedNuance] = useState("");
  const [copied, setCopied] = useState(false);
  const [dnaPrompt, setDnaPrompt] = useState("");
  const [dnaQueryItems, setDnaQueryItems] = useState([]); // { quickIdx: number | null, customQ: string }

  const { paradoxes, verdict } = useMemo(() => buildCrossTestParadoxes(history, lang), [history, lang]);

  const dnaQuickPrompts = useMemo(
    () =>
      en
        ? [
            "Why do I attract people who drain my energy?",
            "What is my fastest money or career lever?",
            "How do I stop overthinking under pressure?"
          ]
        : [
            "Vì sao mình hay hút kiểu người làm cạn pin?",
            "Đòn bẩy kiếm tiền / sự nghiệp nhanh nhất của mình?",
            "Làm sao dừng tự gánh & suy nghĩ quá nhiều khi áp lực?"
          ],
    [en]
  );

  const dnaReplies = useMemo(
    () =>
      dnaQueryItems.map((item) => {
        const qText = item.quickIdx != null ? dnaQuickPrompts[item.quickIdx] : item.customQ;
        const leadRec = history[0];
        const aText = buildSmartCoachAnswer(
          leadRec?.app_key || "polarity",
          leadRec?.result || { title: synthesis?.archetype || "MIRRA DNA", hero_num: `${synthesis?.overall_index || 78}/100` },
          qText,
          history,
          lang
        );
        return { q: qText, a: aText };
      }),
    [dnaQueryItems, dnaQuickPrompts, history, synthesis, lang]
  );

  async function handleMoodClick(moodKey, nuanceLabel = "") {
    setBusyMood(moodKey);
    if (nuanceLabel) setPickedNuance(nuanceLabel);
    try {
      const res = await api.postDaily(moodKey, lang);
      onDailyUpdated?.(res.daily);
      onShowToast?.(
        nuanceLabel
          ? (en ? `Logged mood: ${nuanceLabel}` : `Đã ghi nhận sắc thái: ${nuanceLabel}`)
          : (en ? "Daily Mirror Pulse logged." : "Đã ghi nhận Nhịp Gương hôm nay.")
      );
    } catch (e) {
      onShowToast?.(e.message || "Error");
    } finally {
      setBusyMood("");
    }
  }

  function handleAskDna(overrideQ, quickIdx = null) {
    const q = (overrideQ ?? dnaPrompt).trim();
    if (q.length < 3) return;
    setDnaQueryItems((prev) => [{ quickIdx, customQ: q }, ...prev].slice(0, 4));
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
        <AmbientAurora variant="dna" dark={dark} watermark={completedCount > 0 ? String(synthesis?.overall_index || "") : "DNA"} />

        <GlassCard live blur={3} className="relative z-10 w-full min-w-0 max-w-full p-4 sm:p-8 grid grid-cols-[minmax(0,1fr)] gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono-num text-xs font-semibold uppercase tracking-wider opacity-70">
                MIRRA DNA · {completedCount}/4 {en ? "HD PORTRAIT" : "CHÂN DUNG ĐA CHIỀU"}
              </span>
            </div>
            {completedCount > 0 && (
              <div className="flex flex-wrap gap-2 max-w-full min-w-0 overflow-x-auto no-scrollbar py-1 -my-1 no-print">
                <GlassButtonGroup key={`dna-exp-${dark ? "d" : "l"}`} material="clear" size="sm" aria-label="Export DNA" className="share-pill-group">
                  <GlassButtonGroupItem
                    aria-label={t.saveStory}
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
                    aria-label={t.saveSquare}
                    onClick={() => {
                      downloadDnaCardPng(synthesis, dark, "square");
                      onShowToast?.(en ? "Saved DNA Card 1:1." : "Đã tải ảnh DNA 1:1.");
                    }}
                  >
                    <ImageIcon />
                    <span>1:1</span>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem aria-label={t.copyShort} onClick={copyBlueprint}>
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    <span>{copied ? (en ? "OK" : "Xong") : (en ? "Copy" : "Chép")}</span>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem aria-label={t.printPdf} onClick={() => window.print()}>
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

      {/* 2. CO-STAR DAILY VERDICT & HOW WE FEEL RULER PULSE */}
      <section className="plain-panel !overflow-hidden">
        <div className="mood-banner">
          <img src="./art/mood-checkin.webp" alt="" loading="lazy" decoding="async" />
          <div className="mood-banner-overlay">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="grid gap-0.5">
                <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-white/80">
                  {en ? "DAILY RULER CHECK-IN" : "NHỊP CẢM XÚC MỖI NGÀY"}
                </span>
                <h2 className="text-[22px] font-bold tracking-tight text-white">{t.dailyTitle}</h2>
              </div>
              <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 font-mono-num text-xs font-semibold text-white">
                {en ? `${daily?.streak || 0}-day streak` : `Chuỗi ${daily?.streak || 0} ngày`}
              </span>
            </div>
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

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[var(--i-label2)]">{t.dailySub}</span>
          <GlassTabs
            key={`mood-mode-${dark ? "d" : "l"}`}
            aria-label="Mood precision"
            size="sm"
            value={moodMode}
            onValueChange={setMoodMode}
            options={[
              { value: "quick", label: en ? "Quick 4" : "4 Nhanh" },
              { value: "ruler", label: en ? "12 Nuances (RULER)" : "12 Sắc thái" }
            ]}
          />
        </div>

        {moodMode === "quick" ? (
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
                  onClick={() => handleMoodClick(m.key, m.label)}
                >
                  <strong className={`t-sm ${active ? "ink-accent" : "ink-strong"}`}>{m.label}</strong>
                  <span className="t-xs">{m.desc}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="ruler-grid">
            {NUANCED_MOODS[lang].map((m) => {
              const active = pickedNuance ? pickedNuance === m.label : todayEntry?.mood_key === m.bucket;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`mood-btn !p-3 ${active ? "border-[#0088FF]" : ""}`}
                  aria-pressed={active}
                  disabled={busyMood === m.bucket}
                  onClick={() => handleMoodClick(m.bucket, m.label)}
                >
                  <strong className={`text-[13px] ${active ? "ink-accent" : "ink-strong"}`}>{m.label}</strong>
                  <span className="text-[11px] text-[var(--i-label2)]">{m.desc}</span>
                </button>
              );
            })}
          </div>
        )}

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

      {/* 2.5 VISUAL ARCHETYPE COLLECTOR GALLERY (DIMENSIONAL / 16PERSONALITIES RETENTION) */}
      <section className="plain-panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="grid gap-0.5">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
              {en ? "ARCHETYPE COLLECTION" : "BỘ SƯU TẬP BẢN SẮC"}
            </span>
            <h2 className="t-h2">
              {en ? "4 Collectible Identity Sculptures" : "4 Tác phẩm Bản sắc cần sưu tầm"}
            </h2>
          </div>
          <span className="font-mono-num text-xs font-semibold text-[var(--i-label2)]">
            {completedCount}/4 {en ? "Unlocked" : "Đã mở"} · {vaultState?.xp || 0} XP
          </span>
        </div>

        <div className="archetype-grid">
          {ARCHETYPE_GALLERY.map((item) => {
            const unlocked = history.some((h) => h.app_key === item.unlockApp);
            return (
              <button
                key={item.id}
                type="button"
                className={`archetype-tile ${unlocked ? "is-open" : "is-locked"}`}
                onClick={() => onStartApp?.(item.unlockApp)}
              >
                <div className="archetype-img">
                  <img src={item.art} alt={item[lang].name} loading="lazy" decoding="async" />
                  <span className="archetype-rare">{item[lang].rare}</span>
                </div>
                <div className="p-3.5 grid gap-1 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[10px] font-semibold uppercase tracking-wider text-[var(--i-label2)]">
                      {APPS[item.unlockApp]?.name}
                    </span>
                    <span className={`font-mono-num text-[10px] font-bold ${unlocked ? "text-[#34C759]" : "text-[#0088FF]"}`}>
                      {unlocked ? (en ? "COLLECTED" : "ĐÃ MỞ") : (en ? "TAP TO UNLOCK" : "MỞ NGAY")}
                    </span>
                  </div>
                  <strong className="text-[14px] leading-snug">{item[lang].name}</strong>
                  <span className="text-[12px] text-[var(--i-label2)]">{item[lang].sub}</span>
                </div>
              </button>
            );
          })}
        </div>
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
              onClick={() => handleAskDna(q, i)}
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
