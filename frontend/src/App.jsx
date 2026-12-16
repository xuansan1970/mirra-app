import React, { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./lib/api";
import { APPS, UI } from "./data/appsData";
import { analyzeElementPixels, downloadStoryPng } from "./lib/storyExport";
import {
  GlassActionButton,
  GlassBadge,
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
  CopyIcon,
  DownloadIcon,
  LockIcon,
  MoonIcon,
  ShareIcon,
  SparkIcon,
  SunIcon,
  UploadIcon
} from "./components/Icons";
import { BellCurveChart, BentoGrid, MindAgeBars, QuadrantChart } from "./components/Visuals";
import {
  FirstGlanceHUD,
  MindAgeOrbits,
  MindMirrorWeb,
  PolarityOrb,
  ScanCeremony
} from "./components/KineticArtwork";
import { LiquidPillBackdrop } from "./components/LiquidBackdrop";
import { PaywallSheet } from "./components/PaywallSheet";
import { PairView } from "./components/PairView";

const APP_ORDER = ["polarity", "mindmirror", "firstglance", "mindage"];

const GALLERY_CARDS = {
  polarity: {
    previewNum: 68,
    previewSuffix: "%",
    previewSubVi: "Nam tính · Nữ tính",
    previewSubEn: "Structure · Intuition",
    vi: {
      eyebrow: "30 giây · Bản năng ẩn",
      title: "Bên trong bạn thiên Nam tính hay Nữ tính?",
      hook: "Bạn nghĩ mình lý trí — cho tới khi áp lực lật ngược bản năng thật chỉ trong 1 câu nói."
    },
    en: {
      eyebrow: "30 sec · Hidden polarity",
      title: "Is your core drive Masculine or Feminine?",
      hook: "Most people guess wrong — until sudden stress flips the hidden side they conceal."
    }
  },
  mindmirror: {
    previewNum: 86,
    previewSuffix: "%",
    previewSubVi: "Gần nhất: Einstein",
    previewSubEn: "Closest: Einstein",
    vi: {
      eyebrow: "Phản xạ 0.1s · Thiên tài",
      title: "Não bộ bạn giống Einstein hay Edison?",
      hook: "Đo tốc độ phản xạ trực tiếp và lộ đúng 1 điểm nghẽn kìm ý tưởng lớn của bạn."
    },
    en: {
      eyebrow: "Live 0.1s reflex · Genius",
      title: "Are you wired like Einstein or Edison?",
      hook: "Benchmark raw reflex speed and expose the 1 habit slowing breakout scale."
    }
  },
  firstglance: {
    previewNum: 84,
    previewSuffix: "/100",
    previewSubVi: "Điểm tin cậy 0,3 giây",
    previewSubEn: "0.3s Trust Score",
    vi: {
      eyebrow: "Quét ảnh 0,3 giây · AI Vision",
      title: "Người lạ chấm bạn bao nhiêu điểm từ cái nhìn đầu?",
      hook: "Đa số ảnh đại diện mất oan 14 điểm độ tin cậy vì 2 tín hiệu ánh sáng vô thức."
    },
    en: {
      eyebrow: "0.3s photo scan · Vision",
      title: "How do strangers score you in 0.3 seconds?",
      hook: "Most portraits quietly lose 14 trust points from 2 fixable lighting cues."
    }
  },
  mindage: {
    previewNum: 34,
    previewSuffix: "",
    previewSubVi: "Tuổi tâm hồn · +8 năm",
    previewSubEn: "Mental Age · +8 yrs",
    vi: {
      eyebrow: "3 mốc tuổi thật",
      title: "Tuổi tâm hồn bạn đang già hay trẻ hơn giấy tờ?",
      hook: "Đối chiếu Sinh học · Cảm xúc · Tài chính để chỉ đúng điểm mù tình cảm & tiền bạc."
    },
    en: {
      eyebrow: "3-age gap audit",
      title: "Is your mental age older or younger than your ID?",
      hook: "Compare Biological, Emotional & Financial ages to reveal your repeating blindspot."
    }
  }
};

function parseHeroParts(heroNum = "") {
  const m = String(heroNum).match(/^(\d+)(.*)$/);
  if (!m) return { num: null, rest: String(heroNum) };
  return { num: parseInt(m[1], 10), rest: m[2] || "" };
}

function getVaultTeasers(appKey, lang) {
  const en = lang === "en";
  if (appKey === "polarity") {
    return [
      {
        lbl: en ? "01 · HIDDEN FLIP UNDER PRESSURE" : "01 · PHẢN XẠ LẬT NGƯỢC KHI BỊ DỒN ÉP",
        pre: en ? "When cornered, your mind silently shuts down " : "Khi bị dồn vào chân tường, bạn vô thức đóng khoá ",
        bar: 88,
        post: en ? " — pushing away the exact people trying to help." : " — khiến người thương cảm giác bị đẩy ra ngoài."
      },
      {
        lbl: en ? "02 · ENERGY MAGNET VS DRAIN" : "02 · KIỂU NGƯỜI HÚT BẠN VS RÚT CẠN PIN",
        pre: en ? "You lose 60% of focus around " : "Bạn mất hơn 60% năng lượng khi gặp kiểu người ",
        bar: 76,
        post: en ? " and thrive fastest with opposite warmth." : " nhưng lại bùng nổ khi đi cùng người ngược cực."
      },
      {
        lbl: en ? "03 · 7-DAY RESET RULE" : "03 · ĐÚNG 1 QUY TẮC GỠ TRONG 7 NGÀY",
        pre: en ? "Before reacting in heated talks, apply the " : "Trước khi chốt bất kỳ chuyện gì lúc căng thẳng, dùng luật ",
        bar: 62,
        post: en ? " reset + 2 weekly Do / Don't rules." : " + bảng Nên làm / Tránh ngay dành riêng cho bạn."
      }
    ];
  }
  if (appKey === "mindmirror") {
    return [
      {
        lbl: en ? "01 · THE 1 MISSING LEVER" : "01 · ĐÚNG 1 MẮT XÍCH BẠN ĐANG THIẾU",
        pre: en ? "Your biggest silent leak every week is " : "Lỗ hổng lớn nhất đang kìm ý tưởng của bạn là thói quen ",
        bar: 94,
        post: en ? " right before market launch." : " ngay trước bước chốt ra tiền thật."
      },
      {
        lbl: en ? "02 · YOUR IDEAL CO-FOUNDER" : "02 · MẢNH GHÉP CỘNG SỰ NHÂN ĐÔI TỐC ĐỘ",
        pre: en ? "Pairing your brain with a " : "Nếu ghép tư duy bạn với một cộng sự thiên về ",
        bar: 74,
        post: en ? " doubles execution speed in 30 days." : " tốc độ chuyển hoá ý tưởng sẽ tăng gấp đôi."
      },
      {
        lbl: en ? "03 · BREAKOUT PROTOCOL" : "03 · HÀNH ĐỘNG ĐỘT PHÁ TUẦN NÀY",
        pre: en ? "Cut 2 distracting habits and lock the " : "Cắt bỏ 2 thói quen gây loãng và khoá đúng nguyên tắc ",
        bar: 66,
        post: en ? " cadence used by breakout builders." : " trong bảng Nên làm / Tránh ngay."
      }
    ];
  }
  if (appKey === "firstglance") {
    return [
      {
        lbl: en ? "01 · SUBCONSCIOUS TRUST DRAG" : "01 · TÍN HIỆU VÔ THỨC KÉO TỤT ĐIỂM",
        pre: en ? "Strangers read a hidden signal of " : "Trong 300ms đầu, não người lạ đọc thấy tín hiệu ",
        bar: 86,
        post: en ? " around eye contrast and shoulder framing." : " ở vùng tương phản mắt và tỷ lệ khung vai."
      },
      {
        lbl: en ? "02 · 10-SECOND +14 PT FIX" : "02 · 2 CHỈNH SỬA 10 GIÂY TĂNG +14 ĐIỂM",
        pre: en ? "Adjusting facial exposure by " : "Chỉ cần tinh chỉnh ánh sáng góc ",
        bar: 60,
        post: en ? " instantly lifts perceived trust & authority." : " sẽ kéo điểm tin cậy và uy tín bật tăng rõ rệt."
      },
      {
        lbl: en ? "03 · BEST CHANNEL FIT" : "03 · ẢNH NÀY HỢP KÊNH NÀO NHẤT",
        pre: en ? "Strongest conversion edge on " : "Bức ảnh này đang vượt trội +16% khi dùng cho ",
        bar: 80,
        post: en ? " + Do / Don't checklist for your next shoot." : " kèm 4 nguyên tắc chụp ảnh ăn điểm ngay giây đầu."
      }
    ];
  }
  return [
    {
      lbl: en ? "01 · YOUR REPEATING BLINDSPOT" : "01 · ĐIỂM MÙ LẶP ĐI LẶP LẠI",
      pre: en ? "In love and money, silence triggers " : "Trong tình cảm và tiền bạc, sự mập mờ kích hoạt ",
      bar: 90,
      post: en ? " — repeating the exact same friction every year." : " — khiến cùng 1 kịch bản khó xử cứ quay lại."
    },
    {
      lbl: en ? "02 · HIDDEN MONEY LEAK" : "02 · PHẢN XẠ RÒ RỈ TIỀN KHI MỆT",
      pre: en ? "Under emotional fatigue, you default to " : "Lúc mệt cảm xúc, bạn hay vô thức ",
      bar: 76,
      post: en ? " costing clarity on big decisions." : " làm lệch kế hoạch tài chính dài hạn."
    },
    {
      lbl: en ? "03 · BOUNDARY RESET PLAYBOOK" : "03 · BẢNG NÊN LÀM / TRÁNH NGAY TUẦN NÀY",
      pre: en ? "Use the 1-sentence " : "Áp dụng quy tắc dừng ",
      bar: 62,
      post: en ? " rule to stop carrying unspoken weight solo." : " để bỏ bớt gánh nặng vô hình từ người khác."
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

  // gallery | setup | quiz | ceremony | result | quota
  const [phase, setPhase] = useState("gallery");
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [pickedOptIdx, setPickedOptIdx] = useState(-1);
  const [microFlash, setMicroFlash] = useState("");
  const [realAge, setRealAge] = useState(26);
  const [timerMs, setTimerMs] = useState(0);
  const qStartRef = useRef(Date.now());
  const timingsRef = useRef([]);
  const queuedPayloadRef = useRef(null);

  // Live morphing states during quiz
  const [liveMp, setLiveMp] = useState(54);
  const [liveGenius, setLiveGenius] = useState({ einstein: 64, edison: 64, davinci: 64, tesla: 64 });
  const [liveMentalAge, setLiveMentalAge] = useState(26);

  // FirstGlance camera & preview
  const [photoPreview, setPhotoPreview] = useState("");
  const [enhanceBoost, setEnhanceBoost] = useState(0);
  const [camActive, setCamActive] = useState(false);
  const [camError, setCamError] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  // Result state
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

  const t = UI[lang];
  const en = lang === "en";
  const appDef = APPS[activeApp];
  const appCopy = appDef[lang];

  const notify = useCallback((msg, opts = {}) => {
    toast(msg, opts);
  }, []);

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

  function launchApp(key) {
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
    setLiveGenius({ einstein: 64, edison: 64, davinci: 64, tesla: 64 });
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
    const minWait = new Promise((r) => setTimeout(r, 1850));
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
      setPhase("gallery");
      notify(err.message || (en ? "Connection error. Please retry." : "Lỗi kết nối. Thử lại nhé."));
    }
  }, [en, notify]);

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
      const mp = Math.max(16, Math.min(86, Math.round((mSum / Math.max(1, mSum + fSum)) * 100)));
      setLiveMp(mp);
      setMicroFlash(
        opt.m > opt.f
          ? (en ? `+${opt.m} Structure · Crisp Direction` : `+${opt.m} Cấu trúc · Trục lý trí nổi bật`)
          : opt.f > opt.m
            ? (en ? `+${opt.f} Intuition · High Resonance` : `+${opt.f} Trực giác · Bắt sóng cực nhanh`)
            : (en ? "Dual-Axis Balance · Rare Pivot" : "Cân bằng 2 cực · Chuyển mạch linh hoạt")
      );
    } else if (activeApp === "mindmirror") {
      const totals = { einstein: 40, edison: 40, davinci: 40, tesla: 40 };
      nextAnswers.forEach((a) => {
        Object.keys(totals).forEach((k) => { totals[k] += Math.round(((a.s?.[k] || 12) / 28) * 11); });
      });
      setLiveGenius(totals);
      const sec = (elapsed / 1000).toFixed(1);
      setMicroFlash(
        elapsed < 2200
          ? (en ? `${sec}s reflex · Faster than 82% of users` : `Phản xạ ${sec}s · Nhanh hơn 82% người chơi`)
          : (en ? `${sec}s deep scan · Pattern locked` : `Phản xạ ${sec}s · Phân tích sâu chính xác`)
      );
    } else if (activeApp === "mindage") {
      const dSum = nextAnswers.reduce((s, a) => s + (a.d || 5), 0);
      setLiveMentalAge(Math.max(16, Math.min(72, Math.round(realAge + dSum * 0.45))));
      setMicroFlash(
        opt.d > 0
          ? (en ? `Emotional maturity +${opt.d}` : `Độ chín cảm xúc +${opt.d}`)
          : (en ? `Youthful emotional radar ${opt.d}` : `Nhịp cảm xúc trẻ ${opt.d}`)
      );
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
    }, 260);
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
      setCamError(en ? "Camera unavailable. Upload a photo or pick a lighting preset." : "Trình duyệt chưa mở Camera. Chọn ảnh từ máy hoặc bấm 1 bối cảnh mẫu.");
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
      setCamError(en ? "Camera permission denied. Upload a photo or try a sample preset." : "Chưa cấp quyền Camera. Chọn ảnh từ máy hoặc bấm 1 bối cảnh mẫu.");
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
    toast.success(en ? "Seal broken! 100% hidden report unlocked." : "Đã phá niêm phong! Mở khoá 100% hồ sơ ẩn.");

    if (phase === "quota" && queuedPayloadRef.current && scopeKey === "pro_unlimited") {
      submitAssessment(queuedPayloadRef.current);
      return;
    }
    if (assessment?.id) {
      try {
        const fresh = await api.getAssessment(assessment.id);
        setAssessment(fresh.assessment);
      } catch {
        // already updated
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
    toast(en ? "Removed from archive" : "Đã xoá khỏi lịch sử", {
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
    toast.success(en ? "Synced & purchases restored" : "Đã đồng bộ & khôi phục gói đã mua");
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
      {/* ARCHITECTURAL RAIL HEADER WITH WEBGL2 LIQUID GLASS CONTROLS */}
      <header className="rail-header">
        <div className="rail-header-inner">
          <span className="rail-rivet l" aria-hidden="true" />
          <span className="rail-rivet r" aria-hidden="true" />

          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              className="flex items-center gap-2.5 text-left"
              onClick={() => {
                stopCamera();
                setTab("explore");
                setPhase("gallery");
              }}
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#0088FF] text-white shadow-sm [&_svg]:size-5">
                <BrandIcon />
              </div>
              <div className="min-w-0">
                <div className="text-[16px] leading-tight font-bold tracking-tight">MIRRA</div>
                <div className="hidden sm:block text-[11px] text-[var(--i-label2)]">{t.brandSub}</div>
              </div>
            </button>
            <div className="hidden md:block">
              <GlassBadge>{isPro ? "PRO" : "GLASS"}</GlassBadge>
            </div>
          </div>

          <div className="desktop-tabs">
            <GlassTabs
              aria-label="Main navigation"
              size="md"
              value={tab}
              onValueChange={setTab}
              options={navOptions}
            />
          </div>

          <div className="flex items-center gap-2">
            <GlassButton
              size="md"
              onClick={() => setLang((l) => (l === "vi" ? "en" : "vi"))}
              aria-label="Switch language"
            >
              {lang === "vi" ? "VI · EN" : "EN · VI"}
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

      {/* ARCHITECTURAL RAIL MAIN CANVAS */}
      <main className="rail-main">
        {bootError && (
          <div className="error-box">
            <AlertIcon />
            <div className="grid gap-2">
              <strong>{bootError}</strong>
              <GlassButton size="sm" onClick={loadSession}>
                {en ? "Retry" : "Kết nối lại"}
              </GlassButton>
            </div>
          </div>
        )}

        {/* TAB 1: EXPLORE */}
        {tab === "explore" && (
          <>
            {/* GALLERY: 4 REFRACTING LIQUID GLASS WELLS */}
            {phase === "gallery" && (
              <>
                <div className="flex flex-wrap items-end justify-between gap-4 pb-1">
                  <div className="grid gap-2 max-w-[640px]">
                    <span className="badge badge-blue">
                      <span className="dot" />
                      {en ? "LIQUID GLASS · 30s SELF-DISCOVERY" : "LIQUID GLASS · 30 GIÂY ĐỌC VỊ BẢN CHẤT ẨN"}
                    </span>
                    <h1 className="text-[30px] sm:text-[38px] leading-[1.14] font-bold tracking-[-0.03em]">
                      {en ? (
                        <>Discover the hidden side <span className="serif-em">that bends your choices.</span></>
                      ) : (
                        <>Chọn 1 câu hỏi khiến bạn <span className="serif-em">tò mò nhất</span> về chính mình.</>
                      )}
                    </h1>
                  </div>

                  <div className="flex items-center gap-2">
                    {isPro ? (
                      <span className="badge badge-green">
                        <span className="dot" />
                        {t.proBadgeFull || t.proBadge}
                      </span>
                    ) : (
                      <>
                        <span className={`badge ${remRuns > 0 ? "badge-green" : "badge-orange"}`}>
                          <span className="dot" />
                          {remRuns > 0 ? t.freeTriesLeft(remRuns, freeQuota) : t.outOfTries}
                        </span>
                        <GlassButton
                          size="sm"
                          material="tinted"
                          className="bg-[#0088FF] text-white"
                          icon={<SparkIcon />}
                          onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                        >
                          Pro
                        </GlassButton>
                      </>
                    )}
                  </div>
                </div>

                {/* 2x2 SIGNATURE LIQUID GLASS REFRACTION WELLS (just like liquidglass.onemorethink.dev Card showcase!) */}
                <section className="grid gap-5 md:grid-cols-2" aria-label="MIRRA Experiences">
                  {APP_ORDER.map((key) => {
                    const meta = GALLERY_CARDS[key];
                    const copy = meta[lang];
                    const item = APPS[key];
                    return (
                      <div
                        key={key}
                        className="lg-well lg-well-interactive cursor-pointer"
                        role="button"
                        tabIndex={0}
                        onClick={() => launchApp(key)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            launchApp(key);
                          }
                        }}
                      >
                        {/* Moving color pills refracted through real WebGL2 GlassCard */}
                        <div className="lg-well-stage">
                          <LiquidPillBackdrop variant={key} compact />
                          <GlassCard
                            live
                            blur={3}
                            className="relative z-10 w-[214px] p-4 grid gap-1.5 text-left"
                          >
                            <div className="flex items-center justify-between text-[11px] font-semibold opacity-70">
                              <span>{item.name}</span>
                              <span className="size-2 rounded-full bg-[#34C759]" />
                            </div>
                            <div className="text-[40px] leading-none font-bold tracking-tight num">
                              {meta.previewNum}
                              <span className="text-[20px] opacity-75">{meta.previewSuffix}</span>
                            </div>
                            <div className="text-xs font-medium opacity-75 pt-0.5">
                              {en ? meta.previewSubEn : meta.previewSubVi}
                            </div>
                          </GlassCard>
                        </div>

                        {/* Clean architectural well footer */}
                        <div className="px-6 pb-6 pt-2 flex flex-col gap-3">
                          <div className="grid gap-1.5">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0088FF]">
                              {copy.eyebrow}
                            </span>
                            <h2 className="text-[20px] leading-snug font-bold tracking-tight">{copy.title}</h2>
                            <p className="text-[14px] leading-relaxed text-[var(--i-label2)]">{copy.hook}</p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--i-sep)]">
                            <span className="text-xs font-medium text-[var(--i-label2)]">
                              {en ? "Free 50% preview" : "Xem trước 50% miễn phí"}
                            </span>
                            <GlassButton
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                launchApp(key);
                              }}
                            >
                              {en ? "Start →" : "Đo ngay →"}
                            </GlassButton>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </section>
              </>
            )}

            {/* ACTIVE IMMERSIVE EXPERIENCE */}
            {phase !== "gallery" && (
              <section className="plain-panel">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--i-sep)]">
                  <div className="flex items-center gap-2">
                    <GlassButton
                      size="sm"
                      onClick={() => {
                        stopCamera();
                        setPhase("gallery");
                      }}
                    >
                      ← {en ? "All 4 Apps" : "4 Trải nghiệm"}
                    </GlassButton>
                    <GlassBadge>{appDef.name}</GlassBadge>
                  </div>

                  <div className="flex items-center gap-2">
                    {isPro ? (
                      <span className="badge badge-green">
                        <span className="dot" />
                        {t.proBadge}
                      </span>
                    ) : (
                      <span className={`badge ${remRuns > 0 ? "badge-green" : "badge-orange"}`}>
                        <span className="dot" />
                        {remRuns > 0 ? t.freeTriesLeft(remRuns, freeQuota) : t.outOfTries}
                      </span>
                    )}
                  </div>
                </div>

                {/* SETUP: MINDAGE WEBGL2 RANGE SLIDER */}
                {phase === "setup" && activeApp === "mindage" && (
                  <div className="quiz-split">
                    <div className="lg-well">
                      <div className="lg-well-stage-tall">
                        <LiquidPillBackdrop variant="mindage" />
                        <GlassCard live blur={3} className="relative z-10 w-[236px] p-5 text-center grid gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider opacity-70">
                            {en ? "Biological Age" : "Tuổi giấy tờ"}
                          </span>
                          <div className="text-[56px] leading-none font-bold tracking-tight">
                            <GlassCounter value={realAge} />
                          </div>
                          <span className="text-xs opacity-70">
                            {en ? "Slide to lock your real age" : "Kéo thấu kính để chọn đúng tuổi"}
                          </span>
                        </GlassCard>
                      </div>
                    </div>

                    <div className="grid gap-5">
                      <span className="badge badge-blue">{en ? "STEP 0 · SET BASELINE" : "BƯỚC ĐẦU · CHỌN TUỔI GIẤY TỜ"}</span>
                      <h1 className="text-[28px] leading-tight font-bold tracking-tight">
                        {en ? "How old are you on paper right now?" : "Tuổi thật hiện tại trên giấy tờ của bạn?"}
                      </h1>
                      <div className="plain-sub p-5">
                        <RangeSlider
                          label={appCopy.ageLbl}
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
                      <GlassActionButton
                        size="lg"
                        material="tinted"
                        className="bg-[#0088FF] text-white"
                        pendingLabel={en ? "Starting..." : "Đang mở..."}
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

                {/* SETUP: FIRSTGLANCE BIOMETRIC SCANNER */}
                {phase === "setup" && activeApp === "firstglance" && (
                  <div className="quiz-split">
                    <div className="grid gap-3">
                      {camActive ? (
                        <div className="glance-hud h-[260px]">
                          <video ref={videoRef} playsInline muted className="glance-photo" />
                          <div className="hud-brackets"><span className="tl" /><span className="tr" /><span className="bl" /><span className="br" /></div>
                          <div className="scan-beam" />
                          <div className="hud-chip-tl">LIVE CAMERA</div>
                        </div>
                      ) : (
                        <FirstGlanceHUD score={84} />
                      )}
                      <div className="plain-sub flex items-center justify-between !py-2.5">
                        <span className="text-xs font-medium text-[var(--i-label2)]">
                          {en ? "On-device pixel scan · Raw photos never stored" : "Quét pixel tại máy · Không lưu ảnh gốc"}
                        </span>
                        <span className="font-mono-num text-xs font-bold text-[#34C759]">0.3s</span>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      <h1 className="text-[26px] leading-tight font-bold tracking-tight">
                        {GALLERY_CARDS.firstglance[lang].title}
                      </h1>
                      <p className="text-sm text-[var(--i-label2)]">{appCopy.hook}</p>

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
                            className="bg-[#1D1D1F] text-white dark:bg-white dark:text-[#0F1422]"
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

                      <div className="grid gap-2 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--i-label2)]">
                          {en ? "Or test instantly with 1 lighting preset" : "Hoặc chạm đo nhanh với 1 bối cảnh mẫu"}
                        </span>
                        {appCopy.samples.map((s) => (
                          <button key={s.id} type="button" className="q-opt !min-h-[50px] !py-3 text-sm" onClick={() => runSamplePhoto(s)}>
                            <span>{s.name}</span>
                            <span className="text-xs font-bold text-[#0088FF]">0.3s →</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* QUIZ: LIVE REFRACTING LIQUID GLASS COUNTER + TACTILE CARDS */}
                {phase === "quiz" && (
                  <div className="quiz-split">
                    <div className="lg-well">
                      <div className="lg-well-stage-tall">
                        <LiquidPillBackdrop variant={activeApp === "polarity" && qIdx >= 4 ? "polarityStress" : activeApp} />
                        <GlassCard live blur={3} className="relative z-10 w-[240px] p-5 text-center grid gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                            {activeApp === "polarity"
                              ? (en ? "Live Structure Ratio" : "Tỷ lệ Cấu trúc trực tiếp")
                              : activeApp === "mindmirror"
                                ? (en ? "Reflex Speed" : "Tốc độ phản xạ")
                                : (en ? "Estimated Mental Age" : "Tuổi tâm hồn ước tính")}
                          </span>
                          <div className="text-[52px] leading-none font-bold tracking-tight">
                            {activeApp === "polarity" && (
                              <>
                                <GlassCounter value={liveMp} />
                                <span className="text-2xl opacity-75">%</span>
                              </>
                            )}
                            {activeApp === "mindmirror" && (
                              <span className="font-mono-num">{(timerMs / 1000).toFixed(1)}s</span>
                            )}
                            {activeApp === "mindage" && <GlassCounter value={liveMentalAge} />}
                          </div>
                          <span className="text-xs font-medium opacity-80">
                            {microFlash || (en ? "Signal updates live on every tap" : "Tín hiệu dịch chuyển theo từng chạm")}
                          </span>
                        </GlassCard>
                      </div>
                    </div>

                    <div className="quiz-q-card" key={`q-${activeApp}-${qIdx}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="badge badge-blue num">{t.stepOf(qIdx + 1, appCopy.qs.length)}</span>
                        <span className="text-xs font-medium text-[var(--i-label2)]">{t.pressHint}</span>
                      </div>

                      <div className="prog-segs">
                        {appCopy.qs.map((_, i) => (
                          <div key={i} className={`prog-seg ${i < qIdx ? "done" : i === qIdx ? "now" : ""}`} />
                        ))}
                      </div>

                      <h2 className="text-[22px] leading-snug font-bold tracking-tight">{appCopy.qs[qIdx].q}</h2>

                      <div className="grid gap-2.5">
                        {appCopy.qs[qIdx].opts.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className={`q-opt ${pickedOptIdx === idx ? "picked" : ""}`}
                            role="radio"
                            aria-checked={pickedOptIdx === idx}
                            onClick={() => handlePickOption(opt, idx)}
                          >
                            <div className="flex items-center gap-3">
                              <span className="q-key num">{idx + 1}</span>
                              <span>{opt.t}</span>
                            </div>
                            <span className="q-dot" />
                          </button>
                        ))}
                      </div>

                      {qIdx > 0 && (
                        <div>
                          <GlassButton
                            size="sm"
                            onClick={() => {
                              setQIdx(qIdx - 1);
                              setAnswers((prev) => prev.slice(0, -1));
                              timingsRef.current = timingsRef.current.slice(0, -1);
                              qStartRef.current = Date.now();
                            }}
                          >
                            ← {t.back}
                          </GlassButton>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* CEREMONY */}
                {phase === "ceremony" && <ScanCeremony appKey={activeApp} lang={lang} />}

                {/* QUOTA WALL (HTTP 402) */}
                {phase === "quota" && (
                  <div className="max-w-[520px] mx-auto my-6 text-center grid justify-items-center gap-4">
                    <div className="grid size-16 place-items-center rounded-2xl bg-[#FF8D28]/15 text-[#FF8D28] [&_svg]:size-7">
                      <LockIcon />
                    </div>
                    <span className="badge badge-orange">
                      <span className="dot" />
                      {en ? "PROFILE COMPUTED · READY TO UNLOCK" : "HỒ SƠ CỦA BẠN ĐÃ ĐO XONG"}
                    </span>
                    <h2 className="text-[26px] leading-tight font-bold">{t.quotaTitle(freeQuota)}</h2>
                    <p className="text-sm text-[var(--i-label2)]">{t.quotaSub}</p>
                    <div className="w-full max-w-[360px]">
                      <GlassSlideToConfirm
                        size="lg"
                        mirror
                        fillClassName="bg-[#0088FF] text-white"
                        pendingLabel={en ? "Opening checkout..." : "Đang mở thanh toán..."}
                        successLabel={en ? "Ready" : "Sẵn sàng"}
                        resetAfter={1800}
                        onConfirm={() => openPaywall("pro_unlimited", "pro_unlimited")}
                      >
                        {t.quotaCta}
                      </GlassSlideToConfirm>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                      <GlassButton
                        size="md"
                        material="tinted"
                        className="bg-[#0088FF] text-white"
                        icon={<SparkIcon />}
                        onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                      >
                        {t.quotaCta}
                      </GlassButton>
                      <GlassButton size="md" onClick={() => setPhase("gallery")}>
                        {t.back}
                      </GlassButton>
                    </div>
                  </div>
                )}

                {/* RESULT: REFRACTING LIQUID GLASS HERO + CLASSIFIED VAULT WITH SLIDE-TO-UNLOCK */}
                {phase === "result" && assessment && (() => {
                  const hero = parseHeroParts(assessment.result.hero_num);
                  const backdropVariant =
                    assessment.app_key === "polarity" && stressed ? "polarityStress" : assessment.app_key;

                  return (
                    <div className="grid gap-6">
                      {/* 1. SIGNATURE LIQUID GLASS HERO SHOWCASE WELL */}
                      <div className="lg-well">
                        <div className="lg-well-stage-tall !p-6 sm:!p-8">
                          <LiquidPillBackdrop variant={backdropVariant} />

                          <div className="relative z-10 w-full grid gap-5 lg:grid-cols-[1.15fr_0.85fr] items-center">
                            <GlassCard live blur={3} className="p-6 grid gap-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={`badge ${assessment.result.main_unlocked ? "badge-green" : "badge-orange"}`}>
                                  <span className="dot" />
                                  {assessment.result.main_unlocked ? t.fullOpen : t.freeHalf}
                                </span>
                                <span className="badge badge-neu">
                                  {assessment.ai_source?.startsWith("gemini") ? "Gemini AI" : "MIRRA Core"}
                                </span>
                              </div>

                              <div className="text-[52px] leading-none font-bold tracking-tight">
                                {hero.num !== null ? (
                                  <>
                                    <GlassCounter value={hero.num} />
                                    <span>{hero.rest}</span>
                                  </>
                                ) : (
                                  assessment.result.hero_num
                                )}
                              </div>

                              <div className="text-xs font-bold uppercase tracking-wider text-[#0088FF]">
                                {assessment.result.hero_sub}
                              </div>
                              <h2 className="text-[22px] leading-snug font-bold tracking-tight">
                                {assessment.result.title}
                              </h2>
                              <p className="text-sm leading-relaxed opacity-80">{assessment.result.half_free}</p>

                              <div className="pt-2">
                                <GlassButtonGroup aria-label="Share actions" size="md">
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
                                    <span>{copiedId === assessment.id ? t.copied : t.copyShort || t.copyResult}</span>
                                  </GlassButtonGroupItem>
                                </GlassButtonGroup>
                              </div>
                            </GlassCard>

                            {/* Interactive Kinetic Widget beside Glass Hero */}
                            <GlassCard live blur={3} className="p-5 grid gap-3">
                              {assessment.app_key === "polarity" && (
                                <>
                                  <PolarityOrb
                                    mp={assessment.result.metrics?.mp || 66}
                                    fp={assessment.result.metrics?.fp || 34}
                                    stressed={stressed}
                                    compact
                                  />
                                  <GlassTabs
                                    aria-label="Stress simulation"
                                    size="sm"
                                    value={stressed ? "stress" : "calm"}
                                    onValueChange={(v) => setStressed(v === "stress")}
                                    options={[
                                      { value: "calm", label: en ? "Calm" : "Bình thường" },
                                      { value: "stress", label: en ? "Pressure" : "Khi áp lực" }
                                    ]}
                                  />
                                </>
                              )}

                              {assessment.app_key === "mindmirror" && (() => {
                                const geniuses = assessment.result.metrics?.geniuses || {};
                                const scores = {
                                  einstein: geniuses.einstein?.pct || 80,
                                  edison: geniuses.edison?.pct || 74,
                                  davinci: geniuses.davinci?.pct || 76,
                                  tesla: geniuses.tesla?.pct || 72
                                };
                                const curKey = selectedGenius || assessment.result.metrics?.top_genius || "einstein";
                                return (
                                  <>
                                    <MindMirrorWeb scores={scores} activeKey={curKey} compact />
                                    <GlassTabs
                                      aria-label="Compare genius"
                                      size="sm"
                                      value={curKey}
                                      onValueChange={setSelectedGenius}
                                      options={Object.entries(geniuses).map(([gk, g]) => ({
                                        value: gk,
                                        label: g.name.split(" ").pop()
                                      }))}
                                    />
                                  </>
                                );
                              })()}

                              {assessment.app_key === "firstglance" && (
                                <>
                                  <FirstGlanceHUD
                                    score={assessment.result.metrics?.score || 80}
                                    boost={enhanceBoost}
                                    photoPreview={photoPreview}
                                    compact
                                  />
                                  <RangeSlider
                                    label={en ? "Preview +14pt lighting fix" : "Thử kéo sáng tăng +14 điểm"}
                                    value={enhanceBoost}
                                    min={0}
                                    max={100}
                                    step={1}
                                    size="md"
                                    color="#0088FF"
                                    theme={dark ? "dark" : "light"}
                                    onChange={setEnhanceBoost}
                                  />
                                </>
                              )}

                              {assessment.app_key === "mindage" && (
                                <MindAgeOrbits
                                  bio={assessment.result.metrics?.bio || realAge}
                                  mental={assessment.result.metrics?.mental || 32}
                                  finAge={assessment.result.metrics?.fin_age || 30}
                                  compact
                                />
                              )}
                            </GlassCard>
                          </div>
                        </div>
                      </div>

                      {/* 2. BENTO METRICS + CLIFFHANGER */}
                      <BentoGrid items={assessment.result.bento || []} />

                      <div className="cliffhanger">{assessment.result.cliffhanger}</div>

                      {/* 3. CLASSIFIED BLIND-SPOT VAULT WITH REAL WEBGL2 SLIDE-TO-CONFIRM */}
                      {assessment.result.main_unlocked && assessment.result.deep_text ? (
                        <div className="vault-open">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <strong className="text-lg">{assessment.result.deep_title}</strong>
                            <span className="badge badge-green">
                              <span className="dot" />
                              {t.fullOpen}
                            </span>
                          </div>
                          <p className="text-[15px] leading-relaxed">{assessment.result.deep_text}</p>

                          <div className="grid gap-3 md:grid-cols-2">
                            <div className="plain-sub bg-[var(--i-card)]">
                              <span className="badge badge-green">{t.doWeek}</span>
                              <ul className="grid gap-1.5 pl-4 text-sm list-disc">
                                {(assessment.result.do_list || []).map((line, i) => <li key={i}>{line}</li>)}
                              </ul>
                            </div>
                            <div className="plain-sub bg-[var(--i-card)]">
                              <span className="badge badge-red">{t.dontWeek}</span>
                              <ul className="grid gap-1.5 pl-4 text-sm list-disc">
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
                        </div>
                      ) : (
                        <div className="vault-card">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="grid gap-1">
                              <span className="badge badge-orange">
                                <span className="dot" />
                                {en ? "3 HIDDEN PATTERNS DETECTED" : "PHÁT HIỆN 3 TÍN HIỆU ẨN TRONG HỒ SƠ CỦA BẠN"}
                              </span>
                              <strong className="text-[19px]">{assessment.result.deep_title}</strong>
                            </div>
                            <span className="text-xs font-semibold text-[var(--i-label2)]">
                              {en ? "84% of your type unlocked this" : "84% người cùng nhóm bạn đã mở phần này"}
                            </span>
                          </div>

                          <div className="grid gap-2.5">
                            {getVaultTeasers(assessment.app_key, lang).map((row, idx) => (
                              <div key={idx} className="vault-row">
                                <span className="vault-row-lbl">{row.lbl}</span>
                                <p className="vault-row-line">
                                  {row.pre}
                                  <span className="redact" style={{ width: row.bar }} aria-hidden="true" />
                                  {row.post}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* SIGNATURE LIQUID GLASS SLIDE-TO-UNLOCK + 1-TAP BUTTON */}
                          <div className="plain-sub lg-grid-bg p-5 grid gap-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <strong className="text-[15px] block">
                                  {en ? "Slide the glass lens to break the seal" : "Kéo thấu kính lỏng sang phải để phá niêm phong"}
                                </strong>
                                <span className="text-xs text-[var(--i-label2)]">
                                  {en ? "One-time unlock · No subscription · Instant reveal" : "Trả 1 lần bằng 1 ly cà phê · Không tự gia hạn · Mở ngay lập tức"}
                                </span>
                              </div>
                              <strong className="num text-lg text-[#0088FF]">
                                {en ? appDef.priceEn : appDef.priceVi}
                              </strong>
                            </div>

                            <GlassSlideToConfirm
                              size="lg"
                              mirror
                              fillClassName="bg-[#0088FF] text-white"
                              pendingLabel={en ? "Opening seal..." : "Đang mở két..."}
                              successLabel={en ? "Checkout ready" : "Mở thanh toán"}
                              resetAfter={1800}
                              onConfirm={() => openPaywall(appDef.productKey, `asm:${assessment.id}`)}
                            >
                              {en
                                ? `Slide to unlock · ${appDef.priceEn}`
                                : `Trượt để mở 50% ẩn · ${appDef.priceVi}`}
                            </GlassSlideToConfirm>

                            <div className="flex justify-end">
                              <GlassButton
                                size="md"
                                material="tinted"
                                className="bg-[#0088FF] text-white"
                                icon={<LockIcon />}
                                onClick={() => openPaywall(appDef.productKey, `asm:${assessment.id}`)}
                              >
                                {t.unlockHalfBtn(en ? appDef.priceEn : appDef.priceVi)}
                              </GlassButton>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 4. 2 FOLLOW-UP CURIOSITY QUESTIONS */}
                      <div className="grid gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <strong className="text-base">{t.moreQTitle}</strong>
                          <span className="badge badge-neu">{t.moreQPrice}</span>
                        </div>
                        <div className="grid gap-3 md:grid-cols-2">
                          {(assessment.result.addons || []).map((ad) => (
                            <div key={ad.index} className={`followup-card ${ad.unlocked ? "unlocked" : ""}`}>
                              <strong className="text-[15px] leading-snug">{ad.q}</strong>
                              {ad.unlocked && ad.a ? (
                                <p className="text-sm leading-relaxed text-[var(--i-label2)]">{ad.a}</p>
                              ) : (
                                <>
                                  <p className="text-xs text-[var(--i-label2)]">
                                    {en ? "Tailored answer for your profile " : "Câu trả lời riêng cho nhóm điểm của bạn "}
                                    <span className="redact" style={{ width: 68 }} aria-hidden="true" />
                                  </p>
                                  <div className="pt-1 mt-auto">
                                    <GlassButton
                                      size="sm"
                                      icon={<LockIcon />}
                                      onClick={() => openPaywall("addon_question", `asm:${assessment.id}:addon:${ad.index}`)}
                                    >
                                      {t.revealAns}
                                    </GlassButton>
                                  </div>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 5. VIRAL NEXT STEP */}
                      <div className="lg-well">
                        <div className="lg-well-stage !min-h-[140px] !p-5">
                          <LiquidPillBackdrop variant="firstglance" compact />
                          <GlassCard live blur={3} className="relative z-10 w-full p-5 flex flex-wrap items-center justify-between gap-4">
                            <div className="grid gap-1">
                              <strong className="text-base">
                                {en ? "Curious how well you sync with someone close?" : "Tò mò xem bạn & người ấy hợp nhau bao nhiêu %?"}
                              </strong>
                              <span className="text-xs opacity-75">
                                {en ? "Generate a 6-char code and uncover hidden friction points." : "Tạo mã 6 ký tự trong 1 chạm và soi đúng điểm dễ va chạm."}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <GlassButton
                                size="md"
                                material="tinted"
                                className="bg-[#0088FF] text-white"
                                icon={<ShareIcon />}
                                onClick={() => {
                                  setPairPendingId(assessment.id);
                                  setTab("match");
                                }}
                              >
                                {t.invitePair}
                              </GlassButton>
                              <GlassButton size="md" onClick={() => setPhase("gallery")}>
                                {en ? "Try Another App" : "Thử app khác"}
                              </GlassButton>
                            </div>
                          </GlassCard>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </section>
            )}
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
            onShowToast={(msg) => toast.success(msg)}
            refreshSignal={pairRefresh}
          />
        )}

        {/* TAB 3: PROFILE WITH WEBGL2 SWITCH & GLASS INPUTS */}
        {tab === "profile" && (
          <div className="grid gap-6">
            <div className="plain-panel">
              <div className="flex flex-wrap items-center justify-between gap-2">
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
                    icon={<SparkIcon />}
                    onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                  >
                    {t.quotaCta}
                  </GlassButton>
                )}
              </div>

              {history.length === 0 ? (
                <div className="plain-sub">
                  <p className="text-sm text-[var(--i-label2)]">{t.emptyHistory}</p>
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {history.map((item) => (
                    <div key={item.id} className="plain-sub gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="badge badge-blue">{APPS[item.app_key]?.name || item.app_key}</span>
                        <span className={`badge ${item.result.main_unlocked ? "badge-green" : "badge-neu"}`}>
                          {item.result.main_unlocked ? t.fullOpen : "50%"}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2.5">
                        <strong className="num text-[26px] font-bold text-[#0088FF]">{item.result.hero_num}</strong>
                        <strong className="text-[15px]">{item.result.title}</strong>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--i-label2)]">{item.result.half_free}</p>
                      <div className="flex flex-wrap gap-2 pt-1">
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
                <h2 className="text-[17px] font-bold">{t.syncTitle}</h2>
                <p className="text-xs text-[var(--i-label2)]">
                  {en
                    ? "Attach your email to restore MIRRA Pro and unlocked reports across iPhone, iPad, and desktop."
                    : "Gắn email để đồng bộ MIRRA Pro và toàn bộ báo cáo đã mở khoá khi đổi thiết bị."}
                </p>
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
                  className="bg-[#1D1D1F] text-white dark:bg-white dark:text-[#0F1422]"
                  pendingLabel={en ? "Syncing..." : "Đang lưu..."}
                  successLabel={en ? "Synced" : "Đã đồng bộ"}
                  resetAfter={1800}
                  onAction={handleSaveProfile}
                >
                  {t.saveProfile}
                </GlassActionButton>
              </div>

              <div className="plain-panel">
                <div className="flex items-center justify-between gap-3 py-1">
                  <div>
                    <div className="text-sm font-semibold">{t.darkMode}</div>
                    <div className="text-xs text-[var(--i-label2)]">#0F1422 Deep Navy · WebGL2 Switch</div>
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

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--i-sep)]">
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

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--i-sep)]">
                  <span className="text-sm text-[var(--i-label2)]">AI Engine</span>
                  <span className={`badge ${capabilities.ai_mode === "gemini_live" ? "badge-green" : "badge-blue"}`}>
                    <span className="dot" />
                    {capabilities.ai_mode === "gemini_live" ? `Gemini (${capabilities.ai_model})` : "MIRRA Core"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--i-sep)]">
                  <span className="text-sm text-[var(--i-label2)]">Payments</span>
                  <div className="flex items-center gap-2">
                    <span className={`badge ${(capabilities.stripe_live || capabilities.payos_live) ? "badge-green" : "badge-orange"}`}>
                      <span className="dot" />
                      {capabilities.stripe_live || capabilities.payos_live ? "Live" : "Sandbox"}
                    </span>
                    {!capabilities.stripe_live && !capabilities.payos_live && (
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
                    )}
                  </div>
                </div>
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

      {/* CHECKOUT SHEET */}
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

      {/* REAL WEBGL2 LIQUID GLASS TOASTER */}
      <GlassToaster side="bottom" align="end" />
    </>
  );
}
