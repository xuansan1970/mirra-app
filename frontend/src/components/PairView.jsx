import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { UI } from "../data/appsData";
import {
  GlassActionButton,
  GlassButton,
  GlassCard,
  GlassCounter
} from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { AlertIcon, CheckIcon, CopyIcon, LockIcon, MatchIcon, ShareIcon } from "./Icons";
import { LiquidPillBackdrop } from "./LiquidBackdrop";

export function PairView({
  lang = "vi",
  history = [],
  user = null,
  initialCode = "",
  initialShareToken = "",
  pendingAssessmentId = "",
  onRequestUnlock,
  onShowToast,
  refreshSignal = 0
}) {
  const t = UI[lang];
  const en = lang === "en";
  const [selectedId, setSelectedId] = useState(pendingAssessmentId || history[0]?.id || "");
  const [hostName, setHostName] = useState(user?.display_name || "");
  const [createdCode, setCreatedCode] = useState("");
  const [createdToken, setCreatedToken] = useState("");
  const [joinCode, setJoinCode] = useState(initialCode || "");
  const [guestName, setGuestName] = useState("");
  const [matchResult, setMatchResult] = useState(null);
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
      api.getPair(initialCode, initialShareToken).then((res) => {
        if (res.match) setMatchResult(res.match);
      }).catch(() => {});
    }
  }, [initialCode, initialShareToken]);

  useEffect(() => {
    if (refreshSignal > 0 && activePairCode) {
      api.getPair(activePairCode).then((res) => {
        if (res.match) setMatchResult(res.match);
      }).catch(() => {});
    }
  }, [refreshSignal, activePairCode]);

  function copyWithFeedback(text, key) {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    onShowToast?.(t.copied);
    setTimeout(() => setCopiedKey(""), 2000);
  }

  async function handleCreateInvite() {
    if (!selectedId) {
      const msg = en ? "Complete at least 1 assessment in Explore first." : "Hoàn thành ít nhất 1 bài đo ở tab Khám phá trước.";
      setErr(msg);
      throw new Error(msg);
    }
    setErr("");
    const res = await api.createPair({
      assessment_id: selectedId,
      host_name: hostName.trim() || (en ? "You" : "Bạn")
    });
    setCreatedCode(res.code);
    setCreatedToken(res.share_token || "");
    setJoinCode(res.code);
    setActivePairCode(res.code);
  }

  async function handleJoin(useSample = false) {
    const clean = joinCode.trim().toUpperCase();
    if (!clean) {
      setErr(en ? "Enter a 6-character code (e.g. MR4A2F)." : "Nhập mã mời 6 ký tự (ví dụ MR4A2F).");
      return;
    }
    setErr("");
    setBusy(true);
    try {
      const res = await api.joinPair(clean, {
        assessment_id: useSample ? null : (selectedId || null),
        guest_name: guestName.trim() || (useSample ? (en ? "Sample Partner" : "Hồ sơ mẫu") : (en ? "Partner" : "Người ấy")),
        use_sample: useSample,
        share_token: createdToken || initialShareToken || "",
        lang
      });
      setActivePairCode(res.code);
      setMatchResult(res.match);
    } catch (e) {
      setErr(e.message || "Error");
    } finally {
      setBusy(false);
    }
  }

  const baseHref = `${window.location.origin}${window.location.pathname}`;
  const inviteUrl = createdCode
    ? `${baseHref}?pair=${createdCode}${createdToken ? `&d=${encodeURIComponent(createdToken)}` : ""}`
    : "";

  return (
    <div className="grid gap-6">
      <div className="plain-panel">
        <div className="flex items-center gap-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#0088FF] text-white [&_svg]:size-5">
            <MatchIcon />
          </div>
          <div>
            <h1 className="text-[22px] leading-tight font-bold tracking-tight">{t.matchTitle}</h1>
            <p className="text-sm text-[var(--i-label2)] mt-0.5">{t.matchSub}</p>
          </div>
        </div>

        {err && (
          <div className="error-box">
            <AlertIcon />
            <span>{err}</span>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {/* 1. Create Code */}
          <div className="plain-sub gap-3">
            <strong className="text-[15px]">{en ? "1. Create Your Invite Code" : "1. Tạo mã mời từ hồ sơ của bạn"}</strong>
            {history.length === 0 ? (
              <p className="text-xs text-[var(--i-label2)]">
                {en ? "Run any assessment in Explore first so MIRRA has your profile." : "Hoàn thành 1 bài đo ở tab Khám phá để hệ thống có dữ liệu hồ sơ."}
              </p>
            ) : (
              <>
                <div className="grid gap-1.5">
                  <label className="text-xs font-semibold text-[var(--i-label2)]">
                    {en ? "Select saved profile" : "Chọn hồ sơ của bạn"}
                  </label>
                  <select className="select-field" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                    {history.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.app_key.toUpperCase()} · {h.result.hero_num} — {h.result.title}
                      </option>
                    ))}
                  </select>
                </div>

                <GlassInput
                  size="md"
                  value={hostName}
                  onValueChange={setHostName}
                  placeholder={en ? "Your nickname (e.g. Alex)" : "Tên gọi của bạn (ví dụ: San)"}
                  clearLabel={en ? "Clear name" : "Xoá tên"}
                />

                <GlassActionButton
                  size="md"
                  material="tinted"
                  className="bg-[#0088FF] text-white"
                  pendingLabel={en ? "Generating..." : "Đang tạo mã..."}
                  successLabel={en ? "Code created" : "Đã tạo mã"}
                  resetAfter={1800}
                  onAction={handleCreateInvite}
                >
                  {t.createCode}
                </GlassActionButton>
              </>
            )}

            {createdCode && (
              <div className="grid gap-2.5 pt-1">
                <div className="code-display">{createdCode}</div>
                <div className="flex flex-wrap gap-2">
                  <GlassButton
                    size="sm"
                    icon={copiedKey === "code" ? <CheckIcon /> : <CopyIcon />}
                    onClick={() => copyWithFeedback(createdCode, "code")}
                  >
                    {copiedKey === "code" ? t.copied : (en ? "Copy Code" : "Chép mã")}
                  </GlassButton>
                  <GlassButton
                    size="sm"
                    icon={copiedKey === "link" ? <CheckIcon /> : <ShareIcon />}
                    onClick={() => copyWithFeedback(inviteUrl, "link")}
                  >
                    {copiedKey === "link" ? t.copied : (en ? "Copy Link" : "Chép link gửi bạn")}
                  </GlassButton>
                </div>
              </div>
            )}
          </div>

          {/* 2. Join Code */}
          <div className="plain-sub gap-3">
            <strong className="text-[15px]">{t.joinCodeTitle}</strong>
            <GlassInput
              size="md"
              value={joinCode}
              onValueChange={(v) => setJoinCode(v.toUpperCase())}
              placeholder="MRXXXX"
              maxLength={10}
              clearLabel={en ? "Clear code" : "Xoá mã"}
            />
            <GlassInput
              size="md"
              value={guestName}
              onValueChange={setGuestName}
              placeholder={en ? "Second person's name" : "Tên người ghép cùng (ví dụ: Minh)"}
              clearLabel={en ? "Clear guest" : "Xoá tên"}
            />
            <div className="flex flex-wrap gap-2">
              <GlassButton
                size="md"
                material="tinted"
                className="bg-[#1D1D1F] text-white dark:bg-white dark:text-[#0F1422]"
                disabled={busy || !joinCode.trim()}
                onClick={() => handleJoin(false)}
              >
                {t.joinBtn}
              </GlassButton>
              <GlassButton
                size="md"
                disabled={busy || !joinCode.trim()}
                onClick={() => handleJoin(true)}
              >
                {t.trySampleMatch}
              </GlassButton>
            </div>
            <p className="text-xs text-[var(--i-label2)]">
              {en
                ? "Tip: Generate your code on the left, then tap 'Instant Match' to preview compatibility."
                : "Mẹo: Tạo mã ở khung bên trái rồi bấm 'Ghép nhanh với mẫu đối chiếu' để xem ngay kết quả."}
            </p>
          </div>
        </div>
      </div>

      {/* MATCH RESULT WITH REFRACTING LIQUID GLASS HERO */}
      {matchResult && (
        <div className="plain-panel">
          <div className="lg-well">
            <div className="lg-well-stage-tall">
              <LiquidPillBackdrop variant="polarity" />
              <GlassCard live blur={3} className="relative z-10 w-full max-w-[540px] p-6 grid gap-3 text-center justify-items-center">
                <span className="badge badge-green">
                  <span className="dot" />
                  {en ? `Match Report · ${activePairCode}` : `Kết quả Hợp Đôi · ${activePairCode}`}
                </span>
                <div className="text-[54px] leading-none font-bold tracking-tight">
                  <GlassCounter value={Number(matchResult.score || 85)} />
                  <span>%</span>
                </div>
                <strong className="text-lg">
                  {matchResult.host_name} × {matchResult.guest_name}
                </strong>
                <p className="text-sm opacity-80 max-w-md">{matchResult.strength}</p>
              </GlassCard>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="plain-sub">
              <span className="text-xs font-semibold text-[var(--i-label2)]">{matchResult.host_name}</span>
              <strong>{matchResult.host_title}</strong>
            </div>
            <div className="plain-sub">
              <span className="text-xs font-semibold text-[var(--i-label2)]">{matchResult.guest_name}</span>
              <strong>{matchResult.guest_title}</strong>
            </div>
          </div>

          <div className="cliffhanger">{matchResult.conflict_teaser}</div>

          {matchResult.deep_unlocked && matchResult.conflict_deep ? (
            <div className="vault-open">
              <span className="badge badge-green">
                <span className="dot" />
                {en ? "Hidden Conflict Radar · Unlocked" : "Điểm dễ va chạm nhất · Đã mở khoá"}
              </span>
              <p className="text-[15px] leading-relaxed">{matchResult.conflict_deep}</p>
            </div>
          ) : (
            <div className="blur-gate">
              <strong className="text-base">
                {en ? "Hidden Conflict Trigger & Reset Rule" : "Chủ đề dễ gây cãi nhau nhất & Luật hạ nhiệt"}
              </strong>
              <div className="blur-wrap">
                <div className="blur-txt" aria-hidden="true">
                  <p>Under deadline or money pressure, one partner pushes for instant closure while the other withdraws to process privately.</p>
                  <p>Without a shared cooldown rule, small disagreements escalate into repeating patterns within six months.</p>
                </div>
                <div className="blur-cta">
                  <GlassButton
                    size="lg"
                    material="tinted"
                    className="bg-[#0088FF] text-white"
                    icon={<LockIcon />}
                    onClick={() => onRequestUnlock("pair_deep", `pair:${activePairCode}`)}
                  >
                    {en ? "Unlock Conflict Radar · $1.49" : "Mở chủ đề dễ va chạm · 29.000 ₫"}
                  </GlassButton>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
