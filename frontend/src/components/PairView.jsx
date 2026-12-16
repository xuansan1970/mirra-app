import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { APPS, SAMPLE_PERSONAS, UI } from "../data/appsData";
import { buildAppUrl, copyText } from "../lib/clipboard";
import { downloadPairStoryPng } from "../lib/storyExport";
import {
  AlertIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  LinkIcon,
  LockIcon,
  MatchIcon
} from "./Icons";
import {
  GlassActionButton,
  GlassButton,
  GlassSlideToConfirm
} from "./GlassPrimitives";
import { MatchSyncRing } from "./Visuals";
import { GlassCard, GlassTabs } from "@/components/liquid-glass";
import { AmbientAurora } from "./LiquidBackdrop";
import { buildLensBondAnalysis } from "../lib/intelligence";

import { fmtUsd, fmtVnd } from "./PaywallSheet";

export function PairView({
  lang = "vi",
  dark = false,
  history = [],
  pairs = { invites: [], matches: [] },
  pricing = {},
  user = null,
  initialCode = "",
  pendingAssessmentId = "",
  onRequestUnlock,
  onShowToast,
  onPairsChanged,
  refreshSignal = 0
}) {
  const t = UI[lang];
  const en = lang === "en";
  const [selectedId, setSelectedId] = useState(pendingAssessmentId || history[0]?.id || "");
  const [hostName, setHostName] = useState(user?.display_name || "");
  const [createdCode, setCreatedCode] = useState("");
  const [joinCode, setJoinCode] = useState(initialCode || "");
  const [guestName, setGuestName] = useState("");
  const [samplePersona, setSamplePersona] = useState("resonator");
  const [bondLens, setBondLens] = useState("love");
  const [matchResult, setMatchResult] = useState(null);
  const [activeMatchId, setActiveMatchId] = useState("");
  const [activePairCode, setActivePairCode] = useState(initialCode || "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [copiedKey, setCopiedKey] = useState("");

  useEffect(() => {
    if (pendingAssessmentId) setSelectedId(pendingAssessmentId);
    else if (!selectedId && history.length > 0) setSelectedId(history[0].id);
  }, [pendingAssessmentId, history, selectedId]);

  useEffect(() => {
    if (user?.display_name && !hostName) setHostName(user.display_name);
  }, [user, hostName]);

  useEffect(() => {
    if (initialCode) {
      setJoinCode(initialCode);
      setActivePairCode(initialCode);
      api
        .getPair(initialCode)
        .then((res) => {
          if (res.match) setMatchResult(res.match);
        })
        .catch(() => {});
    }
  }, [initialCode]);

  useEffect(() => {
    if (refreshSignal > 0 && activePairCode) {
      api
        .getPair(activePairCode)
        .then((res) => {
          if (res.match) setMatchResult(res.match);
        })
        .catch(() => {});
    }
  }, [refreshSignal, activePairCode]);

  async function copyWithFeedback(text, key) {
    await copyText(text);
    setCopiedKey(key);
    onShowToast?.(t.copied);
    setTimeout(() => setCopiedKey(""), 2000);
  }

  async function handleCreateInvite() {
    if (!selectedId) {
      setErr(en ? "Complete at least 1 assessment in Explore first." : "Hoàn thành ít nhất 1 bài đo ở tab Khám phá trước.");
      return;
    }
    setErr("");
    setBusy(true);
    try {
      const res = await api.createPair({
        assessment_id: selectedId,
        host_name: hostName.trim() || (en ? "You" : "Bạn")
      });
      setCreatedCode(res.code);
      setJoinCode(res.code);
      setActivePairCode(res.code);
      onPairsChanged?.();
      onShowToast?.(en ? `Invite code ${res.code} created` : `Đã tạo mã mời ${res.code}`);
    } catch (e) {
      setErr(e.message || (en ? "Could not create invite code." : "Không thể tạo mã mời."));
    } finally {
      setBusy(false);
    }
  }

  async function handleJoin(useSample = false) {
    let clean = joinCode.trim().toUpperCase();
    if (useSample) {
      // Sample Match always uses owner's invite code for selectedId (ignoring unrelated typed joinCode)
      const existingOwn = createdCode || pairs?.invites?.find((inv) => inv.host_assessment_id === selectedId)?.code;
      if (existingOwn) {
        clean = existingOwn;
        setJoinCode(clean);
        setActivePairCode(clean);
      } else if (selectedId) {
        setErr("");
        setBusy(true);
        try {
          const created = await api.createPair({
            assessment_id: selectedId,
            host_name: hostName.trim() || (en ? "You" : "Bạn")
          });
          clean = created.code;
          setCreatedCode(clean);
          setJoinCode(clean);
          setActivePairCode(clean);
        } catch (e) {
          setErr(e.message || (en ? "Could not create invite code." : "Không thể tạo mã mời."));
          setBusy(false);
          return;
        }
      } else {
        setErr(en ? "Complete at least 1 assessment in Explore first." : "Hoàn thành ít nhất 1 bài đo ở tab Khám phá trước.");
        return;
      }
    } else if (!clean) {
      setErr(en ? "Enter a 6-character code (e.g. MR4A2F)." : "Nhập mã mời 6 ký tự (ví dụ MR4A2F).");
      return;
    }
    setErr("");
    setBusy(true);
    try {
      const personaObj = SAMPLE_PERSONAS[lang].find((p) => p.key === samplePersona);
      const res = await api.joinPair(clean, {
        assessment_id: useSample ? null : selectedId || null,
        guest_name:
          guestName.trim() ||
          (useSample ? personaObj?.label || (en ? "Sample Partner" : "Hồ sơ mẫu") : en ? "Partner" : "Người ấy"),
        use_sample: useSample,
        sample_persona: samplePersona,
        lang
      });
      setActivePairCode(res.code);
      setActiveMatchId(res.match_id || "");
      setMatchResult(res.match);
      onPairsChanged?.();
      onShowToast?.(en ? "Compatibility report ready." : "Đã hoàn thành đối chiếu Hợp đôi.");
    } catch (e) {
      setErr(e.message || "Error");
    } finally {
      setBusy(false);
    }
  }

  const inviteUrl = createdCode ? buildAppUrl({ pair: createdCode }) : "";
  const savedMatches = pairs?.matches || [];
  const displayedMatch = (activeMatchId ? savedMatches.find((m) => m.id === activeMatchId)?.match : null) || matchResult;
  const matchScoreNum = Number(displayedMatch?.score || 0);
  const pairSpec = pricing.pair_deep || { vnd: 29000, usd_cents: 149 };
  const pairPriceText = en ? fmtUsd(pairSpec.usd_cents) : fmtVnd(pairSpec.vnd);

  return (
    <div className="stack-lg">
      {/* SPATIAL EDITORIAL BONDS HERO WITH WEBGL2 GLASS OVER ARTWORK */}
      <section className="result-stage !p-6 sm:!p-9">
        <AmbientAurora variant="bonds" dark={dark} watermark="SYNC" />

        <GlassCard live blur={3} className="relative z-10 w-full min-w-0 max-w-full p-5 sm:p-7 grid gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-num text-xs font-semibold uppercase tracking-wider opacity-70">
              {en ? "MIRRA BONDS · THE PATTERN × PAIRED ENGINE" : "MIRRA BONDS · ĐỐI CHIẾU 2 NGƯỜI"}
            </span>
            <span className="font-mono-num text-xs font-semibold text-[#0088FF]">
              {en ? "Love · Co-Founder · Close Friend" : "Tình yêu · Cộng sự · Bạn thân"}
            </span>
          </div>
          <div className="grid gap-1.5 max-w-[620px]">
            <h1 className="text-[26px] sm:text-[32px] leading-tight font-bold tracking-tight">{t.matchTitle}</h1>
            <p className="text-[15px] leading-relaxed opacity-80">{t.matchSub}</p>
          </div>
        </GlassCard>
      </section>

      <section className="card rail-frame">
        <span className="rivet rivet-tl" aria-hidden="true" />
        <span className="rivet rivet-tr" aria-hidden="true" />
        <span className="rivet rivet-bl" aria-hidden="true" />
        <span className="rivet rivet-br" aria-hidden="true" />

        {err && (
          <div className="error-box" role="alert">
            <AlertIcon />
            <span>{err}</span>
          </div>
        )}

        <div className="grid g2">
          {/* 1. Create Code */}
          <div className="card-soft stack-sm align-start">
            <strong className="t-h3">{en ? "1. Create Your Invite Code" : "1. Tạo mã mời từ hồ sơ của bạn"}</strong>
            {history.length === 0 ? (
              <p className="t-xs">
                {en
                  ? "Run any assessment in Explore first so MIRRA has your profile."
                  : "Hoàn thành 1 bài đo ở tab Khám phá để hệ thống có dữ liệu hồ sơ của bạn."}
              </p>
            ) : (
              <>
                <div className="stack-xs">
                  <label className="t-label" htmlFor="pair-select-asm">
                    {en ? "Select saved profile" : "Chọn hồ sơ của bạn"}
                  </label>
                  <select
                    id="pair-select-asm"
                    className="input"
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                  >
                    {history.map((h, i) => (
                      <option key={h.id} value={h.id}>
                        #{i + 1} · {APPS[h.app_key]?.name || h.app_key} · {h.result.hero_num} — {h.result.title}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  className="input"
                  value={hostName}
                  maxLength={28}
                  onChange={(e) => setHostName(e.target.value)}
                  placeholder={en ? "Your nickname (e.g. San)" : "Tên gọi của bạn (ví dụ: San)"}
                />

                <GlassActionButton
                  tone="cobalt"
                  disabled={busy}
                  pendingLabel={en ? "Creating..." : "Đang tạo mã..."}
                  successLabel={en ? "Created" : "Đã tạo mã"}
                  onAction={handleCreateInvite}
                >
                  {t.createCode}
                </GlassActionButton>
              </>
            )}

            {createdCode && (
              <div className="stack-sm">
                <div className="code-display">{createdCode}</div>
                <div className="btn-row">
                  <GlassButton
                    size="sm"
                    icon={copiedKey === "code" ? <CheckIcon /> : <CopyIcon />}
                    iconPosition="start"
                    onClick={() => copyWithFeedback(createdCode, "code")}
                  >
                    {copiedKey === "code" ? t.copied : en ? "Copy Code" : "Chép mã"}
                  </GlassButton>
                  <GlassButton
                    size="sm"
                    icon={copiedKey === "link" ? <CheckIcon /> : <LinkIcon />}
                    iconPosition="start"
                    onClick={() => copyWithFeedback(inviteUrl, "link")}
                  >
                    {copiedKey === "link" ? t.copied : en ? "Copy Invite Link" : "Chép link gửi bạn"}
                  </GlassButton>
                </div>
              </div>
            )}
          </div>

          {/* 2. Join Code */}
          <div className="card-soft stack-sm align-start">
            <strong className="t-h3">{t.joinCodeTitle}</strong>

            <input
              className="input input-code"
              value={joinCode}
              maxLength={6}
              onChange={(e) => setJoinCode(e.target.value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 6))}
              placeholder="MRXXXX"
            />
            <input
              className="input"
              value={guestName}
              maxLength={28}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder={en ? "Second person's name" : "Tên người ghép cùng (ví dụ: Minh)"}
            />

            <div className="stack-xs">
              <span className="t-xs">{en ? "Sample reference persona (optional):" : "Chọn mẫu đối chiếu nhanh (tuỳ chọn):"}</span>
              <div className="persona-chips">
                {SAMPLE_PERSONAS[lang].map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    className="chip-btn"
                    aria-pressed={samplePersona === p.key}
                    onClick={() => setSamplePersona(p.key)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="btn-row">
              <GlassButton
                material="tinted"
                size="md"
                className="bg-[#3291ff] text-white"
                disabled={busy || !joinCode.trim()}
                onClick={() => handleJoin(false)}
              >
                {t.joinBtn}
              </GlassButton>
              <GlassButton
                size="md"
                disabled={busy || !selectedId}
                onClick={() => handleJoin(true)}
              >
                {t.trySampleMatch}
              </GlassButton>
            </div>
          </div>
        </div>
      </section>

      {/* MATCH REPORT */}
      {displayedMatch && (
        <section className="card rail-frame">
          <span className="rivet rivet-tl" aria-hidden="true" />
          <span className="rivet rivet-tr" aria-hidden="true" />
          <span className="rivet rivet-bl" aria-hidden="true" />
          <span className="rivet rivet-br" aria-hidden="true" />

          <div className="row-between">
            <span className="badge badge-green">
              <span className="dot" />
              {en ? `Match Report · ${activePairCode}` : `Kết quả Hợp Đôi · ${activePairCode}`}
            </span>
            <GlassTabs
              key={`lens-${dark ? "d" : "l"}`}
              aria-label="Relationship bond lens"
              size="sm"
              value={bondLens}
              onValueChange={setBondLens}
              options={[
                { value: "love", label: en ? "Love" : "Tình yêu" },
                { value: "cofounder", label: en ? "Co-Founder" : "Cộng sự" },
                { value: "friend", label: en ? "Friend" : "Bạn thân" }
              ]}
            />
            <GlassButton
              size="sm"
              icon={<DownloadIcon />}
              iconPosition="start"
              onClick={() => {
                downloadPairStoryPng(displayedMatch, activePairCode, dark);
                onShowToast?.(en ? "Saved Match Story 9:16 PNG" : "Đã tải ảnh Story Hợp đôi 9:16");
              }}
            >
              {t.saveStory}
            </GlassButton>
          </div>

          {(() => {
            const bond = buildLensBondAnalysis(displayedMatch, bondLens, lang);
            return (
              <>
                <div className="lg-stage-well">
                  <div className="hero-split">
                    <div className="stack-sm">
                      <span className="badge badge-blue">
                        <span className="dot" />
                        {displayedMatch.dynamic_label || (en ? "Compatibility Index" : "Độ đồng bộ")}
                      </span>
                      <h2 className="t-h1">
                        {displayedMatch.host_name} × {displayedMatch.guest_name}
                      </h2>
                      <p className="t-body">{bond.summary || displayedMatch.strength}</p>
                    </div>
                    <div className="row-center">
                      <MatchSyncRing score={bond.lensScore || matchScoreNum} />
                    </div>
                  </div>
                </div>

                {/* 3-Axis Lens Bond Breakdown (The Pattern Bonds) */}
                <div className="grid gap-3 md:grid-cols-3">
                  {bond.axes.map((ax, i) => (
                    <div key={i} className="plain-sub">
                      <span className="t-xs">{ax.label}</span>
                      <strong className="num text-[24px] font-bold">{ax.val}%</strong>
                      <div className="bar-bg">
                        <div className={`bar-fill ${ax.cls}`} style={{ width: `${ax.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Paired-Style Tonight Conversation Spark */}
                <div className="card-accent">
                  <div className="row-between">
                    <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
                      {en ? "PAIRED CONVERSATION SPARK" : "CÂU HỎI PHÁ BĂNG 2 NGƯỜI"}
                    </span>
                    <GlassButton
                      size="sm"
                      icon={copiedKey === "spark" ? <CheckIcon /> : <CopyIcon />}
                      onClick={() => copyWithFeedback(bond.sparkQuestion, "spark")}
                    >
                      {copiedKey === "spark" ? t.copied : t.copyShort}
                    </GlassButton>
                  </div>
                  <p className="serif-em text-[18px] leading-snug !text-[var(--i-label)]">{bond.sparkQuestion}</p>
                </div>
              </>
            );
          })()}

          {(displayedMatch.dimensions || []).length > 0 && (
            <div className="grid gap-3 sm:grid-cols-3">
              {displayedMatch.dimensions.map((d, i) => (
                <div key={i} className="bento-tile">
                  <span className="bento-lbl">{d.label}</span>
                  <strong className="bento-val num">{d.score}%</strong>
                  <div className="bar-bg">
                    <div className={`bar-fill ${d.tone || ""}`} style={{ width: `${Math.min(100, Math.max(8, d.score))}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid g2">
            <div className="card-soft">
              <span className="t-xs">{displayedMatch.host_name}</span>
              <strong className="t-h3">{displayedMatch.host_title}</strong>
            </div>
            <div className="card-soft">
              <span className="t-xs">{displayedMatch.guest_name}</span>
              <strong className="t-h3">{displayedMatch.guest_title}</strong>
            </div>
          </div>

          <div className="cliffhanger">{displayedMatch.conflict_teaser}</div>

          {displayedMatch.deep_unlocked && displayedMatch.conflict_deep ? (() => {
            const bond = buildLensBondAnalysis(displayedMatch, bondLens, lang);
            return (
              <div className="card-success stack-sm">
                <span className="badge badge-green">
                  <span className="dot" />
                  {en ? "Hidden Conflict Radar · Unlocked" : "Điểm dễ va chạm nhất · Đã mở khoá"}
                </span>
                <p className="t-body-strong">{displayedMatch.conflict_deep}</p>
                <div className="grid gap-3 md:grid-cols-2 pt-1">
                  <div className="card-elevated">
                    <span className="t-label">{en ? "What one says" : "Ý thật khi nói ra"}</span>
                    <p className="t-sm ink-strong">{bond.translation.hostThinks}</p>
                  </div>
                  <div className="card-elevated">
                    <span className="t-label">{en ? "What the other hears" : "Điều bên kia nghe thành"}</span>
                    <p className="t-sm ink-strong">{bond.translation.guestHears}</p>
                  </div>
                </div>
              </div>
            );
          })() : (
            <div className="blur-gate">
              <div className="row-between">
                <strong className="t-h3">
                  {en ? "Hidden Conflict Trigger & Cooldown Rule" : "Chủ đề dễ gây cãi nhau nhất & Luật hạ nhiệt"}
                </strong>
                <span className="badge badge-orange">{en ? "Locked" : "Đang khoá"}</span>
              </div>
              <div className="blur-wrap">
                <div className="blur-txt" aria-hidden="true">
                  <p>{en ? "Under deadline or financial stress, one partner demands immediate closure while the other needs 20 minutes of quiet space before speaking." : t.blurPreviewPairVi}</p>
                  <p>{en ? "Shared trigger: silent withdrawal vs urgency." : "Tín hiệu kích hoạt: một bên rút lui im lặng khi bên kia muốn chốt ngay."}</p>
                </div>
                <div className="blur-cta">
                  <div className="w-full max-w-[320px]">
                    <GlassSlideToConfirm
                      size="md"
                      mirror
                      fillClassName="bg-[#3291ff] text-white"
                      pendingLabel={en ? "Opening checkout..." : "Đang mở thanh toán..."}
                      successLabel={en ? "Ready" : "Sẵn sàng"}
                      resetAfter={1400}
                      onConfirm={() => onRequestUnlock("pair_deep", `pair:${activePairCode}`)}
                    >
                      {en ? `Slide to unlock · ${pairPriceText}` : `Trượt mở điểm va chạm · ${pairPriceText}`}
                    </GlassSlideToConfirm>
                  </div>
                  <GlassButton
                    size="sm"
                    material="tinted"
                    className="bg-[#3291ff] text-white"
                    icon={<LockIcon />}
                    iconPosition="start"
                    onClick={() => onRequestUnlock("pair_deep", `pair:${activePairCode}`)}
                  >
                    {en ? `Unlock Conflict Radar · ${pairPriceText}` : `Mở điểm va chạm · ${pairPriceText}`}
                  </GlassButton>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* MATCH HISTORY */}
      {savedMatches.length > 0 && (
        <section className="card rail-frame">
          <span className="rivet rivet-tl" aria-hidden="true" />
          <span className="rivet rivet-tr" aria-hidden="true" />
          <span className="rivet rivet-bl" aria-hidden="true" />
          <span className="rivet rivet-br" aria-hidden="true" />
          <div className="row-between">
            <h2 className="t-h2">{en ? "Recent Compatibility Matches" : "Lịch sử đối chiếu Hợp đôi"}</h2>
            <span className="badge badge-neu num">{savedMatches.length}</span>
          </div>
          <div className="stack-xs">
            {savedMatches.map((m) => {
              const selected = displayedMatch && (activeMatchId === m.id || (activePairCode === m.invite_code && displayedMatch.guest_name === m.guest_name));
              return (
                <button
                  key={m.id}
                  type="button"
                  className="match-history-item"
                  aria-selected={Boolean(selected)}
                  onClick={() => {
                    setActivePairCode(m.invite_code);
                    setActiveMatchId(m.id);
                    setMatchResult(m.match);
                  }}
                >
                  <div className="stack-xs grow-min0">
                    <strong className="t-sm ink-strong truncate">
                      {m.host_name} × {m.guest_name}
                    </strong>
                    <span className="t-xs mono">
                      {m.invite_code} · {String(m.created_at || "").slice(0, 16)}
                    </span>
                  </div>
                  <span className="badge badge-blue num">{m.match?.score || 0}%</span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
