import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api, resetDeviceSession } from "./lib/api";
import { APPS, UI } from "./data/appsData";
import { buildAppUrl, copyText } from "./lib/clipboard";
import { analyzeElementPixels, downloadEnhancedPortrait, downloadStoryPng } from "./lib/storyExport";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassCounter,
  GlassSlideToConfirm,
  GlassTabs
} from "@/components/liquid-glass";
import { GlassToaster, toast } from "@/components/liquid-glass/glass-toast";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import {
  AlertIcon,
  BrandIcon,
  CameraIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  ImageIcon,
  LinkIcon,
  LockIcon,
  MoonIcon,
  NoteIcon,
  PrintIcon,
  SendIcon,
  ShareIcon,
  SunIcon,
  UploadIcon
} from "./components/Icons";
import { GlassActionButton, GlassButton, runThemeSweep } from "./components/GlassPrimitives";
import { BellCurveChart, MindAgeBars, QuadrantChart } from "./components/Visuals";
import { FirstGlanceHUD, ScanCeremony } from "./components/KineticArtwork";
import { AmbientAurora } from "./components/LiquidBackdrop";
import { CuriosityVault } from "./components/CuriosityVault";
import { loadVaultState } from "./data/questionVault";
import {
  analyzeQuizBehavior,
  build7DayPlaybook,
  buildAdaptiveProbe,
  buildDynamicSealedPreviews,
  buildFirstGlanceSmartFixes,
  loadPlaybookChecks,
  togglePlaybookDay
} from "./lib/intelligence";

const SynthesisView = lazy(() => import("./components/SynthesisView").then((m) => ({ default: m.SynthesisView })));
const PairView = lazy(() => import("./components/PairView").then((m) => ({ default: m.PairView })));
const ProfileView = lazy(() => import("./components/ProfileView").then((m) => ({ default: m.ProfileView })));
const PaywallSheet = lazy(() => import("./components/PaywallSheet").then((m) => ({ default: m.PaywallSheet })));
const ShareModal = lazy(() => import("./components/ShareModal").then((m) => ({ default: m.ShareModal })));

const DRAFT_KEY = "mirra_quiz_draft_v3";
const SEEN_Q_KEY = "mirra_seen_q_v6";
const APP_ORDER = ["polarity", "mindmirror", "firstglance", "mindage"];

function sampleQuizPoolIdxs(appKey, lang, targetCount = 6) {
  const pool = APPS[appKey]?.[lang]?.qs || [];
  if (pool.length <= targetCount) return pool.map((_, idx) => idx);
  let seenMap = {};
  try {
    seenMap = JSON.parse(localStorage.getItem(SEEN_Q_KEY) || "{}");
  } catch {
    seenMap = {};
  }
  const prevSeen = new Set(Array.isArray(seenMap[appKey]) ? seenMap[appKey] : []);
  const allIdxs = pool.map((_, idx) => idx);
  const unseen = allIdxs.filter((i) => !prevSeen.has(i));
  const seen = allIdxs.filter((i) => prevSeen.has(i));
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const chosen = [...shuffle(unseen), ...shuffle(seen)].slice(0, targetCount);
  try {
    const nextSeen = [...prevSeen, ...chosen];
    seenMap[appKey] = nextSeen.length >= pool.length ? chosen : nextSeen;
    localStorage.setItem(SEEN_Q_KEY, JSON.stringify(seenMap));
  } catch {
    // ignore
  }
  return chosen;
}

function fmtSpecPrice(spec, en, fallback) {
  if (!spec) return fallback;
  return en
    ? `$${(Number(spec.usd_cents || 0) / 100).toFixed(2)}`
    : `${Math.round(Number(spec.vnd || 0)).toLocaleString("vi-VN")} ₫`;
}

function loadSavedDraft() {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    return d?.appKey && APPS[d.appKey] ? d : null;
  } catch {
    return null;
  }
}

const HERO_SHOWCASE = {
  polarity: {
    code: "01",
    watermark: "68",
    previewNum: 68,
    previewSuffix: "%",
    metaVi: "6 tình huống · 30 giây",
    metaEn: "6 scenarios · 30 sec",
    cardTagVi: "Cấu trúc · Trực giác",
    cardTagEn: "Structure · Intuition",
    cardSubVi: "Bản năng ẩn lộ diện khi bị dồn ép",
    cardSubEn: "Hidden drive revealed under pressure",
    vi: {
      pre: "Bên trong bạn thiên ",
      em: "Cấu trúc",
      post: " hay Trực giác?",
      lead: "6 tình huống thực tế đo độ lệch giữa quyết đoán và thấu cảm lúc bình thường lẫn khi gặp áp lực.",
      cta: "Bắt đầu đo Polarity"
    },
    en: {
      pre: "Are you led by ",
      em: "Structure",
      post: " or Intuition?",
      lead: "6 real-life scenarios mapping your baseline instinct — and how stress flips it.",
      cta: "Start Polarity"
    }
  },
  mindmirror: {
    code: "02",
    watermark: "86",
    previewNum: 86,
    previewSuffix: "%",
    metaVi: "Phản xạ 0.1s · 4 Thiên tài",
    metaEn: "0.1s reflex · 4 Geniuses",
    cardTagVi: "Gần nhất: Albert Einstein",
    cardTagEn: "Closest: Albert Einstein",
    cardSubVi: "Định vị tốc độ tư duy trên đường cong chuẩn",
    cardSubEn: "Live reflex speed plotted on the genius curve",
    vi: {
      pre: "Não bộ bạn giống ",
      em: "Einstein",
      post: " hay Edison?",
      lead: "Đo phản xạ quyết định trực tiếp để gọi tên đúng 1 điểm nghẽn đang kìm ý tưởng lớn của bạn.",
      cta: "Đo phản xạ MindMirror"
    },
    en: {
      pre: "Are you wired like ",
      em: "Einstein",
      post: " or Edison?",
      lead: "Timed decision reflexes pinpointing the single weekly habit separating ideas from scale.",
      cta: "Start MindMirror"
    }
  },
  firstglance: {
    code: "03",
    watermark: "84",
    previewNum: 84,
    previewSuffix: "/100",
    metaVi: "Quét 0,3 giây · Không lưu ảnh",
    metaEn: "0.3s scan · Private on-device",
    cardTagVi: "Ấn tượng 300ms đầu tiên",
    cardTagEn: "First 300ms impression",
    cardSubVi: "Phát hiện 2 lỗi ánh sáng làm tụt điểm tin cậy",
    cardSubEn: "Pinpoints 2 lighting cues lowering trust",
    vi: {
      pre: "Người lạ chấm bạn bao nhiêu trong ",
      em: "0,3 giây",
      post: "?",
      lead: "Quét ánh sáng, độ đối xứng và thiện cảm từ ảnh chân dung hoặc camera trực tiếp ngay trên máy.",
      cta: "Quét ảnh FirstGlance"
    },
    en: {
      pre: "How do strangers read you in ",
      em: "0.3 seconds",
      post: "?",
      lead: "Instant lighting, symmetry, and first-sight trust audit from your portrait or live camera.",
      cta: "Open FirstGlance"
    }
  },
  mindage: {
    code: "04",
    watermark: "34",
    previewNum: 34,
    previewSuffix: "",
    metaVi: "4 Mốc tuổi thật",
    metaEn: "4-Age gap",
    cardTagVi: "Sinh học · Cảm xúc · Tài chính · Giao tiếp",
    cardTagEn: "Bio · Emotional · Financial · Social",
    cardSubVi: "Lý giải vì sao bạn hay lệch nhịp với người cùng tuổi",
    cardSubEn: "Explains why same-age peers feel out of sync",
    vi: {
      pre: "Tuổi tâm hồn bạn đang ",
      em: "già",
      post: " hay trẻ hơn giấy tờ?",
      lead: "Đối chiếu 4 mốc tuổi Sinh học, Cảm xúc, Tài chính và Giao tiếp để lộ diện điểm mù lặp lại.",
      cta: "Đo tuổi MindAge"
    },
    en: {
      pre: "Is your mental age ",
      em: "older",
      post: " or younger than your ID?",
      lead: "Compare 4 real maturity ages to uncover your repeating blindspot.",
      cta: "Start MindAge"
    }
  }
};

