import React, { useEffect, useMemo, useState } from "react";
import { api, getTransportMode } from "../lib/api";
import { APPS, UI } from "../data/appsData";
import { copyText, downloadJsonFile } from "../lib/clipboard";
import { downloadStoryPng } from "../lib/storyExport";
import { fmtUsd, fmtVnd } from "./PaywallSheet";
import { GlassSwitch, GlassTabs } from "./GlassPrimitives";
import { GlassCard } from "@/components/liquid-glass";
import { AmbientAurora } from "./LiquidBackdrop";
import { DeltaComparePanel } from "./Visuals";
import {
  AlertIcon,
  CheckIcon,
  CompareIcon,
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
  onResetDevice,
  onShowToast
}) {
  const t = UI[lang];
  const en = lang === "en";
  const [filterApp, setFilterApp] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [search, setSearch] = useState("");
  const [nameInput, setNameInput] = useState(user?.display_name || "");
  const [emailInput, setEmailInput] = useState(user?.email || "");
  const [savingProfile, setSavingProfile] = useState(false);

  // Sync form inputs cleanly whenever user session loads or restores
  useEffect(() => {
    setNameInput(user?.display_name || "");
    setEmailInput(user?.email || "");
  }, [user?.id, user?.display_name, user?.email]);

  // Side-by-side comparison mode
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [comparison, setComparison] = useState(null);
  const [compareErr, setCompareErr] = useState("");

  const [restoreInput, setRestoreInput] = useState("");
  const [restoring, setRestoring] = useState(false);
  const [restoreErr, setRestoreErr] = useState("");
  const [copiedKey, setCopiedKey] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredHistory = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = history.filter((item) => {
      if (filterApp !== "all" && item.app_key !== filterApp) return false;
      if (!q) return true;
      const appName = (APPS[item.app_key]?.name || item.app_key).toLowerCase();
      const title = (item.result?.title || "").toLowerCase();
      const hero = (item.result?.hero_num || "").toLowerCase();
      const note = (item.note || "").toLowerCase();
      return appName.includes(q) || title.includes(q) || hero.includes(q) || note.includes(q);
    });
    if (sortBy === "score") {
      return [...list].sort((a, b) => Number(b.result?.metrics?.score || 0) - Number(a.result?.metrics?.score || 0));
    }
    return list;
  }, [history, filterApp, search, sortBy]);

  async function toggleComparePick(item) {
    setCompareErr("");
    if (compareIds.includes(item.id)) {
      setCompareIds((prev) => prev.filter((id) => id !== item.id));
      setComparison(null);
      return;
    }
    if (compareIds.length === 1) {
      const first = history.find((h) => h.id === compareIds[0]);
      if (first && first.app_key !== item.app_key) {
        setCompareErr(
          en
            ? `Pick another ${APPS[first.app_key]?.name} assessment to compare side-by-side.`
            : `Hãy chọn thêm 1 hồ sơ ${APPS[first.app_key]?.name} khác để so sánh cùng ứng dụng.`
        );
        return;
      }
      const next = [compareIds[0], item.id];
      setCompareIds(next);
      try {
        const res = await api.compareAssessments(next[0], next[1], lang);
        setComparison(res.comparison);
      } catch (e) {
        setCompareErr(e.message || "Error");
      }
      return;
    }
    setCompareIds([item.id]);
    setComparison(null);
  }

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
          ? `Restored access and history (${res.restored_count} items synced).`
          : `Khôi phục thành công (${res.restored_count} mục đã đồng bộ sang máy này).`
      );
    } catch (err) {
      setRestoreErr(err.message || (en ? "Invalid recovery key." : "Mã khôi phục không hợp lệ."));
    } finally {
      setRestoring(false);
    }
  }

  async function copyRecoveryKey() {
    if (!user?.recovery_key) return;
    await copyText(user.recovery_key);
    setCopiedKey(true);
    onShowToast?.(t.copied);
    setTimeout(() => setCopiedKey(false), 2000);
  }

  async function handleExportJson() {
    setExporting(true);
    try {
      const bundle = await api.exportData(lang);
      const stamp = new Date().toISOString().slice(0, 10);
      downloadJsonFile(bundle, `mirra-backup-${stamp}.json`);
      onShowToast?.(en ? "Exported JSON backup." : "Đã tải file sao lưu JSON.");
    } catch (e) {
      onShowToast?.(e.message || "Error");
    } finally {
      setExporting(false);
    }
  }

  const orderTitle = (ord) => {
    if (en && ord.label_en) return ord.label_en;
    if (!en && ord.label_vi) return ord.label_vi;
    const spec = pricing[ord.product_key];
    if (spec) return en ? spec.label_en : spec.label_vi;
    return ord.product_key;
  };

  const transport = getTransportMode();
  const proSpec = pricing.pro_unlimited || { vnd: 119000, usd_cents: 499 };
  const proPriceText = en ? fmtUsd(proSpec.usd_cents) : fmtVnd(proSpec.vnd);
  const quotaCtaLabel = typeof t.quotaCta === "function" ? t.quotaCta(proPriceText) : t.quotaCta;

  return (
    <div className="stack-lg">
      {/* SPATIAL EDITORIAL ARCHIVE BANNER */}
      <section className="result-stage !p-6 sm:!p-8">
        <AmbientAurora variant="dna" artOverride="./art/archetype-gallery.webp" dark={dark} watermark={String(history.length).padStart(2, "0")} />
        <GlassCard live blur={3} className="relative z-10 w-full min-w-0 max-w-full p-5 sm:p-6 grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-num text-xs font-semibold uppercase tracking-wider opacity-70">
              {en ? "MIRRA VAULT · ARCHIVE & RECOVERY" : "KHO LƯU TRỮ & ĐỒNG BỘ MIRRA"}
            </span>
            <span className="font-mono-num text-xs font-semibold text-[#0088FF]">
              {isPro ? "MIRRA Pro" : (en ? `${history.length} profiles saved` : `${history.length} hồ sơ đã lưu`)}
            </span>
          </div>
          <h1 className="text-[24px] sm:text-[28px] leading-tight font-bold tracking-tight">{t.profileTitle}</h1>
          <p className="text-sm opacity-80">
            {en
              ? "Compare runs side-by-side, export JSON archives, or sync your access key across devices."
              : "So sánh 2 lần đo theo thời gian, xuất dữ liệu JSON hoặc khôi phục mã truy cập sang máy khác."}
          </p>
        </GlassCard>
      </section>

      {/* SAVED HISTORY VAULT */}
      <section className="card rail-frame">
        <span className="rivet rivet-tl" aria-hidden="true" />
        <span className="rivet rivet-tr" aria-hidden="true" />
        <span className="rivet rivet-bl" aria-hidden="true" />
        <span className="rivet rivet-br" aria-hidden="true" />
        <div className="row-between">
          <div className="stack-xs">
            <h2 className="t-h2">{en ? "Saved Assessments" : "Danh sách lần đo"}</h2>
            <span className="t-xs num">
              {en ? `${history.length} saved assessments` : `${history.length} hồ sơ đã lưu`}
            </span>
          </div>
          <div className="btn-row">
            {history.length >= 2 && (
              <button
                type="button"
                className={`btn btn-sm ${compareMode ? "btn-pri" : "btn-outline"}`}
                onClick={() => {
                  setCompareMode((v) => !v);
                  setCompareIds([]);
                  setComparison(null);
                  setCompareErr("");
                }}
              >
                <CompareIcon />
                {compareMode ? t.compareDone : t.compareBtn}
              </button>
            )}
            <button type="button" className="btn btn-sm btn-neu" onClick={handleExportJson} disabled={exporting}>
              <DownloadIcon />
              {t.exportJson}
            </button>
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
                {quotaCtaLabel}
              </button>
            )}
          </div>
        </div>

        {compareMode && (
          <div className="card-soft">
            <span className="t-sm ink-strong">
              {en
                ? `Select 2 assessments of the same app to compare (${compareIds.length}/2 selected).`
                : `Chọn 2 lần đo thuộc cùng 1 ứng dụng để đối chiếu thay đổi (${compareIds.length}/2 đã chọn).`}
            </span>
          </div>
        )}

        {compareErr && (
          <div className="error-box" role="alert">
            <AlertIcon />
            <span>{compareErr}</span>
          </div>
        )}

        <DeltaComparePanel
          comparison={comparison}
          lang={lang}
          onClose={() => {
            setComparison(null);
            setCompareIds([]);
          }}
        />

        {/* Search + Filter + Sort Controls */}
        {history.length > 0 && (
          <div className="stack-sm">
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
              <GlassTabs
                key={`sort-${dark ? "d" : "l"}`}
                value={sortBy}
                onChange={setSortBy}
                size="sm"
                ariaLabel={en ? "Sort order" : "Sắp xếp"}
                options={[
                  { value: "newest", label: t.sortNewest },
                  { value: "score", label: t.sortScore }
                ]}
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
            {filteredHistory.map((item) => {
              const picked = compareIds.includes(item.id);
              const tone = APPS[item.app_key]?.tone || "cobalt";
              return (
                <article
                  key={item.id}
                  className={`card-soft stack-sm tone-${tone} ${picked ? "history-card-selected" : ""}`}
                >
                  <div className="row-between">
                    <span className="badge badge-lens">{APPS[item.app_key]?.name || item.app_key}</span>
                    <div className="row-wrap">
                      <span className={`badge ${item.result.main_unlocked ? "badge-green" : "badge-neu"}`}>
                        {item.result.main_unlocked ? t.fullOpen : "50%"}
                      </span>
                      <span className="t-xs num">{String(item.created_at || "").slice(0, 10)}</span>
                    </div>
                  </div>
                  <div className="row">
                    <strong className="num t-score-md ink-lens">{item.result.hero_num}</strong>
                    <strong className="t-h3 grow-min0 truncate">{item.result.title}</strong>
                  </div>
                  <p className="t-sm">{item.result.half_free}</p>
                  {item.note && (
                    <p className="archive-note">
                      <strong>{en ? "Note: " : "Ghi chú: "}</strong>
                      {item.note}
                    </p>
                  )}
                  <div className="btn-row">
                    {compareMode ? (
                      <button
                        type="button"
                        className={`btn btn-sm ${picked ? "btn-pri" : "btn-outline"}`}
                        onClick={() => toggleComparePick(item)}
                      >
                        <CompareIcon />
                        {picked ? (en ? "Selected" : "Đã chọn") : (en ? "Select to Compare" : "Chọn so sánh")}
                      </button>
                    ) : (
                      <>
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
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ACCOUNT, RECOVERY KEY & SETTINGS */}
      <div className="grid g2">
        <div className="card">
          <div className="row">
            <div className="ic-box">
              <KeyIcon />
            </div>
            <div className="stack-xs">
              <h2 className="t-h2">{t.syncTitle}</h2>
              <p className="t-xs">
                {en
                  ? "Save your secret Recovery Key to transfer MIRRA Pro, unlocked reports, and saved history to another device."
                  : "Lưu Mã Khôi Phục riêng tư để chuyển gói MIRRA Pro, báo cáo đã mở và toàn bộ lịch sử sang điện thoại mới."}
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
              <strong className="t-sm ink-strong">{t.restoreTitle}</strong>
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
          <div className="ios-list">
            <div className="ios-row">
              <div className="stack-xs">
                <strong className="t-sm ink-strong">{t.darkMode}</strong>
                <span className="t-xs">{dark ? "Deep Navy #0B101D" : "Alabaster #FAFAFC"}</span>
              </div>
              <GlassSwitch checked={dark} onChange={onToggleDark} ariaLabel={t.darkMode} dark={dark} />
            </div>
            <div className="ios-row">
              <strong className="t-sm ink-strong">{t.language}</strong>
              <GlassTabs
                key={`prof-lang-${dark ? "d" : "l"}`}
                value={lang}
                onChange={onChangeLang}
                size="sm"
                ariaLabel={t.language}
                options={[
                  { value: "vi", label: "VI" },
                  { value: "en", label: "EN" }
                ]}
              />
            </div>
            <div className="ios-row">
              <span className="t-sm">{en ? "System Mode" : "Chế độ vận hành"}</span>
              <span className={`badge ${transport === "server" ? "badge-green" : "badge-blue"}`}>
                <span className="dot" />
                {transport === "server" ? `Server API v${capabilities.version || "3.0.0"}` : "Dual-Mode Edge (Offline Ready)"}
              </span>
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
            {onResetDevice && (
              <div className="ios-row">
                <div className="stack-xs">
                  <strong className="t-sm ink-strong">{en ? "New Device Session" : "Phiên làm việc mới"}</strong>
                  <span className="t-xs">{en ? "Save your Recovery Key before resetting" : "Nhớ lưu Mã khôi phục nếu đã mua Pro"}</span>
                </div>
                {!confirmReset ? (
                  <button type="button" className="btn btn-sm btn-outline" onClick={() => setConfirmReset(true)}>
                    {en ? "Reset" : "Đặt lại"}
                  </button>
                ) : (
                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        setConfirmReset(false);
                        onResetDevice();
                      }}
                    >
                      {en ? "Confirm" : "Xác nhận"}
                    </button>
                    <button type="button" className="btn btn-sm btn-neu" onClick={() => setConfirmReset(false)}>
                      {en ? "Cancel" : "Huỷ"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Orders & Human-Readable Receipts */}
          <div className="card">
            <div className="row-between">
              <h2 className="t-h3">{t.receiptsTitle}</h2>
              <span className="badge badge-neu num">{orders.length}</span>
            </div>
            {orders.length === 0 ? (
              <p className="t-xs">
                {en ? "No orders yet. Unlocked reports and Pro passes appear here." : "Chưa có giao dịch nào. Các gói mở khoá sẽ lưu biên lai tại đây."}
              </p>
            ) : (
              <div className="stack-xs">
                {orders.slice(0, 6).map((ord) => (
                  <div key={ord.id} className="card-soft">
                    <div className="row-between">
                      <strong className="t-sm truncate ink-strong">{orderTitle(ord)}</strong>
                      <span className={`badge ${ord.status === "paid" ? "badge-green" : "badge-orange"}`}>
                        {ord.status === "paid" ? (en ? "Paid" : "Đã thanh toán") : (en ? "Pending" : "Chờ xử lý")}
                      </span>
                    </div>
                    <div className="row-between">
                      <span className="t-xs mono">
                        {ord.gateway.toUpperCase()} ({ord.mode || "sandbox"}) — {String(ord.created_at || "").slice(0, 16)}
                      </span>
                      <strong className="num t-sm ink-strong">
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
