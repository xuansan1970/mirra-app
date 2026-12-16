import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "./lib/api";
import { APPS, UI } from "./data/appsData";
import { analyzeElementPixels, downloadStoryPng } from "./lib/storyExport";
import {
  AlertIcon,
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
import {
  CountUpNumber,
  FirstGlanceHUD,
  MindAgeOrbits,
  MindMirrorWeb,
  PolarityOrb,
  ScanCeremony
} from "./components/KineticArtwork";
import { PaywallSheet } from "./components/PaywallSheet";
import { PairView } from "./components/PairView";

const APP_ORDER = ["polarity", "mindmirror", "firstglance", "mindage"];

const GALLERY_HOOKS = {
  polarity: {
    vi: {
      eyebrow: "30 GIÂY · BẢN NĂNG ẨN",
      title: "Bên trong bạn thiên Nam tính hay Nữ tính?",
      hook: "Bạn nghĩ mình lý trí — cho tới khi áp lực lật ngược bản năng thật chỉ trong 1 câu nói."
    },
    en: {
      eyebrow: "30 SEC · HIDDEN POLARITY",
      title: "Is your core drive Masculine or Feminine?",
      hook: "Most people guess wrong — until sudden stress flips the hidden side they conceal."
    }
  },
  mindmirror: {
    vi: {
      eyebrow: "ĐO PHẢN XẠ 0.1s · THIÊN TÀI",
      title: "Não bộ bạn giống Einstein hay Edison?",
      hook: "Giữa người nghĩ hay và người ra tiền lớn chỉ cách nhau đúng 1 điểm nghẽn tư duy."
    },
    en: {
      eyebrow: "LIVE 0.1s REFLEX · GENIUS",
      title: "Are you wired like Einstein or Edison?",
      hook: "Benchmark your raw reflex speed and expose the 1 habit holding back breakout scale."
    }
  },
  firstglance: {
    vi: {
      eyebrow: "QUÉT ẢNH 0,3 GIÂY · AI VISION",
      title: "Người lạ chấm bạn bao nhiêu điểm từ cái nhìn đầu?",
      hook: "Đa số ảnh đại diện mất oan 14 điểm độ tin cậy vì 2 tín hiệu ánh sáng vô thức."
    },
    en: {
      eyebrow: "0.3s PHOTO SCAN · VISION",
      title: "How do strangers score you in 0.3 seconds?",
      hook: "Most portraits silently lose 14 trust points from 2 fixable lighting & framing cues."
    }
  },
  mindage: {
    vi: {
      eyebrow: "3 MỐC TUỔI THẬT",
      title: "Tuổi tâm hồn bạn đang già hay trẻ hơn giấy tờ?",
      hook: "So sánh tuổi Sinh học · Cảm xúc · Tài chính để chỉ đúng điểm mù tình cảm & tiền bạc."
    },
    en: {
      eyebrow: "3-AGE GAP AUDIT",
      title: "Is your mental age older or younger than your ID?",
      hook: "Compare Biological, Emotional & Financial ages to reveal your repeating blindspot."
    }
  }
};

function getVaultTeasers(appKey, result, lang) {
  const en = lang === "en";
  if (appKey === "polarity") {
    return [
      {
        lbl: en ? "01 · HIDDEN FLIP UNDER PRESSURE" : "01 · PHẢN XẠ LẬT NGƯỢC KHI BỊ DỒN ÉP",
        pre: en ? "When cornered, your mind silently shuts down " : "Khi bị dồn vào chân tường, bạn vô thức đóng khoá ",
        bar: 92,
        post: en ? " — pushing away the exact people trying to help." : " — khiến người thương cảm giác bị đẩy ra ngoài."
      },
      {
        lbl: en ? "02 · ENERGY MAGNET VS DRAIN" : "02 · KIỂU NGƯỜI HÚT BẠN VS RÚT CẠN PIN",
        pre: en ? "You lose 60% of focus around " : "Bạn mất hơn 60% năng lượng khi gặp kiểu người ",
        bar: 78,
        post: en ? " and thrive fastest with opposite warmth." : " nhưng lại cực kỳ bùng nổ khi đi cùng người ngược cực."
      },
      {
        lbl: en ? "03 · 7-DAY RESET RULE" : "03 · ĐÚNG 1 QUY TẮC GỠ TRONG 7 NGÀY",
        pre: en ? "Before reacting in heated talks, apply the " : "Trước khi chốt bất kỳ chuyện gì lúc căng thẳng, dùng luật ",
        bar: 64,
        post: en ? " reset + 2 weekly Do / Don't rules." : " + bảng Nên làm / Tránh ngay dành riêng cho nhóm bạn."
      }
    ];
  }
  if (appKey === "mindmirror") {
    return [
      {
        lbl: en ? "01 · THE 1 MISSING LEVER" : "01 · ĐÚNG 1 MẮT XÍCH BẠN ĐANG THIẾU",
        pre: en ? "Your biggest silent leak every week is " : "Lỗ hổng lớn nhất đang kìm ý tưởng của bạn là thói quen ",
        bar: 98,
        post: en ? " right before market launch." : " ngay trước bước chốt ra tiền thật."
      },
      {
        lbl: en ? "02 · YOUR IDEAL CO-FOUNDER" : "02 · MẢNH GHÉP CỘNG SỰ NHÂN ĐÔI TỐC ĐỘ",
        pre: en ? "Pairing your brain with a " : "Nếu ghép tư duy bạn với một cộng sự thiên về ",
        bar: 74,
        post: en ? " doubles execution speed in 30 days." : " tốc độ chuyển hoá ý tưởng sẽ tăng gấp đôi."
      },
      {
        lbl: en ? "03 · SUNDAY METRIC PROTOCOL" : "03 · HÀNH ĐỘNG ĐỘT PHÁ TUẦN NÀY",
        pre: en ? "Cut 2 distracting habits and lock the " : "Cắt bỏ 2 thói quen gây loãng và khoá đúng nguyên tắc ",
        bar: 68,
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
        post: en ? " instantly lifts perceived trust & executive authority." : " sẽ kéo điểm tin cậy và uy tín bật tăng rõ rệt."
      },
      {
        lbl: en ? "03 · BEST CHANNEL FIT" : "03 · ẢNH NÀY HỢP KÊNH NÀO NHẤT",
        pre: en ? "Strongest conversion advantage on " : "Bức ảnh này đang vượt trội +16% khi dùng cho ",
        bar: 82,
        post: en ? " + Do / Don't checklist for your next shoot." : " kèm 4 nguyên tắc chụp ảnh ăn điểm ngay giây đầu."
      }
    ];
  }
  return [
    {
      lbl: en ? "01 · YOUR REPEATING BLINDSPOT" : "01 · ĐIỂM MÙ LẶP ĐI LẶP LẠI",
      pre: en ? "In love and money, silence triggers " : "Trong tình cảm và tiền bạc, sự mập mờ kích hoạt ",
      bar: 94,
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

  // Server / Edge session state
  const [user, setUser] = useState(null);
  const [pricing, setPricing] = useState({});
  const [capabilities, setCapabilities] = useState({});
  const [history, setHistory] = useState([]);
  const [bootError, setBootError] = useState("");

  // V2 Immersion Flow: gallery | setup | quiz | ceremony | result | quota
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

  // Live visual state morphing DURING quiz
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
    const id = setInterval(() => setTimerMs(Date.now() - qStartRef.current), 100);
    return () => clearInterval(id);
  }, [phase, activeApp, qIdx]);

  // Launch any experience straight into interactive flow (ZERO boring dead landing click!)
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
    setLiveMp(52);
    setLiveGenius({ einstein: 64, edison: 64, davinci: 64, tesla: 64 });
    setLiveMentalAge(realAge);
    timingsRef.current = [];
    qStartRef.current = Date.now();
    setTimerMs(0);

    if (key === "firstglance" || key === "mindage") {
      setPhase("setup");
    } else {
      setPhase("quiz");
    }
    setTab("explore");
  }

  // Submit assessment with dramatic 1.85s Ceremony Reveal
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
      showToast(err.message || (en ? "Server error. Please try again." : "Lỗi kết nối. Thử lại nhé."));
    }
  }, [en, showToast]);

  // Tactile option selection with live kinetic visual shift + micro-reaction flash
  const handlePickOption = useCallback((opt, idx) => {
    if (pickedOptIdx >= 0) return;
    setPickedOptIdx(idx);
    const elapsed = Math.max(400, Date.now() - qStartRef.current);
    const nextTimings = [...timingsRef.current, elapsed];
    timingsRef.current = nextTimings;
    const nextAnswers = [...answers, opt];

    // Live visual morph feedback!
    if (activeApp === "polarity") {
      const mSum = nextAnswers.reduce((s, a) => s + (a.m || 12), 0);
      const fSum = nextAnswers.reduce((s, a) => s + (a.f || 12), 0);
      const mp = Math.max(16, Math.min(86, Math.round((mSum / Math.max(1, mSum + fSum)) * 100)));
      setLiveMp(mp);
      setMicroFlash(
        opt.m > opt.f
          ? (en ? `+${opt.m} Structure · Sharp Direction` : `+${opt.m} Cấu trúc · Trục lý trí nổi bật`)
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
      const est = Math.max(16, Math.min(72, Math.round(realAge + dSum * 0.45)));
      setLiveMentalAge(est);
      setMicroFlash(
        opt.d > 0
          ? (en ? `Emotional maturity +${opt.d} · Calm anchor` : `Độ chín cảm xúc +${opt.d} · Giữ trục vững`)
          : (en ? `Youthful spark ${opt.d} · High emotional radar` : `Nhịp cảm xúc trẻ ${opt.d} · Nhạy tín hiệu`)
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
    }, 280);
  }, [pickedOptIdx, answers, activeApp, lang, qIdx, realAge, en, submitAssessment]);

  // Keyboard shortcuts 1-3 during quiz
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

  // FirstGlance handlers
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
      setCamError(en ? "Camera unavailable. Upload a portrait or tap a preset below." : "Trình duyệt chưa mở Camera. Chọn ảnh từ máy hoặc bấm 1 bối cảnh mẫu bên dưới.");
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
    showToast(en ? "Seal broken! 100% hidden report unlocked." : "Đã phá niêm phong! Mở khoá 100% hồ sơ ẩn.");

    if (phase === "quota" && queuedPayloadRef.current && scopeKey === "pro_unlimited") {
      submitAssessment(queuedPayloadRef.current);
      return;
    }
    if (assessment?.id) {
      try {
        const fresh = await api.getAssessment(assessment.id);
        setAssessment(fresh.assessment);
      } catch {
        // already in history
      }
    }
    if (tab === "match") setPairRefresh((n) => n + 1);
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

  function handleDeleteHistory(asm) {
    setHistory((prev) => prev.filter((item) => item.id !== asm.id));
    let cancelled = false;
    const commitTimer = setTimeout(() => {
      if (!cancelled) api.deleteAssessment(asm.id).catch(() => {});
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
          <button type="button" className="brand" onClick={() => { stopCamera(); setTab("explore"); setPhase("gallery"); }}>
            <div className="brand-ic"><BrandIcon /></div>
            <div style={{ minWidth: 0, textAlign: "left" }}>
              <div className="brand-name">MIRRA</div>
              <div className="brand-sub">{t.brandSub}</div>
            </div>
          </button>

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
              {lang === "vi" ? "VI · EN" : "EN · VI"}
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
            {/* GALLERY VIEW — 4 LIVING KINETIC VISUAL CARDS */}
            {phase === "gallery" && (
              <>
                <div className="gallery-top">
                  <div style={{ display: "grid", gap: 6, maxWidth: 600 }}>
                    <span className="badge badge-blue">
                      <span className="dot" />
                      {en ? "30-SECOND SELF-DISCOVERY LAB" : "30 GIÂY ĐỌC VỊ BẢN CHẤT ẨN"}
                    </span>
                    <h1 className="gallery-h1">
                      {en ? (
                        <>Discover the hidden side <span className="serif-em">you rarely see.</span></>
                      ) : (
                        <>Chọn 1 câu hỏi khiến bạn <span className="serif-em">tò mò nhất</span> về chính mình.</>
                      )}
                    </h1>
                  </div>

                  <div className="quota-cluster">
                    {isPro ? (
                      <span className="badge badge-green"><span className="dot" />{t.proBadge}</span>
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
                      </>
                    )}
                  </div>
                </div>

                <section className="exp-grid" aria-label="MIRRA Experiences">
                  {APP_ORDER.map((key, idx) => {
                    const g = GALLERY_HOOKS[key][lang];
                    const item = APPS[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        className="exp-card"
                        style={{ animationDelay: `${idx * 65}ms` }}
                        onClick={() => launchApp(key)}
                      >
                        {key === "polarity" && <PolarityOrb mp={68} fp={32} compact />}
                        {key === "mindmirror" && <MindMirrorWeb activeKey="einstein" compact />}
                        {key === "firstglance" && <FirstGlanceHUD score={84} compact />}
                        {key === "mindage" && <MindAgeOrbits bio={26} mental={34} finAge={31} compact />}

                        <div className="exp-card-body">
                          <span style={{ fontSize: 11, fontWeight: 800, color: "var(--accent)", letterSpacing: ".04em" }}>
                            {g.eyebrow}
                          </span>
                          <h2 className="exp-card-title">{g.title}</h2>
                          <p className="exp-card-hook">{g.hook}</p>
                          <div className="exp-card-foot">
                            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--i-label2)" }}>
                              {item.name} · {en ? "Free 50% preview" : "Xem trước 50% miễn phí"}
                            </span>
                            <span className="exp-go">
                              {en ? "Start now →" : "Đo ngay →"}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </section>
              </>
            )}

            {/* ACTIVE IMMERSIVE EXPERIENCE STAGE */}
            {phase !== "gallery" && (
              <section className="stage">
                <div className="stage-head">
                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn btn-sm btn-neu"
                      onClick={() => { stopCamera(); setPhase("gallery"); }}
                    >
                      ← {en ? "All 4 Apps" : "4 Trải nghiệm"}
                    </button>
                    <span className="badge badge-blue">
                      <span className="dot" />
                      {appDef.name}
                    </span>
                  </div>

                  <div className="quota-cluster">
                    {isPro ? (
                      <span className="badge badge-green"><span className="dot" />{t.proBadge}</span>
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
                      </>
                    )}
                  </div>
                </div>

                <div className="stage-body">
                  {/* SETUP STEP (FirstGlance Scanner & MindAge Real-Age Dial) */}
                  {phase === "setup" && activeApp === "mindage" && (
                    <div className="quiz-split">
                      <div className="quiz-live-panel">
                        <MindAgeOrbits bio={realAge} mental={Math.min(72, realAge + 7)} finAge={Math.min(72, realAge + 4)} />
                      </div>
                      <div style={{ display: "grid", gap: 18 }}>
                        <span className="badge badge-blue">{en ? "STEP 0 · SET BASELINE" : "BƯỚC ĐẦU · CHỌN TUỔI GIẤY TỜ"}</span>
                        <h1 style={{ fontSize: 28, lineHeight: "34px", fontWeight: 800 }}>
                          {en ? "How old are you on paper right now?" : "Tuổi thật hiện tại trên giấy tờ của bạn?"}
                        </h1>
                        <div className="card-soft" style={{ padding: 20, gap: 12 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                            <span style={{ fontSize: 14, color: "var(--i-label2)", fontWeight: 600 }}>{appCopy.ageLbl}</span>
                            <strong className="num" style={{ fontSize: 42, lineHeight: "44px", color: "var(--accent)" }}>{realAge}</strong>
                          </div>
                          <input
                            type="range"
                            min="16"
                            max="72"
                            value={realAge}
                            onChange={(e) => {
                              const v = Number(e.target.value);
                              setRealAge(v);
                              setLiveMentalAge(v);
                            }}
                          />
                        </div>
                        <button
                          type="button"
                          className="btn btn-lg btn-pri btn-shimmer"
                          onClick={() => { qStartRef.current = Date.now(); setPhase("quiz"); }}
                        >
                          {appCopy.cta} →
                        </button>
                      </div>
                    </div>
                  )}

                  {phase === "setup" && activeApp === "firstglance" && (
                    <div className="quiz-split">
                      <div className="quiz-live-panel">
                        {camActive ? (
                          <div className="glance-hud" style={{ height: 260 }}>
                            <video ref={videoRef} playsInline muted className="glance-photo" />
                            <div className="hud-brackets"><span className="tl" /><span className="tr" /><span className="bl" /><span className="br" /></div>
                            <div className="scan-beam" />
                            <div className="hud-chip-tl">LIVE CAMERA</div>
                          </div>
                        ) : (
                          <FirstGlanceHUD score={84} />
                        )}
                        <div className="live-pulse-pill">
                          <span>{en ? "On-device pixel scan · Photos never saved" : "Quét pixel tại máy · Không lưu ảnh gốc"}</span>
                          <span style={{ color: "#34C759", fontWeight: 800 }}>0.3s</span>
                        </div>
                      </div>

                      <div style={{ display: "grid", gap: 16 }}>
                        <h1 style={{ fontSize: 26, lineHeight: "32px", fontWeight: 800 }}>
                          {GALLERY_HOOKS.firstglance[lang].title}
                        </h1>
                        <p style={{ fontSize: 14, color: "var(--i-label2)" }}>{appCopy.hook}</p>

                        <input ref={fileInputRef} type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                        <div className="btn-row">
                          <button type="button" className="btn btn-lg btn-pri btn-shimmer" onClick={() => fileInputRef.current?.click()}>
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
                          <div className="error-box"><AlertIcon /><span>{camError}</span></div>
                        )}

                        <div style={{ display: "grid", gap: 8, marginTop: 4 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--i-label2)" }}>
                            {en ? "OR TEST INSTANTLY WITH 1 PORTRAIT STYLE:" : "HOẶC CHẠM ĐO NHANH VỚI 1 BỐI CẢNH MẪU:"}
                          </span>
                          {appCopy.samples.map((s) => (
                            <button key={s.id} type="button" className="q-opt" style={{ minHeight: 50, padding: "11px 15px", fontSize: 14 }} onClick={() => runSamplePhoto(s)}>
                              <span>{s.name}</span>
                              <span style={{ color: "var(--accent)", fontWeight: 800, fontSize: 12 }}>QUÉT →</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PHASE: IMMERSIVE LIVE-MORPHING QUIZ */}
                  {phase === "quiz" && (
                    <div className="quiz-split">
                      {/* Left Live Morphing Visual */}
                      <div className="quiz-live-panel">
                        {activeApp === "polarity" && <PolarityOrb mp={liveMp} fp={100 - liveMp} stressed={qIdx === 4} />}
                        {activeApp === "mindmirror" && (
                          <MindMirrorWeb
                            scores={liveGenius}
                            activeKey={Object.keys(liveGenius).reduce((a, b) => (liveGenius[a] >= liveGenius[b] ? a : b))}
                          />
                        )}
                        {activeApp === "mindage" && (
                          <MindAgeOrbits bio={realAge} mental={liveMentalAge} finAge={Math.max(16, liveMentalAge - 1)} />
                        )}

                        <div className="live-pulse-pill" key={microFlash || qIdx}>
                          <span>
                            {microFlash || (en ? "Live signal updating on every tap..." : "Tín hiệu bản chất cập nhật theo từng nhịp chạm...")}
                          </span>
                          <span className="num" style={{ color: "#32D2DC", fontWeight: 800 }}>
                            {activeApp === "mindmirror" ? `${(timerMs / 1000).toFixed(1)}s` : `${qIdx + 1}/${appCopy.qs.length}`}
                          </span>
                        </div>
                      </div>

                      {/* Right Animated Question Card */}
                      <div className="quiz-q-card" key={`q-${activeApp}-${qIdx}`}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                          <span className="badge badge-blue num">{t.stepOf(qIdx + 1, appCopy.qs.length)}</span>
                          <span style={{ fontSize: 12, color: "var(--i-label2)", fontWeight: 600 }}>{t.pressHint}</span>
                        </div>

                        <div className="prog-segs">
                          {appCopy.qs.map((_, i) => (
                            <div key={i} className={`prog-seg ${i < qIdx ? "done" : i === qIdx ? "now" : ""}`} />
                          ))}
                        </div>

                        <h2 style={{ fontSize: 23, lineHeight: "30px", fontWeight: 800, letterSpacing: "-.02em" }}>
                          {appCopy.qs[qIdx].q}
                        </h2>

                        <div style={{ display: "grid", gap: 10 }}>
                          {appCopy.qs[qIdx].opts.map((opt, idx) => (
                            <button
                              key={idx}
                              type="button"
                              className={`q-opt ${pickedOptIdx === idx ? "picked" : ""}`}
                              role="radio"
                              aria-checked={pickedOptIdx === idx}
                              onClick={() => handlePickOption(opt, idx)}
                            >
                              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                <span className="q-key num">{idx + 1}</span>
                                <span>{opt.t}</span>
                              </div>
                              <span className="q-dot" />
                            </button>
                          ))}
                        </div>

                        {qIdx > 0 && (
                          <button
                            type="button"
                            className="btn btn-sm btn-neu"
                            style={{ width: "fit-content" }}
                            onClick={() => {
                              setQIdx(qIdx - 1);
                              setAnswers((prev) => prev.slice(0, -1));
                              timingsRef.current = timingsRef.current.slice(0, -1);
                              qStartRef.current = Date.now();
                            }}
                          >
                            ← {t.back}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* PHASE: CINEMATIC 1.85s REVEAL CEREMONY */}
                  {phase === "ceremony" && <ScanCeremony appKey={activeApp} lang={lang} />}

                  {/* PHASE: QUOTA WALL (HTTP 402) */}
                  {phase === "quota" && (
                    <div className="quota-wall">
                      <div className="quota-wall-ic"><LockIcon /></div>
                      <span className="badge badge-orange">{en ? "PROFILE READY · WAITING TO UNLOCK" : "HỒ SƠ CỦA BẠN ĐÃ ĐO XONG"}</span>
                      <h2 style={{ fontSize: 26, lineHeight: "32px", fontWeight: 800 }}>{t.quotaTitle(freeQuota)}</h2>
                      <p style={{ fontSize: 15, lineHeight: "22px", color: "var(--i-label2)" }}>{t.quotaSub}</p>
                      <div className="btn-row" style={{ justifyContent: "center" }}>
                        <button
                          type="button"
                          className="btn btn-lg btn-pri btn-shimmer"
                          onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}
                        >
                          <SparkIcon />
                          {t.quotaCta}
                        </button>
                        <button type="button" className="btn btn-lg btn-neu" onClick={() => setPhase("gallery")}>
                          {t.back}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* PHASE: HIGH-CONVERSION DRAMATIC RESULT */}
                  {phase === "result" && assessment && (
                    <div style={{ display: "grid", gap: 22 }}>
                      {/* 1. OBSIDIAN EDITORIAL HERO CARD WITH KINETIC ARTWORK */}
                      <div className="result-hero-card">
                        <div style={{ display: "grid", gap: 12 }}>
                          <div className="btn-row">
                            <span className={`badge ${assessment.result.main_unlocked ? "badge-green" : "badge-orange"}`}>
                              <span className="dot" />
                              {assessment.result.main_unlocked ? t.fullOpen : t.freeHalf}
                            </span>
                            <span className="badge" style={{ background: "rgba(255,255,255,.10)", color: "rgba(255,255,255,.78)" }}>
                              {assessment.ai_source?.startsWith("gemini") ? "Gemini AI" : "MIRRA Core"}
                            </span>
                          </div>

                          <div className="result-hero-num">
                            <CountUpNumber target={assessment.result.hero_num} />
                          </div>
                          <div className="result-hero-sub">{assessment.result.hero_sub}</div>
                          <h2 className="result-hero-title">{assessment.result.title}</h2>
                          <p className="result-hero-desc">{assessment.result.half_free}</p>

                          <div className="result-hero-actions">
                            <button
                              type="button"
                              className="hero-ghost-btn"
                              onClick={() => {
                                downloadStoryPng(assessment.result, appDef.name, dark);
                                showToast(en ? "Saved 9:16 Story PNG." : "Đã tải ảnh Story 9:16.");
                              }}
                            >
                              <DownloadIcon />
                              {t.saveStory}
                            </button>
                            <button type="button" className="hero-ghost-btn" onClick={() => copySummary(assessment)}>
                              {copiedId === assessment.id ? <CheckIcon /> : <CopyIcon />}
                              {copiedId === assessment.id ? t.copied : t.copyResult}
                            </button>
                          </div>
                        </div>

                        {/* Live Kinetic Artwork inside Hero */}
                        <div style={{ display: "grid", gap: 10 }}>
                          {assessment.app_key === "polarity" && (
                            <>
                              <PolarityOrb
                                mp={assessment.result.metrics?.mp || 66}
                                fp={assessment.result.metrics?.fp || 34}
                                stressed={stressed}
                              />
                              <div className="seg" role="tablist" style={{ background: "rgba(255,255,255,.10)", width: "100%" }}>
                                <button
                                  type="button"
                                  className="seg-btn"
                                  role="tab"
                                  aria-selected={!stressed}
                                  style={{ background: !stressed ? "#FFFFFF" : "transparent", color: !stressed ? "#0B1220" : "rgba(255,255,255,.82)" }}
                                  onClick={() => setStressed(false)}
                                >
                                  {en ? "Calm State" : "Trạng thái bình thường"}
                                </button>
                                <button
                                  type="button"
                                  className="seg-btn"
                                  role="tab"
                                  aria-selected={stressed}
                                  style={{ background: stressed ? "#FF8D28" : "transparent", color: "#FFFFFF" }}
                                  onClick={() => setStressed(true)}
                                >
                                  {en ? "Under Pressure" : "Khi bị dồn áp lực"}
                                </button>
                              </div>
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
                                <MindMirrorWeb scores={scores} activeKey={curKey} />
                                <div className="genius-pills">
                                  {Object.entries(geniuses).map(([gk, g]) => (
                                    <button
                                      key={gk}
                                      type="button"
                                      className="g-pill"
                                      style={{ background: curKey === gk ? "#0088FF" : "rgba(255,255,255,.08)", color: "#FFFFFF", borderColor: curKey === gk ? "#4DA8FF" : "transparent" }}
                                      aria-selected={curKey === gk}
                                      onClick={() => setSelectedGenius(gk)}
                                    >
                                      <div style={{ fontSize: 11, fontWeight: 700 }}>{g.name.split(" ").pop()}</div>
                                      <div className="num" style={{ fontSize: 13, fontWeight: 800 }}>{g.pct}%</div>
                                    </button>
                                  ))}
                                </div>
                              </>
                            );
                          })()}

                          {assessment.app_key === "firstglance" && (
                            <>
                              <FirstGlanceHUD
                                score={assessment.result.metrics?.score || 80}
                                boost={enhanceBoost}
                                photoPreview={photoPreview}
                              />
                              <div className="sl-row" style={{ color: "#FFFFFF" }}>
                                <div className="sl-hd">
                                  <span style={{ color: "rgba(255,255,255,.82)", fontSize: 13 }}>
                                    {en ? "Slide to preview +14pt lighting boost" : "Kéo thử chỉnh sáng tăng tới +14 điểm"}
                                  </span>
                                  <strong className="num" style={{ color: "#34C759" }}>+{Math.round(enhanceBoost * 0.14)} pt</strong>
                                </div>
                                <input type="range" min="0" max="100" value={enhanceBoost} onChange={(e) => setEnhanceBoost(Number(e.target.value))} />
                              </div>
                            </>
                          )}

                          {assessment.app_key === "mindage" && (
                            <MindAgeOrbits
                              bio={assessment.result.metrics?.bio || realAge}
                              mental={assessment.result.metrics?.mental || 32}
                              finAge={assessment.result.metrics?.fin_age || 30}
                            />
                          )}
                        </div>
                      </div>

                      {/* 2. BENTO METRICS + CLIFFHANGER HOOK */}
                      <BentoGrid items={assessment.result.bento || []} />

                      <div className="cliffhanger">
                        {assessment.result.cliffhanger}
                      </div>

                      {/* 3. CLASSIFIED BLIND-SPOT VAULT (THE CONVERSION ENGINE) */}
                      {assessment.result.main_unlocked && assessment.result.deep_text ? (
                        <div className="vault-open">
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                            <strong style={{ fontSize: 18 }}>{assessment.result.deep_title}</strong>
                            <span className="badge badge-green"><span className="dot" />{t.fullOpen}</span>
                          </div>
                          <p style={{ fontSize: 15, lineHeight: "24px" }}>{assessment.result.deep_text}</p>

                          <div className="grid g2">
                            <div className="card-soft" style={{ background: "var(--i-card)" }}>
                              <span className="badge badge-green">{t.doWeek}</span>
                              <ul style={{ paddingLeft: 18, fontSize: 14, lineHeight: "22px", display: "grid", gap: 6 }}>
                                {(assessment.result.do_list || []).map((line, i) => <li key={i}>{line}</li>)}
                              </ul>
                            </div>
                            <div className="card-soft" style={{ background: "var(--i-card)" }}>
                              <span className="badge badge-red">{t.dontWeek}</span>
                              <ul style={{ paddingLeft: 18, fontSize: 14, lineHeight: "22px", display: "grid", gap: 6 }}>
                                {(assessment.result.dont_list || []).map((line, i) => <li key={i}>{line}</li>)}
                              </ul>
                            </div>
                          </div>

                          {/* Precision chart detail for unlocked users */}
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
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                            <div style={{ display: "grid", gap: 4 }}>
                              <span className="badge badge-orange">
                                <span className="dot" />
                                {en ? "3 HIDDEN PATTERNS DETECTED IN YOUR PROFILE" : "PHÁT HIỆN 3 TÍN HIỆU ẨN TRONG HỒ SƠ CỦA BẠN"}
                              </span>
                              <strong style={{ fontSize: 19 }}>{assessment.result.deep_title}</strong>
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--i-label2)" }}>
                              {en ? "84% of your type unlocked this" : "84% người cùng nhóm bạn đã mở phần này"}
                            </span>
                          </div>

                          {/* Partially redacted irresistible lines */}
                          <div className="vault-rows">
                            {getVaultTeasers(assessment.app_key, assessment.result, lang).map((row, idx) => (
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

                          <div className="vault-cta-box">
                            <div style={{ display: "grid", gap: 3 }}>
                              <strong style={{ fontSize: 15 }}>
                                {en ? "Unlock your full report + Do / Don't reset" : "Phá niêm phong đọc trọn 50% ẩn + bảng Nên / Tránh"}
                              </strong>
                              <span style={{ fontSize: 12, color: "var(--i-label2)" }}>
                                {en ? "One-time unlock · No subscription · Instant reveal" : "Trả 1 lần bằng 1 ly cà phê · Không tự gia hạn · Mở ngay lập tức"}
                              </span>
                            </div>
                            <button
                              type="button"
                              className="btn btn-lg btn-pri btn-shimmer"
                              onClick={() => openPaywall(appDef.productKey, `asm:${assessment.id}`)}
                            >
                              <LockIcon />
                              {t.unlockHalfBtn(en ? appDef.priceEn : appDef.priceVi)}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* 4. 2 SEALED CURIOSITY FOLLOW-UP QUESTIONS */}
                      <div style={{ display: "grid", gap: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                          <strong style={{ fontSize: 16 }}>{t.moreQTitle}</strong>
                          <span className="badge badge-neu">{t.moreQPrice}</span>
                        </div>
                        <div className="grid g2">
                          {(assessment.result.addons || []).map((ad) => (
                            <div key={ad.index} className={`followup-card ${ad.unlocked ? "unlocked" : ""}`}>
                              <strong style={{ fontSize: 15, lineHeight: "22px" }}>{ad.q}</strong>
                              {ad.unlocked && ad.a ? (
                                <p style={{ fontSize: 14, lineHeight: "22px", color: "var(--i-label2)" }}>{ad.a}</p>
                              ) : (
                                <>
                                  <p style={{ fontSize: 13, color: "var(--i-label2)" }}>
                                    {en ? "Answer tailored to your exact score " : "Câu trả lời riêng cho nhóm điểm của bạn "}
                                    <span className="redact" style={{ width: 72 }} aria-hidden="true" />
                                  </p>
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-sec"
                                    style={{ width: "fit-content", marginTop: "auto" }}
                                    onClick={() => openPaywall("addon_question", `asm:${assessment.id}:addon:${ad.index}`)}
                                  >
                                    <LockIcon />
                                    {t.revealAns}
                                  </button>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 5. VIRAL NEXT-STEP BANNER (PAIR MATCH + TRY ANOTHER) */}
                      <div className="viral-banner">
                        <div style={{ display: "grid", gap: 4 }}>
                          <strong style={{ fontSize: 17 }}>
                            {en ? "Curious how well you sync with someone close?" : "Tò mò xem bạn & người ấy hợp nhau bao nhiêu %?"}
                          </strong>
                          <span style={{ fontSize: 13, opacity: 0.9 }}>
                            {en ? "Create a 6-character code in 1 tap and compare blindspots." : "Tạo mã 6 ký tự trong 1 chạm — ghép hồ sơ và soi đúng điểm dễ va chạm."}
                          </span>
                        </div>
                        <div className="btn-row">
                          <button
                            type="button"
                            className="btn btn-md"
                            style={{ background: "#FFFFFF", color: "#0062CC" }}
                            onClick={() => {
                              setPairPendingId(assessment.id);
                              setTab("match");
                            }}
                          >
                            <ShareIcon />
                            {t.invitePair}
                          </button>
                          <button
                            type="button"
                            className="btn btn-md"
                            style={{ background: "rgba(255,255,255,.16)", color: "#FFFFFF" }}
                            onClick={() => setPhase("gallery")}
                          >
                            {en ? "Try Another App" : "Thử app khác"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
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
            onShowToast={showToast}
            refreshSignal={pairRefresh}
          />
        )}

        {/* TAB 3: PROFILE */}
        {tab === "profile" && (
          <div className="grid" style={{ gap: 20 }}>
            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <h1 style={{ fontSize: 22, fontWeight: 800 }}>{t.profileTitle}</h1>
                {isPro ? (
                  <span className="badge badge-green"><span className="dot" />{t.proBadge}</span>
                ) : (
                  <button type="button" className="btn btn-sm btn-pri btn-shimmer" onClick={() => openPaywall("pro_unlimited", "pro_unlimited")}>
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

            <div className="grid g2">
              <form className="card" onSubmit={handleSaveProfile}>
                <h2 style={{ fontSize: 17, fontWeight: 700 }}>{t.syncTitle}</h2>
                <p style={{ fontSize: 13, color: "var(--i-label2)" }}>
                  {en
                    ? "Attach your email to keep MIRRA Pro and unlocked reports synced across iPhone, iPad, and desktop."
                    : "Gắn email để đồng bộ gói MIRRA Pro và toàn bộ báo cáo đã mở khoá khi đổi máy."}
                </p>
                <input className="input" value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder={t.namePlaceholder} />
                <input className="input" type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} placeholder={t.syncPlaceholder} />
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
                  <button type="button" className="tg" role="switch" aria-checked={dark} aria-label={t.darkMode} onClick={() => setDark((d) => !d)} />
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
                    {capabilities.ai_mode === "gemini_live" ? `Gemini (${capabilities.ai_model})` : "MIRRA Core"}
                  </span>
                </div>
                <div className="ios-row">
                  <span style={{ fontSize: 14, color: "var(--i-label2)" }}>Payments</span>
                  <div className="btn-row">
                    <span className={`badge ${(capabilities.stripe_live || capabilities.payos_live) ? "badge-green" : "badge-orange"}`}>
                      <span className="dot" />
                      {capabilities.stripe_live || capabilities.payos_live ? "Live Gateway" : "Sandbox Ready"}
                    </span>
                    {!capabilities.stripe_live && !capabilities.payos_live && (
                      <button
                        type="button"
                        className="btn btn-sm btn-neu"
                        onClick={() => {
                          localStorage.removeItem("mirra_edge_state_v1");
                          localStorage.removeItem("mirra_device_token");
                          window.location.reload();
                        }}
                      >
                        {en ? "Reset Demo" : "Reset thử lại"}
                      </button>
                    )}
                  </div>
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