function parseHeroParts(heroNum = "") {
  const m = String(heroNum).match(/^(\d+)(.*)$/);
  if (!m) return { num: null, rest: String(heroNum) };
  return { num: parseInt(m[1], 10), rest: m[2] || "" };
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("mirra_lang") || "vi");
  const [dark, setDark] = useState(() => localStorage.getItem("mirra_dark") === "1");
  const [tab, setTab] = useState("explore");
  const [activeApp, setActiveApp] = useState("polarity");

  const [user, setUser] = useState(null);
  const [pricing, setPricing] = useState({});
  const [capabilities, setCapabilities] = useState({});
  const [history, setHistory] = useState([]);
  const [orders, setOrders] = useState([]);
  const [synthesis, setSynthesis] = useState(null);
  const [daily, setDaily] = useState({ today: null, streak: 0, longest_streak: 0, total_checkins: 0, recent: [] });
  const [pairs, setPairs] = useState({ invites: [], matches: [] });
  const [bootError, setBootError] = useState("");

  // showcase | setup | quiz | ceremony | result | quota
  const [phase, setPhase] = useState("showcase");
  const [quizDepth, setQuizDepth] = useState(6); // 6 (Quick 30s) | 12 (Deep HD)
  const [sessionQIdxs, setSessionQIdxs] = useState([]);
  const [vaultState, setVaultState] = useState(() => loadVaultState());
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [pickedOptIdx, setPickedOptIdx] = useState(-1);
  const [microFlash, setMicroFlash] = useState(null);
  const [realAge, setRealAge] = useState(26);
  const [timerMs, setTimerMs] = useState(0);
  const [draft, setDraft] = useState(() => loadSavedDraft());
  const qStartRef = useRef(Date.now());
  const timingsRef = useRef([]);
  const queuedPayloadRef = useRef(null);
  const darkBtnRef = useRef(null);

  const [liveMp, setLiveMp] = useState(54);
  const [liveMentalAge, setLiveMentalAge] = useState(26);

  const [photoPreview, setPhotoPreview] = useState("");
  const [enhanceBoost, setEnhanceBoost] = useState(0);
  const [camActive, setCamActive] = useState(false);
  const [camError, setCamError] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  const [assessment, setAssessment] = useState(null);
  const [behaviorSnapshot, setBehaviorSnapshot] = useState(null);
  const [playbookChecks, setPlaybookChecks] = useState({});
  const [stressed, setStressed] = useState(false);
  const [selectedGenius, setSelectedGenius] = useState("");
  const [copiedId, setCopiedId] = useState("");
  const [noteInput, setNoteInput] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [coachInput, setCoachInput] = useState("");
  const [askingCoach, setAskingCoach] = useState(false);
  const [shareData, setShareData] = useState(null);

  const [paywall, setPaywall] = useState({ open: false, productKey: "polarity_main", scopeKey: "polarity_main" });

  const [initialPairCode, setInitialPairCode] = useState("");
  const [pairPendingId, setPairPendingId] = useState("");
  const [pairRefresh, setPairRefresh] = useState(0);

  const t = UI[lang];
  const en = lang === "en";
  const appDef = APPS[activeApp];
  const appCopy = appDef[lang];
  const heroInfo = HERO_SHOWCASE[activeApp];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("mirra_dark", dark ? "1" : "0");
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("mirra_lang", lang);
  }, [lang]);

  const loadSession = useCallback(async () => {
    try {
      const data = await api.getSession(lang);
      setUser(data.user);
      setPricing(data.pricing || {});
      setCapabilities(data.capabilities || {});
      setHistory(data.history || []);
      setOrders(data.orders || []);
      setSynthesis(data.synthesis || null);
      setDaily(data.daily || { today: null, streak: 0, longest_streak: 0, total_checkins: 0, recent: [] });
      setPairs(data.pairs || { invites: [], matches: [] });
      setAssessment((cur) => {
        if (!cur) return null;
        const updated = (data.history || []).find((h) => h.id === cur.id);
        return updated || cur;
      });
      setBootError("");
    } catch (e) {
      setBootError(e.message || "Could not reach MIRRA server.");
    }
  }, [lang]);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  // Handle deep-link URL query parameters (?pair=, ?share=, ?paid=) strictly ONCE on boot
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pairParam = params.get("pair");
    const shareParam = params.get("share");
    const paidParam = params.get("paid");
    const orderParam = params.get("order");

    if (pairParam) {
      setInitialPairCode(pairParam.toUpperCase());
      setTab("match");
    }
    if (shareParam) {
      api
        .getPublicShare(shareParam)
        .then((res) => {
          if (res?.share) setShareData(res.share);
        })
        .catch(() => {});
    }
    if (paidParam === "1" && orderParam) {
      (async () => {
        for (let attempt = 0; attempt < 5; attempt++) {
          try {
            const res = await api.getOrder(orderParam);
            if (res?.order?.status === "paid") {
              await loadSession();
              toast.success(localStorage.getItem("mirra_lang") === "en" ? "Payment confirmed! Unlocked." : "Thanh toán thành công! Đã mở khoá.");
              return;
            }
          } catch {
            // retry polling webhook settlement
          }
          await new Promise((r) => setTimeout(r, 1200));
        }
        await loadSession();
      })();
    } else if (paidParam === "0") {
      toast(localStorage.getItem("mirra_lang") === "en" ? "Checkout cancelled." : "Đã huỷ giao dịch thanh toán.");
    }

    if (pairParam || shareParam || paidParam) {
      window.history.replaceState({}, "", window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCamActive(false);
  }, []);

  useEffect(() => stopCamera, [stopCamera]);

  useEffect(() => {
    if (phase !== "quiz" || activeApp !== "mindmirror") return;
    const id = setInterval(() => setTimerMs(Date.now() - qStartRef.current), 100);
    return () => clearInterval(id);
  }, [phase, activeApp, qIdx]);

  function clearDraft() {
    sessionStorage.removeItem(DRAFT_KEY);
    setDraft(null);
  }

  const freeQuota = user?.free_quota ?? capabilities.free_quota ?? 2;
  const usedRuns = user?.used_runs ?? 0;
  const remRuns = Math.max(0, freeQuota - usedRuns);
  const isPro = Boolean(user?.pro_unlimited);

  const quizBehavior = useMemo(() => {
    if (!behaviorSnapshot || behaviorSnapshot.appKey !== assessment?.app_key) return null;
    return analyzeQuizBehavior(behaviorSnapshot.appKey, behaviorSnapshot.answers, behaviorSnapshot.timings, lang);
  }, [behaviorSnapshot, assessment?.app_key, lang]);

  function startExperience(key = activeApp, customDepth = quizDepth) {
    stopCamera();
    clearDraft();
    setActiveApp(key);
    setQuizBehaviorNull();
    if (!isPro && usedRuns >= freeQuota) {
      queuedPayloadRef.current = null;
      setPhase("quota");
      setTab("explore");
      return;
    }
    setSessionQIdxs(key === "firstglance" ? [] : sampleQuizPoolIdxs(key, lang, customDepth));
    setQIdx(0);
    setAnswers([]);
    setPickedOptIdx(-1);
    setMicroFlash(null);
    setAssessment(null);
    setNoteInput("");
    setCoachInput("");
    setCamError("");
    setPhotoPreview("");
    setLiveMp(54);
    setLiveMentalAge(realAge);
    timingsRef.current = [];
    qStartRef.current = Date.now();
    setTimerMs(0);
    setPhase(key === "firstglance" || key === "mindage" ? "setup" : "quiz");
    setTab("explore");
  }

  function setQuizBehaviorNull() {
    setBehaviorSnapshot(null);
  }

  function resumeDraft() {
    if (!draft) return;
    stopCamera();
    if (!isPro && usedRuns >= freeQuota) {
      setActiveApp(draft.appKey);
      setPhase("quota");
      setTab("explore");
      return;
    }
    setActiveApp(draft.appKey);
    const pool = APPS[draft.appKey]?.[lang]?.qs || [];
    const savedIdxs = Array.isArray(draft.qIdxs) && draft.qIdxs.length
      ? draft.qIdxs
      : Array.from({ length: Math.min(pool.length, draft.depth || 6) }, (_, i) => i);
    setSessionQIdxs(savedIdxs);
    setQIdx(draft.qIdx || 0);
    setAnswers(draft.answers || []);
    timingsRef.current = draft.timings || [];
    if (draft.realAge) setRealAge(draft.realAge);
    setPickedOptIdx(-1);
    setMicroFlash(null);
    qStartRef.current = Date.now();
    setTimerMs(0);
    setPhase("quiz");
    setTab("explore");
  }

  const submitAssessment = useCallback(async (payload) => {
    queuedPayloadRef.current = payload;
    clearDraft();
    setPhase("ceremony");
    const minWait = new Promise((r) => setTimeout(r, 1700));
    try {
      const [resp] = await Promise.all([api.assess(payload), minWait]);
      if (resp.status === 402) {
        setPhase("quota");
        return;
      }
      const { user: freshUser, assessment: asm, synthesis: freshSyn } = resp.data;
      setUser(freshUser);
      setAssessment(asm);
      setPlaybookChecks(loadPlaybookChecks(asm.id));
      setNoteInput(asm.note || "");
      setCoachInput("");
      setHistory((prev) => [asm, ...prev.filter((x) => x.id !== asm.id)]);
      if (freshSyn) setSynthesis(freshSyn);
      setStressed(false);
      setEnhanceBoost(0);
      setSelectedGenius(asm.result?.metrics?.top_genius || "");
      queuedPayloadRef.current = null;
      setPhase("result");
    } catch (err) {
      setPhase("showcase");
      toast(err.message || (en ? "Connection error. Please retry." : "Lỗi kết nối. Thử lại nhé."));
    }
  }, [en]);

  const stepBackQuiz = useCallback(() => {
    if (qIdx <= 0) return;
    const prevIdx = qIdx - 1;
    const nextAnswers = answers.slice(0, -1);
    const nextTimings = timingsRef.current.slice(0, -1);
    timingsRef.current = nextTimings;
    setQIdx(prevIdx);
    setAnswers(nextAnswers);
    qStartRef.current = Date.now();
    setTimerMs(0);
    const saved = { appKey: activeApp, qIdx: prevIdx, answers: nextAnswers, timings: nextTimings, realAge };
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(saved));
    setDraft(saved);
  }, [qIdx, answers, activeApp, realAge]);

  const handlePickOption = useCallback((opt, idx) => {
    if (pickedOptIdx >= 0) return;
    setPickedOptIdx(idx);
    const elapsed = Math.max(400, Date.now() - qStartRef.current);
    const nextTimings = [...timingsRef.current, elapsed];
    timingsRef.current = nextTimings;
    const nextAnswers = [...answers, opt];

    const pool = APPS[activeApp][lang].qs;
    const idxs = sessionQIdxs.length ? sessionQIdxs : Array.from({ length: Math.min(pool.length, quizDepth) }, (_, i) => i);
    const activeQs = idxs.map((i) => pool[i]).filter(Boolean);

    if (activeApp === "polarity") {
      const mSum = nextAnswers.reduce((s, a) => s + (a.m || 12), 0);
      const fSum = nextAnswers.reduce((s, a) => s + (a.f || 12), 0);
      setLiveMp(Math.max(16, Math.min(86, Math.round((mSum / Math.max(1, mSum + fSum)) * 100))));
      setMicroFlash({
        kind: opt.m > opt.f ? "pol_m" : opt.f > opt.m ? "pol_f" : "pol_bal"
      });
    } else if (activeApp === "mindmirror") {
      const sec = (elapsed / 1000).toFixed(1);
      setMicroFlash({ kind: "mm", sec });
    } else if (activeApp === "mindage") {
      const scale = 6 / Math.max(6, activeQs.length);
      const dSum = nextAnswers.reduce((s, a) => s + (a.d || 5), 0) * scale;
      setLiveMentalAge(Math.max(16, Math.min(72, Math.round(realAge + dSum * 0.45))));
      setMicroFlash({ kind: "ma" });
    }

    setTimeout(() => {
      setPickedOptIdx(-1);
      if (qIdx + 1 < activeQs.length) {
        const nextIdx = qIdx + 1;
        setAnswers(nextAnswers);
        setQIdx(nextIdx);
        qStartRef.current = Date.now();
        setTimerMs(0);
        const saved = {
          appKey: activeApp,
          qIdx: nextIdx,
          answers: nextAnswers,
          timings: nextTimings,
          realAge,
          depth: activeQs.length,
          qIdxs: idxs
        };
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(saved));
        setDraft(saved);
      } else {
        const avgMs = Math.round(nextTimings.reduce((a, b) => a + b, 0) / nextTimings.length);
        setBehaviorSnapshot({ appKey: activeApp, answers: nextAnswers, timings: nextTimings });
        submitAssessment({
          app_key: activeApp,
          lang,
          answers: nextAnswers,
          avg_ms: activeApp === "mindmirror" ? avgMs : null,
          real_age: activeApp === "mindage" ? realAge : null
        });
      }
    }, 220);
  }, [pickedOptIdx, answers, activeApp, lang, qIdx, realAge, submitAssessment, sessionQIdxs, quizDepth]);

  useEffect(() => {
    if (tab !== "explore" || phase !== "quiz") return;
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowLeft" && qIdx > 0) {
        e.preventDefault();
        stepBackQuiz();
        return;
      }
      const idx = ["1", "2", "3", "4"].indexOf(e.key);
      if (idx >= 0) {
        const pool = APPS[activeApp][lang].qs;
        const idxs = sessionQIdxs.length ? sessionQIdxs : Array.from({ length: Math.min(pool.length, quizDepth) }, (_, i) => i);
        const activeQs = idxs.map((i) => pool[i]).filter(Boolean);
        const curQ = qIdx === activeQs.length - 1 ? (buildAdaptiveProbe(activeApp, answers, lang) || activeQs[qIdx]) : activeQs[qIdx];
        const opt = curQ?.opts[idx];
        if (opt) handlePickOption(opt, idx);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab, phase, activeApp, lang, qIdx, answers, sessionQIdxs, quizDepth, handlePickOption, stepBackQuiz]);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      toast(en ? "Photo must be under 10 MB." : "Ảnh phải nhỏ hơn 10 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => {
      toast(en ? "Could not read photo file." : "Không thể đọc file ảnh này.");
    };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        toast(en ? "Unsupported or corrupted image." : "Định dạng ảnh không hợp lệ hoặc bị lỗi.");
      };
      img.onload = () => {
        const { previewDataUrl, metrics } = analyzeElementPixels(img, file.name.slice(0, 18));
        setPhotoPreview(previewDataUrl);
        submitAssessment({ app_key: "firstglance", lang, photo_metrics: metrics, photo_base64: previewDataUrl });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  async function startCamera() {
    setCamError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamError(en ? "Camera unavailable. Upload a photo or choose a lighting sample." : "Trình duyệt chưa mở Camera. Chọn ảnh từ máy hoặc 1 bối cảnh mẫu.");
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
      setCamError(en ? "Camera permission denied. Upload a photo or try a sample preset." : "Chưa cấp quyền Camera. Chọn ảnh từ máy hoặc 1 bối cảnh mẫu.");
    }
  }

  function captureCamera() {
    if (!videoRef.current || !videoRef.current.videoWidth || !videoRef.current.videoHeight) {
      toast(en ? "Camera is warming up — try again in 1 second." : "Camera đang khởi động, thử bấm chụp lại sau 1 giây.");
      return;
    }
    const { previewDataUrl, metrics } = analyzeElementPixels(videoRef.current, en ? "Live Camera" : "Camera trực tiếp");
    stopCamera();
    setPhotoPreview(previewDataUrl);
    submitAssessment({ app_key: "firstglance", lang, photo_metrics: metrics, photo_base64: previewDataUrl });
  }

  function runSamplePhoto(sample) {
    stopCamera();
    setPhotoPreview(sample.art || "");
    submitAssessment({
      app_key: "firstglance",
      lang,
      photo_metrics: {
        light: sample.light,
        contrast: sample.contrast,
        warmth: sample.warmth,
        symmetry: sample.symmetry,
        sharpness: sample.sharpness,
        source: sample.name
      }
    });
  }

  function openPaywall(productKey, scopeKey) {
    setPaywall({ open: true, productKey, scopeKey });
  }

  async function handleOrderUnlocked(res, scopeKey) {
    if (res.user) setUser(res.user);
    if (res.orders) setOrders(res.orders);
    if (res.history) setHistory(res.history);
    toast.success(en ? "Unlocked! Full hidden report is open." : "Đã mở khoá 100% phần ẩn.");

    if (phase === "quota" && scopeKey === "pro_unlimited") {
      if (queuedPayloadRef.current) {
        submitAssessment(queuedPayloadRef.current);
      } else {
        setSessionQIdxs(activeApp === "firstglance" ? [] : sampleQuizPoolIdxs(activeApp, lang, quizDepth));
        setQIdx(0);
        setAnswers([]);
        setMicroFlash(null);
        timingsRef.current = [];
        qStartRef.current = Date.now();
        setTimerMs(0);
        setPhase(activeApp === "firstglance" || activeApp === "mindage" ? "setup" : "quiz");
      }
      return;
    }
    if (assessment?.id) {
      try {
        const fresh = await api.getAssessment(assessment.id, lang);
        setAssessment(fresh.assessment);
      } catch {
        // already synced
      }
    }
    if (tab === "match") setPairRefresh((n) => n + 1);
    loadSession();
  }

  async function copySummary(asm) {
    const r = asm.result;
    const text = `MIRRA · ${APPS[asm.app_key]?.name || asm.app_key}\n${r.hero_num} (${r.hero_sub})\n${r.title}\n${r.half_free}`;
    const ok = await copyText(text);
    if (ok) {
      setCopiedId(asm.id);
      toast.success(t.copied);
      setTimeout(() => setCopiedId(""), 2000);
    } else {
      toast(en ? "Copy failed." : "Không thể sao chép trên trình duyệt này.");
    }
  }

  function openSavedAssessment(asm) {
    setActiveApp(asm.app_key);
    setAssessment(asm);
    setBehaviorSnapshot(null);
    setPlaybookChecks(loadPlaybookChecks(asm.id));
    setNoteInput(asm.note || "");
    setCoachInput("");
    setStressed(false);
    setEnhanceBoost(0);
    setSelectedGenius(asm.result?.metrics?.top_genius || "");
    setPhase("result");
    setTab("explore");
  }

  function handleDeleteHistory(asm) {
    setHistory((prev) => prev.filter((item) => item.id !== asm.id));
    if (assessment?.id === asm.id) {
      setAssessment(null);
      setPhase("showcase");
    }
    let cancelled = false;
    const commitTimer = setTimeout(() => {
      if (!cancelled) {
        api
          .deleteAssessment(asm.id, lang)
          .then((res) => {
            if (res?.synthesis) setSynthesis(res.synthesis);
            loadSession();
          })
          .catch(() => {});
      }
    }, 5000);
    toast(en ? "Removed from history" : "Đã xoá khỏi lịch sử", {
      action: {
        label: t.undo,
        onAction: () => {
          cancelled = true;
          clearTimeout(commitTimer);
          setHistory((prev) => [asm, ...prev]);
        }
      }
    });
  }

  async function handleSaveNote(e) {
    e?.preventDefault?.();
    if (!assessment?.id) return;
    setSavingNote(true);
    try {
      const res = await api.saveNote(assessment.id, noteInput);
      if (res?.assessment) {
        setAssessment(res.assessment);
        setHistory((prev) => prev.map((x) => (x.id === res.assessment.id ? res.assessment : x)));
      }
      toast.success(en ? "Note saved." : "Đã lưu ghi chú.");
    } catch (err) {
      toast(err.message || "Error");
    } finally {
      setSavingNote(false);
    }
  }

  async function handleAskCoach(questionText) {
    const q = (questionText ?? coachInput).trim();
    if (!assessment?.id || q.length < 3) return;
    setAskingCoach(true);
    try {
      const resp = await api.askFollowup(assessment.id, q, lang);
      if (resp.status === 402) {
        openPaywall(appDef.productKey, `asm:${assessment.id}`);
        return;
      }
      if (resp.data?.assessment) {
        setAssessment(resp.data.assessment);
        setHistory((prev) => prev.map((x) => (x.id === resp.data.assessment.id ? resp.data.assessment : x)));
      }
      setCoachInput("");
    } catch (err) {
      toast(err.message || "Error");
    } finally {
      setAskingCoach(false);
    }
  }

  function handleResetDevice() {
    resetDeviceSession();
    setAssessment(null);
    setBehaviorSnapshot(null);
    setPlaybookChecks({});
    setVaultState(loadVaultState());
    setDraft(null);
    setPhase("showcase");
    setTab("explore");
    loadSession();
    toast.success(en ? "Started fresh session." : "Đã tạo phiên làm việc mới.");
  }

  const proPriceText = fmtSpecPrice(pricing.pro_unlimited, en, en ? "$4.99" : "119.000 ₫");
  const singlePriceText = fmtSpecPrice(pricing[appDef.productKey], en, en ? appDef.priceEn : appDef.priceVi);
  const addonPriceText = fmtSpecPrice(pricing.addon_question, en, en ? "$0.99" : "25.000 ₫");
  const quotaCtaText = typeof t.quotaCta === "function" ? t.quotaCta(proPriceText) : t.quotaCta;

  const navOptions = [
    { value: "explore", label: t.navExplore },
    {
      value: "dna",
      label: synthesis?.completed_count > 0 ? `${t.navDna} (${synthesis.completed_count}/4)` : t.navDna
    },
    { value: "match", label: t.navMatch },
    { value: "profile", label: history.length > 0 ? `${t.navProfile} (${history.length})` : t.navProfile }
  ];

  const mobileNavOptions = [
    { value: "explore", label: en ? "Explore" : "Khám phá" },
    { value: "dna", label: synthesis?.completed_count > 0 ? `DNA ${synthesis.completed_count}/4` : "DNA" },
    { value: "match", label: en ? "Bonds" : "Hợp đôi" },
    { value: "profile", label: history.length > 0 ? `${en ? "Me" : "Hồ sơ"} (${history.length})` : (en ? "Me" : "Hồ sơ") }
  ];

  return (
    <>
      {/* SERENE MINIMAL HEADER — 3 CLEAN ELEMENTS, ZERO CLUTTER */}
      <header className="studio-header">
        <div className="studio-header-inner">
          <button
            type="button"
            className="flex items-center gap-2.5 text-left"
            onClick={() => {
              stopCamera();
              setTab("explore");
              setPhase("showcase");
            }}
          >
            <div className="grid size-8 place-items-center rounded-[10px] bg-[#111318] text-white dark:bg-white dark:text-[#0B101D] [&_svg]:size-4">
              <BrandIcon />
            </div>
            <span className="text-[16px] font-bold tracking-[-0.02em]">MIRRA</span>
          </button>

          <div className="desktop-tabs">
            <GlassTabs
              key={`nav-d-${dark ? "d" : "l"}`}
              aria-label="Navigation"
              size="md"
              value={tab}
              onValueChange={setTab}
              options={navOptions}
            />
          </div>

          <div className="flex items-center gap-2">
            <GlassButton
              size="md"
              aria-label={lang === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"}
              onClick={() => setLang((l) => (l === "vi" ? "en" : "vi"))}
            >
              {lang === "vi" ? "EN" : "VI"}
            </GlassButton>
            <div ref={darkBtnRef} className="inline-flex">
              <GlassButton
                size="md"
                className="w-10 !px-0"
                aria-label={
                  dark
                    ? (en ? "Switch to light mode" : "Chuyển giao diện sáng")
                    : (en ? "Switch to dark mode" : "Chuyển giao diện tối")
                }
                icon={dark ? <SunIcon /> : <MoonIcon />}
                onClick={() => runThemeSweep(darkBtnRef.current, !dark, setDark)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* MAIN STUDIO CANVAS */}
      <main className="studio-main">
        {bootError && (
          <div className="error-box">
            <AlertIcon />
            <div className="grid gap-2">
              <strong>{bootError}</strong>
              <GlassButton size="sm" onClick={loadSession}>
                {en ? "Retry" : "Thử lại"}
              </GlassButton>
            </div>
          </div>
        )}

        {/* TAB 1: EXPLORE */}
        {tab === "explore" && (
          <>
            {phase === "showcase" && draft && (
              <div className="card-soft row-between">
                <span className="t-sm ink-strong">
                  {t.draftResume(APPS[draft.appKey]?.name || draft.appKey, (draft.qIdx || 0) + 1, draft.depth || 6)}
                </span>
                <div className="btn-row">
                  <GlassButton size="sm" material="tinted" className="bg-[#0088FF] text-white" onClick={resumeDraft}>
                    {t.draftResumeBtn}
                  </GlassButton>
                  <GlassButton size="sm" onClick={clearDraft}>
                    {t.draftDiscard}
                  </GlassButton>
                </div>
              </div>
            )}

            {/* 1. SINGLE ICONIC SPATIAL HERO CANVAS (CALM, IMMERSIVE, ZERO CLUTTER) */}
            {phase === "showcase" && (
              <section className="hero-canvas">
                <AmbientAurora variant={activeApp} dark={dark} watermark={heroInfo.watermark} />

                {/* Top quiet whisper */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-num text-xs font-medium tracking-wider uppercase text-[var(--i-label2)]">
                      {heroInfo.code} / 04 · {appDef.name}
                    </span>
                    {(synthesis?.completed_count || 0) > 0 && (
                      <button
                        type="button"
                        onClick={() => setTab("dna")}
                        className="font-mono-num text-[11px] font-semibold text-[#0088FF] hover:underline"
                      >
                        DNA {synthesis.completed_count}/4 →
                      </button>
                    )}
                  </div>
                  <span className="text-xs font-medium text-[var(--i-label2)]">
                    {isPro
                      ? (en ? "MIRRA Pro Active" : "MIRRA Pro · Không giới hạn")
                      : (remRuns > 0 ? t.freeTriesLeft(remRuns, freeQuota) : t.outOfTries)}
                  </span>
                </div>

                {/* Main Split: Editorial Statement Left + Floating Liquid Glass Sculpture Right */}
                <div className="hero-grid">
                  <div className="grid gap-6">
                    <h1 className="hero-display">
                      {heroInfo[lang].pre}
                      <span className="serif-em">{heroInfo[lang].em}</span>
                      {heroInfo[lang].post}
                    </h1>
                    <p className="hero-lead">
                      {activeApp !== "firstglance" && quizDepth === 12
                        ? heroInfo[lang].lead.replace(/^6 /, "12 ")
                        : heroInfo[lang].lead}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <GlassActionButton
                        size="lg"
                        material="tinted"
                        className="bg-[#0088FF] text-white"
                        pendingLabel={en ? "Opening..." : "Đang mở..."}
                        successLabel={en ? "Ready" : "Bắt đầu"}
                        onAction={async () => startExperience(activeApp)}
                      >
                        {heroInfo[lang].cta}
                      </GlassActionButton>
                      {activeApp !== "firstglance" ? (
                        <GlassTabs
                          key={`depth-${dark ? "d" : "l"}`}
                          aria-label="Quiz depth"
                          size="sm"
                          value={String(quizDepth)}
                          onValueChange={(v) => setQuizDepth(Number(v))}
                          options={[
                            { value: "6", label: en ? "Quick · 6Q" : "Nhanh · 6 câu" },
                            { value: "12", label: en ? "Deep HD · 12Q" : "Đào sâu · 12 câu" }
                          ]}
                        />
                      ) : (
                        <span className="text-xs font-medium text-[var(--i-label2)]">
                          {en ? heroInfo.metaEn : heroInfo.metaVi}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Sculptural Floating WebGL2 Liquid Glass Preview Card */}
                  <div className="flex justify-center lg:justify-end">
                    <GlassCard
                      live
                      blur={3}
                      className="w-full max-w-[340px] p-7 grid gap-5 cursor-pointer"
                      onClick={() => startExperience(activeApp)}
                    >
                      <div className="flex items-center justify-between text-xs font-medium opacity-65">
                        <span>{appDef.name}</span>
                        <span className="font-mono-num">{en ? "LIVE PREVIEW" : "MÔ PHỎNG"}</span>
                      </div>

                      <div>
                        <div className="text-[64px] leading-none font-bold tracking-[-0.04em]">
                          <GlassCounter value={heroInfo.previewNum} />
                          <span className="text-[28px] font-semibold opacity-65">{heroInfo.previewSuffix}</span>
                        </div>
                        <p className="mt-2 text-sm font-semibold">
                          {en ? heroInfo.cardTagEn : heroInfo.cardTagVi}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-current/10 text-xs leading-relaxed opacity-70">
                        {en ? heroInfo.cardSubEn : heroInfo.cardSubVi}
                      </div>
                    </GlassCard>
                  </div>
                </div>

                {/* Bottom Quiet 4-Experience Switcher Dock */}
                <div className="hero-dock">
                  <div className="exp-selector" role="tablist" aria-label="Choose experience">
                    {APP_ORDER.map((key) => {
                      const h = HERO_SHOWCASE[key];
                      const doneApp = history.some((x) => x.app_key === key);
                      return (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          className="exp-chip"
                          aria-selected={activeApp === key}
                          onClick={() => setActiveApp(key)}
                        >
                          <span className="exp-chip-num">{h.code}</span>
                          <span>{APPS[key].name}</span>
                          {doneApp && <span className="size-1.5 rounded-full bg-[#34C759]" aria-label="Completed" />}
                        </button>
                      );
                    })}
                  </div>

                  <a
                    href="#curiosity-vault"
                    className="hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#0088FF] hover:underline"
                  >
                    {en ? "Explore 102+ Curiosity Cards ↓" : "Khám phá Kho 102+ Thẻ Tâm Lý ↓"}
                  </a>
                </div>
              </section>
            )}

            {/* 1.5 ENDLESS CURIOSITY VAULT & 1-SEC INSTINCT DECK (HIGH-RETENTION PLAYGROUND) */}
            {phase === "showcase" && (
              <CuriosityVault
                lang={lang}
                dark={dark}
                isPro={isPro}
                vaultState={vaultState}
                onVaultChange={setVaultState}
                onOpenPaywall={openPaywall}
                onShowToast={(msg) => toast.success(msg)}
              />
            )}

            {/* 2. SETUP STAGE (MindAge WebGL2 Slider / FirstGlance Biometric Scan) */}
            {phase === "setup" && (
              <div className="studio-narrow">
                <div className="zen-stage">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[var(--i-label2)]">
                      {appDef.name}
                    </span>
                    <GlassButton
                      size="sm"
                      className="w-8 !px-0"
                      aria-label={t.back}
                      icon={<CloseIcon />}
                      onClick={() => { stopCamera(); setPhase("showcase"); }}
                    />
                  </div>

                  {activeApp === "mindage" && (
                    <div className="zen-q-wrap">
                      <div className="grid gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#0088FF]">
                          {en ? "Step 0 · Baseline" : "Bước đầu · Tuổi giấy tờ"}
                        </span>
                        <h2 className="zen-q-title">
                          {en ? "How old are you on paper right now?" : "Tuổi thật hiện tại trên giấy tờ của bạn?"}
                        </h2>
                      </div>

                      <div className="plain-sub p-6">
                        <div className="flex items-baseline justify-between mb-3">
                          <span className="text-sm text-[var(--i-label2)]">{appCopy.ageLbl}</span>
                          <div className="text-[48px] leading-none font-bold tracking-tight text-[#0088FF]">
                            <GlassCounter value={realAge} />
                          </div>
                        </div>
                        <RangeSlider
                          label={en ? "Slide to set your paper age" : "Kéo để chỉnh tuổi giấy tờ"}
                          showValue={false}
                          value={realAge}
                          min={16}
                          max={72}
                          step={1}
                          size="lg"
                          restFrost={0.35}
                          color="#0088FF"
                          theme={dark ? "dark" : "light"}
                          onChange={(v) => {
                            setRealAge(v);
                            setLiveMentalAge(v);
                          }}
                        />
                      </div>

                      <div>
                        <GlassActionButton
                          size="lg"
                          material="tinted"
                          className="bg-[#0088FF] text-white"
                          pendingLabel={en ? "Starting..." : "Đang vào..."}
                          successLabel={en ? "Ready" : "Sẵn sàng"}
                          onAction={async () => {
                            qStartRef.current = Date.now();
                            setPhase("quiz");
                          }}
                        >
                          {appCopy.cta}
                        </GlassActionButton>
                      </div>
                    </div>
                  )}

                  {activeApp === "firstglance" && (
                    <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] items-center my-auto">
                      <div>
                        {camActive ? (
                          <div className="glance-hud h-[250px]">
                            <video ref={videoRef} playsInline muted className="glance-photo" />
                            <div className="hud-brackets"><span className="tl" /><span className="tr" /><span className="bl" /><span className="br" /></div>
                            <div className="scan-beam" />
                            <div className="hud-chip-tl">LIVE CAMERA</div>
                          </div>
                        ) : (
                          <FirstGlanceHUD score={84} />
                        )}
                      </div>

                      <div className="grid gap-4">
                        <h2 className="text-[24px] leading-snug font-bold tracking-tight">
                          {en ? "Choose a portrait or test a lighting style" : "Chọn ảnh chân dung hoặc thử 1 bối cảnh mẫu"}
                        </h2>
                        <p className="text-sm text-[var(--i-label2)]">
                          {en ? "Processed on-device. Raw photos are never stored." : "Quét pixel tại máy — tuyệt đối không lưu ảnh gốc lên server."}
                        </p>

                        <input ref={fileInputRef} type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                        <div className="flex flex-wrap gap-2">
                          <GlassButton
                            size="lg"
                            material="tinted"
                            className="bg-[#0088FF] text-white"
                            icon={<UploadIcon />}
                            onClick={() => fileInputRef.current?.click()}
                          >
                            {appCopy.upBtn}
                          </GlassButton>
                          {!camActive ? (
                            <GlassButton size="lg" icon={<CameraIcon />} onClick={startCamera}>
                              {appCopy.camBtn}
                            </GlassButton>
                          ) : (
                            <GlassButton
                              size="lg"
                              material="tinted"
                              className="bg-[#111318] text-white dark:bg-white dark:text-[#0B101D]"
                              icon={<CameraIcon />}
                              onClick={captureCamera}
                            >
                              {appCopy.captureBtn}
                            </GlassButton>
                          )}
                        </div>

                        {camError && (
                          <div className="error-box">
                            <AlertIcon />
                            <span>{camError}</span>
                          </div>
                        )}

                        <div className="grid gap-2.5 sm:grid-cols-2 pt-2">
                          {appCopy.samples.map((s) => (
                            <button key={s.id} type="button" className="sample-card-visual group" onClick={() => runSamplePhoto(s)}>
                              {s.art && (
                                <img src={s.art} alt={s.name} className="sample-thumb" loading="lazy" decoding="async" />
                              )}
                              <div className="grid gap-0.5 text-left min-w-0">
                                <span className="font-mono-num text-[10px] font-semibold uppercase tracking-wider text-[#0088FF]">
                                  {s.tag} · 0.3s
                                </span>
                                <span className="text-[13px] font-semibold leading-snug group-hover:text-[#0088FF] transition-colors">
                                  {s.name}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div />
                </div>
              </div>
            )}

            {/* 3. ZEN SINGLE-FOCUS QUIZ STAGE (NO NOISE, PURE FLOW) */}
            {phase === "quiz" && (() => {
              const idxs = sessionQIdxs.length
                ? sessionQIdxs
                : Array.from({ length: Math.min(appCopy.qs.length, quizDepth) }, (_, i) => i);
              const activeQs = idxs.map((i) => appCopy.qs[i]).filter(Boolean);
              const isLastStep = qIdx === activeQs.length - 1;
              const adaptiveQ = isLastStep ? buildAdaptiveProbe(activeApp, answers, lang) : null;
              const curQ = adaptiveQ || activeQs[qIdx] || appCopy.qs[0];
              const liveTelemetry = answers.length >= 2 ? analyzeQuizBehavior(activeApp, answers, timingsRef.current, lang) : null;
              const flashText = microFlash?.kind === "pol_m"
                ? (en ? "Structure leaning stronger" : "Nghiêng về Cấu trúc")
                : microFlash?.kind === "pol_f"
                  ? (en ? "Intuition signal rising" : "Tín hiệu Trực giác nổi bật")
                  : microFlash?.kind === "pol_bal"
                    ? (en ? "Balanced dual response" : "Nhịp cân bằng hai cực")
                    : microFlash?.kind === "mm"
                      ? (en ? `${microFlash.sec}s reflex logged` : `Ghi nhận phản xạ ${microFlash.sec} giây`)
                      : microFlash?.kind === "ma"
                        ? (en ? "Emotional age calibrated" : "Đang hiệu chỉnh tuổi cảm xúc")
                        : "";

              return (
              <div className="studio-narrow">
                <div className="zen-stage">
                  <div className="grid gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-num text-xs font-semibold text-[var(--i-label2)]">
                        {appDef.name} · {qIdx + 1} / {activeQs.length}
                      </span>
                      <div className="flex items-center gap-3">
                        {activeApp === "mindmirror" && (
                          <span className="font-mono-num text-xs font-semibold text-[#0088FF]">
                            {(timerMs / 1000).toFixed(1)}s
                          </span>
                        )}
                        <GlassButton
                          size="sm"
                          className="w-8 !px-0"
                          aria-label={t.exitQuiz}
                          icon={<CloseIcon />}
                          onClick={() => setPhase("showcase")}
                        />
                      </div>
                    </div>
                    <div className="zen-progress">
                      <div
                        className="zen-progress-bar"
                        style={{ width: `${Math.round(((qIdx + 1) / activeQs.length) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="zen-q-wrap" key={`q-${activeApp}-${qIdx}`}>
                    {adaptiveQ?.adaptiveTag && (
                      <span className="badge badge-blue">
                        <span className="dot" />
                        {adaptiveQ.adaptiveTag}
                      </span>
                    )}
                    <h2 className="zen-q-title">{curQ.q}</h2>
                    <div className="grid gap-3">
                      {curQ.opts.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`zen-opt ${pickedOptIdx === idx ? "picked" : ""}`}
                          role="radio"
                          aria-checked={pickedOptIdx === idx}
                          onClick={() => handlePickOption(opt, idx)}
                        >
                          <div className="flex items-center gap-3.5">
                            <span className="zen-key">{idx + 1}</span>
                            <span>{opt.t}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                    {liveTelemetry && (
                      <p className="font-mono-num text-[12px] text-[var(--i-label2)]">
                        {liveTelemetry.peerNote}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 text-xs text-[var(--i-label2)]">
                    <div>
                      {qIdx > 0 ? (
                        <button
                          type="button"
                          className="font-semibold hover:text-[var(--i-label)]"
                          onClick={stepBackQuiz}
                        >
                          ← {t.back}
                        </button>
                      ) : (
                        <span>{t.pressHint}</span>
                      )}
                    </div>
                    <span className="font-mono-num">
                      {activeApp === "polarity" && (
                        answers.length === 0 ? (
                          <span>{en ? "Calibrating signal..." : "Đang đo tín hiệu..."}</span>
                        ) : (
                          <>
                            {flashText ? `${flashText} · ` : ""}
                            <GlassCounter value={liveMp} />%
                          </>
                        )
                      )}
                      {activeApp === "mindage" && (
                        <>
                          {en ? "Est. age " : "Ước tính "}
                          <GlassCounter value={liveMentalAge} />
                        </>
                      )}
                      {activeApp === "mindmirror" && (flashText || (en ? "Reflex active" : "Đang đo phản xạ"))}
                    </span>
                  </div>
                </div>
              </div>
              );
            })()}

            {/* 4. REVEAL CEREMONY */}
            {phase === "ceremony" && (
              <div className="studio-narrow">
                <div className="zen-stage">
                  <ScanCeremony appKey={activeApp} lang={lang} />
                </div>
              </div>
            )}

            {/* 5. QUOTA WALL (HTTP 402) */}
            {phase === "quota" && (
              <div className="studio-narrow">
                <div className="zen-stage items-center text-center justify-center">
                  <div className="max-w-[460px] grid justify-items-center gap-5">
                    <div className="grid size-14 place-items-center rounded-2xl bg-[#FF8D28]/14 text-[#FF8D28] [&_svg]:size-6">
                      <LockIcon />
                    </div>
                    <h2 className="text-[28px] leading-tight font-bold tracking-tight">{t.quotaTitle(freeQuota)}</h2>
                    <p className="text-sm leading-relaxed text-[var(--i-label2)]">{t.quotaSub}</p>
                    <div className="w-full max-w-[340px]">
                      <GlassSlideToConfirm
                        size="lg"
                        mirror
                        fillClassName="bg-[#0088FF] text-white"
                        pendingLabel={en ? "Opening..." : "Đang mở..."}
                        successLabel={en ? "Ready" : "Sẵn sàng"}
                        resetAfter={1800}
                        onConfirm={() => openPaywall("pro_unlimited", "pro_unlimited")}
                      >
                        {quotaCtaText}
                      </GlassSlideToConfirm>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                      <button
                        type="button"
                        className="font-semibold text-[#0088FF] underline underline-offset-4"
                        onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                      >
                        {en ? "Or click to unlock" : "Hoặc bấm mở nhanh"}
                      </button>
                      {history.length > 0 && (
                        <button
                          type="button"
                          className="font-semibold text-[var(--i-label)] hover:text-[#0088FF]"
                          onClick={() => setTab("profile")}
                        >
                          {en ? "Saved reports →" : "Xem hồ sơ đã lưu →"}
                        </button>
                      )}
                      <button
                        type="button"
                        className="text-[var(--i-label2)] hover:text-[var(--i-label)]"
                        onClick={() => setPhase("showcase")}
                      >
                        {t.back}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 6. MUSEUM-GRADE RESULT REVEAL (CALM, SPACIOUS, IRRESISTIBLE SEALED ENVELOPE) */}
            {phase === "result" && assessment && (() => {
              const isPolStressed = assessment.app_key === "polarity" && stressed;
              const dispHeroNum = isPolStressed
                ? `${assessment.result.metrics?.fp ?? 49}% / ${assessment.result.metrics?.mp ?? 51}%`
                : assessment.result.hero_num;
              const hero = parseHeroParts(dispHeroNum);
              const auroraKey = isPolStressed ? "polarityStress" : assessment.app_key;

              return (
                <div className="studio-narrow">
                  {/* Top Quiet Breadcrumb */}
                  <div className="flex items-center justify-between gap-3 no-print">
                    <GlassButton size="sm" onClick={() => setPhase("showcase")}>
                      ← {en ? "All Experiences" : "Trang chính"}
                    </GlassButton>
                    <span className="font-mono-num text-xs text-[var(--i-label2)]">
                      {appDef.name} · {assessment.result.main_unlocked ? t.fullOpen : t.freeHalf}
                    </span>
                  </div>

                  {/* ACT 1: FLOATING LIQUID GLASS HERO CARD OVER AMBIENT AURORA */}
                  <section className="result-stage">
                    <AmbientAurora variant={auroraKey} dark={dark} watermark={hero.num !== null ? String(hero.num) : ""} />

                    <GlassCard live blur={3} className="relative z-10 w-full min-w-0 max-w-full p-4 sm:p-9 grid grid-cols-[minmax(0,1fr)] gap-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono-num text-xs font-semibold uppercase tracking-wider opacity-65">
                          {isPolStressed
                            ? (en ? "Stress Polarity Shift" : "Đảo cực khi áp lực")
                            : assessment.result.hero_sub}
                        </span>
                        {assessment.app_key === "polarity" && (
                          <GlassTabs
                            key={`stress-${dark ? "d" : "l"}`}
                            aria-label="State simulator"
                            size="sm"
                            value={stressed ? "stress" : "calm"}
                            onValueChange={(v) => setStressed(v === "stress")}
                            options={[
                              { value: "calm", label: en ? "Calm" : "Bình thường" },
                              { value: "stress", label: en ? "Under Stress" : "Khi áp lực" }
                            ]}
                          />
                        )}
                      </div>

                      <div className="text-[60px] sm:text-[72px] leading-none font-bold tracking-[-0.04em]">
                        {hero.num !== null ? (
                          <>
                            <GlassCounter value={hero.num} />
                            <span>{hero.rest}</span>
                          </>
                        ) : (
                          dispHeroNum
                        )}
                      </div>

                      <h1 className="text-[26px] sm:text-[30px] leading-tight font-bold tracking-tight">
                        {assessment.result.title}
                      </h1>
                      <p className="text-[16px] leading-relaxed opacity-80 max-w-[580px]">
                        {isPolStressed && assessment.result.stress_note
                          ? assessment.result.stress_note
                          : assessment.result.half_free}
                      </p>

                      {assessment.app_key === "firstglance" && (
                        <div className="pt-2 grid gap-4 sm:grid-cols-[180px_1fr] items-center">
                          <FirstGlanceHUD
                            score={assessment.result.metrics?.score || 80}
                            boost={enhanceBoost}
                            photoPreview={photoPreview}
                            compact
                          />
                          <div className="grid gap-3">
                            <div className="plain-sub !p-3.5">
                              <RangeSlider
                                label={en ? "Preview +14pt lighting fix" : "Kéo thử ánh sáng (+14 điểm)"}
                                value={enhanceBoost}
                                min={0}
                                max={100}
                                step={1}
                                size="lg"
                                restFrost={0.35}
                                color="#0088FF"
                                theme={dark ? "dark" : "light"}
                                onChange={setEnhanceBoost}
                              />
                            </div>
                            {photoPreview && enhanceBoost > 0 && (
                              <GlassButton
                                size="sm"
                                icon={<DownloadIcon />}
                                onClick={() => {
                                  downloadEnhancedPortrait(photoPreview, enhanceBoost);
                                  toast.success(en ? "Saved enhanced photo." : "Đã tải ảnh đã chỉnh sáng.");
                                }}
                              >
                                {en ? "Save Enhanced Photo" : "Tải ảnh chỉnh sáng"}
                              </GlassButton>
                            )}
                          </div>
                        </div>
                      )}

                      {assessment.app_key === "mindmirror" && (() => {
                        const geniuses = assessment.result.metrics?.geniuses || {};
                        const curKey = selectedGenius || assessment.result.metrics?.top_genius || "einstein";
                        return (
                          <div className="pt-2 grid gap-3">
                            <GlassTabs
                              key={`genius-${dark ? "d" : "l"}`}
                              aria-label="Compare genius"
                              size="sm"
                              value={curKey}
                              onValueChange={setSelectedGenius}
                              options={Object.entries(geniuses).map(([gk, g]) => ({
                                value: gk,
                                label: `${g.name.split(" ").pop()} ${g.pct}%`
                              }))}
                            />
                            {geniuses[curKey]?.note && (
                              <p className="text-xs opacity-75">{geniuses[curKey].note}</p>
                            )}
                          </div>
                        );
                      })()}

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 max-w-full min-w-0 no-print">
                        <div className="max-w-full min-w-0 overflow-x-auto no-scrollbar py-1 -my-1">
                          <GlassButtonGroup key={`share-grp-${dark ? "d" : "l"}`} material="clear" aria-label="Share" size="sm" className="share-pill-group">
                          <GlassButtonGroupItem
                            aria-label={t.saveStory}
                            onClick={() => {
                              downloadStoryPng(assessment.result, appDef.name, dark, "story");
                              toast.success(en ? "Saved 9:16 Story PNG" : "Đã tải ảnh Story 9:16");
                            }}
                          >
                            <DownloadIcon />
                            <span>9:16</span>
                          </GlassButtonGroupItem>
                          <GlassButtonGroupSeparator />
                          <GlassButtonGroupItem
                            aria-label={t.saveSquare}
                            onClick={() => {
                              downloadStoryPng(assessment.result, appDef.name, dark, "square");
                              toast.success(en ? "Saved 1:1 Card PNG" : "Đã tải ảnh 1:1");
                            }}
                          >
                            <ImageIcon />
                            <span>1:1</span>
                          </GlassButtonGroupItem>
                          <GlassButtonGroupSeparator />
                          <GlassButtonGroupItem aria-label={t.printPdf} onClick={() => window.print()}>
                            <PrintIcon />
                            <span>PDF</span>
                          </GlassButtonGroupItem>
                          <GlassButtonGroupSeparator />
                          <GlassButtonGroupItem aria-label={t.copyResult} onClick={() => copySummary(assessment)}>
                            {copiedId === assessment.id ? <CheckIcon /> : <CopyIcon />}
                            <span>{copiedId === assessment.id ? (en ? "OK" : "Xong") : (en ? "Copy" : "Chép")}</span>
                          </GlassButtonGroupItem>
                          </GlassButtonGroup>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <GlassButton
                            size="md"
                            icon={<LinkIcon />}
                            onClick={async () => {
                              const ok = await copyText(buildAppUrl({ share: assessment.share_slug }));
                              if (ok) toast.success(t.copied);
                            }}
                          >
                            {t.copyShareLink}
                          </GlassButton>
                          <GlassButton
                            size="md"
                            icon={<ShareIcon />}
                            onClick={() => {
                              setPairPendingId(assessment.id);
                              setTab("match");
                            }}
                          >
                            {t.invitePair}
                          </GlassButton>
                        </div>
                      </div>
                    </GlassCard>
                  </section>

                  {/* ACT 2: QUIET METRIC STRIP + BEHAVIORAL TELEMETRY */}
                  <div className={`metric-strip tone-${appDef.tone || "cobalt"} ${(assessment.result.bento || []).length > 4 ? "metric-strip-6" : ""}`}>
                    {(assessment.result.bento || []).map((b, i) => (
                      <div key={i} className="grid gap-1.5">
                        <span className="text-xs text-[var(--i-label2)]">{b.l}</span>
                        <strong className="num text-[24px] leading-tight font-bold">{b.v}</strong>
                        <div className="bar-bg">
                          <div className={`bar-fill ${b.c || ""}`} style={{ width: `${Math.min(100, Math.max(8, b.p || 50))}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {quizBehavior && assessment.app_key !== "firstglance" && (
                    <div className="telemetry-strip">
                      <span>
                        {en ? "Consistency" : "Độ nhất quán"}: <strong className="num text-[var(--i-label)]">{quizBehavior.consistency}%</strong>
                      </span>
                      <span>
                        {en ? "Reflex" : "Phản xạ"}: <strong className="num text-[var(--i-label)]">{quizBehavior.sec}s</strong> ({en ? `faster than ${quizBehavior.fasterPct}%` : `nhanh hơn ${quizBehavior.fasterPct}%`})
                      </span>
                      {quizBehavior.dominantSignal && (
                        <span>
                          {en ? "Pattern" : "Tín hiệu"}: <strong className="text-[#0088FF]">{quizBehavior.dominantSignal}</strong>
                        </span>
                      )}
                    </div>
                  )}

                  {/* ACT 3: LUXURY SEALED ENVELOPE (CLEAN, QUIET, HIGH-CONVERSION) */}
                  {assessment.result.main_unlocked && assessment.result.deep_text ? (
                    <section className={`sealed-envelope tone-${appDef.tone || "cobalt"}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[#34C759]">
                          {t.fullOpen}
                        </span>
                      </div>
                      <h2 className="text-[22px] font-bold tracking-tight">{assessment.result.deep_title}</h2>
                      <p className="text-[15px] leading-relaxed text-[var(--i-label2)]">{assessment.result.deep_text}</p>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="plain-sub">
                          <span className="badge badge-green">{t.doWeek}</span>
                          <ul className="grid gap-2 pl-4 text-sm list-disc">
                            {(assessment.result.do_list || []).map((line, i) => <li key={i}>{line}</li>)}
                          </ul>
                        </div>
                        <div className="plain-sub">
                          <span className="badge badge-red">{t.dontWeek}</span>
                          <ul className="grid gap-2 pl-4 text-sm list-disc">
                            {(assessment.result.dont_list || []).map((line, i) => <li key={i}>{line}</li>)}
                          </ul>
                        </div>
                      </div>

                      {assessment.app_key === "polarity" && (
                        <QuadrantChart
                          mp={assessment.result.metrics?.mp || 64}
                          ap={assessment.result.metrics?.ap || 70}
                          stressed={stressed}
                          stressNote={assessment.result.stress_note}
                          lang={lang}
                        />
                      )}
                      {assessment.app_key === "mindmirror" && (
                        <BellCurveChart score={assessment.result.metrics?.score || 84} label={`Top ${Math.max(2, 100 - (assessment.result.metrics?.score || 84))}%`} lang={lang} />
                      )}
                      {assessment.app_key === "firstglance" && (() => {
                        const fixes = buildFirstGlanceSmartFixes(assessment.result.metrics || {}, lang);
                        return (
                          <div className="grid gap-2.5 pt-2">
                            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
                              {en ? "RANKED OPTICAL GLOW-UP FIXES" : "3 CHỈNH SỬA QUANG HỌC ƯU TIÊN CAO NHẤT"}
                            </span>
                            <div className="grid gap-2.5 md:grid-cols-3">
                              {fixes.map((fx) => (
                                <div key={fx.key} className="plain-sub">
                                  <div className="flex items-center justify-between text-xs">
                                    <strong className="text-[var(--i-label)]">{fx.metricName}</strong>
                                    <span className="font-mono-num font-bold text-[#34C759]">{fx.lift}</span>
                                  </div>
                                  <p className="text-xs leading-relaxed text-[var(--i-label2)]">{fx.fix}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}

                      {assessment.app_key === "mindage" && (
                        <MindAgeBars
                          bio={assessment.result.metrics?.bio || realAge}
                          mental={assessment.result.metrics?.mental || 32}
                          finAge={assessment.result.metrics?.fin_age || 30}
                          socAge={assessment.result.metrics?.soc_age}
                          lang={lang}
                        />
                      )}

                      {/* INTERACTIVE 7-DAY PERSONALIZED RESET PLAYBOOK (LIVEN HABIT ENGINE) */}
                      {(() => {
                        const days = build7DayPlaybook(assessment, lang);
                        const doneCount = days.filter((d) => playbookChecks[d.day]).length;
                        return (
                          <div className="grid gap-3 pt-3 border-t border-[var(--i-sep)] no-print">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="grid gap-0.5">
                                <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#0088FF]">
                                  {en ? "YOUR 7-DAY RESET PLAYBOOK" : "LỘ TRÌNH THỰC HÀNH 7 NGÀY CÁ NHÂN HÓA"}
                                </span>
                                <strong className="text-base">
                                  {en ? "2 minutes a day to lock in your shift" : "2 phút mỗi ngày để khóa vững thói quen mới"}
                                </strong>
                              </div>
                              <span className="badge badge-green num">
                                {doneCount}/7 {en ? "days" : "ngày"}
                              </span>
                            </div>
                            <div className="bar-bg">
                              <div className="bar-fill green" style={{ width: `${Math.round((doneCount / 7) * 100)}%` }} />
                            </div>
                            <div className="grid gap-2">
                              {days.map((d) => {
                                const checked = Boolean(playbookChecks[d.day]);
                                return (
                                  <button
                                    key={d.day}
                                    type="button"
                                    className={`playbook-day ${checked ? "done" : ""}`}
                                    aria-pressed={checked}
                                    onClick={() => {
                                      const next = togglePlaybookDay(assessment.id, d.day);
                                      setPlaybookChecks({ ...next });
                                      if (next[d.day]) {
                                        toast.success(en ? `Day ${d.day} completed!` : `Đã xong Ngày ${d.day}!`);
                                      }
                                    }}
                                  >
                                    <span className={`playbook-check ${checked ? "on" : ""}`}>
                                      {checked && <CheckIcon />}
                                    </span>
                                    <div className="grid gap-0.5 text-left">
                                      <span className="text-xs font-bold">
                                        {en ? `Day ${d.day}` : `Ngày ${d.day}`} · {d.title}
                                      </span>
                                      <span className="text-xs text-[var(--i-label2)] leading-relaxed">{d.task}</span>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })()}
                    </section>
                  ) : (
                    <section className="sealed-envelope">
                      <div className="grid gap-2">
                        <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[#0088FF]">
                          {en
                            ? `PERSONALIZED FOR ${String(assessment.result.title || "").toUpperCase()} (${assessment.result.hero_num})`
                            : `NIÊM PHONG RIÊNG CHO ${String(assessment.result.title || "").toUpperCase()} (${assessment.result.hero_num})`}
                        </span>
                        <p className="serif-em text-[22px] leading-snug !text-[var(--i-label)]">
                          “{assessment.result.cliffhanger}”
                        </p>
                      </div>

                      <div className="sealed-lines">
                        {buildDynamicSealedPreviews(assessment, quizBehavior, lang).map((item, idx) => (
                          <div key={idx} className="sealed-item">
                            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--i-label2)]">
                              {item.tag}
                            </span>
                            <p className="text-[15px] leading-relaxed">
                              {item.pre}
                              <span className="frost-word" aria-hidden="true">{item.hidden}</span>
                              {item.post}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="grid gap-3 pt-2 no-print">
                        <GlassSlideToConfirm
                          size="lg"
                          mirror
                          fillClassName="bg-[#0088FF] text-white"
                          pendingLabel={en ? "Breaking seal..." : "Đang mở niêm phong..."}
                          successLabel={en ? "Checkout ready" : "Mở thanh toán"}
                          resetAfter={1800}
                          onConfirm={() => openPaywall(appDef.productKey, `asm:${assessment.id}`)}
                        >
                          {en
                            ? `Slide to unlock hidden 50% · ${singlePriceText}`
                            : `Trượt để mở 50% ẩn · ${singlePriceText}`}
                        </GlassSlideToConfirm>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--i-label2)] px-1">
                          <span>
                            {en ? "One-time unlock · No subscription" : "Trả 1 lần duy nhất · Không tự gia hạn"}
                          </span>
                          <button
                            type="button"
                            className="font-semibold text-[#0088FF] underline underline-offset-4"
                            onClick={() => openPaywall(appDef.productKey, `asm:${assessment.id}`)}
                          >
                            {t.unlockHalfBtn(singlePriceText)}
                          </button>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* ACT 4: 2 QUIET FOLLOW-UP QUESTIONS */}
                  <section className="grid gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{t.moreQTitle}</span>
                      <span className="font-mono-num text-xs text-[var(--i-label2)]">
                        {isPro || (assessment.result.addons || []).every((a) => a.unlocked)
                          ? (en ? "Included in MIRRA Pro" : "Đã mở sẵn trong MIRRA Pro")
                          : (typeof t.moreQPrice === "function" ? t.moreQPrice(addonPriceText) : t.moreQPrice)}
                      </span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      {(assessment.result.addons || []).map((ad) => (
                        <div key={ad.index} className="plain-panel !p-5 !gap-3">
                          <strong className="text-[15px] leading-snug">{ad.q}</strong>
                          {ad.unlocked && ad.a ? (
                            <p className="text-sm leading-relaxed text-[var(--i-label2)]">{ad.a}</p>
                          ) : (
                            <div className="pt-1 mt-auto no-print">
                              <GlassButton
                                size="sm"
                                icon={<LockIcon />}
                                onClick={() => openPaywall("addon_question", `asm:${assessment.id}:addon:${ad.index}`)}
                              >
                                {typeof t.revealAns === "function" ? t.revealAns(addonPriceText) : t.revealAns}
                              </GlassButton>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ACT 5: PERSONAL NOTE & MIRRA AI COACH Q&A */}
                  <section className="grid gap-4 md:grid-cols-2 no-print">
                    <form className="plain-panel !p-5 !gap-3" onSubmit={handleSaveNote}>
                      <div className="row">
                        <NoteIcon />
                        <strong className="t-h3">{t.noteTitle}</strong>
                      </div>
                      <textarea
                        className="input"
                        maxLength={500}
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                        placeholder={t.notePlaceholder}
                      />
                      <div className="row-between">
                        <span className="t-xs num">{noteInput.length}/500</span>
                        <GlassButton type="submit" size="sm" disabled={savingNote}>
                          {savingNote ? "..." : t.saveNote}
                        </GlassButton>
                      </div>
                    </form>

                    <div className="plain-panel !p-5 !gap-3">
                      <div className="row-between">
                        <strong className="t-h3">{t.coachTitle}</strong>
                        <span className={`badge ${assessment.result.main_unlocked ? "badge-green" : "badge-blue"}`}>
                          {assessment.result.main_unlocked
                            ? t.coachProTag
                            : (assessment.custom_qa || []).length >= 1
                              ? (en ? "1/1 free used" : "Đã dùng 1/1 miễn phí")
                              : t.coachFreeTag}
                        </span>
                      </div>
                      <p className="t-xs">{t.coachSub}</p>
                      <div className="persona-chips">
                        {(appCopy.coachPrompts || []).map((q, i) => (
                          <button
                            key={i}
                            type="button"
                            className="chip-btn !h-auto !py-1.5 text-left !whitespace-normal"
                            disabled={askingCoach}
                            onClick={() => handleAskCoach(q)}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                      <div className="row">
                        <input
                          className="input grow-min0"
                          maxLength={220}
                          value={coachInput}
                          onChange={(e) => setCoachInput(e.target.value)}
                          placeholder={t.coachPlaceholder}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAskCoach();
                            }
                          }}
                        />
                        <GlassButton
                          size="md"
                          material="tinted"
                          className="bg-[#0088FF] text-white"
                          disabled={askingCoach || coachInput.trim().length < 3}
                          icon={<SendIcon />}
                          onClick={() => handleAskCoach()}
                        >
                          {askingCoach ? "..." : t.coachAskBtn}
                        </GlassButton>
                      </div>
                      {(assessment.custom_qa || []).length > 0 && (
                        <div className="stack-xs">
                          {assessment.custom_qa.map((qa, idx) => (
                            <div key={idx} className="plain-sub !p-3">
                              <strong className="t-xs ink-strong">{qa.q}</strong>
                              <p className="t-sm">{qa.a}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </section>
                </div>
              );
            })()}
          </>
        )}

        {/* TAB 2: MIRRA DNA SYNTHESIS & DAILY CHECK-IN */}
        {tab === "dna" && (
          <div className="studio-narrow">
            <Suspense fallback={null}>
              <SynthesisView
                lang={lang}
                dark={dark}
                history={history}
                synthesis={synthesis}
                daily={daily}
                vaultState={vaultState}
                onDailyUpdated={setDaily}
                onStartApp={startExperience}
                onShowToast={(msg) => toast.success(msg)}
              />
            </Suspense>
          </div>
        )}

        {/* TAB 3: MATCH */}
        {tab === "match" && (
          <div className="studio-narrow">
            <Suspense fallback={null}>
              <PairView
                lang={lang}
                dark={dark}
                history={history}
                pairs={pairs}
                pricing={pricing}
                user={user}
                initialCode={initialPairCode}
                pendingAssessmentId={pairPendingId}
                onRequestUnlock={openPaywall}
                onShowToast={(msg) => toast.success(msg)}
                onPairsChanged={loadSession}
                refreshSignal={pairRefresh}
              />
            </Suspense>
          </div>
        )}

        {/* TAB 4: PROFILE VAULT, RECOVERY KEY, RECEIPTS & COMPARE */}
        {tab === "profile" && (
          <div className="studio-narrow">
            <Suspense fallback={null}>
              <ProfileView
                lang={lang}
                dark={dark}
                user={user}
                history={history}
                orders={orders}
                pricing={pricing}
                capabilities={capabilities}
                isPro={isPro}
                onToggleDark={() => runThemeSweep(darkBtnRef.current, !dark, setDark)}
                onChangeLang={setLang}
                onOpenPaywall={openPaywall}
                onOpenAssessment={openSavedAssessment}
                onDeleteHistory={handleDeleteHistory}
                onCopySummary={copySummary}
                copiedId={copiedId}
                onReloadSession={loadSession}
                onResetDevice={handleResetDevice}
                onShowToast={(msg) => toast.success(msg)}
              />
            </Suspense>
          </div>
        )}
      </main>

      {/* FLOATING MOBILE LIQUID GLASS DOCK */}
      <nav className="mobile-dock" aria-label="Mobile navigation">
        <GlassTabs
          key={`nav-m-${dark ? "d" : "l"}`}
          aria-label="Mobile tabs"
          size="sm"
          value={tab}
          onValueChange={setTab}
          options={mobileNavOptions}
        />
      </nav>

      <Suspense fallback={null}>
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
        <ShareModal
          shareData={shareData}
          lang={lang}
          onClose={() => setShareData(null)}
          onTryApp={(appKey) => {
            setShareData(null);
            startExperience(appKey);
          }}
        />
      </Suspense>

      <GlassToaster
        side="top"
        align="center"
        offset={68}
        className="w-[min(21rem,calc(100vw-2rem))]"
        labels={en ? { less: "Show less", clear: "Clear" } : { less: "Thu gọn", clear: "Xoá hết" }}
      />
    </>
  );
}
