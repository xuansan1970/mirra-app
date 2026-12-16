import React, { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./lib/api";
import { APPS, UI } from "./data/appsData";
import { analyzeElementPixels, downloadStoryPng } from "./lib/storyExport";
import {
  GlassActionButton,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassCounter,
  GlassSlideToConfirm,
  GlassTabs
} from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassToaster, toast } from "@/components/liquid-glass/glass-toast";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import {
  AlertIcon,
  BrandIcon,
  CameraIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  LockIcon,
  MoonIcon,
  ShareIcon,
  SunIcon,
  UploadIcon
} from "./components/Icons";
import { BellCurveChart, MindAgeBars, QuadrantChart } from "./components/Visuals";
import { FirstGlanceHUD, ScanCeremony } from "./components/KineticArtwork";
import { AmbientAurora } from "./components/LiquidBackdrop";
import { PaywallSheet } from "./components/PaywallSheet";
import { PairView } from "./components/PairView";

const APP_ORDER = ["polarity", "mindmirror", "firstglance", "mindage"];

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
      em: "Nam tính",
      post: " hay Nữ tính?",
      lead: "6 tình huống đời thực đo bản năng gốc — và chỉ ra khoảnh khắc áp lực làm đảo chiều con người bạn.",
      cta: "Bắt đầu đo Polarity"
    },
    en: {
      pre: "Is your core drive ",
      em: "Masculine",
      post: " or Feminine?",
      lead: "6 real-life scenarios mapping your baseline instinct — and the exact moment stress flips it.",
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
    metaVi: "3 Mốc tuổi thật",
    metaEn: "3-Age gap",
    cardTagVi: "Sinh học · Cảm xúc · Tài chính",
    cardTagEn: "Biological · Emotional · Financial",
    cardSubVi: "Lý giải vì sao bạn hay lệch nhịp với người cùng tuổi",
    cardSubEn: "Explains why same-age peers feel out of sync",
    vi: {
      pre: "Tuổi tâm hồn bạn đang ",
      em: "già",
      post: " hay trẻ hơn giấy tờ?",
      lead: "Đối chiếu tuổi Sinh học, Cảm xúc và Tài chính để lộ diện điểm mù lặp lại trong tình cảm & tiền bạc.",
      cta: "Đo tuổi MindAge"
    },
    en: {
      pre: "Is your mental age ",
      em: "older",
      post: " or younger than your ID?",
      lead: "Compare Biological, Emotional & Financial maturity to uncover your repeating blindspot.",
      cta: "Start MindAge"
    }
  }
};

function parseHeroParts(heroNum = "") {
  const m = String(heroNum).match(/^(\d+)(.*)$/);
  if (!m) return { num: null, rest: String(heroNum) };
  return { num: parseInt(m[1], 10), rest: m[2] || "" };
}

