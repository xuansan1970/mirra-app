import React, { useEffect, useMemo, useState } from "react";
import {
  CURIOSITY_PACKS,
  RAPID_DILEMMAS,
  computeRapidTraits,
  saveVaultState
} from "../data/questionVault";
import { copyText } from "../lib/clipboard";
import { downloadStoryPng } from "../lib/storyExport";
import {
  GlassCard,
  GlassCounter,
  GlassTabs
} from "@/components/liquid-glass";
import { GlassButton } from "./GlassPrimitives";
import { AmbientAurora } from "./LiquidBackdrop";
import { CheckIcon, CloseIcon, CopyIcon, DownloadIcon, LockIcon } from "./Icons";

export function CuriosityVault({
  lang = "vi",
  dark = false,
  isPro = false,
  vaultState,
  onVaultChange,
  onOpenPaywall,
  onShowToast
}) {
  const en = lang === "en";
  const [vaultTab, setVaultTab] = useState("packs"); // packs | rapid | saved
  const [activePackId, setActivePackId] = useState("");
  const [levelFilter, setLevelFilter] = useState(0); // 0 = all, 1, 2, 3
  const [cardIdx, setCardIdx] = useState(0);
  const [blindMode, setBlindMode] = useState(false);
  const [blindStep, setBlindStep] = useState("p1"); // p1 | handoff | reveal
  const [blindP1, setBlindP1] = useState("");
  const [blindP2, setBlindP2] = useState("");

  // Rapid-fire index
  const [rapidIdx, setRapidIdx] = useState(() => {
    const firstUnanswered = RAPID_DILEMMAS.findIndex((d) => !vaultState?.rapidAnswers?.[d.id]);
    return firstUnanswered >= 0 ? firstUnanswered : 0;
  });
  const [rapidFlash, setRapidFlash] = useState(null);

  const answeredCards = vaultState?.answeredCards || {};
  const savedCards = vaultState?.savedCards || [];
  const rapidAnswers = vaultState?.rapidAnswers || {};

  const totalVaultItems = useMemo(
    () => CURIOSITY_PACKS.reduce((s, p) => s + p.cards.length, 0) + RAPID_DILEMMAS.length,
    []
  );
  const exploredCount = Object.keys(answeredCards).length + Object.keys(rapidAnswers).length;
  const rapidTraits = useMemo(() => computeRapidTraits(rapidAnswers, lang), [rapidAnswers, lang]);

  const activePack = useMemo(
    () => CURIOSITY_PACKS.find((p) => p.id === activePackId) || null,
    [activePackId]
  );

  const packCards = useMemo(() => {
    if (!activePack) return [];
    if (levelFilter === 0) return activePack.cards;
    return activePack.cards.filter((c) => c.level === levelFilter);
  }, [activePack, levelFilter]);

  const curCard = packCards[cardIdx] || packCards[0] || null;

  function updateVault(updater) {
    const next = saveVaultState(updater(vaultState));
    onVaultChange?.(next);
  }

  function openPack(packId) {
    setActivePackId(packId);
    setLevelFilter(0);
    const isLN = packId === "latenight";
    setBlindMode(isLN);
    setBlindStep("p1");
    setBlindP1("");
    setBlindP2("");
    const pack = CURIOSITY_PACKS.find((p) => p.id === packId);
    if (isLN) {
      setCardIdx(0);
    } else {
      const firstUnseen = pack ? pack.cards.findIndex((c) => !answeredCards[c.id]) : 0;
      setCardIdx(firstUnseen >= 0 ? firstUnseen : 0);
    }
  }

  function pickCardOption(card, choice) {
    if (blindMode) {
      if (blindStep === "p1") {
        setBlindP1(choice);
        setBlindStep("handoff");
        return;
      }
      if (blindStep === "p2") {
        setBlindP2(choice);
        setBlindStep("reveal");
      }
    }
    const already = Boolean(answeredCards[card.id]);
    updateVault((prev) => ({
      ...prev,
      answeredCards: { ...prev.answeredCards, [card.id]: choice },
      xp: prev.xp + (already ? 0 : 15)
    }));
  }

  function toggleSaveCard(cardId) {
    const exists = savedCards.includes(cardId);
    updateVault((prev) => ({
      ...prev,
      savedCards: exists ? prev.savedCards.filter((id) => id !== cardId) : [cardId, ...prev.savedCards]
    }));
    onShowToast?.(
      exists
        ? (en ? "Removed from saved cards." : "Đã bỏ lưu thẻ.")
        : (en ? "Saved to your card library." : "Đã lưu vào bộ sưu tập thẻ.")
    );
  }

  function goNextCard() {
    if (!packCards.length) return;
    setCardIdx((i) => (i + 1) % packCards.length);
    setBlindStep("p1");
    setBlindP1("");
    setBlindP2("");
  }

  function goPrevCard() {
    if (!packCards.length) return;
    setCardIdx((i) => (i - 1 + packCards.length) % packCards.length);
    setBlindStep("p1");
    setBlindP1("");
    setBlindP2("");
  }

  function pickRapid(choice) {
    const item = RAPID_DILEMMAS[rapidIdx];
    if (!item) return;
    const already = Boolean(rapidAnswers[item.id]);
    const samePct = choice === "A" ? item.pctA : 100 - item.pctA;
    setRapidFlash({
      id: item.id,
      choice,
      samePct,
      label: choice === "A" ? item[lang].a : item[lang].b
    });
    updateVault((prev) => ({
      ...prev,
      rapidAnswers: { ...prev.rapidAnswers, [item.id]: choice },
      xp: prev.xp + (already ? 0 : 10)
    }));
  }

  function nextRapid() {
    setRapidFlash(null);
    setRapidIdx((i) => (i + 1) % RAPID_DILEMMAS.length);
  }

  useEffect(() => {
    if (vaultTab !== "rapid") return;
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      const k = e.key.toLowerCase();
      if (k === "1" || k === "a") pickRapid("A");
      else if (k === "2" || k === "b") pickRapid("B");
      else if (k === "enter" || k === "arrowright") nextRapid();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const savedCardObjects = useMemo(() => {
    const out = [];
    for (const p of CURIOSITY_PACKS) {
      for (const c of p.cards) {
        if (savedCards.includes(c.id)) out.push({ pack: p, card: c });
      }
    }
    return out;
  }, [savedCards]);

  const levelLabels = en
    ? [
        { value: "0", label: "All 12" },
        { value: "1", label: "L1" },
        { value: "2", label: "L2" },
        { value: "3", label: "L3" }
      ]
    : [
        { value: "0", label: "Cả 12" },
        { value: "1", label: "Cấp 1" },
        { value: "2", label: "Cấp 2" },
        { value: "3", label: "Cấp 3" }
      ];

  return (
    <section className="vault-section" id="curiosity-vault">
      {/* Editorial Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-1.5 max-w-[600px]">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0088FF]">
            {en
              ? `CURIOSITY VAULT · ${exploredCount}/${totalVaultItems} EXPLORED · ${vaultState?.xp || 0} DNA XP`
              : `KHO THẺ KHÁM PHÁ · ĐÃ GIẢI MÃ ${exploredCount}/${totalVaultItems} · ${vaultState?.xp || 0} ĐIỂM DNA`}
          </span>
          <h2 className="text-[28px] sm:text-[34px] leading-[1.16] font-bold tracking-[-0.03em]">
            {en ? (
              <>
                Endless decks that <span className="serif-em">decode</span> how you think.
              </>
            ) : (
              <>
                Bộ thẻ gợi mở <span className="serif-em">càng chơi càng nghiện</span> hiểu mình.
              </>
            )}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--i-label2)]">
            {en
              ? "6 escalating visual card decks (WNRS × Paired 2-person Blind Reveal) plus 30 one-second instinct dilemmas calibrating your live MIRRA DNA."
              : "6 bộ thẻ theo 3 cấp độ chiều sâu (học từ We're Not Really Strangers & Paired 2 người ẩn danh) cùng 30 tình huống chọn nhanh 1 giây hiệu chỉnh DNA trực tiếp."}
          </p>
        </div>

        <div className="max-w-full min-w-0 overflow-x-auto no-scrollbar py-1 -my-1">
          <GlassTabs
            key={`vault-tabs-${dark ? "d" : "l"}`}
            aria-label="Curiosity vault mode"
            size="sm"
            value={vaultTab}
            onValueChange={(v) => {
              setVaultTab(v);
              if (v !== "packs") setActivePackId("");
            }}
            options={[
              { value: "packs", label: en ? "6 Decks" : "6 Bộ Thẻ" },
              { value: "rapid", label: en ? "1s Reflex" : "Chọn 1s" },
              { value: "saved", label: savedCards.length > 0 ? `${en ? "Saved" : "Đã lưu"} (${savedCards.length})` : (en ? "Saved" : "Đã lưu") }
            ]}
          />
        </div>
      </div>

      {/* MODE A: 6 VISUAL TOPIC DECKS GALLERY OR ACTIVE IMMERSIVE DECK STAGE */}
      {vaultTab === "packs" && !activePack && (
        <div className="deck-grid">
          {CURIOSITY_PACKS.map((pack, idx) => {
            const doneInPack = pack.cards.filter((c) => Boolean(answeredCards[c.id])).length;
            const pct = Math.round((doneInPack / pack.cards.length) * 100);
            return (
              <button
                key={pack.id}
                type="button"
                className="deck-card group"
                onClick={() => openPack(pack.id)}
              >
                <div className="deck-thumb">
                  <img src={pack.art} alt={pack[lang].name} loading="lazy" decoding="async" />
                  <div className="deck-thumb-meta">
                    <span className="font-mono-num">0{idx + 1}</span>
                    {pack.blindModeReady && (
                      <span className="deck-pill-live">
                        {en ? "2-Person Blind Mode" : "Chế độ 2 người"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 grid gap-2 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--i-label2)]">
                      {pack[lang].tag}
                    </span>
                    <span className="font-mono-num text-[11px] font-semibold text-[#0088FF]">
                      {doneInPack}/{pack.cards.length}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-bold tracking-tight group-hover:text-[#0088FF] transition-colors">
                    {pack[lang].name}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[var(--i-label2)]">
                    {pack[lang].sub}
                  </p>
                  <div className="pt-2">
                    <div className="bar-bg">
                      <div className="bar-fill" style={{ width: `${Math.max(6, pct)}%` }} />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ACTIVE DECK IMMERSIVE WEBGL2 STAGE */}
      {vaultTab === "packs" && activePack && curCard && (() => {
        const picked = answeredCards[curCard.id] || "";
        const isSaved = savedCards.includes(curCard.id);
        const lockedLevel3 = Boolean(curCard.proTease && !isPro);
        const samePct = picked === "A" ? curCard.rarityA : 100 - curCard.rarityA;
        const copy = curCard[lang];
        const decodeText = picked === "A" ? copy.decodeA : copy.decodeB;
        const showDecode = blindMode ? blindStep === "reveal" : Boolean(picked);

        return (
          <div className="result-stage">
            <AmbientAurora
              variant={activePack.id}
              dark={dark}
              watermark={String(cardIdx + 1).padStart(2, "0")}
            />

            <GlassCard live blur={3} className="relative z-10 w-full min-w-0 max-w-full p-4 sm:p-8 grid grid-cols-[minmax(0,1fr)] gap-5">
              {/* Deck Header Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <GlassButton size="sm" onClick={() => setActivePackId("")}>
                    ← {en ? "All 6 Decks" : "6 Bộ chủ đề"}
                  </GlassButton>
                  <span className="font-mono-num text-xs font-semibold uppercase tracking-wider opacity-70">
                    {activePack[lang].name} · {cardIdx + 1}/{packCards.length}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    className={`chip-btn ${blindMode ? "is-on" : ""}`}
                    aria-pressed={blindMode}
                    onClick={() => {
                      const nextBlind = !blindMode;
                      setBlindMode(nextBlind);
                      setBlindStep("p1");
                      setBlindP1("");
                      setBlindP2("");
                      if (nextBlind && !answeredCards[curCard.id]) {
                        // stay on cur card cleanly
                      } else if (nextBlind) {
                        setCardIdx(0);
                      }
                    }}
                  >
                    {blindMode
                      ? (en ? "2-Person Blind: ON" : "2 Người Ẩn: BẬT")
                      : (en ? "2-Person Blind Mode" : "Chơi 2 người ẩn danh")}
                  </button>
                  <GlassButton
                    size="sm"
                    className="w-8 !px-0"
                    aria-label={en ? "Close deck" : "Đóng bộ thẻ"}
                    icon={<CloseIcon />}
                    onClick={() => setActivePackId("")}
                  />
                </div>
              </div>

              {/* 3-Level Depth Escalator (WNRS Mechanic) */}
              <div className="max-w-full min-w-0 overflow-x-auto no-scrollbar py-1 -my-1">
                <GlassTabs
                  key={`lvl-${dark ? "d" : "l"}`}
                  aria-label="Card depth level"
                  size="sm"
                  value={String(levelFilter)}
                  onValueChange={(v) => {
                    setLevelFilter(Number(v));
                    setCardIdx(0);
                    setBlindStep("p1");
                    setBlindP1("");
                    setBlindP2("");
                  }}
                  options={levelLabels}
                />
              </div>

              {/* Main Card Body */}
              <div className="grid gap-5 py-2" key={curCard.id}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`badge ${curCard.level === 3 ? "badge-orange" : curCard.level === 2 ? "badge-blue" : "badge-green"}`}>
                    <span className="dot" />
                    {curCard.level === 1
                      ? (en ? "Level 1 · Perception" : "Cấp 1 · Phá băng")
                      : curCard.level === 2
                        ? (en ? "Level 2 · Deep Connection" : "Cấp 2 · Chạm sâu")
                        : (en ? "Level 3 · Unfiltered Truth" : "Cấp 3 · Sự thật trần trụi")}
                  </span>
                  <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider opacity-60">
                    {copy.trait}
                  </span>
                  {blindMode && blindStep !== "reveal" && (
                    <span className="badge badge-blue">
                      <span className="dot" />
                      {blindStep === "p1"
                        ? (en ? "Turn: Person 1" : "Lượt Người 1 · Chọn bí mật")
                        : (en ? "Turn: Person 2" : "Lượt Người 2 · Chọn bí mật")}
                    </span>
                  )}
                </div>

                <h3 className="text-[24px] sm:text-[30px] leading-[1.24] font-bold tracking-[-0.025em] max-w-[680px]">
                  {copy.q}
                </h3>

                {/* Blind Mode Handoff Veil */}
                {blindMode && blindStep === "handoff" ? (
                  <div className="blind-veil">
                    <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[#0088FF]">
                      {en ? "PERSON 1 LOCKED SECRETLY" : "ĐÃ KHOÁ LỰA CHỌN NGƯỜI 1"}
                    </span>
                    <strong className="text-[20px] font-bold">
                      {en ? "Hand the screen to Person 2 — don't peek." : "Đưa màn hình cho Người 2 chọn — không nhìn lén."}
                    </strong>
                    <GlassButton
                      size="md"
                      material="tinted"
                      className="bg-[#0088FF] text-white w-fit"
                      onClick={() => setBlindStep("p2")}
                    >
                      {en ? "I'm Person 2 · Reveal Options" : "Tôi là Người 2 · Mở lựa chọn"}
                    </GlassButton>
                  </div>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2">
                    {[
                      { code: "A", text: copy.optA },
                      { code: "B", text: copy.optB }
                    ].map((opt) => {
                      const selected = !blindMode && picked === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          className={`zen-opt !items-start ${selected ? "picked" : ""}`}
                          onClick={() => pickCardOption(curCard, opt.code)}
                        >
                          <div className="flex items-start gap-3">
                            <span className="zen-key mt-0.5">{opt.code}</span>
                            <span className="text-[14.5px] leading-snug">{opt.text}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Blind Reveal Comparison Banner */}
                {blindMode && blindStep === "reveal" && (
                  <div className="plain-sub grid gap-2 border-[#0088FF]/30">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#0088FF]">
                        {blindP1 === blindP2
                          ? (en ? "SYNCHRONIZED MATCH · SAME INSTINCT" : "ĐỒNG TẦN SỐ · CÙNG PHẢN XẠ")
                          : (en ? "POLARITY COMPLEMENT · OPPOSITE INSTINCT" : "CỰC BÙ TRỪ · HAI GÓC NHÌN ĐỐI LẬP")}
                      </span>
                      <span className="font-mono-num text-xs opacity-70">
                        P1: {blindP1} · P2: {blindP2}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--i-label2)]">
                      {blindP1 === blindP2
                        ? (en
                            ? "You both tapped the exact same instinct. Ask each other: 'What past moment shaped this rule for you?'"
                            : "Cả hai chọn trúng cùng một phản xạ. Hãy hỏi nhau ngay: 'Trải nghiệm quá khứ nào khiến bạn hình thành phản xạ này?'")
                        : (en
                            ? "You balance each other from opposite poles. Ask each other: 'What does my choice reveal that yours protects you from?'"
                            : "Hai bạn nằm ở 2 cực bù trừ nhau. Hãy hỏi nhau: 'Lựa chọn của tôi làm bạn thấy điều gì thú vị — hay hơi bất an?'")}
                    </p>
                  </div>
                )}

                {/* Psychology Decode & Crowd Rarity Reveal */}
                {showDecode && (
                  <div className="plain-sub grid gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
                        {en ? "MIRRA PSYCHOLOGY DECODE" : "GIẢI MÃ TÂM LÝ MIRRA"}
                      </span>
                      <span className="font-mono-num text-xs font-semibold">
                        {en
                          ? `${samePct}% share this instinct`
                          : `${samePct <= 35 ? `Hiếm · Chỉ ${samePct}%` : `${samePct}%`} chọn giống bạn`}
                      </span>
                    </div>

                    <div className="bar-bg">
                      <div className="bar-fill" style={{ width: `${samePct}%` }} />
                    </div>

                    {lockedLevel3 ? (() => {
                      const rawCut = Math.min(76, Math.floor(decodeText.length * 0.48));
                      const spaceIdx = decodeText.lastIndexOf(" ", rawCut);
                      const cut = spaceIdx > 20 ? spaceIdx : rawCut;
                      return (
                      <div className="grid gap-3">
                        <p className="text-[14.5px] leading-relaxed">
                          <span>{decodeText.slice(0, cut)}</span>
                          <span className="frost-word">{decodeText.slice(cut)}</span>
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="text-xs text-[var(--i-label2)] flex items-center gap-1.5 [&_svg]:size-3.5">
                            <LockIcon />
                            {en ? "Level 3 deep shadow decode is included in MIRRA Pro" : "Giải mã Cấp 3 trọn vẹn nằm trong gói MIRRA Pro"}
                          </span>
                          <GlassButton
                            size="sm"
                            material="tinted"
                            className="bg-[#0088FF] text-white"
                            onClick={() => onOpenPaywall?.("pro_unlimited", "pro_unlimited")}
                          >
                            {en ? "Unlock Level 3" : "Mở trọn Cấp 3"}
                          </GlassButton>
                        </div>
                      </div>
                      );
                    })() : (
                      <p className="text-[14.5px] leading-relaxed">{decodeText}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Deck Footer Actions */}
              <div className="pt-4 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <GlassButton size="sm" onClick={goPrevCard}>
                    ← {en ? "Prev" : "Trước"}
                  </GlassButton>
                  <GlassButton
                    size="sm"
                    material="tinted"
                    className="bg-[#0088FF] text-white"
                    onClick={goNextCard}
                  >
                    {en ? "Next Card →" : "Thẻ tiếp theo →"}
                  </GlassButton>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <GlassButton
                    size="sm"
                    aria-label={isSaved ? (en ? "Saved" : "Đã lưu") : (en ? "Save Card" : "Lưu thẻ")}
                    onClick={() => toggleSaveCard(curCard.id)}
                  >
                    {isSaved ? <CheckIcon /> : null}
                    <span>{isSaved ? (en ? "Saved" : "Đã lưu") : (en ? "Save Card" : "Lưu thẻ")}</span>
                  </GlassButton>
                  <GlassButton
                    size="sm"
                    icon={<CopyIcon />}
                    onClick={async () => {
                      const txt = `MIRRA · ${activePack[lang].name}\n"${copy.q}"\nA: ${copy.optA}\nB: ${copy.optB}`;
                      await copyText(txt);
                      onShowToast?.(en ? "Copied card prompt." : "Đã chép câu hỏi gửi bạn bè.");
                    }}
                  >
                    {en ? "Send to Friend" : "Gửi bạn bè"}
                  </GlassButton>
                  <GlassButton
                    size="sm"
                    icon={<DownloadIcon />}
                    onClick={() => {
                      downloadStoryPng(
                        {
                          hero_num: `${samePct || curCard.rarityA}%`,
                          hero_sub: `${activePack[lang].name} · ${copy.trait}`,
                          title: copy.q,
                          half_free: picked && !lockedLevel3 ? decodeText : `${copy.optA} / ${copy.optB}`
                        },
                        "MIRRA Vault",
                        dark,
                        "story"
                      );
                      onShowToast?.(en ? "Saved 9:16 Card Story PNG." : "Đã tải ảnh thẻ Story 9:16.");
                    }}
                  >
                    9:16
                  </GlassButton>
                </div>
              </div>
            </GlassCard>
          </div>
        );
      })()}

      {/* MODE B: RAPID-FIRE 1-SECOND INSTINCT DECK (30 DILEMMAS + LIVE 5-AXIS CALIBRATION) */}
      {vaultTab === "rapid" && (() => {
        const cur = RAPID_DILEMMAS[rapidIdx] || RAPID_DILEMMAS[0];
        const doneRapid = Object.keys(rapidAnswers).length;
        return (
          <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr] items-start">
            <div className="result-stage !p-6 sm:!p-8">
              <AmbientAurora variant="genius" dark={dark} watermark={String(rapidIdx + 1).padStart(2, "0")} />

              <GlassCard live blur={3} className="relative z-10 w-full min-w-0 max-w-full p-5 sm:p-7 grid grid-cols-[minmax(0,1fr)] gap-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-num font-semibold uppercase tracking-wider opacity-70">
                    {en ? `1-SEC INSTINCT · ${rapidIdx + 1}/${RAPID_DILEMMAS.length}` : `PHẢN XẠ 1 GIÂY · ${rapidIdx + 1}/${RAPID_DILEMMAS.length}`}
                  </span>
                  <span className="font-mono-num font-semibold text-[#0088FF]">
                    {doneRapid}/{RAPID_DILEMMAS.length} {en ? "calibrated" : "đã hiệu chỉnh"}
                  </span>
                </div>

                <div className="zen-progress">
                  <div className="zen-progress-bar" style={{ width: `${Math.round(((rapidIdx + 1) / RAPID_DILEMMAS.length) * 100)}%` }} />
                </div>

                <h3 className="text-[22px] sm:text-[26px] leading-snug font-bold tracking-tight">
                  {cur[lang].q}
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    className={`rapid-choice ${rapidAnswers[cur.id] === "A" ? "is-picked" : ""}`}
                    onClick={() => pickRapid("A")}
                  >
                    <span className="font-mono-num text-[11px] font-bold uppercase tracking-wider text-[#0088FF]">
                      A
                    </span>
                    <strong className="text-[16px] leading-snug">{cur[lang].a}</strong>
                    {rapidFlash?.id === cur.id && (
                      <span className="font-mono-num text-xs font-semibold text-[#0088FF]">
                        {cur.pctA}% {en ? "picked A" : "chọn A"}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    className={`rapid-choice ${rapidAnswers[cur.id] === "B" ? "is-picked" : ""}`}
                    onClick={() => pickRapid("B")}
                  >
                    <span className="font-mono-num text-[11px] font-bold uppercase tracking-wider text-[#00A3B0]">
                      B
                    </span>
                    <strong className="text-[16px] leading-snug">{cur[lang].b}</strong>
                    {rapidFlash?.id === cur.id && (
                      <span className="font-mono-num text-xs font-semibold text-[#00A3B0]">
                        {100 - cur.pctA}% {en ? "picked B" : "chọn B"}
                      </span>
                    )}
                  </button>
                </div>

                {rapidFlash?.id === cur.id && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-current/10">
                    <span className="text-xs font-medium opacity-80">
                      {rapidFlash.samePct <= 36
                        ? (en
                            ? `Rare instinct: only ${rapidFlash.samePct}% match you (+10 DNA XP)`
                            : `Phản xạ hiếm: chỉ ${rapidFlash.samePct}% chọn giống bạn (+10 điểm DNA)`)
                        : (en
                            ? `${rapidFlash.samePct}% share your call (+10 DNA XP)`
                            : `${rapidFlash.samePct}% người dùng đồng tình với bạn (+10 điểm DNA)`)}
                    </span>
                    <GlassButton
                      size="sm"
                      material="tinted"
                      className="bg-[#0088FF] text-white"
                      onClick={nextRapid}
                    >
                      {en ? "Next Dilemma →" : "Câu tiếp theo →"}
                    </GlassButton>
                  </div>
                )}

                {rapidFlash?.id !== cur.id && (
                  <div className="flex items-center justify-between text-xs opacity-65 pt-1">
                    <span>{en ? "Go with your gut — don't overthink." : "Chọn trong 1 giây theo phản xạ thật."}</span>
                    <button type="button" className="font-semibold hover:opacity-100" onClick={nextRapid}>
                      {en ? "Skip →" : "Đổi câu →"}
                    </button>
                  </div>
                )}
              </GlassCard>
            </div>

            {/* Live 5-Axis Micro-Trait Calibration Panel */}
            <div className="plain-panel">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
                  {en ? "LIVE INSTINCT CALIBRATION" : "HIỆU CHỈNH 5 TRỤC PHẢN XẠ"}
                </span>
                <span className="font-mono-num text-xs font-bold">
                  <GlassCounter value={Math.min(100, Math.round((doneRapid / RAPID_DILEMMAS.length) * 100))} />%
                </span>
              </div>
              <div className="grid gap-3.5">
                {rapidTraits.map((tr) => (
                  <div key={tr.key} className="grid gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold">{tr.label}</span>
                      <span className="font-mono-num text-[var(--i-label2)]">
                        {tr.tot > 0 ? `${tr.val}%` : "—"}
                      </span>
                    </div>
                    <div className="bar-bg">
                      <div className="bar-fill" style={{ width: `${tr.tot > 0 ? tr.val : 0}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[var(--i-label2)]">
                {en
                  ? "Every rapid tap sharpens your MIRRA DNA signature. Complete 10+ dilemmas to reveal your rare decision bias."
                  : "Mỗi cú chạm 1 giây giúp Bản đồ DNA của bạn sắc nét hơn. Chạm từ 10 câu trở lên để lộ rõ khuynh hướng ra quyết định thật."}
              </p>
            </div>
          </div>
        );
      })()}

      {/* MODE C: SAVED CARDS COLLECTION */}
      {vaultTab === "saved" && (
        <div className="plain-panel">
          {savedCardObjects.length === 0 ? (
            <div className="grid gap-2 py-6 text-center justify-items-center">
              <strong className="text-base font-bold">
                {en ? "No saved cards yet" : "Chưa có thẻ nào được lưu"}
              </strong>
              <p className="text-sm text-[var(--i-label2)] max-w-[420px]">
                {en
                  ? "Open any of the 6 Topic Decks and tap 'Save Card' on questions you want to revisit or ask someone tonight."
                  : "Mở bất kỳ bộ nào trong 6 Chủ Đề và bấm 'Lưu thẻ' để giữ lại những câu hỏi hay nhất cho buổi trò chuyện tối nay."}
              </p>
              <GlassButton size="sm" onClick={() => setVaultTab("packs")}>
                {en ? "Browse 6 Decks" : "Xem 6 Bộ Chủ Đề"}
              </GlassButton>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {savedCardObjects.map(({ pack, card }) => (
                <div key={card.id} className="plain-sub grid gap-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-num font-semibold text-[#0088FF]">{pack[lang].name}</span>
                    <button
                      type="button"
                      className="text-[var(--i-label2)] hover:text-[var(--i-label)]"
                      onClick={() => toggleSaveCard(card.id)}
                    >
                      {en ? "Remove" : "Bỏ lưu"}
                    </button>
                  </div>
                  <strong className="text-sm leading-snug">{card[lang].q}</strong>
                  <p className="text-xs text-[var(--i-label2)]">
                    A: {card[lang].optA}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
