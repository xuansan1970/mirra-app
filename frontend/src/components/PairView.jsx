import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { APPS, SAMPLE_PERSONAS, UI } from "../data/appsData";
import { downloadPairStoryPng } from "../lib/storyExport";
import {
  AlertIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  LinkIcon,
  LockIcon,
  MatchIcon,
  ShareIcon
} from "./Icons";
import { MatchSyncRing } from "./Visuals";

export function PairView({
  lang = "vi",
  dark = false,
  history = [],
  pairsData = { invites: [], matches: [] },
  user = null,
  initialCode = "",
  pendingAssessmentId = "",
  onRequestUnlock,
  onShowToast,
  onStartAppForMatch,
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
  const [inviteInfo, setInviteInfo] = useState(null);
  const [matchResult, setMatchResult] = useState(null);
  const [activePairCode, setActivePairCode] = useState(initialCode || "");
  const [activeMatchId, setActiveMatchId] = useState("");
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
          setInviteInfo({ code: res.code, host_name: res.host_name, app_key: res.app_key });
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
          onPairsChanged?.();
        })
        .catch(() => {});
    }
  }, [refreshSignal, activePairCode, onPairsChanged]);

  // Auto-select latest match if none active yet
  useEffect(() => {
    if (!matchResult && pairsData.matches?.length > 0) {
      const latest = pairsData.matches[0];
      setMatchResult(latest.match);
      setActivePairCode(latest.invite_code);
      setActiveMatchId(latest.id);
    }
  }, [matchResult, pairsData.matches]);

  function copyWithFeedback(text, key) {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    onShowToast?.(t.copied);
    setTimeout(() => setCopiedKey(""), 2000);
  }

  async function handleCreateInvite() {
    if (!selectedId) {
      setErr(
        en
          ? "Complete at least 1 assessment in Explore first."
          : "Bạn cần hoàn thành ít nhất 1 bài đo ở tab Khám phá trước."
      );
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
      onShowToast?.(en ? `Created code ${res.code}` : `Đã tạo mã mời ${res.code}`);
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
        guest_name: guestName.trim(),
        use_sample: useSample,
        sample_persona: samplePersona,
        lang
      });
      setActivePairCode(res.code);
      setActiveMatchId(res.match_id || "");
      setMatchResult(res.match);
      onPairsChanged?.();
    } catch (e) {
      setErr(e.message || "Error");
    } finally {
      setBusy(false);
    }
  }

  const inviteUrl = createdCode ? `${window.location.origin}/?pair=${createdCode}` : "";
  const needsGuestApp = inviteInfo && !history.some((h) => h.app_key === inviteInfo.app_key);

  return (
    <div className="stack-lg">
      {/* Contextual fast-track banner if arriving via ?pair=CODE without matching profile */}
      {needsGuestApp && (
        <div className="card-accent">
          <div className="row-between">
            <div className="stack-xs">
              <span className="badge badge-blue">
                <span className="dot" />
                {en ? `Invite from ${inviteInfo.host_name}` : `Lời mời từ ${inviteInfo.host_name}`}
              </span>
              <strong className="t-h3">
                {en
                  ? `Take ${APPS[inviteInfo.app_key]?.name} (30s) to compare with ${inviteInfo.host_name}`
                  : `Làm nhanh ${APPS[inviteInfo.app_key]?.name} (30 giây) để đo độ hợp với ${inviteInfo.host_name}`}
              </strong>
            </div>
            <button
              type="button"
              className="btn btn-md btn-pri"
              onClick={() => onStartAppForMatch?.(inviteInfo.app_key, inviteInfo.code)}
            >
              {en ? "Start 30s Check" : "Đo ngay 30 giây"}
            </button>
          </div>
        </div>
      )}

      {/* Main Match Studio */}
      <div className="card">
        <div className="row">
          <div className="app-tab-ic" style={{ background: "var(--accent)", color: "#FFFFFF" }}>
            <MatchIcon />
          </div>
          <div className="stack-xs grow-min0">
            <h1 className="t-h1">{t.matchTitle}</h1>
            <p className="t-sm">{t.matchSub}</p>
          </div>
        </div>

        {err && (
          <div className="error-box" role="alert">
            <AlertIcon />
            <span>{err}</span>
          </div>
        )}

        <div className="grid g2">
          {/* Card 1: Create Invite */}
          <div className="card-soft stack-sm align-start">
            <strong className="t-h3">
              {en ? "1. Create Your Invite Code" : "1. Tạo mã mời từ hồ sơ của bạn"}
            </strong>
            {history.length === 0 ? (
              <div className="stack-sm">
                <p className="t-sm">
                  {en
                    ? "Run any assessment in Explore first so MIRRA has your profile to compare."
                    : "Hoàn thành 1 bài đo ở tab Khám phá để hệ thống có dữ liệu hồ sơ của bạn."}
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-pri btn-fit"
                  onClick={() => onStartAppForMatch?.("polarity", "")}
                >
                  {en ? "Take Polarity Now" : "Đo Polarity ngay"}
                </button>
              </div>
            ) : (
              <>
                <div className="stack-xs">
                  <label htmlFor="pair-select-profile" className="t-label">
                    {en ? "Select saved profile" : "Chọn hồ sơ của bạn"}
                  </label>
                  <select
                    id="pair-select-profile"
                    className="input"
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                  >
                    {history.map((h) => (
                      <option key={h.id} value={h.id}>
                        {APPS[h.app_key]?.name || h.app_key} · {h.result.hero_num} — {h.result.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="stack-xs">
                  <label htmlFor="pair-host-name" className="t-label">
                    {en ? "Your display name" : "Tên gọi của bạn"}
                  </label>
                  <input
                    id="pair-host-name"
                    className="input"
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    placeholder={en ? "e.g. Alex" : "Ví dụ: San"}
                  />
                </div>

                <button
                  type="button"
                  className="btn btn-md btn-pri btn-full"
                  onClick={handleCreateInvite}
                  disabled={busy}
                >
                  <ShareIcon />
                  {t.createCode}
                </button>
              </>
            )}

            {createdCode && (
              <div className="stack-sm">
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
                    className="btn btn-sm btn-outline"
                    onClick={() => copyWithFeedback(inviteUrl, "link")}
                  >
                    {copiedKey === "link" ? <CheckIcon /> : <LinkIcon />}
                    {copiedKey === "link" ? t.copied : (en ? "Copy Invite Link" : "Chép link gửi bạn")}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Card 2: Join Invite */}
          <div className="card-soft stack-sm align-start">
            <strong className="t-h3">{t.joinCodeTitle}</strong>
            <div className="stack-xs">
              <label htmlFor="pair-join-code" className="t-label">
                {en ? "6-character code" : "Mã mời 6 ký tự"}
              </label>
              <input
                id="pair-join-code"
                className="input input-code num"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="MRXXXX"
                maxLength={10}
              />
            </div>

            <div className="stack-xs">
              <label htmlFor="pair-guest-name" className="t-label">
                {en ? "Second person's name (optional)" : "Tên người ghép cùng (tuỳ chọn)"}
              </label>
              <input
                id="pair-guest-name"
                className="input"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={en ? "e.g. Taylor" : "Ví dụ: Minh"}
              />
            </div>

            <div className="stack-xs">
              <span className="t-label">{en ? "Sample comparison persona" : "Hoặc chọn nhanh mẫu đối chiếu"}</span>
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
              <button
                type="button"
                className="btn btn-md btn-dark"
                onClick={() => handleJoin(false)}
                disabled={busy || !joinCode.trim() || history.length === 0}
              >
                {t.joinBtn}
              </button>
              <button
                type="button"
                className="btn btn-md btn-sec"
                onClick={() => handleJoin(true)}
                disabled={busy || !joinCode.trim()}
              >
                {t.trySampleMatch}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Match Report */}
      {matchResult && (
        <div className="stage">
          <div className="stage-head">
            <span className="badge badge-green">
              <span className="dot" />
              {en ? `Match Report · ${activePairCode}` : `Báo cáo Hợp Đôi · Mã ${activePairCode}`}
            </span>
            <div className="btn-row no-print">
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => {
                  const summary = `MIRRA Match (${activePairCode})\n${matchResult.host_name} × ${matchResult.guest_name}: ${matchResult.score}%\n${matchResult.dynamic_label || ""}\n${matchResult.strength}`;
                  copyWithFeedback(summary, "match_sum");
                }}
              >
                {copiedKey === "match_sum" ? <CheckIcon /> : <CopyIcon />}
                {copiedKey === "match_sum" ? t.copied : t.copyShort}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-dark"
                onClick={() => {
                  downloadPairStoryPng(matchResult, activePairCode || "MIRRA", dark);
                  onShowToast?.(en ? "Saved Match Story 9:16." : "Đã tải ảnh Story Hợp Đôi 9:16.");
                }}
              >
                <DownloadIcon />
                {t.saveStory}
              </button>
            </div>
          </div>

          <div className="stage-body">
            <div className="hero-split">
              <div className="row">
                <MatchSyncRing score={matchResult.score} />
                <div className="stack-xs grow-min0">
                  <span className="badge badge-blue">
                    {matchResult.dynamic_label || (en ? "Natural Sync Index" : "Chỉ số đồng bộ")}
                  </span>
                  <h2 className="t-h1">
                    {matchResult.host_name} × {matchResult.guest_name}
                  </h2>
                  <p className="t-body">{matchResult.strength}</p>
                </div>
              </div>

              <div className="stack-sm">
                <div className="grid g2">
                  <div className="card-soft">
                    <span className="t-label">{matchResult.host_name}</span>
                    <strong className="t-sm" style={{ color: "var(--i-label)" }}>{matchResult.host_title}</strong>
                  </div>
                  <div className="card-soft">
                    <span className="t-label">{matchResult.guest_name}</span>
                    <strong className="t-sm" style={{ color: "var(--i-label)" }}>{matchResult.guest_title}</strong>
                  </div>
                </div>
                {(matchResult.dimensions || []).length > 0 && (
                  <div className="card-elevated stack-sm">
                    {matchResult.dimensions.map((d) => (
                      <div key={d.label} className="stack-xs">
                        <div className="row-between">
                          <span className="t-label">{d.label}</span>
                          <strong className="num t-sm">{d.score}%</strong>
                        </div>
                        <div className="bar-bg">
                          <div className={`bar-fill ${d.tone || ""}`} style={{ width: `${d.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="cliffhanger">{matchResult.conflict_teaser}</div>

            {matchResult.deep_unlocked && matchResult.conflict_deep ? (
              <div className="card-success">
                <span className="badge badge-green">
                  <span className="dot" />
                  {en ? "Hidden Conflict Radar · Unlocked" : "Điểm dễ va chạm nhất · Đã mở khoá"}
                </span>
                <p className="t-body-strong">{matchResult.conflict_deep}</p>
                {matchResult.ritual && (
                  <div className="card-elevated">
                    <span className="t-label">{en ? "Recommended Shared Rule" : "Quy tắc giữ nhịp chung"}</span>
                    <p className="t-body-strong">{matchResult.ritual}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="blur-gate">
                <strong className="t-h3">
                  {en ? "Hidden Conflict Trigger & Reset Rule" : "Chủ đề dễ gây cãi nhau nhất & Luật hạ nhiệt"}
                </strong>
                <div className="blur-wrap">
                  <div className="blur-txt" aria-hidden="true">
                    <p>Under deadline or money pressure, one partner pushes for instant closure while the other withdraws to process privately.</p>
                    <p>Agreeing on a 15-minute cooldown rule removes 80% of recurring arguments after month six.</p>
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

      {/* Persistent Match History */}
      {(pairsData.matches?.length || 0) > 0 && (
        <div className="card no-print">
          <div className="row-between">
            <h2 className="t-h2">{en ? "Recent Compatibility Reports" : "Lịch sử các lượt ghép Hợp Đôi"}</h2>
            <span className="badge badge-neu num">{pairsData.matches.length}</span>
          </div>
          <div className="grid g2">
            {pairsData.matches.map((pm) => (
              <button
                key={pm.id}
                type="button"
                className="match-history-item"
                aria-selected={activeMatchId === pm.id}
                onClick={() => {
                  setMatchResult(pm.match);
                  setActivePairCode(pm.invite_code);
                  setActiveMatchId(pm.id);
                }}
              >
                <div className="stack-xs grow-min0">
                  <div className="row-wrap">
                    <span className="badge badge-blue mono">{pm.invite_code}</span>
                    <span className="t-xs">{APPS[pm.app_key]?.name || pm.app_key}</span>
                    {pm.is_sample && <span className="badge badge-neu">{en ? "Sample" : "Mẫu"}</span>}
                  </div>
                  <strong className="truncate">
                    {pm.host_name} × {pm.guest_name}
                  </strong>
                </div>
                <strong className="num t-score-md">{pm.match.score}%</strong>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