function getSealedPreviews(appKey, lang) {
  const en = lang === "en";
  if (appKey === "polarity") {
    return [
      {
        tag: en ? "01 · Under Pressure" : "01 · Khi bị dồn ép",
        pre: en ? "Your intuitive half silently locks shut, forcing you into " : "Phần trực giác của bạn tự động đóng khoá, đẩy bạn sang chế độ ",
        hidden: en ? "solo over-control and emotional withdrawal" : "tự gánh một mình và đẩy người thương ra xa",
        post: "."
      },
      {
        tag: en ? "02 · Magnetism" : "02 · Lực hút & Cạn pin",
        pre: en ? "You lose 60% of focus around " : "Bạn mất hơn 60% năng lượng trước kiểu người ",
        hidden: en ? "indirect passive communicators" : "nói bóng gió, mập mờ cảm xúc",
        post: "."
      },
      {
        tag: en ? "03 · 7-Day Reset" : "03 · Quy tắc gỡ 7 ngày",
        pre: en ? "Two concrete Do / Don't rituals tailored to " : "Bảng Nên làm / Tránh ngay dành riêng để giữ ",
        hidden: en ? "restore clarity in heated talks" : "thế cân bằng khi xảy ra xung đột",
        post: "."
      }
    ];
  }
  if (appKey === "mindmirror") {
    return [
      {
        tag: en ? "01 · Missing Lever" : "01 · Đúng 1 mắt xích thiếu",
        pre: en ? "The quiet habit capping your breakout results is " : "Thói quen lặp lại mỗi tuần đang kìm ý tưởng lớn của bạn là ",
        hidden: en ? "polishing models before real user proof" : "chờ mô hình hoàn hảo trước khi thử thị trường",
        post: "."
      },
      {
        tag: en ? "02 · Co-founder Fit" : "02 · Mảnh ghép cộng sự",
        pre: en ? "Doubling execution speed requires pairing with " : "Để nhân đôi tốc độ ra tiền, bạn cần ghép với người mạnh về ",
        hidden: en ? "relentless distribution and daily sales cadence" : "phân phối nội dung và chốt đơn tốc độ cao",
        post: "."
      },
      {
        tag: en ? "03 · Weekly Cadence" : "03 · Bảng hành động tuần",
        pre: en ? "Cut 2 energy leaks and lock " : "Cắt bỏ 2 nhánh gây loãng và khoá đúng ",
        hidden: en ? "one measurable conversion metric every Sunday" : "1 chỉ số chuyển đổi tạo dòng tiền mỗi tuần",
        post: "."
      }
    ];
  }
  if (appKey === "firstglance") {
    return [
      {
        tag: en ? "01 · Subconscious Cue" : "01 · Tín hiệu vô thức 0,3s",
        pre: en ? "Strangers subtly read guardedness around " : "Trong 300ms đầu, người lạ âm thầm đọc ra sự dè chừng ở ",
        hidden: en ? "eye shadow contrast and tight shoulder framing" : "vùng bóng dưới mắt và khung vai bị cắt sát",
        post: "."
      },
      {
        tag: en ? "02 · 10-Second +14pt Fix" : "02 · Chỉnh 10 giây tăng +14 điểm",
        pre: en ? "Two quick exposure & angle tweaks lift trust by " : "Chỉ 2 chỉnh sửa ánh sáng & bố cục kéo điểm tin cậy tăng ",
        hidden: en ? "up to +14 points immediately" : "thêm tới +14 điểm ngay lập tức",
        post: "."
      },
      {
        tag: en ? "03 · Best Channel" : "03 · Kênh phát huy mạnh nhất",
        pre: en ? "Your strongest advantage right now is on " : "Bức ảnh này vượt trội +16% khi đặt làm ảnh đại diện cho ",
        hidden: en ? "LinkedIn & high-trust business profiles" : "LinkedIn, hồ sơ công việc và gặp đối tác",
        post: "."
      }
    ];
  }
  return [
    {
      tag: en ? "01 · Repeating Blindspot" : "01 · Điểm mù lặp lại",
      pre: en ? "Ambiguous silence quietly pushes you into " : "Sự im lặng mập mờ âm thầm đẩy bạn vào phản xạ ",
      hidden: en ? "carrying unspoken standards completely solo" : "tự gánh kỳ vọng một mình rồi bất ngờ rút lui",
      post: "."
    },
    {
      tag: en ? "02 · Money Reflex" : "02 · Phản xạ tiền bạc khi mệt",
      pre: en ? "Under emotional fatigue, cash leaks through " : "Lúc mệt cảm xúc, tiền bạc dễ rò rỉ vì ",
      hidden: en ? "comfort spending or fear-driven hesitation" : "mua thưởng bốc đồng hoặc do dự bỏ lỡ cơ hội",
      post: "."
    },
    {
      tag: en ? "03 · Boundary Playbook" : "03 · Bảng Nên làm / Tránh ngay",
      pre: en ? "Apply one clear rule to protect " : "Áp dụng đúng 1 nguyên tắc rõ ranh giới để giữ ",
      hidden: en ? "emotional calm and financial discipline" : "bình tĩnh cảm xúc và kỷ luật tài chính",
      post: "."
    }
  ];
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
  const [bootError, setBootError] = useState("");

  // showcase | setup | quiz | ceremony | result | quota
  const [phase, setPhase] = useState("showcase");
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [pickedOptIdx, setPickedOptIdx] = useState(-1);
  const [microFlash, setMicroFlash] = useState("");
  const [realAge, setRealAge] = useState(26);
  const [timerMs, setTimerMs] = useState(0);
  const qStartRef = useRef(Date.now());
  const timingsRef = useRef([]);
  const queuedPayloadRef = useRef(null);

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
  const [stressed, setStressed] = useState(false);
  const [selectedGenius, setSelectedGenius] = useState("");
  const [copiedId, setCopiedId] = useState("");

  const [paywall, setPaywall] = useState({ open: false, productKey: "polarity_main", scopeKey: "polarity_main" });

  const [initialPairCode, setInitialPairCode] = useState("");
  const [initialPairToken, setInitialPairToken] = useState("");
  const [pairPendingId, setPairPendingId] = useState("");
  const [pairRefresh, setPairRefresh] = useState(0);

  const [emailInput, setEmailInput] = useState("");
  const [nameInput, setNameInput] = useState("");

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
      setEmailInput(data.user?.email || "");
      setNameInput(data.user?.display_name || "");
      setBootError("");
    } catch (e) {
      setBootError(e.message || "Could not reach MIRRA server.");
    }
  }, [lang]);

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

  function startExperience(key = activeApp) {
    stopCamera();
    setActiveApp(key);
    setQIdx(0);
    setAnswers([]);
    setPickedOptIdx(-1);
    setMicroFlash("");
    setAssessment(null);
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

  const submitAssessment = useCallback(async (payload) => {
    queuedPayloadRef.current = payload;
    setPhase("ceremony");
    const minWait = new Promise((r) => setTimeout(r, 1700));
    try {
      const [resp] = await Promise.all([api.assess(payload), minWait]);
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
      setPhase("showcase");
      toast(err.message || (en ? "Connection error. Please retry." : "Lỗi kết nối. Thử lại nhé."));
    }
  }, [en]);

  const handlePickOption = useCallback((opt, idx) => {
    if (pickedOptIdx >= 0) return;
    setPickedOptIdx(idx);
    const elapsed = Math.max(400, Date.now() - qStartRef.current);
    const nextTimings = [...timingsRef.current, elapsed];
    timingsRef.current = nextTimings;
    const nextAnswers = [...answers, opt];

    if (activeApp === "polarity") {
      const mSum = nextAnswers.reduce((s, a) => s + (a.m || 12), 0);
      const fSum = nextAnswers.reduce((s, a) => s + (a.f || 12), 0);
      setLiveMp(Math.max(16, Math.min(86, Math.round((mSum / Math.max(1, mSum + fSum)) * 100))));
      setMicroFlash(
        opt.m > opt.f
          ? (en ? "Structure leaning stronger" : "Nghiêng về Cấu trúc")
          : opt.f > opt.m
            ? (en ? "Intuition signal rising" : "Tín hiệu Trực giác nổi bật")
            : (en ? "Balanced dual response" : "Nhịp cân bằng hai cực")
      );
    } else if (activeApp === "mindmirror") {
      const sec = (elapsed / 1000).toFixed(1);
      setMicroFlash(en ? `${sec}s reflex logged` : `Ghi nhận phản xạ ${sec} giây`);
    } else if (activeApp === "mindage") {
      const dSum = nextAnswers.reduce((s, a) => s + (a.d || 5), 0);
      setLiveMentalAge(Math.max(16, Math.min(72, Math.round(realAge + dSum * 0.45))));
      setMicroFlash(en ? "Emotional age calibrated" : "Đang hiệu chỉnh tuổi cảm xúc");
    }

    const qs = APPS[activeApp][lang].qs;
    setTimeout(() => {
      setPickedOptIdx(-1);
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
    }, 220);
  }, [pickedOptIdx, answers, activeApp, lang, qIdx, realAge, en, submitAssessment]);

  useEffect(() => {
    if (tab !== "explore" || phase !== "quiz") return;
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      const idx = ["1", "2", "3"].indexOf(e.key);
      if (idx >= 0) {
        const opt = APPS[activeApp][lang].qs[qIdx]?.opts[idx];
        if (opt) handlePickOption(opt, idx);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab, phase, activeApp, lang, qIdx, handlePickOption]);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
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
    if (!videoRef.current) return;
    const { previewDataUrl, metrics } = analyzeElementPixels(videoRef.current, en ? "Live Camera" : "Camera trực tiếp");
    stopCamera();
    setPhotoPreview(previewDataUrl);
    submitAssessment({ app_key: "firstglance", lang, photo_metrics: metrics, photo_base64: previewDataUrl });
  }

  function runSamplePhoto(sample) {
    stopCamera();
    setPhotoPreview("");
    submitAssessment({
      app_key: "firstglance",
      lang,
      photo_metrics: { light: sample.light, contrast: sample.contrast, warmth: sample.warmth, symmetry: sample.symmetry, source: sample.name }
    });
  }

  function openPaywall(productKey, scopeKey) {
    setPaywall({ open: true, productKey, scopeKey });
  }

  async function handleOrderUnlocked(res, scopeKey) {
    if (res.user) setUser(res.user);
    if (res.history) setHistory(res.history);
    toast.success(en ? "Unlocked! Full hidden report is open." : "Đã mở khoá 100% phần ẩn.");

    if (phase === "quota" && queuedPayloadRef.current && scopeKey === "pro_unlimited") {
      submitAssessment(queuedPayloadRef.current);
      return;
    }
    if (assessment?.id) {
      try {
        const fresh = await api.getAssessment(assessment.id);
        setAssessment(fresh.assessment);
      } catch {
        // already synced
      }
    }
    if (tab === "match") setPairRefresh((n) => n + 1);
  }

  function copySummary(asm) {
    const r = asm.result;
    const text = `MIRRA · ${APPS[asm.app_key]?.name || asm.app_key}\n${r.hero_num} (${r.hero_sub})\n${r.title}\n${r.half_free}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(asm.id);
    toast.success(t.copied);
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

  function handleDeleteHistory(asm) {
    setHistory((prev) => prev.filter((item) => item.id !== asm.id));
    let cancelled = false;
    const commitTimer = setTimeout(() => {
      if (!cancelled) api.deleteAssessment(asm.id).catch(() => {});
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

  async function handleSaveProfile() {
    const res = await api.patchProfile({
      email: emailInput.trim() || null,
      display_name: nameInput.trim() || null,
      lang
    });
    setUser(res.user);
    await loadSession();
    toast.success(en ? "Saved & purchases restored" : "Đã lưu & khôi phục gói đã mua");
  }

  const freeQuota = user?.free_quota ?? capabilities.free_quota ?? 2;
  const usedRuns = user?.used_runs ?? 0;
  const remRuns = Math.max(0, freeQuota - usedRuns);
  const isPro = Boolean(user?.pro_unlimited);

  const navOptions = [
    { value: "explore", label: t.navExplore },
    { value: "match", label: t.navMatch },
    { value: "profile", label: history.length > 0 ? `${t.navProfile} (${history.length})` : t.navProfile }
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
              aria-label="Navigation"
              size="md"
              value={tab}
              onValueChange={setTab}
              options={navOptions}
            />
          </div>

          <div className="flex items-center gap-2">
            <GlassButton size="md" onClick={() => setLang((l) => (l === "vi" ? "en" : "vi"))}>
              {lang === "vi" ? "EN" : "VI"}
            </GlassButton>
            <GlassButton
              size="md"
              className="w-10 !px-0"
              aria-label={t.darkMode}
              icon={dark ? <SunIcon /> : <MoonIcon />}
              onClick={() => setDark((d) => !d)}
            />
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
            {/* 1. SINGLE ICONIC SPATIAL HERO CANVAS (CALM, IMMERSIVE, ZERO CLUTTER) */}
            {phase === "showcase" && (
              <section className="hero-canvas">
                <AmbientAurora variant={activeApp} dark={dark} watermark={heroInfo.watermark} />

                {/* Top quiet whisper */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="font-mono-num text-xs font-medium tracking-wider uppercase text-[var(--i-label2)]">
                    {heroInfo.code} / 04 · {appDef.name}
                  </span>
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
                    <p className="hero-lead">{heroInfo[lang].lead}</p>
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
                      <span className="text-xs font-medium text-[var(--i-label2)]">
                        {en ? heroInfo.metaEn : heroInfo.metaVi}
                      </span>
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
                        </button>
                      );
                    })}
                  </div>

                  <span className="hidden md:block text-xs text-[var(--i-label2)]">
                    {en ? "Free 50% preview · Unlock hidden report anytime" : "Xem trước 50% miễn phí · Mở khóa phần ẩn bất kỳ lúc nào"}
                  </span>
                </div>
              </section>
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
                          label=""
                          showValue={false}
                          value={realAge}
                          min={16}
                          max={72}
                          step={1}
                          size="lg"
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

                        <div className="grid gap-2 pt-2">
                          {appCopy.samples.map((s) => (
                            <button key={s.id} type="button" className="zen-opt !py-3.5 text-sm" onClick={() => runSamplePhoto(s)}>
                              <span>{s.name}</span>
                              <span className="font-mono-num text-xs font-semibold text-[#0088FF]">0.3s →</span>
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
            {phase === "quiz" && (
              <div className="studio-narrow">
                <div className="zen-stage">
                  <div className="grid gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-num text-xs font-semibold text-[var(--i-label2)]">
                        {appDef.name} · {qIdx + 1} / {appCopy.qs.length}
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
                          aria-label={t.back}
                          icon={<CloseIcon />}
                          onClick={() => setPhase("showcase")}
                        />
                      </div>
                    </div>
                    <div className="zen-progress">
                      <div
                        className="zen-progress-bar"
                        style={{ width: `${Math.round(((qIdx + 1) / appCopy.qs.length) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="zen-q-wrap" key={`q-${activeApp}-${qIdx}`}>
                    <h2 className="zen-q-title">{appCopy.qs[qIdx].q}</h2>
                    <div className="grid gap-3">
                      {appCopy.qs[qIdx].opts.map((opt, idx) => (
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
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2 text-xs text-[var(--i-label2)]">
                    <div>
                      {qIdx > 0 ? (
                        <button
                          type="button"
                          className="font-semibold hover:text-[var(--i-label)]"
                          onClick={() => {
                            setQIdx(qIdx - 1);
                            setAnswers((prev) => prev.slice(0, -1));
                            timingsRef.current = timingsRef.current.slice(0, -1);
                            qStartRef.current = Date.now();
                          }}
                        >
                          ← {t.back}
                        </button>
                      ) : (
                        <span>{t.pressHint}</span>
                      )}
                    </div>
                    <span className="font-mono-num">
                      {activeApp === "polarity" && (
                        <>
                          {microFlash ? `${microFlash} · ` : ""}
                          <GlassCounter value={liveMp} />%
                        </>
                      )}
                      {activeApp === "mindage" && (
                        <>
                          {en ? "Est. age " : "Ước tính "}
                          <GlassCounter value={liveMentalAge} />
                        </>
                      )}
                      {activeApp === "mindmirror" && (microFlash || (en ? "Reflex active" : "Đang đo phản xạ"))}
                    </span>
                  </div>
                </div>
              </div>
            )}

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
                        {t.quotaCta}
                      </GlassSlideToConfirm>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <button
                        type="button"
                        className="font-semibold text-[#0088FF] underline underline-offset-4"
                        onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                      >
                        {en ? "Or click to unlock" : "Hoặc bấm mở nhanh"}
                      </button>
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
              const hero = parseHeroParts(assessment.result.hero_num);
              const auroraKey = assessment.app_key === "polarity" && stressed ? "polarityStress" : assessment.app_key;

              return (
                <div className="studio-narrow">
                  {/* Top Quiet Breadcrumb */}
                  <div className="flex items-center justify-between gap-3">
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

                    <GlassCard live blur={3} className="relative z-10 p-7 sm:p-9 grid gap-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono-num text-xs font-semibold uppercase tracking-wider opacity-65">
                          {assessment.result.hero_sub}
                        </span>
                        {assessment.app_key === "polarity" && (
                          <GlassTabs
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
                          assessment.result.hero_num
                        )}
                      </div>

                      <h1 className="text-[26px] sm:text-[30px] leading-tight font-bold tracking-tight">
                        {assessment.result.title}
                      </h1>
                      <p className="text-[16px] leading-relaxed opacity-80 max-w-[580px]">
                        {assessment.result.half_free}
                      </p>

                      {assessment.app_key === "firstglance" && (
                        <div className="pt-2 grid gap-4 sm:grid-cols-[180px_1fr] items-center">
                          <FirstGlanceHUD
                            score={assessment.result.metrics?.score || 80}
                            boost={enhanceBoost}
                            photoPreview={photoPreview}
                            compact
                          />
                          <RangeSlider
                            label={en ? "Preview +14pt lighting fix" : "Kéo thử ánh sáng (+14 điểm)"}
                            value={enhanceBoost}
                            min={0}
                            max={100}
                            step={1}
                            size="md"
                            color="#0088FF"
                            theme={dark ? "dark" : "light"}
                            onChange={setEnhanceBoost}
                          />
                        </div>
                      )}

                      {assessment.app_key === "mindmirror" && (() => {
                        const geniuses = assessment.result.metrics?.geniuses || {};
                        const curKey = selectedGenius || assessment.result.metrics?.top_genius || "einstein";
                        return (
                          <div className="pt-2 grid gap-3">
                            <GlassTabs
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

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                        <GlassButtonGroup aria-label="Share" size="md">
                          <GlassButtonGroupItem
                            onClick={() => {
                              downloadStoryPng(assessment.result, appDef.name, dark);
                              toast.success(en ? "Saved 9:16 Story PNG" : "Đã tải ảnh Story 9:16");
                            }}
                          >
                            <DownloadIcon />
                            <span>{t.saveStory}</span>
                          </GlassButtonGroupItem>
                          <GlassButtonGroupSeparator />
                          <GlassButtonGroupItem onClick={() => copySummary(assessment)}>
                            {copiedId === assessment.id ? <CheckIcon /> : <CopyIcon />}
                            <span>{copiedId === assessment.id ? t.copied : (en ? "Copy" : "Sao chép")}</span>
                          </GlassButtonGroupItem>
                        </GlassButtonGroup>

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
                    </GlassCard>
                  </section>

                  {/* ACT 2: QUIET METRIC STRIP */}
                  <div className={`metric-strip ${(assessment.result.bento || []).length > 4 ? "metric-strip-6" : ""}`}>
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

                  {/* ACT 3: LUXURY SEALED ENVELOPE (CLEAN, QUIET, HIGH-CONVERSION) */}
                  {assessment.result.main_unlocked && assessment.result.deep_text ? (
                    <section className="sealed-envelope">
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
                        <QuadrantChart mp={assessment.result.metrics?.mp || 64} ap={assessment.result.metrics?.ap || 70} stressed={stressed} lang={lang} />
                      )}
                      {assessment.app_key === "mindmirror" && (
                        <BellCurveChart score={assessment.result.metrics?.score || 84} label={`Top ${Math.max(2, 100 - (assessment.result.metrics?.score || 84))}%`} lang={lang} />
                      )}
                      {assessment.app_key === "mindage" && (
                        <MindAgeBars bio={assessment.result.metrics?.bio || realAge} mental={assessment.result.metrics?.mental || 32} finAge={assessment.result.metrics?.fin_age || 30} lang={lang} />
                      )}
                    </section>
                  ) : (
                    <section className="sealed-envelope">
                      <div className="grid gap-2">
                        <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[#0088FF]">
                          {en ? "THE HIDDEN HALF · LOCKED" : "50% BẢN CHẤT ẨN · ĐANG NIÊM PHONG"}
                        </span>
                        <p className="serif-em text-[22px] leading-snug !text-[var(--i-label)]">
                          “{assessment.result.cliffhanger}”
                        </p>
                      </div>

                      <div className="sealed-lines">
                        {getSealedPreviews(assessment.app_key, lang).map((item, idx) => (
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

                      <div className="grid gap-3 pt-2">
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
                            ? `Slide to unlock hidden 50% · ${appDef.priceEn}`
                            : `Trượt để mở 50% ẩn · ${appDef.priceVi}`}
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
                            {t.unlockHalfBtn(en ? appDef.priceEn : appDef.priceVi)}
                          </button>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* ACT 4: 2 QUIET FOLLOW-UP QUESTIONS */}
                  <section className="grid gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{t.moreQTitle}</span>
                      <span className="font-mono-num text-xs text-[var(--i-label2)]">{t.moreQPrice}</span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      {(assessment.result.addons || []).map((ad) => (
                        <div key={ad.index} className="plain-panel !p-5 !gap-3">
                          <strong className="text-[15px] leading-snug">{ad.q}</strong>
                          {ad.unlocked && ad.a ? (
                            <p className="text-sm leading-relaxed text-[var(--i-label2)]">{ad.a}</p>
                          ) : (
                            <div className="pt-1 mt-auto">
                              <GlassButton
                                size="sm"
                                icon={<LockIcon />}
                                onClick={() => openPaywall("addon_question", `asm:${assessment.id}:addon:${ad.index}`)}
                              >
                                {t.revealAns}
                              </GlassButton>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              );
            })()}
          </>
        )}

        {/* TAB 2: MATCH */}
        {tab === "match" && (
          <div className="studio-narrow">
            <PairView
              lang={lang}
              history={history}
              user={user}
              initialCode={initialPairCode}
              initialShareToken={initialPairToken}
              pendingAssessmentId={pairPendingId}
              onRequestUnlock={openPaywall}
              onShowToast={(msg) => toast.success(msg)}
              refreshSignal={pairRefresh}
            />
          </div>
        )}

        {/* TAB 3: PROFILE */}
        {tab === "profile" && (
          <div className="studio-narrow">
            <div className="plain-panel">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-[22px] font-bold tracking-tight">{t.profileTitle}</h1>
                {isPro ? (
                  <span className="badge badge-green">
                    <span className="dot" />
                    {t.proBadgeFull || t.proBadge}
                  </span>
                ) : (
                  <GlassButton
                    size="sm"
                    material="tinted"
                    className="bg-[#0088FF] text-white"
                    onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                  >
                    {t.quotaCta}
                  </GlassButton>
                )}
              </div>

              {history.length === 0 ? (
                <p className="text-sm text-[var(--i-label2)]">{t.emptyHistory}</p>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {history.map((item) => (
                    <div key={item.id} className="plain-sub">
                      <div className="flex items-center justify-between text-xs text-[var(--i-label2)]">
                        <span className="font-semibold text-[var(--i-label)]">{APPS[item.app_key]?.name || item.app_key}</span>
                        <span>{item.result.main_unlocked ? t.fullOpen : "50%"}</span>
                      </div>
                      <div className="flex items-baseline gap-2.5">
                        <strong className="num text-[24px] font-bold text-[#0088FF]">{item.result.hero_num}</strong>
                        <strong className="text-sm">{item.result.title}</strong>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-2">
                        <GlassButton
                          size="sm"
                          material="tinted"
                          className="bg-[#0088FF] text-white"
                          onClick={() => openSavedAssessment(item)}
                        >
                          {en ? "Open" : "Xem lại"}
                        </GlassButton>
                        <GlassButton
                          size="sm"
                          icon={<DownloadIcon />}
                          onClick={() => downloadStoryPng(item.result, APPS[item.app_key]?.name || "MIRRA", dark)}
                        >
                          9:16
                        </GlassButton>
                        <GlassButton
                          size="sm"
                          material="tinted"
                          className="bg-[#FF383C]/12 text-[#FF383C]"
                          onClick={() => handleDeleteHistory(item)}
                        >
                          {t.delete}
                        </GlassButton>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="plain-panel">
                <h2 className="text-[16px] font-bold">{t.syncTitle}</h2>
                <GlassInput
                  size="md"
                  value={nameInput}
                  onValueChange={setNameInput}
                  placeholder={t.namePlaceholder}
                  clearLabel={en ? "Clear name" : "Xoá tên"}
                />
                <GlassInput
                  size="md"
                  type="email"
                  value={emailInput}
                  onValueChange={setEmailInput}
                  placeholder={t.syncPlaceholder}
                  clearLabel={en ? "Clear email" : "Xoá email"}
                />
                <GlassActionButton
                  size="md"
                  material="tinted"
                  className="bg-[#111318] text-white dark:bg-white dark:text-[#0B101D]"
                  pendingLabel={en ? "Saving..." : "Đang lưu..."}
                  successLabel={en ? "Saved" : "Đã lưu"}
                  resetAfter={1800}
                  onAction={handleSaveProfile}
                >
                  {t.saveProfile}
                </GlassActionButton>
              </div>

              <div className="plain-panel">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold">{t.darkMode}</div>
                    <div className="text-xs text-[var(--i-label2)]">#0B101D Deep Navy</div>
                  </div>
                  <Switch
                    checked={dark}
                    onChange={setDark}
                    label=""
                    size="md"
                    color="#34C759"
                    theme={dark ? "dark" : "light"}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--i-sep)]">
                  <span className="text-sm font-semibold">{t.language}</span>
                  <GlassTabs
                    aria-label="Language"
                    size="sm"
                    value={lang}
                    onValueChange={setLang}
                    options={[
                      { value: "vi", label: "VI" },
                      { value: "en", label: "EN" }
                    ]}
                  />
                </div>

                {!capabilities.stripe_live && !capabilities.payos_live && (
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--i-sep)]">
                    <span className="text-xs text-[var(--i-label2)]">Sandbox Mode</span>
                    <GlassButton
                      size="sm"
                      onClick={() => {
                        localStorage.removeItem("mirra_edge_state_v1");
                        localStorage.removeItem("mirra_device_token");
                        window.location.reload();
                      }}
                    >
                      {en ? "Reset Demo" : "Reset thử lại"}
                    </GlassButton>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FLOATING MOBILE LIQUID GLASS DOCK */}
      <nav className="mobile-dock" aria-label="Mobile navigation">
        <GlassTabs
          aria-label="Mobile tabs"
          size="sm"
          value={tab}
          onValueChange={setTab}
          options={navOptions}
        />
      </nav>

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

      <GlassToaster side="bottom" align="end" />
    </>
  );
}
