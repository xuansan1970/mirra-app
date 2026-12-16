import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "./lib/api";
import { APPS, UI } from "./data/appsData";
import { analyzeElementPixels, downloadStoryPng } from "./lib/storyExport";
import {
  AlertIcon,
  AppGlyph,
  BrandIcon,
  CameraIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  ExploreIcon,
  LockIcon,
  MatchIcon,
  MoonIcon,
  ProfileIcon,
  ShareIcon,
  SparkIcon,
  SunIcon,
  UploadIcon
} from "./components/Icons";
import { BellCurveChart, BentoGrid, MindAgeBars, QuadrantChart } from "./components/Visuals";
import { PaywallSheet } from "./components/PaywallSheet";
import { PairView } from "./components/PairView";

const APP_ORDER = ["polarity", "mindmirror", "firstglance", "mindage"];

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("mirra_lang") || "vi");
  const [dark, setDark] = useState(() => localStorage.getItem("mirra_dark") === "1");
  const [tab, setTab] = useState("explore");
  const [activeApp, setActiveApp] = useState("polarity");

  // Server session state
  const [user, setUser] = useState(null);
  const [pricing, setPricing] = useState({});
  const [capabilities, setCapabilities] = useState({});
  const [history, setHistory] = useState([]);
  const [bootError, setBootError] = useState("");

  // Explore interactive flow
  const [phase, setPhase] = useState("intro"); // intro | quiz | loading | result | quota
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [realAge, setRealAge] = useState(26);
  const [timerMs, setTimerMs] = useState(0);
  const qStartRef = useRef(Date.now());
  const timingsRef = useRef([]);
  const queuedPayloadRef = useRef(null);

  // FirstGlance camera & preview
  const [photoPreview, setPhotoPreview] = useState("");
  const [enhanceBoost, setEnhanceBoost] = useState(0);
  const [camActive, setCamActive] = useState(false);
  const [camError, setCamError] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  // Active result & result micro-interactions
  const [assessment, setAssessment] = useState(null);
  const [stressed, setStressed] = useState(false);
  const [selectedGenius, setSelectedGenius] = useState("");
  const [copiedId, setCopiedId] = useState("");

  // Paywall sheet
  const [paywall, setPaywall] = useState({ open: false, productKey: "polarity_main", scopeKey: "polarity_main" });

  // Pair state
  const [initialPairCode, setInitialPairCode] = useState("");
  const [initialPairToken, setInitialPairToken] = useState("");
  const [pairPendingId, setPairPendingId] = useState("");
  const [pairRefresh, setPairRefresh] = useState(0);

  // Profile form
  const [emailInput, setEmailInput] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // Toast with optional Undo
  const [toast, setToast] = useState(null);
  const undoTimerRef = useRef(null);

  const t = UI[lang];
  const en = lang === "en";
  const appDef = APPS[activeApp];
  const appCopy = appDef[lang];

  const showToast = useCallback((msg, undoFn = null) => {
    setToast({ msg, undoFn });
    clearTimeout(undoTimerRef.current);
    undoTimerRef.current = setTimeout(() => setToast(null), undoFn ? 5000 : 2400);
  }, []);

  // Theme & lang persistence
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("mirra_dark", dark ? "1" : "0");
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("mirra_lang", lang);
  }, [lang]);

  // Load session + read ?pair=CODE URL parameter
  const loadSession = useCallback(async () => {
    try {
      const data = await api.getSession();
      setUser(data.user);
      setPricing(data.pricing || {});
      setCapabilities(data.capabilities || {});
      setHistory(data.history || []);
      setEmailInput(data.user?.email || "");
      setNameInput(data.user?.display_name || "");
      setBootError("");
    } catch (e) {
      setBootError(e.message || "Could not reach MIRRA server.");
    }
  }, []);

  useEffect(() => {
    loadSession();
    const params = new URLSearchParams(window.location.search);
    const pairParam = params.get("pair");
    const tokenParam = params.get("d");
    if (pairParam) {
      setInitialPairCode(pairParam.toUpperCase());
      if (tokenParam) setInitialPairToken(tokenParam);
      setTab("match");
    }
  }, [loadSession]);

  // Stop camera cleanly on unmount or tab switch
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCamActive(false);
  }, []);

  useEffect(() => stopCamera, [stopCamera]);

  // Live stopwatch for MindMirror quiz
  useEffect(() => {
    if (phase !== "quiz" || activeApp !== "mindmirror") return;
    const id = setInterval(() => {
      setTimerMs(Date.now() - qStartRef.current);
    }, 100);
    return () => clearInterval(id);
  }, [phase, activeApp, qIdx]);

  // Submit assessment to server
  const submitAssessment = useCallback(async (payload) => {
    queuedPayloadRef.current = payload;
    setPhase("loading");
    try {
      const resp = await api.assess(payload);
      if (resp.status === 402) {
        setPhase("quota");
        return;
      }
      const { user: freshUser, assessment: asm } = resp.data;
      setUser(freshUser);
      setAssessment(asm);
      setHistory((prev) => [asm, ...prev.filter((x) => x.id !== asm.id)]);
      setStressed(false);
      setEnhanceBoost(0);
      setSelectedGenius(asm.result?.metrics?.top_genius || "");
      queuedPayloadRef.current = null;
      setPhase("result");
    } catch (err) {
      setPhase("intro");
      showToast(err.message || (en ? "Server error. Please try again." : "Lỗi kết nối máy chủ. Thử lại nhé."));
    }
  }, [en, showToast]);

  // Quiz answer handler
  const handlePickOption = useCallback((opt) => {
    const elapsed = Math.max(400, Date.now() - qStartRef.current);
    const nextTimings = [...timingsRef.current, elapsed];
    timingsRef.current = nextTimings;

    const nextAnswers = [...answers, opt];
    const qs = APPS[activeApp][lang].qs;
    if (qIdx + 1 < qs.length) {
      setAnswers(nextAnswers);
      setQIdx(qIdx + 1);
      qStartRef.current = Date.now();
      setTimerMs(0);
    } else {
      const avgMs = Math.round(nextTimings.reduce((a, b) => a + b, 0) / nextTimings.length);
      submitAssessment({
        app_key: activeApp,
        lang,
        answers: nextAnswers,
        avg_ms: activeApp === "mindmirror" ? avgMs : null,
        real_age: activeApp === "mindage" ? realAge : null
      });
    }
  }, [answers, activeApp, lang, qIdx, realAge, submitAssessment]);

  // Keyboard shortcuts 1-3 during quiz
  useEffect(() => {
    if (tab !== "explore" || phase !== "quiz") return;
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      const idx = ["1", "2", "3"].indexOf(e.key);
      if (idx >= 0) {
        const opt = APPS[activeApp][lang].qs[qIdx]?.opts[idx];
        if (opt) handlePickOption(opt);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab, phase, activeApp, lang, qIdx, handlePickOption]);

  function selectApp(key) {
    stopCamera();
    setActiveApp(key);
    setPhase("intro");
    setQIdx(0);
    setAnswers([]);
    setAssessment(null);
    setCamError("");
    setPhotoPreview("");
  }

  function startQuiz() {
    setQIdx(0);
    setAnswers([]);
    timingsRef.current = [];
    qStartRef.current = Date.now();
    setTimerMs(0);
    setPhase("quiz");
  }

  // FirstGlance upload / camera / sample
  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const { previewDataUrl, metrics } = analyzeElementPixels(img, file.name.slice(0, 18));
        setPhotoPreview(previewDataUrl);
        submitAssessment({
          app_key: "firstglance",
          lang,
          photo_metrics: metrics,
          photo_base64: previewDataUrl
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  async function startCamera() {
    setCamError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamError(en ? "Camera unavailable in this browser. Upload a portrait instead." : "Trình duyệt chưa cấp quyền Camera. Hãy chọn ảnh từ máy hoặc ảnh mẫu.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 640 } } });
      streamRef.current = stream;
      setCamActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      setCamError(en ? "Camera permission denied. Upload a photo or try a sample preset below." : "Chưa được cấp quyền Camera. Hãy chọn ảnh từ máy hoặc bấm 1 bối cảnh mẫu.");
    }
  }

  function captureCamera() {
    if (!videoRef.current) return;
    const { previewDataUrl, metrics } = analyzeElementPixels(videoRef.current, en ? "Live Camera" : "Camera trực tiếp");
    stopCamera();
    setPhotoPreview(previewDataUrl);
    submitAssessment({
      app_key: "firstglance",
      lang,
      photo_metrics: metrics,
      photo_base64: previewDataUrl
    });
  }

  function runSamplePhoto(sample) {
    stopCamera();
    setPhotoPreview("");
    submitAssessment({
      app_key: "firstglance",
      lang,
      photo_metrics: {
        light: sample.light,
        contrast: sample.contrast,
        warmth: sample.warmth,
        symmetry: sample.symmetry,
        source: sample.name
      }
    });
  }

  // Open Paywall
  function openPaywall(productKey, scopeKey) {
    setPaywall({ open: true, productKey, scopeKey });
  }

  // Handle server unlock completion
  async function handleOrderUnlocked(res, scopeKey) {
    if (res.user) setUser(res.user);
    if (res.history) setHistory(res.history);

    showToast(en ? "Unlocked! Full content is now open." : "Mở khoá thành công! Toàn bộ phân tích đã sẵn sàng.");

    // If user unlocked MIRRA Pro while blocked at Quota Wall, auto-run their saved answers!
    if (phase === "quota" && queuedPayloadRef.current && scopeKey === "pro_unlimited") {
      submitAssessment(queuedPayloadRef.current);
      return;
    }

    // Refresh active assessment from server so server-unmasked text appears immediately
    if (assessment?.id) {
      try {
        const fresh = await api.getAssessment(assessment.id);
        setAssessment(fresh.assessment);
      } catch {
        // Fallback: already updated in history
      }
    }

    if (tab === "match") {
      setPairRefresh((n) => n + 1);
    }
  }

  function copySummary(asm) {
    const r = asm.result;
    const text = `MIRRA · ${APPS[asm.app_key]?.name || asm.app_key}\n${r.hero_num} (${r.hero_sub})\n${r.title}\n${r.half_free}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(asm.id);
    showToast(t.copied);
    setTimeout(() => setCopiedId(""), 2000);
  }

  function openSavedAssessment(asm) {
    setActiveApp(asm.app_key);
    setAssessment(asm);
    setStressed(false);
    setEnhanceBoost(0);
    setSelectedGenius(asm.result?.metrics?.top_genius || "");
    setPhase("result");
    setTab("explore");
  }

  // Soft delete with 5s Undo Toast
  function handleDeleteHistory(asm) {
    setHistory((prev) => prev.filter((item) => item.id !== asm.id));
    let cancelled = false;
    const commitTimer = setTimeout(() => {
      if (!cancelled) {
        api.deleteAssessment(asm.id).catch(() => {});
      }
    }, 5000);
    showToast(en ? "Removed from history." : "Đã xoá hồ sơ khỏi lịch sử.", () => {
      cancelled = true;
      clearTimeout(commitTimer);
      setHistory((prev) => [asm, ...prev]);
      setToast(null);
    });
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await api.patchProfile({
        email: emailInput.trim() || null,
        display_name: nameInput.trim() || null,
        lang
      });
      setUser(res.user);
      await loadSession();
      showToast(en ? "Profile synced & purchases restored." : "Đã lưu hồ sơ & khôi phục các gói đã mua.");
    } catch (err) {
      showToast(err.message || "Error");
    } finally {
      setSavingProfile(false);
    }
  }

  const freeQuota = user?.free_quota ?? capabilities.free_quota ?? 2;
  const usedRuns = user?.used_runs ?? 0;
  const remRuns = Math.max(0, freeQuota - usedRuns);
  const isPro = Boolean(user?.pro_unlimited);

  return (
    <>
      {/* TOP BAR */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand">
            <div className="brand-ic"><BrandIcon /></div>
            <div style={{ minWidth: 0 }}>
              <div className="brand-name">MIRRA</div>
              <div className="brand-sub">{t.brandSub}</div>
            </div>
          </div>

          <div className="seg desktop-nav-seg" role="tablist" aria-label="Main navigation">
            <button type="button" className="seg-btn" role="tab" aria-selected={tab === "explore"} onClick={() => setTab("explore")}>
              {t.navExplore}
            </button>
            <button type="button" className="seg-btn" role="tab" aria-selected={tab === "match"} onClick={() => setTab("match")}>
              {t.navMatch}
            </button>
            <button type="button" className="seg-btn" role="tab" aria-selected={tab === "profile"} onClick={() => setTab("profile")}>
              {t.navProfile} {history.length > 0 ? `(${history.length})` : ""}
            </button>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="pill-btn"
              onClick={() => setLang((l) => (l === "vi" ? "en" : "vi"))}
              aria-label="Toggle language"
            >
              {lang === "vi" ? "VI · Global EN" : "EN · Tiếng Việt"}
            </button>
            <button
              type="button"
              className="cbtn"
              onClick={() => setDark((d) => !d)}
              aria-label={t.darkMode}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="main">
        {bootError && (
          <div className="error-box">
            <AlertIcon />
            <div style={{ display: "grid", gap: 6 }}>
              <strong>{bootError}</strong>
              <button type="button" className="btn btn-sm btn-neu" style={{ width: "fit-content" }} onClick={loadSession}>
                {en ? "Retry connection" : "Kết nối lại"}
              </button>
            </div>
          </div>
        )}

        {/* TAB 1: EXPLORE */}
        {tab === "explore" && (
          <>
            {/* 4 APP SELECTOR */}
            <section className="app-strip" aria-label="MIRRA Experiences">
              {APP_ORDER.map((key) => {
                const item = APPS[key];
                const tagMap = { polarity: t.tagPolarity, mindmirror: t.tagMirror, firstglance: t.tagGlance, mindage: t.tagAge };
                return (
                  <button
                    key={key}
                    type="button"
                    className="app-tab"
                    aria-selected={activeApp === key}
                    onClick={() => selectApp(key)}
                  >
                    <div className="app-tab-ic"><AppGlyph appKey={key} /></div>
                    <div style={{ minWidth: 0 }}>
                      <div className="app-tab-name">{item.name}</div>
                      <div className="app-tab-tag">{tagMap[key]}</div>
                    </div>
                  </button>
                );
              })}
            </section>

            {/* MAIN STAGE */}
            <section className="stage">
              <div className="stage-head">
                <span className="badge badge-blue">
                  <span className="dot" />
                  {appDef.name}
                </span>

                <div className="quota-cluster">
                  {isPro ? (
                    <span className="badge badge-green">
                      <span className="dot" />
                      {t.proBadge}
                    </span>
                  ) : (
                    <>
                      <span className="quota-dots" aria-hidden="true">
                        {Array.from({ length: freeQuota }).map((_, idx) => (
                          <span key={idx} className={`qdot ${idx < usedRuns ? "used" : ""}`} />
                        ))}
                      </span>
                      <span className={`badge ${remRuns > 0 ? "badge-green" : "badge-orange"}`}>
                        {remRuns > 0 ? t.freeTriesLeft(remRuns, freeQuota) : t.outOfTries}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm btn-sec"
                        onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                      >
                        <SparkIcon />
                        Pro
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="stage-body">
                {/* PHASE: INTRO */}
                {phase === "intro" && (
                  <div className="hero-split">
                    <div style={{ display: "grid", gap: 16 }}>
                      <h1 className="hero-h1">
                        {appCopy.titlePre}
                        <span className="serif-em">{appCopy.em1}</span>
                        {appCopy.titleMid}
                        {appCopy.em2 && <span className="serif-em">{appCopy.em2}</span>}
                        {appCopy.titlePost}
                      </h1>
                      <p className="hero-sub">{appCopy.sub}</p>

                      <div className="lock-hook">
                        <div className="lock-hook-ic"><LockIcon /></div>
                        <p style={{ fontSize: 13, lineHeight: "19px", color: "var(--i-label2)" }}>{appCopy.hook}</p>
                      </div>

                      {activeApp === "mindage" && (
                        <div className="card-soft">
                          <div className="sl-row">
                            <div className="sl-hd">
                              <span>{appCopy.ageLbl}</span>
                              <strong className="num">{realAge}</strong>
                            </div>
                            <input
                              type="range"
                              min="16"
                              max="72"
                              value={realAge}
                              onChange={(e) => setRealAge(Number(e.target.value))}
                            />
                          </div>
                        </div>
                      )}

                      {activeApp !== "firstglance" ? (
                        <div className="btn-row">
                          <button type="button" className="btn btn-lg btn-pri" onClick={startQuiz}>
                            {appCopy.cta}
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: "grid", gap: 12 }}>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={handleFileChange}
                          />
                          <div className="btn-row">
                            <button type="button" className="btn btn-lg btn-pri" onClick={() => fileInputRef.current?.click()}>
                              <UploadIcon />
                              {appCopy.upBtn}
                            </button>
                            {!camActive ? (
                              <button type="button" className="btn btn-lg btn-sec" onClick={startCamera}>
                                <CameraIcon />
                                {appCopy.camBtn}
                              </button>
                            ) : (
                              <button type="button" className="btn btn-lg btn-dark" onClick={captureCamera}>
                                <CameraIcon />
                                {appCopy.captureBtn}
                              </button>
                            )}
                          </div>
                          {camError && (
                            <div className="error-box">
                              <AlertIcon />
                              <span>{camError}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right visual preview card on Intro */}
                    <div className="mini-tool">
                      {activeApp === "polarity" && (
                        <>
                          <span className="badge badge-neu">{en ? "Live 4-Quadrant Preview" : "Mô phỏng bản đồ 4 vùng"}</span>
                          <QuadrantChart mp={68} ap={74} stressed={false} lang={lang} />
                        </>
                      )}
                      {activeApp === "mindmirror" && (
                        <>
                          <span className="badge badge-neu">{en ? "Genius Bell Curve" : "Đường cong phân phối Thiên tài"}</span>
                          <BellCurveChart score={86} label={en ? "You · Top 14%" : "Bạn · Top 14%"} lang={lang} />
                        </>
                      )}
                      {activeApp === "firstglance" && (
                        <div style={{ display: "grid", gap: 12 }}>
                          <div className="scan-box">
                            <div className="brackets">
                              <span className="tl" /><span className="tr" /><span className="bl" /><span className="br" />
                            </div>
                            {camActive ? (
                              <video ref={videoRef} playsInline muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            ) : (
                              <div style={{ color: "var(--accent)", width: 44, height: 44 }}>
                                <AppGlyph appKey="firstglance" />
                              </div>
                            )}
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 600, color: "var(--i-label2)", textAlign: "center" }}>
                            {en ? "Or test instantly with 1 lighting preset:" : "Hoặc bấm đo ngay với 1 bối cảnh mẫu:"}
                          </span>
                          <div style={{ display: "grid", gap: 8 }}>
                            {appCopy.samples.map((s) => (
                              <button key={s.id} type="button" className="q-opt" style={{ minHeight: 46, padding: "10px 14px", fontSize: 13 }} onClick={() => runSamplePhoto(s)}>
                                <span>{s.name}</span>
                                <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: 12 }}>0.3s</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      {activeApp === "mindage" && (
                        <>
                          <span className="badge badge-neu">{en ? "3-Age Gap Model" : "Mô hình đối chiếu 3 độ tuổi"}</span>
                          <MindAgeBars bio={realAge} mental={Math.min(72, realAge + 6)} finAge={Math.min(72, realAge + 4)} lang={lang} />
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* PHASE: QUIZ */}
                {phase === "quiz" && (
                  <div className="quiz-box">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <span className="badge badge-blue num">{t.stepOf(qIdx + 1, appCopy.qs.length)}</span>
                      {activeApp === "mindmirror" ? (
                        <span className="badge badge-orange num">{(timerMs / 1000).toFixed(1)}s</span>
                      ) : (
                        <span style={{ fontSize: 12, color: "var(--i-label2)" }}>{t.pressHint}</span>
                      )}
                    </div>

                    <div className="prog-segs">
                      {appCopy.qs.map((_, i) => (
                        <div key={i} className={`prog-seg ${i < qIdx ? "done" : i === qIdx ? "now" : ""}`} />
                      ))}
                    </div>

                    <h2 style={{ fontSize: 22, lineHeight: "29px", fontWeight: 700 }}>
                      {appCopy.qs[qIdx].q}
                    </h2>

                    <div style={{ display: "grid", gap: 10 }}>
                      {appCopy.qs[qIdx].opts.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="q-opt"
                          role="radio"
                          aria-checked="false"
                          onClick={() => handlePickOption(opt)}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <span className="q-key num">{idx + 1}</span>
                            <span>{opt.t}</span>
                          </div>
                          <span className="q-dot" />
                        </button>
                      ))}
                    </div>

                    <div className="btn-row">
                      <button
                        type="button"
                        className="btn btn-sm btn-neu"
                        onClick={() => {
                          if (qIdx === 0) setPhase("intro");
                          else {
                            setQIdx(qIdx - 1);
                            setAnswers((prev) => prev.slice(0, -1));
                            timingsRef.current = timingsRef.current.slice(0, -1);
                            qStartRef.current = Date.now();
                          }
                        }}
                      >
                        {t.back}
                      </button>
                    </div>
                  </div>
                )}

                {/* PHASE: LOADING */}
                {phase === "loading" && (
                  <div style={{ maxWidth: 520, margin: "24px auto", width: "100%", display: "grid", gap: 14 }}>
                    <span className="badge badge-blue"><span className="dot" />{t.analyzing}</span>
                    <div className="skel" style={{ height: 34, width: "68%" }} />
                    <div className="skel" style={{ height: 18, width: "92%" }} />
                    <div className="skel" style={{ height: 18, width: "78%" }} />
                    <div className="grid g2" style={{ marginTop: 8 }}>
                      <div className="skel" style={{ height: 86 }} />
                      <div className="skel" style={{ height: 86 }} />
                    </div>
                  </div>
                )}

                {/* PHASE: QUOTA WALL (HTTP 402) */}
                {phase === "quota" && (
                  <div className="quota-wall">
                    <div className="quota-wall-ic"><LockIcon /></div>
                    <h2 style={{ fontSize: 24, lineHeight: "30px", fontWeight: 700 }}>{t.quotaTitle(freeQuota)}</h2>
                    <p style={{ fontSize: 15, lineHeight: "22px", color: "var(--i-label2)" }}>{t.quotaSub}</p>
                    <div className="btn-row" style={{ justifyContent: "center" }}>
                      <button
                        type="button"
                        className="btn btn-lg btn-pri"
                        onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                      >
                        <SparkIcon />
                        {t.quotaCta}
                      </button>
                      <button type="button" className="btn btn-lg btn-neu" onClick={() => setPhase("intro")}>
                        {t.back}
                      </button>
                    </div>
                  </div>
                )}

                {/* PHASE: RESULT */}
                {phase === "result" && assessment && (
                  <div style={{ display: "grid", gap: 22 }}>
                    <div className="result-split">
                      {/* Left Result Core */}
                      <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                        <div className="btn-row">
                          <span className={`badge ${assessment.result.main_unlocked ? "badge-green" : "badge-blue"}`}>
                            <span className="dot" />
                            {assessment.result.main_unlocked ? t.fullOpen : t.freeHalf}
                          </span>
                          <span className="badge badge-neu">
                            {assessment.ai_source?.startsWith("gemini") ? "Gemini AI" : "MIRRA Core"}
                          </span>
                        </div>

                        <div style={{ fontSize: 48, lineHeight: "52px", fontWeight: 700, color: "var(--accent)", letterSpacing: "-0.03em" }} className="num">
                          {assessment.result.hero_num}
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--i-label2)" }}>
                          {assessment.result.hero_sub}
                        </div>
                        <h2 style={{ fontSize: 23, lineHeight: "29px", fontWeight: 700 }}>
                          {assessment.result.title}
                        </h2>
                        <p style={{ fontSize: 15, lineHeight: "23px", color: "var(--i-label2)" }}>
                          {assessment.result.half_free}
                        </p>

                        <div className="cliffhanger">
                          {assessment.result.cliffhanger}
                        </div>
                      </div>

                      {/* Right Interactive Visual */}
                      <div className="mini-tool">
                        {assessment.app_key === "polarity" && (
                          <>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                              <strong style={{ fontSize: 14 }}>{en ? "State Shift Simulator" : "Thử trạng thái chịu áp lực"}</strong>
                              <div className="seg" role="tablist">
                                <button type="button" className="seg-btn" role="tab" aria-selected={!stressed} onClick={() => setStressed(false)}>
                                  {en ? "Calm" : "Bình thường"}
                                </button>
                                <button type="button" className="seg-btn" role="tab" aria-selected={stressed} onClick={() => setStressed(true)}>
                                  {en ? "Under Stress" : "Khi áp lực"}
                                </button>
                              </div>
                            </div>
                            <QuadrantChart
                              mp={assessment.result.metrics?.mp || 64}
                              ap={assessment.result.metrics?.ap || 70}
                              stressed={stressed}
                              lang={lang}
                            />
                          </>
                        )}

                        {assessment.app_key === "mindmirror" && (() => {
                          const geniuses = assessment.result.metrics?.geniuses || {};
                          const curKey = selectedGenius || assessment.result.metrics?.top_genius || "einstein";
                          const curG = geniuses[curKey];
                          const score = curG?.pct || assessment.result.metrics?.score || 84;
                          return (
                            <>
                              <BellCurveChart score={score} label={`Top ${Math.max(2, 100 - score)}%`} lang={lang} />
                              <div className="genius-pills">
                                {Object.entries(geniuses).map(([gk, g]) => (
                                  <button
                                    key={gk}
                                    type="button"
                                    className="g-pill"
                                    aria-selected={curKey === gk}
                                    onClick={() => setSelectedGenius(gk)}
                                  >
                                    <div style={{ fontSize: 12, fontWeight: 700 }}>{g.name.split(" ").pop()}</div>
                                    <div className="num" style={{ fontSize: 13, color: "var(--accent)", fontWeight: 700 }}>{g.pct}%</div>
                                  </button>
                                ))}
                              </div>
                              {curG && <p style={{ fontSize: 13, color: "var(--i-label2)" }}>{curG.note}</p>}
                            </>
                          );
                        })()}

                        {assessment.app_key === "firstglance" && (
                          <div style={{ display: "grid", gap: 12 }}>
                            <div className="scan-box" style={{ width: 184, height: 184 }}>
                              <div className="brackets">
                                <span className="tl" /><span className="tr" /><span className="bl" /><span className="br" />
                              </div>
                              {photoPreview ? (
                                <img
                                  src={photoPreview}
                                  alt="Portrait preview"
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    filter: `brightness(${1 + enhanceBoost * 0.0022}) contrast(${1 + enhanceBoost * 0.0018}) saturate(${1 + enhanceBoost * 0.0012})`
                                  }}
                                />
                              ) : (
                                <div style={{ textAlign: "center", padding: 14 }}>
                                  <strong className="num" style={{ fontSize: 34, color: "var(--accent)" }}>
                                    {Math.min(99, (assessment.result.metrics?.score || 80) + Math.round(enhanceBoost * 0.14))}
                                  </strong>
                                  <div style={{ fontSize: 12, color: "var(--i-label2)" }}>
                                    {en ? "Simulated 0.3s Score" : "Điểm mô phỏng 0,3s"}
                                  </div>
                                </div>
                              )}
                            </div>
                            <div className="sl-row">
                              <div className="sl-hd">
                                <span>{en ? "Live +14pt Light & Framing Preview" : "Thử kéo ánh sáng tăng tới +14 điểm"}</span>
                                <strong className="num">+{Math.round(enhanceBoost * 0.14)} pt</strong>
                              </div>
                              <input
                                type="range"
                                min="0"
                                max="100"
                                value={enhanceBoost}
                                onChange={(e) => setEnhanceBoost(Number(e.target.value))}
                              />
                            </div>
                          </div>
                        )}

                        {assessment.app_key === "mindage" && (
                          <MindAgeBars
                            bio={assessment.result.metrics?.bio || realAge}
                            mental={assessment.result.metrics?.mental || 30}
                            finAge={assessment.result.metrics?.fin_age || 28}
                            lang={lang}
                          />
                        )}
                      </div>
                    </div>

                    {/* Bento Metrics */}
                    <BentoGrid items={assessment.result.bento || []} />

                    {/* MECHANISM 2: SERVER-MASKED BLUR GATE */}
                    {assessment.result.main_unlocked && assessment.result.deep_text ? (
                      <div className="card-soft" style={{ gap: 14, borderColor: "var(--i-green)", background: "color-mix(in srgb, var(--i-green) 5%, var(--i-card))" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                          <strong style={{ fontSize: 17 }}>{assessment.result.deep_title}</strong>
                          <span className="badge badge-green"><span className="dot" />{t.fullOpen}</span>
                        </div>
                        <p style={{ fontSize: 15, lineHeight: "23px" }}>{assessment.result.deep_text}</p>

                        <div className="grid g2">
                          <div className="card-soft" style={{ background: "var(--i-card)" }}>
                            <span className="badge badge-green">{t.doWeek}</span>
                            <ul style={{ paddingLeft: 18, fontSize: 14, lineHeight: "21px", display: "grid", gap: 6 }}>
                              {(assessment.result.do_list || []).map((line, i) => <li key={i}>{line}</li>)}
                            </ul>
                          </div>
                          <div className="card-soft" style={{ background: "var(--i-card)" }}>
                            <span className="badge badge-red">{t.dontWeek}</span>
                            <ul style={{ paddingLeft: 18, fontSize: 14, lineHeight: "21px", display: "grid", gap: 6 }}>
                              {(assessment.result.dont_list || []).map((line, i) => <li key={i}>{line}</li>)}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="blur-gate">
                        <strong style={{ fontSize: 17 }}>{assessment.result.deep_title}</strong>
                        <div className="blur-wrap">
                          <div className="blur-txt" aria-hidden="true">
                            <p>When pressure climbs unexpectedly, your dominant reflex locks down and shifts your blindspot straight onto the people closest to you.</p>
                            <p>Do this week: lock 1 clear boundary before accepting extra weight, and pause 20 minutes before closing heated talks.</p>
                          </div>
                          <div className="blur-cta">
                            <p style={{ fontSize: 14, fontWeight: 600, maxWidth: 360 }}>{t.unlockHalfCta}</p>
                            <button
                              type="button"
                              className="btn btn-md btn-pri"
                              onClick={() => openPaywall(appDef.productKey, `asm:${assessment.id}`)}
                            >
                              <LockIcon />
                              {t.unlockHalfBtn(en ? appDef.priceEn : appDef.priceVi)}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 2 ADD-ON CURIOSITY QUESTIONS */}
                    <div style={{ display: "grid", gap: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                        <strong style={{ fontSize: 15 }}>{t.moreQTitle}</strong>
                        <span className="badge badge-neu">{t.moreQPrice}</span>
                      </div>
                      <div className="grid g2">
                        {(assessment.result.addons || []).map((ad) => (
                          <div key={ad.index} className={`followup-card ${ad.unlocked ? "unlocked" : ""}`}>
                            <strong style={{ fontSize: 15, lineHeight: "21px" }}>{ad.q}</strong>
                            {ad.unlocked && ad.a ? (
                              <p style={{ fontSize: 14, lineHeight: "21px", color: "var(--i-label2)" }}>{ad.a}</p>
                            ) : (
                              <button
                                type="button"
                                className="btn btn-sm btn-sec"
                                style={{ width: "fit-content", marginTop: "auto" }}
                                onClick={() => openPaywall("addon_question", `asm:${assessment.id}:addon:${ad.index}`)}
                              >
                                <LockIcon />
                                {t.revealAns}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* RESULT ACTION BAR */}
                    <div className="btn-row">
                      <button
                        type="button"
                        className="btn btn-md btn-dark"
                        onClick={() => {
                          downloadStoryPng(assessment.result, appDef.name, dark);
                          showToast(en ? "Saved 9:16 Story PNG." : "Đã tải ảnh Story 9:16.");
                        }}
                      >
                        <DownloadIcon />
                        {t.saveStory}
                      </button>
                      <button type="button" className="btn btn-md btn-neu" onClick={() => copySummary(assessment)}>
                        {copiedId === assessment.id ? <CheckIcon /> : <CopyIcon />}
                        {copiedId === assessment.id ? t.copied : t.copyResult}
                      </button>
                      <button
                        type="button"
                        className="btn btn-md btn-sec"
                        onClick={() => {
                          setPairPendingId(assessment.id);
                          setTab("match");
                        }}
                      >
                        <ShareIcon />
                        {t.invitePair}
                      </button>
                      <button type="button" className="btn btn-md btn-neu" onClick={() => selectApp(activeApp)}>
                        {t.newRun}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* TAB 2: MATCH */}
        {tab === "match" && (
          <PairView
            lang={lang}
            history={history}
            user={user}
            initialCode={initialPairCode}
            initialShareToken={initialPairToken}
            pendingAssessmentId={pairPendingId}
            onRequestUnlock={openPaywall}
            onShowToast={showToast}
            refreshSignal={pairRefresh}
          />
        )}

        {/* TAB 3: PROFILE */}
        {tab === "profile" && (
          <div className="grid" style={{ gap: 20 }}>
            {/* History */}
            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <h1 style={{ fontSize: 22, fontWeight: 700 }}>{t.profileTitle}</h1>
                {isPro ? (
                  <span className="badge badge-green"><span className="dot" />{t.proBadge}</span>
                ) : (
                  <button type="button" className="btn btn-sm btn-pri" onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}>
                    <SparkIcon />
                    {t.quotaCta}
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="card-soft">
                  <p style={{ fontSize: 14, color: "var(--i-label2)" }}>{t.emptyHistory}</p>
                </div>
              ) : (
                <div className="grid g2">
                  {history.map((item) => (
                    <div key={item.id} className="card-soft" style={{ gap: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                        <span className="badge badge-blue">{APPS[item.app_key]?.name || item.app_key}</span>
                        <span className={`badge ${item.result.main_unlocked ? "badge-green" : "badge-neu"}`}>
                          {item.result.main_unlocked ? t.fullOpen : "50%"}
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                        <strong className="num" style={{ fontSize: 26, color: "var(--accent)" }}>{item.result.hero_num}</strong>
                        <strong style={{ fontSize: 15 }}>{item.result.title}</strong>
                      </div>
                      <p style={{ fontSize: 13, color: "var(--i-label2)" }}>{item.result.half_free}</p>
                      <div className="btn-row" style={{ marginTop: 4 }}>
                        <button type="button" className="btn btn-sm btn-pri" onClick={() => openSavedAssessment(item)}>
                          {en ? "Open Report" : "Xem lại"}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-neu"
                          onClick={() => downloadStoryPng(item.result, APPS[item.app_key]?.name || "MIRRA", dark)}
                        >
                          <DownloadIcon />
                          9:16
                        </button>
                        <button type="button" className="btn btn-sm btn-danger" onClick={() => handleDeleteHistory(item)}>
                          {t.delete}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Email Sync & Settings */}
            <div className="grid g2">
              <form className="card" onSubmit={handleSaveProfile}>
                <h2 style={{ fontSize: 17, fontWeight: 700 }}>{t.syncTitle}</h2>
                <p style={{ fontSize: 13, color: "var(--i-label2)" }}>
                  {en
                    ? "Attach your email to keep MIRRA Pro and unlocked reports synced across iPhone, iPad, and desktop."
                    : "Gắn email để đồng bộ gói MIRRA Pro và toàn bộ báo cáo đã mở khoá khi bạn đổi sang điện thoại khác."}
                </p>
                <input
                  className="input"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder={t.namePlaceholder}
                />
                <input
                  className="input"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={t.syncPlaceholder}
                />
                <button type="submit" className="btn btn-md btn-dark" disabled={savingProfile}>
                  {savingProfile ? (en ? "Syncing..." : "Đang lưu...") : t.saveProfile}
                </button>
              </form>

              <div className="ios-list">
                <div className="ios-row">
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.darkMode}</div>
                    <div style={{ fontSize: 12, color: "var(--i-label2)" }}>#0F1422 Deep Navy</div>
                  </div>
                  <button
                    type="button"
                    className="tg"
                    role="switch"
                    aria-checked={dark}
                    aria-label={t.darkMode}
                    onClick={() => setDark((d) => !d)}
                  />
                </div>
                <div className="ios-row">
                  <div style={{ fontWeight: 600 }}>{t.language}</div>
                  <div className="seg" role="tablist">
                    <button type="button" className="seg-btn" role="tab" aria-selected={lang === "vi"} onClick={() => setLang("vi")}>VI</button>
                    <button type="button" className="seg-btn" role="tab" aria-selected={lang === "en"} onClick={() => setLang("en")}>EN</button>
                  </div>
                </div>
                <div className="ios-row">
                  <span style={{ fontSize: 14, color: "var(--i-label2)" }}>AI Engine</span>
                  <span className={`badge ${capabilities.ai_mode === "gemini_live" ? "badge-green" : "badge-blue"}`}>
                    <span className="dot" />
                    {capabilities.ai_mode === "gemini_live" ? `Gemini (${capabilities.ai_model})` : "MIRRA Core Engine"}
                  </span>
                </div>
                <div className="ios-row">
                  <span style={{ fontSize: 14, color: "var(--i-label2)" }}>Payments</span>
                  <span className={`badge ${(capabilities.stripe_live || capabilities.payos_live) ? "badge-green" : "badge-orange"}`}>
                    <span className="dot" />
                    {capabilities.stripe_live || capabilities.payos_live ? "Live Gateway" : "Sandbox Ready"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FLOATING MOBILE LIQUID GLASS TAB BAR */}
      <nav className="mobile-bar glass" aria-label="Mobile tabs">
        <button type="button" className="mtab" aria-current={tab === "explore" ? "page" : undefined} onClick={() => setTab("explore")}>
          <ExploreIcon />
          <span>{t.navExplore}</span>
        </button>
        <button type="button" className="mtab" aria-current={tab === "match" ? "page" : undefined} onClick={() => setTab("match")}>
          <MatchIcon />
          <span>{t.navMatch}</span>
        </button>
        <button type="button" className="mtab" aria-current={tab === "profile" ? "page" : undefined} onClick={() => setTab("profile")}>
          <ProfileIcon />
          <span>{t.navProfile}</span>
        </button>
      </nav>

      {/* CHECKOUT PAYWALL SHEET (PORTAL) */}
      <PaywallSheet
        open={paywall.open}
        onClose={() => setPaywall((p) => ({ ...p, open: false }))}
        productKey={paywall.productKey}
        scopeKey={paywall.scopeKey}
        pricing={pricing}
        capabilities={capabilities}
        lang={lang}
        onUnlocked={handleOrderUnlocked}
      />

      {/* TOAST (PORTAL) */}
      {toast && createPortal(
        <div className="toast" role="status" aria-live="polite">
          <span>{toast.msg}</span>
          {toast.undoFn && (
            <button type="button" className="toast-undo" onClick={toast.undoFn}>
              {t.undo}
            </button>
          )}
        </div>,
        document.body
      )}
    </>
  );
}
