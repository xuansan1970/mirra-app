import React, { useMemo, useState } from "react";
import { api } from "../lib/api";
import { APPS, UI } from "../data/appsData";
import { downloadStoryPng } from "../lib/storyExport";
import { fmtUsd, fmtVnd } from "./PaywallSheet";
import {
  AlertIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  KeyIcon,
  SearchIcon,
  ShieldIcon,
  SparkIcon
} from "./Icons";

const APP_FILTERS = ["all", "polarity", "mindmirror", "firstglance", "mindage"];

export function ProfileView({
  lang = "vi",
  dark = false,
  user = null,
  history = [],
  orders = [],
  pricing = {},
  capabilities = {},
  isPro = false,
  onToggleDark,
  onChangeLang,
  onOpenPaywall,
  onOpenAssessment,
  onDeleteHistory,
  onCopySummary,
  copiedId = "",
  onReloadSession,
  onShowToast
}) {
  const t = UI[lang];
  const en = lang === "en";
  const [filterApp, setFilterApp] = useState("all");
  const [search, setSearch] = useState("");
  const [nameInput, setNameInput] = useState(user?.display_name || "");
  const [emailInput, setEmailInput] = useState(user?.email || "");
  const [savingProfile, setSavingProfile] = useState(false);

  const [restoreInput, setRestoreInput] = useState("");
  const [restoring, setRestoring] = useState(false);
  const [restoreErr, setRestoreErr] = useState("");
  const [copiedKey, setCopiedKey] = useState(false);

  const filteredHistory = useMemo(() => {
    const q = search.trim().toLowerCase();
    return history.filter((item) => {
      if (filterApp !== "all" && item.app_key !== filterApp) return false;
      if (!q) return true;
      const appName = (APPS[item.app_key]?.name || item.app_key).toLowerCase();
      const title = (item.result?.title || "").toLowerCase();
      const hero = (item.result?.hero_num || "").toLowerCase();
      return appName.includes(q) || title.includes(q) || hero.includes(q);
    });
  }, [history, filterApp, search]);

  async function handleSaveProfile(e) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await api.patchProfile({
        email: emailInput.trim() || null,
        display_name: nameInput.trim() || null,
        lang
      });
      await onReloadSession?.();
      onShowToast?.(en ? "Profile saved." : "Đã lưu thông tin tài khoản.");
    } catch (err) {
      onShowToast?.(err.message || "Error");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleRestore(e) {
    e.preventDefault();
    if (!restoreInput.trim()) return;
    setRestoreErr("");
    setRestoring(true);
    try {
      const res = await api.restoreProfile(restoreInput.trim());
      await onReloadSession?.();
      setRestoreInput("");
      onShowToast?.(
        en
          ? `Restored access (${res.restored_count} items synced).`
          : `Khôi phục thành công (${res.restored_count} quyền mở khoá được đồng bộ).`
      );
    } catch (err) {
      setRestoreErr(err.message || (en ? "Invalid recovery key." : "Mã khôi phục không hợp lệ."));
    } finally {
      setRestoring(false);
    }
  }

  function copyRecoveryKey() {
    if (!user?.recovery_key) return;
    navigator.clipboard?.writeText(user.recovery_key).catch(() => {});
    setCopiedKey(true);
    onShowToast?.(t.copied);
    setTimeout(() => setCopiedKey(false), 2000);
  }

  return (
    <div className="stack-lg">
      {/* Saved History Vault */}
      <section className="card">
        <div className="row-between">
          <div className="stack-xs">
            <h1 className="t-h1">{t.profileTitle}</h1>
            <span className="t-xs num">
              {en ? `${history.length} saved assessments` : `${history.length} hồ sơ đã lưu`}
            </span>
          </div>
          {isPro ? (
            <span className="badge badge-green">
              <span className="dot" />
              {t.proBadgeFull}
            </span>
          ) : (
            <button
              type="button"
              className="btn btn-sm btn-pri"
              onClick={() => onOpenPaywall("pro_unlimited", "pro_unlimited")}
            >
              <SparkIcon />
              {t.quotaCta}
            </button>
          )}
        </div>

        {/* Search + Filter Controls */}
        {history.length > 0 && (
          <div className="row-between">
            <div className="search-wrap">
              <span className="search-ic">
                <SearchIcon />
              </span>
              <input
                type="search"
                className="input search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
              />
            </div>
            <div className="persona-chips" role="group" aria-label={en ? "Filter by app" : "Lọc theo ứng dụng"}>
              {APP_FILTERS.map((key) => (
                <button
                  key={key}
                  type="button"
                  className="chip-btn"
                  aria-pressed={filterApp === key}
                  onClick={() => setFilterApp(key)}
                >
                  {key === "all" ? t.allApps : APPS[key]?.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {filteredHistory.length === 0 ? (
          <div className="card-soft">
            <p className="t-sm">
              {history.length === 0
                ? t.emptyHistory
                : (en ? "No assessments match your filter." : "Không tìm thấy hồ sơ khớp bộ lọc.")}
            </p>
          </div>
        ) : (
          <div className="grid g2">
            {filteredHistory.map((item) => (
              <article key={item.id} className="card-soft stack-sm">
                <div className="row-between">
                  <span className="badge badge-blue">{APPS[item.app_key]?.name || item.app_key}</span>
                  <div className="row-wrap">
                    <span className={`badge ${item.result.main_unlocked ? "badge-green" : "badge-neu"}`}>
                      {item.result.main_unlocked ? t.fullOpen : "50%"}
                    </span>
                    <span className="t-xs num">{String(item.created_at || "").slice(0, 10)}</span>
                  </div>
                </div>
                <div className="row">
                  <strong className="num t-score-md">{item.result.hero_num}</strong>
                  <strong className="t-h3 grow-min0 truncate">{item.result.title}</strong>
                </div>
                <p className="t-sm">{item.result.half_free}</p>
                <div className="btn-row">
                  <button type="button" className="btn btn-sm btn-pri" onClick={() => onOpenAssessment(item)}>
                    {en ? "Open Report" : "Xem lại"}
                  </button>
                  <button type="button" className="btn btn-sm btn-outline" onClick={() => onCopySummary(item)}>
                    {copiedId === item.id ? <CheckIcon /> : <CopyIcon />}
                    {copiedId === item.id ? t.copied : t.copyShort}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-neu"
                    onClick={() => {
                      downloadStoryPng(item.result, APPS[item.app_key]?.name || "MIRRA", dark, "story");
                      onShowToast?.(en ? "Saved 9:16 Story PNG." : "Đã tải ảnh Story 9:16.");
                    }}
                  >
                    <DownloadIcon />
                    9:16
                  </button>
                  <button type="button" className="btn btn-sm btn-danger" onClick={() => onDeleteHistory(item)}>
                    {t.delete}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Account, Recovery Key & Restore + Settings */}
      <div className="grid g2">
        <div className="card">
          <div className="row">
            <div className="app-tab-ic">
              <KeyIcon />
            </div>
            <div className="stack-xs">
              <h2 className="t-h2">{t.syncTitle}</h2>
              <p className="t-xs">
                {en
                  ? "Save your secret Recovery Key to transfer MIRRA Pro & unlocked reports safely to any device."
                  : "Lưu lại Mã Khôi Phục riêng tư để chuyển gói MIRRA Pro & các báo cáo đã mở sang điện thoại mới an toàn."}
              </p>
            </div>
          </div>

          {user?.recovery_key && (
            <div className="recovery-box">
              <div className="stack-xs">
                <span className="t-xs">{en ? "Your Personal Recovery Key" : "Mã khôi phục của máy này"}</span>
                <strong className="recovery-key">{user.recovery_key}</strong>
              </div>
              <button type="button" className="btn btn-sm btn-sec" onClick={copyRecoveryKey}>
                {copiedKey ? <CheckIcon /> : <CopyIcon />}
                {copiedKey ? t.copied : t.copyShort}
              </button>
            </div>
          )}

          <form className="stack-sm" onSubmit={handleSaveProfile}>
            <div className="stack-xs">
              <label htmlFor="prof-name" className="t-label">{t.namePlaceholder}</label>
              <input
                id="prof-name"
                className="input"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={t.namePlaceholder}
              />
            </div>
            <div className="stack-xs">
              <label htmlFor="prof-email" className="t-label">Email</label>
              <input
                id="prof-email"
                className="input"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={t.syncPlaceholder}
              />
            </div>
            <button type="submit" className="btn btn-md btn-dark" disabled={savingProfile}>
              {savingProfile ? (en ? "Saving..." : "Đang lưu...") : t.saveProfile}
            </button>
          </form>

          <form className="card-soft stack-sm" onSubmit={handleRestore}>
            <div className="row">
              <ShieldIcon />
              <strong className="t-sm" style={{ color: "var(--i-label)" }}>{t.restoreTitle}</strong>
            </div>
            <div className="row">
              <input
                className="input input-code grow-min0"
                value={restoreInput}
                onChange={(e) => setRestoreInput(e.target.value.toUpperCase())}
                placeholder={t.restorePlaceholder}
                aria-label={t.restoreTitle}
              />
              <button type="submit" className="btn btn-md btn-pri" disabled={restoring || !restoreInput.trim()}>
                {restoring ? "..." : t.restoreBtn}
              </button>
            </div>
            {restoreErr && (
              <div className="error-box" role="alert">
                <AlertIcon />
                <span>{restoreErr}</span>
              </div>
            )}
          </form>
        </div>

        <div className="stack-md align-start">
          {/* Preferences & Engine Status */}
          <div className="ios-list">
            <div className="ios-row">
              <div className="stack-xs">
                <strong className="t-sm" style={{ color: "var(--i-label)" }}>{t.darkMode}</strong>
                <span className="t-xs">#0F1422 Deep Navy</span>
              </div>
              <button
                type="button"
                className="tg"
                role="switch"
                aria-checked={dark}
                aria-label={t.darkMode}
                onClick={onToggleDark}
              />
            </div>
            <div className="ios-row">
              <strong className="t-sm" style={{ color: "var(--i-label)" }}>{t.language}</strong>
              <div className="seg" role="tablist">
                <button type="button" className="seg-btn" role="tab" aria-selected={lang === "vi"} onClick={() => onChangeLang("vi")}>
                  VI
                </button>
                <button type="button" className="seg-btn" role="tab" aria-selected={lang === "en"} onClick={() => onChangeLang("en")}>
                  EN
                </button>
              </div>
            </div>
            <div className="ios-row">
              <span className="t-sm">AI Engine</span>
              <span className={`badge ${capabilities.ai_mode === "gemini_live" ? "badge-green" : "badge-blue"}`}>
                <span className="dot" />
                {capabilities.ai_mode === "gemini_live" ? `Gemini (${capabilities.ai_model})` : `MIRRA ${capabilities.ai_model || "Core"}`}
              </span>
            </div>
            <div className="ios-row">
              <span className="t-sm">{en ? "Payments" : "Cổng thanh toán"}</span>
              <span className={`badge ${capabilities.stripe_live || capabilities.payos_live ? "badge-green" : "badge-orange"}`}>
                <span className="dot" />
                {capabilities.stripe_live || capabilities.payos_live ? "Live Gateway" : "Sandbox Ready"}
              </span>
            </div>
          </div>

          {/* Orders & Receipts */}
          <div className="card">
            <div className="row-between">
              <h2 className="t-h3">{t.receiptsTitle}</h2>
              <span className="badge badge-neu num">{orders.length}</span>
            </div>
            {orders.length === 0 ? (
              <p className="t-xs">
                {en ? "No orders yet. Unlocked reports & Pro passes appear here." : "Chưa có giao dịch nào. Các gói mở khoá sẽ được lưu biên lai tại đây."}
              </p>
            ) : (
              <div className="stack-xs">
                {orders.slice(0, 6).map((ord) => (
                  <div key={ord.id} className="card-soft">
                    <div className="row-between">
                      <strong className="t-sm truncate" style={{ color: "var(--i-label)" }}>
                        {pricing[ord.product_key]?.[en ? "label_en" : "label_vi"] || ord.product_key}
                      </strong>
                      <span className={`badge ${ord.status === "paid" ? "badge-green" : "badge-orange"}`}>
                        {ord.status === "paid" ? (en ? "Paid" : "Đã thanh toán") : (en ? "Pending" : "Chờ xử lý")}
                      </span>
                    </div>
                    <div className="row-between">
                      <span className="t-xs mono">
                        {ord.gateway.toUpperCase()} · {ord.mode || "sandbox"} · {String(ord.created_at || "").slice(0, 16)}
                      </span>
                      <strong className="num t-sm">
                        {ord.currency === "VND" ? fmtVnd(ord.amount_int) : fmtUsd(ord.amount_int)}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
