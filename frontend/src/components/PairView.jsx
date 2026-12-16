import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { UI } from "../data/appsData";
import { AlertIcon, CheckIcon, CopyIcon, LockIcon, MatchIcon, ShareIcon } from "./Icons";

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
      setErr(en ? "Complete at least 1 assessment in Explore first." : "Bạn cần hoàn thành ít nhất 1 bài đo ở tab Khám phá trước.");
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
      setCreatedToken(res.share_token || "");
      setJoinCode(res.code);
      setActivePairCode(res.code);
    } catch (e) {
      setErr(e.message || "Error");
    } finally {
      setBusy(false);
    }
  }

  async function handleJoin(useSample = false) {
    const clean = joinCode.trim().toUpperCase();
    if (!clean) {
      setErr(en ? "Enter a 6-character code (e.g. MR4A2F)." : "Hãy nhập mã mời 6 ký tự (ví dụ MR4A2F).");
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
    <div className="grid" style={{ gap: 20 }}>
      <div className="card">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="app-tab-ic" style={{ background: "var(--accent)", color: "#fff" }}>
            <MatchIcon />
          </div>
          <div>
            <h1 style={{ fontSize: 22, lineHeight: "28px", fontWeight: 700 }}>{t.matchTitle}</h1>
            <p style={{ fontSize: 14, color: "var(--i-label2)", marginTop: 2 }}>{t.matchSub}</p>
          </div>
        </div>

        {err && (
          <div className="error-box">
            <AlertIcon />
            <span>{err}</span>
          </div>
        )}

        <div className="grid g2">
          {/* Card 1: Create Invite */}
          <div className="card-soft" style={{ gap: 12 }}>
            <strong style={{ fontSize: 16 }}>{en ? "1. Create Your Invite Code" : "1. Tạo mã mời từ hồ sơ của bạn"}</strong>
            {history.length === 0 ? (
              <p style={{ fontSize: 13, color: "var(--i-label2)" }}>
                {en ? "Run any assessment in Explore first so MIRRA has your profile to compare." : "Hoàn thành 1 bài đo ở tab Khám phá để hệ thống có dữ liệu hồ sơ của bạn."}
              </p>
            ) : (
              <>
                <div style={{ display: "grid", gap: 6 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "var(--i-label2)" }}>
                    {en ? "Select saved profile" : "Chọn hồ sơ của bạn"}
                  </label>
                  <select
                    className="input"
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                  >
                    {history.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.app_key.toUpperCase()} · {h.result.hero_num} — {h.result.title}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  className="input"
                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                  placeholder={en ? "Your nickname (e.g. Alex)" : "Tên gọi của bạn (ví dụ: San)"}
                />

                <button type="button" className="btn btn-md btn-pri btn-full" onClick={handleCreateInvite} disabled={busy}>
                  <ShareIcon />
                  {t.createCode}
                </button>
              </>
            )}

            {createdCode && (
              <div style={{ display: "grid", gap: 10, marginTop: 4 }}>
                <div className="code-display num">{createdCode}</div>
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn btn-sm btn-sec"
                    onClick={() => copyWithFeedback(createdCode, "code")}
                  >
                    {copiedKey === "code" ? <CheckIcon /> : <CopyIcon />}
                    {copiedKey === "code" ? t.copied : (en ? "Copy Code" : "Chép mã")}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-neu"
                    onClick={() => copyWithFeedback(inviteUrl, "link")}
                  >
                    {copiedKey === "link" ? <CheckIcon /> : <ShareIcon />}
                    {copiedKey === "link" ? t.copied : (en ? "Copy Invite Link" : "Chép link gửi bạn")}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Card 2: Join Invite */}
          <div className="card-soft" style={{ gap: 12 }}>
            <strong style={{ fontSize: 16 }}>{t.joinCodeTitle}</strong>
            <input
              className="input num"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="MRXXXX"
              maxLength={10}
              style={{ letterSpacing: "0.08em", fontWeight: 700 }}
            />
            <input
              className="input"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder={en ? "Second person's name" : "Tên người ghép cùng (ví dụ: Minh)"}
            />
            <div className="btn-row">
              <button type="button" className="btn btn-md btn-dark" onClick={() => handleJoin(false)} disabled={busy || !joinCode.trim()}>
                {t.joinBtn}
              </button>
              <button type="button" className="btn btn-md btn-sec" onClick={() => handleJoin(true)} disabled={busy || !joinCode.trim()}>
                {t.trySampleMatch}
              </button>
            </div>
            <p style={{ fontSize: 12, color: "var(--i-label2)" }}>
              {en
                ? "Tip: Create your code on the left, then click 'Try Instant Match With Sample Profile' to preview a real compatibility report right away."
                : "Mẹo: Tạo mã ở khung bên trái rồi bấm 'Thử ghép nhanh với hồ sơ mẫu' để xem ngay kết quả đo Hợp đôi."}
            </p>
          </div>
        </div>
      </div>

      {/* Match Result */}
      {matchResult && (
        <div className="stage">
          <div className="stage-head">
            <span className="badge badge-green">
              <span className="dot" />
              {en ? `Match Report · Code ${activePairCode}` : `Kết quả Hợp Đôi · Mã ${activePairCode}`}
            </span>
            <strong className="num" style={{ color: "var(--accent)", fontSize: 15 }}>
              {matchResult.host_name} × {matchResult.guest_name}
            </strong>
          </div>
          <div className="stage-body">
            <div className="hero-split">
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ fontSize: 54, lineHeight: "58px", fontWeight: 700, color: "var(--accent)" }} className="num">
                  {matchResult.score}%
                </div>
                <h2 style={{ fontSize: 22, lineHeight: "28px", fontWeight: 700 }}>
                  {en ? "Natural Sync Index" : "Chỉ số đồng bộ tự nhiên"}
                </h2>
                <p style={{ fontSize: 15, lineHeight: "22px", color: "var(--i-label2)" }}>{matchResult.strength}</p>
              </div>
              <div className="grid" style={{ gap: 10 }}>
                <div className="card-soft">
                  <span style={{ fontSize: 12, color: "var(--i-label2)", fontWeight: 600 }}>{matchResult.host_name}</span>
                  <strong>{matchResult.host_title}</strong>
                </div>
                <div className="card-soft">
                  <span style={{ fontSize: 12, color: "var(--i-label2)", fontWeight: 600 }}>{matchResult.guest_name}</span>
                  <strong>{matchResult.guest_title}</strong>
                </div>
              </div>
            </div>

            <div className="cliffhanger">{matchResult.conflict_teaser}</div>

            {matchResult.deep_unlocked && matchResult.conflict_deep ? (
              <div className="card-soft" style={{ borderColor: "var(--i-green)", background: "color-mix(in srgb, var(--i-green) 6%, var(--i-card))" }}>
                <span className="badge badge-green">
                  <span className="dot" />
                  {en ? "Hidden Conflict Radar · Unlocked" : "Điểm dễ va chạm nhất · Đã mở khoá"}
                </span>
                <p style={{ fontSize: 15, lineHeight: "23px" }}>{matchResult.conflict_deep}</p>
              </div>
            ) : (
              <div className="blur-gate">
                <strong style={{ fontSize: 16 }}>
                  {en ? "Hidden Conflict Trigger & Reset Rule" : "Chủ đề dễ gây cãi nhau nhất & Luật hạ nhiệt"}
                </strong>
                <div className="blur-wrap">
                  <div className="blur-txt" aria-hidden="true">
                    <p>Under deadline or money pressure, one partner pushes for instant closure while the other withdraws to process privately.</p>
                    <p>Without a shared cooldown rule, small disagreements escalate into repeating patterns within six months.</p>
                  </div>
                  <div className="blur-cta">
                    <button
                      type="button"
                      className="btn btn-md btn-pri"
                      onClick={() => onRequestUnlock("pair_deep", `pair:${activePairCode}`)}
                    >
                      <LockIcon />
                      {en ? "Unlock Conflict Radar · $1.49" : "Mở chủ đề dễ va chạm · 29.000 ₫"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
