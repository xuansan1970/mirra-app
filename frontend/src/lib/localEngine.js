// MIRRA v5.0 Dual-Mode Edge Engine
// 1:1 feature parity with FastAPI backend when served on static CDN (GitHub Pages / offline PWA)
import { buildSmartCoachAnswer } from "./intelligence";

const STORE_KEY = "mirra_edge_state_v3";

function isEn(lang) {
  return (lang || localStorage.getItem("mirra_lang") || "vi") === "en";
}

function msg(vi, en, lang) {
  return isEn(lang) ? en : vi;
}

function dailyInsightFor(moodKey, lang = "vi", personalized = false) {
  const en = isEn(lang);
  const map = {
    focused: {
      label: en ? "Sharp & Focused" : "Sắc bén · Tập trung",
      reflection: en ? "High clarity window active. Protect 90 minutes for your #1 decision." : "Cửa sổ minh mẫn đang mở. Khoá ngay 90 phút cho đúng 1 việc giá trị nhất hôm nay.",
      micro_action: en ? "Mute notifications 45 min and finish 1 concrete output." : "Tắt thông báo 45 phút và chốt dứt điểm 1 đầu việc."
    },
    inspired: {
      label: en ? "Creative Surge" : "Hứng khởi · Ý tưởng",
      reflection: en ? "Creative momentum peaks fast — write 3 bullets before editing." : "Sóng sáng tạo đang lên cao — ghi nhanh 3 gạch đầu dòng trước khi lý trí kịp cắt gọt.",
      micro_action: en ? "Sketch 1 rough prototype in under 5 minutes." : "Phác ngay 1 bản nháp thô trong dưới 5 phút."
    },
    scattered: {
      label: en ? "Noisy & Scattered" : "Phân tán · Nhiều việc",
      reflection: en ? "Too many open loops drain focus. Cut 2 low-impact items now." : "Quá nhiều việc mở dở đang ngốn pin. Gạch bớt 2 việc kém quan trọng ngay.",
      micro_action: en ? "Write 3 tasks, cross out 2, finish #1." : "Viết 3 việc ra giấy, gạch thẳng 2 việc và chỉ làm việc #1."
    },
    drained: {
      label: en ? "Low Battery" : "Hơi cạn năng lượng",
      reflection: en ? "Decision fatigue is active. Postpone major calls to tomorrow morning." : "Não bộ đang mỏi quyết định. Hoãn các chốt lớn về tiền bạc hoặc tình cảm sang sáng mai.",
      micro_action: en ? "Step away from screens for 10 quiet minutes." : "Rời màn hình 10 phút yên tĩnh và uống nước."
    }
  };
  return { mood_key: moodKey, ...(map[moodKey] || map.focused), personalized };
}

export const EDGE_PRICING = {
  polarity_main: { vnd: 49000, usd_cents: 199, app_key: "polarity", label_vi: "Polarity — Mở 50% bản chất ẩn", label_en: "Polarity — Deep Shadow Report" },
  mindmirror_main: { vnd: 69000, usd_cents: 299, app_key: "mindmirror", label_vi: "MindMirror — Mắt xích thiên tài còn thiếu", label_en: "MindMirror — Missing Genius Lever" },
  firstglance_main: { vnd: 49000, usd_cents: 199, app_key: "firstglance", label_vi: "FirstGlance — Tín hiệu 0,3 giây & chỉnh sáng", label_en: "FirstGlance — Subconscious Signals" },
  mindage_main: { vnd: 69000, usd_cents: 299, app_key: "mindage", label_vi: "MindAge — Điểm mù tình cảm & tài chính", label_en: "MindAge — Love & Money Blindspot" },
  addon_question: { vnd: 25000, usd_cents: 99, app_key: null, label_vi: "Mở câu hỏi đào sâu chuyên biệt", label_en: "Deep Curiosity Follow-Up" },
  pair_deep: { vnd: 29000, usd_cents: 149, app_key: null, label_vi: "Hợp Đôi — Chủ đề dễ va chạm & luật hạ nhiệt", label_en: "Match — Hidden Conflict Radar" },
  pro_unlimited: { vnd: 119000, usd_cents: 499, app_key: null, label_vi: "MIRRA Pro — Trọn 4 ứng dụng & không giới hạn", label_en: "MIRRA Pro — All 4 Apps Unlimited" }
};

function randHex(len = 8) {
  let s = "";
  const chars = "0123456789abcdef";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function genRecoveryKey() {
  const alpha = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (n) => Array.from({ length: n }, () => alpha[Math.floor(Math.random() * alpha.length)]).join("");
  return `MR-${pick(4)}-${pick(4)}`;
}

function nowVn() {
  const d = new Date(Date.now() + 7 * 3600 * 1000);
  return d.toISOString().replace("T", " ").slice(0, 19) + "+07:00";
}

function todayVn() {
  return nowVn().slice(0, 10);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.user) return parsed;
    }
  } catch {
    // ignore
  }
  const init = {
    user: {
      id: "usr_" + randHex(8),
      device_token: localStorage.getItem("mirra_device_token") || ("dev_" + randHex(10)),
      email: null,
      display_name: null,
      lang: localStorage.getItem("mirra_lang") || "vi",
      recovery_key: genRecoveryKey(),
      free_quota: 2,
      used_runs: 0,
      pro_unlimited: false,
      entitlements: []
    },
    assessments: [],
    orders: [],
    pairs: {},
    pairMatches: [],
    dailyCheckins: []
  };
  saveState(init);
  return init;
}

function saveState(st) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(st));
  } catch {
    // ignore storage quota
  }
}

function hasScope(user, scopeKey) {
  return Boolean(user.pro_unlimited) || (user.entitlements || []).includes(scopeKey);
}

function maskResult(result, hasMain, unlockedAddons) {
  const out = { ...result, main_unlocked: hasMain };
  if (!hasMain) {
    out.deep_text = null;
    out.do_list = [];
    out.dont_list = [];
  }
  out.addons = (result.addons || []).map((ad, idx) => {
    const isOpen = unlockedAddons.has(idx);
    return { index: idx, q: ad.q, unlocked: isOpen, a: isOpen ? ad.a : null };
  });
  return out;
}

function decorate(user, rec, targetLang = "") {
  const hasMain = hasScope(user, `${rec.app_key}_main`) || hasScope(user, `asm:${rec.id}`);
  const unlocked = new Set();
  for (const idx of [0, 1]) {
    if (hasScope(user, `${rec.app_key}_addon_${idx}`) || hasScope(user, `asm:${rec.id}:addon:${idx}`)) {
      unlocked.add(idx);
    }
  }
  const baseResult = targetLang && rec.raw_payload && rec.lang !== targetLang
    ? computeProfile(rec.app_key, rec.raw_payload, targetLang)
    : rec.result;
  return {
    id: rec.id,
    share_slug: rec.share_slug,
    app_key: rec.app_key,
    lang: targetLang || rec.lang,
    ai_source: rec.ai_source,
    note: rec.note || "",
    custom_qa: rec.custom_qa || [],
    created_at: rec.created_at,
    result: maskResult(baseResult, hasMain, unlocked)
  };
}

function computeProfile(appKey, payload, lang = "vi") {
  const en = lang === "en";
  const answers = payload.answers || [];

  if (appKey === "polarity") {
    const m = answers.length ? answers.reduce((s, a) => s + Number(a.m ?? 12), 0) : 68;
    const f = answers.length ? answers.reduce((s, a) => s + Number(a.f ?? 12), 0) : 32;
    const act = answers.length ? answers.reduce((s, a) => s + Number(a.a ?? 14), 0) : 72;
    const total = Math.max(1, m + f);
    const mp = Math.max(14, Math.min(88, Math.round((m / total) * 100)));
    const fp = 100 - mp;
    const ap = answers.length ? Math.max(20, Math.min(94, Math.round((act / Math.max(1, answers.length * 22)) * 100))) : 72;
    const adapt = Math.max(35, Math.min(96, 100 - Math.abs(mp - fp)));

    const isArch = mp >= 62;
    const isRes = fp >= 62;
    const title = isArch
      ? (en ? "The Architect (Structured)" : "Nhóm Kiến Tạo (Cấu trúc trội)")
      : isRes
      ? (en ? "The Resonator (Intuitive)" : "Nhóm Thấu Cảm (Trực giác trội)")
      : (en ? "The Integrator (Dual Balance)" : "Nhóm Chuyển Hoá (Cân bằng hiếm)");

    const half_free = isArch
      ? (en ? "You bring rare structure, crisp boundaries, and fast composure when everyone else hesitates." : "Bạn nổi trội ở tư duy rành mạch, giữ trục rất vững và ra quyết định sắc bén ngay khi xung quanh bối rối.")
      : isRes
      ? (en ? "Your emotional radar picks up subtle shifts in tone, trust, and intention long before anyone puts them into words." : "Radar trực giác của bạn đọc vị rất nhanh thay đổi nhỏ nhất trong thái độ và ẩn ý đối phương trước cả khi họ mở lời.")
      : (en ? "Rare dual-axis balance: you switch smoothly between sharp execution at work and warm intuition in close relationships." : "Tỷ lệ cân bằng hiếm gặp: bạn chuyển mạch mượt giữa sự dứt khoát sắc lạnh trong công việc và độ tinh tế ấm áp với người thân.");

    const cliffhanger = isArch
      ? (en ? "Yet 1 hidden reflex under acute pressure flips this polarity and quietly fuels 60% of friction in your closest bonds..." : "Nhưng có đúng 1 phản xạ ngầm khi bị áp lực đang làm lật ngược cực năng lượng này và gây ra 60% ma sát trong các mối quan hệ gần nhất...")
      : isRes
      ? (en ? "However, 1 quiet reflex under pressure turns this gift into silent exhaustion..." : "Tuy nhiên có 1 phản xạ âm thầm khi bị áp lực biến thế mạnh này thành sự kiệt sức...")
      : (en ? "Yet being capable in both roles creates 1 silent trap where people offload twice the weight onto you..." : "Nhưng làm tốt cả hai vai lại tạo ra đúng 1 cái bẫy ngầm khiến người xung quanh tự động dồn gấp đôi trách nhiệm lên vai bạn...");

    const stress_note = isArch
      ? (en ? "Under pressure, Structure spikes into hyper-control while Intuition locks shut." : "Khi dồn áp lực, cực Cấu trúc bật sang kiểm soát tuyệt đối còn Trực giác tự khoá lại.")
      : isRes
      ? (en ? "Under pressure, Empathy flips into over-absorption until sudden withdrawal." : "Khi căng thẳng, sự thấu cảm dễ trượt sang hấp thụ cảm xúc người khác rồi đột ngột rút lui.")
      : (en ? "Under pressure, you oscillate between hyper-logical fixing and emotional fatigue." : "Khi quá tải, bạn dao động giữa chế độ lý trí lạnh lùng và mệt mỏi cảm xúc vì gánh cả hai vai.");

    const deep_text = isArch
      ? (en ? "When cornered, your intuitive receptivity locks shut. You default into solo-control mode, carrying heavy weight alone while unintentionally pushing allies away." : "Khi bị dồn vào chân tường, phần trực giác và cảm xúc của bạn tự động đóng khoá. Bạn chuyển sang chế độ tự gánh một mình và vô tình khiến người muốn quan tâm cảm thấy bị đẩy ra ngoài.")
      : isRes
      ? (en ? "When tension rises, you absorb others' moods as personal responsibility, delaying firm boundaries until sudden withdrawal feels like your only escape." : "Khi căng thẳng dồn lên, bạn dễ hấp thụ tâm trạng người khác thành trách nhiệm của mình, trì hoãn đặt ranh giới cho tới lúc cạn kiệt rồi đột ngột rút lui.")
      : (en ? "Because you adapt effortlessly, teams and partners expect you to be both strategist and caretaker, leaving little room to lean back." : "Vì bạn xoay sở quá linh hoạt, cả đồng nghiệp lẫn người thương đều mặc định bạn vừa là chỗ dựa lý trí, vừa là người xoa dịu cảm xúc.");

    return {
      app_key: "polarity",
      hero_num: `${mp}% / ${fp}%`,
      hero_sub: en ? "Structure / Intuition" : "Cấu trúc / Trực giác",
      title,
      half_free,
      cliffhanger,
      stress_note,
      metrics: { mp, fp, ap, adapt, score: Math.max(mp, fp) },
      bento: [
        { l: en ? "Structure" : "Cấu trúc", v: `${mp}%`, p: mp, c: "" },
        { l: en ? "Intuition" : "Trực giác", v: `${fp}%`, p: fp, c: "teal" },
        { l: en ? "Drive" : "Chủ động", v: `${ap}%`, p: ap, c: "orange" },
        { l: en ? "Balance" : "Linh hoạt", v: `${adapt}%`, p: adapt, c: "green" }
      ],
      deep_title: en ? "Hidden Polarity Shift Under Stress" : "50% còn lại: Bản năng ẩn khi bị áp lực",
      deep_text,
      do_list: en
        ? ["Ask 'Do you want solutions or listening?' before advising.", "Protect 1 unscheduled hour every week to reset intuition."]
        : ["Hỏi 'Bạn cần gỡ cách hay chỉ cần mình nghe?' trước khi đưa giải pháp.", "Giữ 1 buổi mỗi tuần không lịch trình để trực giác lên tiếng."],
      dont_list: en
        ? ["Do not hide half-formed struggles until burnout hits.", "Do not mistake emotional silence for strength."]
        : ["Đừng giấu hết áp lực một mình cho tới khi kiệt sức.", "Đừng nhầm giữa sự im lặng chịu đựng và sự bản lĩnh."],
      addons: [
        {
          q: en ? "Who magnetizes you most — and who drains you fastest?" : "Kiểu người nào hút bạn mạnh nhất — và ai làm bạn cạn pin nhanh nhất?",
          a: en
            ? "You thrive with clear, emotionally steady counterparts who balance your pace, and burn out fastest around passive-aggressive ambiguity."
            : "Bạn bị hút mạnh nhất bởi người bù trừ nhịp độ và nhất quán cảm xúc — ngược lại, kiểu người nói bóng gió thiếu thẳng thắn sẽ rút cạn pin của bạn cực nhanh."
        },
        {
          q: en ? "What hidden side takes over during arguments or money stress?" : "Khi cãi nhau hoặc căng thẳng tiền bạc, cực ẩn nào điều khiển bạn?",
          a: en
            ? "Stress triggers abrupt all-or-nothing calls. Enforce a mandatory 20-minute cooldown before closing any heated conversation."
            : "Khi xung đột cao, bạn dễ chốt quyết định cực đoan để dứt cảm giác khó chịu. Quy tắc gỡ: dừng đúng 20 phút trước khi chốt bất kỳ điều gì lúc nóng."
        }
      ]
    };
  }

  if (appKey === "mindmirror") {
    const totals = { einstein: 0, edison: 0, davinci: 0, tesla: 0 };
    answers.forEach((a) => {
      const sc = a.s || {};
      Object.keys(totals).forEach((k) => { totals[k] += Number(sc[k] ?? 12); });
    });
    if (!answers.length) {
      totals.einstein = 124; totals.edison = 92; totals.davinci = 98; totals.tesla = 106;
    }
    const maxRaw = Math.max(1, answers.length ? answers.length * 28 : 140);
    const pcts = {};
    Object.keys(totals).forEach((k) => { pcts[k] = Math.max(42, Math.min(97, Math.round((totals[k] / maxRaw) * 100))); });
    const topKey = Object.keys(pcts).reduce((a, b) => (pcts[b] > pcts[a] ? b : a), "einstein");
    const topScore = pcts[topKey];
    const sec = Number(Math.max(0.5, (payload.avg_ms || 2400) / 1000).toFixed(1));
    const meta = {
      einstein: { name: "Albert Einstein", short: "Einstein", axis: en ? "First-Principles" : "Nguyên lý gốc", note: en ? "First-principles questioning & cutting complexity to one truth." : "Đặt câu hỏi từ nguyên lý gốc và gọt sạch chi tiết nhiễu.", gap: en ? "Waiting for a spotless mental model delays small real-world proofs. Ship a messy v1 test in 48 hours." : "Thói quen chờ mô hình thật hoàn chỉnh làm chậm bước tung bản thử ra thị trường. Ra bản thử sớm trong 48 giờ sẽ nhân đôi tốc độ bứt phá." },
      edison: { name: "Thomas Edison", short: "Edison", axis: en ? "Rapid Execution" : "Thực chiến nhanh", note: en ? "Relentless iteration & packaging ideas so millions gladly pay." : "Thử sai tốc độ cao và đóng gói dễ bán cho số đông.", gap: en ? "Running too many parallel bets dilutes your #1 engine. Ruthless focus on 1 winner compounds cashflow." : "Mở nhiều mũi nhọn song song làm phân tán nguồn lực. Dồn lực cho đúng 1 sản phẩm chủ lực sẽ mở khoá dòng tiền lớn." },
      davinci: { name: "Leonardo da Vinci", short: "Da Vinci", axis: en ? "Taste & Systems" : "Thẩm mỹ & Hệ thống", note: en ? "Fusing visual taste, human psychology, and technical craft." : "Kết hợp thẩm mỹ tinh tế, tâm lý con người và tư duy hệ thống.", gap: en ? "Sparking iconic prototypes easily while leaving final shipping at 90%. Lock hard release dates." : "Hứng khởi mạnh lúc khởi tạo nhưng hay chậm 10% cuối cùng để thu tiền. Khoá lịch phát hành cứng sẽ biến gu thẩm mỹ thành doanh thu thật." },
      tesla: { name: "Nikola Tesla", short: "Tesla", axis: en ? "Future Architecture" : "Kiến trúc tương lai", note: en ? "Simulating whole future architectures years ahead of the crowd." : "Mô phỏng trọn hệ thống tương lai trong đầu sớm hơn số đông nhiều năm.", gap: en ? "Translating deep vision into one 3-second customer win unlocks mass scale." : "Chuyển tầm nhìn sâu thành đúng 1 lợi ích người dùng hiểu trong 3 giây sẽ mở khoá quy mô lớn." }
    };
    const top = meta[topKey];
    const geniuses = {};
    Object.keys(meta).forEach((k) => { geniuses[k] = { name: meta[k].name, short: meta[k].short, axis: meta[k].axis, pct: pcts[k], note: meta[k].note }; });
    return {
      app_key: "mindmirror",
      hero_num: `${topScore}%`,
      hero_sub: `${top.name} — ${en ? "Reflex" : "Phản xạ"} ${sec}s`,
      title: en ? `Closest Match: ${top.name}` : `Gần nhất với ${top.name}`,
      half_free: en ? `Your ${sec}s decision reflex puts you in the top ${Math.max(2, 100 - topScore)}% for ${top.name}-type thinking.` : `Tốc độ phản xạ ${sec} giây và cách giải bài toán đưa bạn vào Top ${Math.max(2, 100 - topScore)}% mang nét tư duy ${top.name}.`,
      cliffhanger: en ? `You share ${top.name}'s raw instinct, yet 1 weekly bottleneck quietly separates your ideas from real-world scale...` : `Bạn có sẵn bản năng sắc bén giống ${top.name}, nhưng có đúng 1 điểm nghẽn lặp lại mỗi tuần đang chặn ý tưởng của bạn ra kết quả lớn...`,
      metrics: { score: topScore, top_genius: topKey, sec, geniuses },
      bento: [
        { l: "Einstein", v: `${pcts.einstein}%`, p: pcts.einstein, c: "" },
        { l: "Edison", v: `${pcts.edison}%`, p: pcts.edison, c: "green" },
        { l: "Da Vinci", v: `${pcts.davinci}%`, p: pcts.davinci, c: "teal" },
        { l: "Tesla", v: `${pcts.tesla}%`, p: pcts.tesla, c: "orange" }
      ],
      deep_title: en ? "The 1 Missing Lever" : "50% còn lại: Đúng 1 mắt xích đang thiếu",
      deep_text: top.gap,
      do_list: en ? ["Force every strong idea into a 48-hour live user test.", "Measure 1 paid conversion metric every Sunday."] : ["Ép mọi ý tưởng lớn thành bản thử có người dùng thật trong 48 giờ.", "Mỗi tuần chỉ bám đúng 1 chỉ số chuyển đổi tạo tiền."],
      dont_list: en ? ["Do not open 3 side bets before #1 produces cashflow.", "Do not over-explain complexity to everyday users."] : ["Đừng mở thêm 3 nhánh phụ khi mũi nhọn #1 chưa ra dòng tiền.", "Đừng giải thích dài dòng với người dùng phổ thông."],
      addons: [
        { q: en ? "What would this genius cut first from your weekly routine?" : "Nếu thiên tài này ở vị trí bạn, thứ đầu tiên ông sẽ cắt bỏ là gì?", a: en ? "Cut half-built side tracks and endless polish loops. Lock 1 flagship product for 30 days." : "Cắt ngay các nhánh làm dở dang và vòng lặp chỉnh đẹp vô tận. Khoá đúng 1 sản phẩm chủ lực trong 30 ngày." },
        { q: en ? "What co-founder profile doubles your execution speed?" : "Kiểu cộng sự nào ghép với não bộ bạn sẽ nhân đôi tốc độ ra tiền?", a: en ? "Pair with an execution-obsessed distributor who owns traffic and sales loops while you own product." : "Ghép với người cực mạnh kéo traffic, phân phối nội dung và chốt đơn nhanh để bạn tập trung cho sản phẩm." }
      ]
    };
  }

  if (appKey === "firstglance") {
    const pm = payload.photo_metrics || { light: 82, contrast: 74, warmth: 62, symmetry: 86, sharpness: 78, source: "Portrait" };
    const light = Math.max(25, Math.min(98, Math.round(pm.light ?? 82)));
    const contrast = Math.max(25, Math.min(98, Math.round(pm.contrast ?? 74)));
    const warmth = Math.max(25, Math.min(98, Math.round(pm.warmth ?? 62)));
    const symmetry = Math.max(40, Math.min(98, Math.round(pm.symmetry ?? 86)));
    const sharpness = Math.max(35, Math.min(98, Math.round(pm.sharpness ?? 78)));
    const trust = Math.max(52, Math.min(97, Math.round(light * 0.38 + symmetry * 0.34 + warmth * 0.16 + sharpness * 0.12)));
    const auth = Math.max(50, Math.min(96, Math.round(contrast * 0.42 + symmetry * 0.30 + sharpness * 0.16 + (100 - warmth) * 0.12)));
    const warm = Math.max(48, Math.min(97, Math.round(warmth * 0.52 + light * 0.30 + symmetry * 0.18)));
    const myst = Math.max(42, Math.min(95, Math.round(contrast * 0.44 + (100 - light) * 0.38 + 20)));
    const overall = Math.round((trust + auth + warm) / 3);
    const potential = Math.min(99, overall + Math.max(8, Math.min(16, 98 - overall)));
    const gain = potential - overall;
    const title = trust >= auth && trust >= warm
      ? (en ? "High-Trust First Presence" : "Thần Thái Đáng Tin Cậy Ngay Giây Đầu")
      : auth >= warm
      ? (en ? "Commanding Executive Presence" : "Khí Chất Sắc Bén và Quyền Lực")
      : (en ? "Magnetic Warm Approachability" : "Sức Hút Ấm Áp và Dễ Gần Tự Nhiên");
    return {
      app_key: "firstglance",
      hero_num: `${overall}/100`,
      hero_sub: `0.3s Score — ${pm.source || "Portrait"}`,
      title,
      half_free: en ? `Pixel audit scored ${light}% lighting balance, ${symmetry}% symmetry, and ${sharpness}% clarity.` : `Phân tích ảnh ghi nhận cân sáng ${light}%, cân đối bố cục ${symmetry}% và độ nét ${sharpness}% — tạo ấn tượng rõ nét ngay 0,3 giây đầu.`,
      cliffhanger: en ? `Yet 2 subtle framing & lighting cues quietly cap your perceived trust by roughly ${gain} points...` : `Tuy nhiên có 2 tín hiệu ánh sáng và bố cục vô thức đang âm thầm kéo điểm tin cậy thấp hơn tiềm năng khoảng ${gain} điểm...`,
      metrics: { score: overall, potential, light, contrast, warmth, symmetry, sharpness, trust, auth, warm, myst },
      bento: [
        { l: en ? "Overall" : "Tổng điểm", v: String(overall), p: overall, c: "" },
        { l: en ? "Potential" : "Tiềm năng", v: String(potential), p: potential, c: "green" },
        { l: en ? "Trust" : "Tin cậy", v: String(trust), p: trust, c: "green" },
        { l: en ? "Authority" : "Quyền lực", v: String(auth), p: auth, c: "" },
        { l: en ? "Warmth" : "Thiện cảm", v: String(warm), p: warm, c: "teal" },
        { l: en ? "Intrigue" : "Bí ẩn", v: String(myst), p: myst, c: "orange" }
      ],
      deep_title: en ? "2 Subconscious First-Sight Signals" : "50% còn lại: 2 Tín hiệu vô thức người lạ đọc ra",
      deep_text: light < 66
        ? (en ? "High shadow contrast lifts intrigue (+18%) but signals guardedness. Turn 45° toward soft window light to raise trust immediately." : "Bóng tương phản mạnh giúp ảnh bí ẩn hơn (+18%) nhưng khiến đối tác mới hơi dè chừng. Xoay mặt 45° đón ánh sáng tự nhiên kéo điểm tin cậy tăng ngay lập tức.")
        : (en ? "Balanced exposure maximizes approachability; gentle background separation behind shoulders elevates authority noticeably." : "Ánh sáng đều giúp ghi điểm thiện cảm rất tốt; chỉ cần tách nền nhẹ vùng vai và đặt mắt đúng đường 1/3 trên sẽ đẩy độ uy tín lên rõ rệt."),
      do_list: en ? ["Face 45° toward soft window light (+12 trust).", "Align eyes on upper-third line with 12% clean headroom."] : ["Đón ánh sáng cửa sổ góc 45° (+12 điểm tin cậy).", "Đặt mắt ngang đường 1/3 trên và chừa 12% khoảng thoáng trên đầu."],
      dont_list: en ? ["Avoid harsh overhead shadows under eyes.", "Avoid tight chin crops on business profiles."] : ["Tránh đèn chiếu thẳng đỉnh đầu tạo bóng dưới mắt.", "Tránh cắt sát cằm nếu dùng làm ảnh đại diện công việc."],
      addons: [
        { q: en ? `What 10-second edit boosts this photo +${gain} points?` : `2 chỉnh sửa tốn 10 giây tăng ngay +${gain} điểm cho ảnh này?`, a: en ? "Lift facial exposure +8% and align eyes cleanly on the upper-third line with full shoulder framing." : "Nâng nhẹ độ sáng vùng mặt +8% để xoá cảm giác mệt mỏi và đặt mắt ngang đường 1/3 trên lấy trọn bờ vai." },
        { q: en ? "Stronger for Business/LinkedIn or Social/Dating?" : "Bức ảnh này hợp cho Công việc hay Mạng xã hội hơn?", a: auth >= warm ? (en ? "Stronger for LinkedIn, pitch decks & client trust (+16% authority edge)." : "Hợp vượt trội cho LinkedIn, CV và gặp đối tác (+16% điểm uy tín).") : (en ? "Stronger for social connection & instant approachability (+15% warmth edge)." : "Hợp mạnh cho kết nối xã hội và tạo thiện cảm nhanh (+15% độ gần gũi).") }
      ]
    };
  }

  // MindAge
  const bio = Math.max(16, Math.min(72, Number(payload.real_age || 26)));
  const scale = answers.length ? 6 / answers.length : 1;
  const dEmo = answers.length ? answers.reduce((s, a) => s + Number(a.d ?? 6), 0) * scale : 22;
  const dFin = answers.length ? answers.reduce((s, a) => s + Number(a.f ?? a.d ?? 6), 0) * scale : 24;
  const dSoc = answers.length ? answers.reduce((s, a) => s + Number(a.soc ?? a.d ?? 5), 0) * scale : 18;
  const styles = { secure: 0, anxious: 0, avoidant: 0 };
  answers.forEach((a) => { const st = a.st || "secure"; styles[st] = (styles[st] || 0) + 1; });
  const topSt = answers.length ? Object.keys(styles).reduce((a, b) => (styles[b] > styles[a] ? b : a), "secure") : "secure";
  const mental = Math.max(16, Math.min(76, Math.round(bio + dEmo * 0.42)));
  const finAge = Math.max(16, Math.min(76, Math.round(bio + dFin * 0.45)));
  const socAge = Math.max(16, Math.min(76, Math.round(bio + dSoc * 0.36)));
  const gap = mental - bio;
  const mat = Math.max(48, Math.min(97, Math.round(62 + dEmo * 0.78)));
  const gapTxt = gap > 0 ? (en ? `+${gap} yrs older` : `Già hơn +${gap} tuổi`) : gap < 0 ? (en ? `${Math.abs(gap)} yrs younger` : `Trẻ hơn ${Math.abs(gap)} tuổi`) : (en ? "Exact match" : "Khớp tuổi thật");
  const tMap = {
    secure: en ? "Grounded Anchor (Secure)" : "Mỏ Neo Vững Vàng (An toàn)",
    anxious: en ? "High-Radar Heart (Attuned)" : "Trái Tim Nhạy Sóng",
    avoidant: en ? "Self-Reliant Strategist" : "Chiến Lược Gia Độc Lập"
  };
  return {
    app_key: "mindage",
    hero_num: String(mental),
    hero_sub: `${en ? "Mental Age" : "Tuổi tâm hồn"} — ${gapTxt}`,
    title: tMap[topSt],
    half_free: en ? `Your ID reads ${bio}, emotional engine runs at ${mental}, financial discipline mirrors ${finAge}, and social pace reads ${socAge}.` : `Giấy tờ ghi ${bio} tuổi, cảm xúc vận hành ở mức ${mental} tuổi, kỷ luật tài chính tương đương ${finAge} tuổi, còn nhịp giao tiếp ở mức ${socAge} tuổi.`,
    cliffhanger: en ? "This age gap shields you from naive mistakes yet quietly fuels 1 repeating blindspot in love and money..." : "Khoảng cách tuổi tâm hồn này giúp bạn tránh sai lầm ngây thơ nhưng lại âm thầm tạo ra đúng 1 điểm mù lặp lại trong tình cảm và tiền bạc...",
    metrics: { score: mat, bio, mental, fin_age: finAge, soc_age: socAge, style: topSt },
    bento: [
      { l: en ? "Real Age" : "Tuổi thật", v: String(bio), p: Math.min(100, Math.round(bio * 1.3)), c: "teal" },
      { l: en ? "Emotional" : "Cảm xúc", v: String(mental), p: Math.min(100, Math.round(mental * 1.3)), c: "" },
      { l: en ? "Financial" : "Tài chính", v: String(finAge), p: Math.min(100, Math.round(finAge * 1.3)), c: "green" },
      { l: en ? "Social" : "Giao tiếp", v: String(socAge), p: Math.min(100, Math.round(socAge * 1.3)), c: "orange" }
    ],
    deep_title: en ? "Your Repeating Blindspot" : "50% còn lại: Điểm mù lặp đi lặp lại",
    deep_text: topSt === "anxious"
      ? (en ? "Ambiguous silence triggers urgency, pushing you into rushed compromises or comfort spending." : "Sự im lặng mập mờ kích hoạt cảm giác vội vàng — dễ làm bạn nhượng bộ sớm hoặc chi tiền giải toả cảm xúc.")
      : topSt === "secure"
      ? (en ? "Your steadiness makes people rely on you early, quietly pulling you into carrying unspoken emotional weight for others." : "Sự điềm tĩnh khiến người khác sớm dựa vào bạn, dễ vô tình kéo bạn vào vai gánh hộ kỳ vọng cảm xúc cho những người chưa vững bằng.")
      : (en ? "Carrying everything solo protects pride short term, yet creates distance and skips collaboration leverage." : "Tự gánh mọi thứ một mình giúp bạn thấy an toàn trước mắt nhưng vô tình tạo khoảng cách và bỏ lỡ đòn bẩy hợp tác."),
    do_list: en ? ["Pause 20 minutes before answering ambiguous messages.", "State 1 clear standard early in love and work."] : ["Dừng 20 phút trước khi phản hồi tin nhắn mập mờ.", "Nói rõ 1 tiêu chuẩn ngay từ đầu trong cả tình cảm lẫn hợp tác."],
    dont_list: en ? ["Do not make unplanned purchases within 24h of stress.", "Do not expect others to read your maturity unspoken."] : ["Đừng chốt chi tiền lớn trong 24 giờ khi đang mệt cảm xúc.", "Đừng mặc định người khác tự hiểu kỳ vọng của mình."],
    addons: [
      { q: en ? "Why do the same relationship frustrations keep returning?" : "Vì sao cùng 1 kiểu tình huống khó xử hay quay lại trong tình cảm?", a: en ? "You expect partners to match your maturity unspoken. Stating 1 boundary early eliminates 80% of resentment." : "Bạn vô thức mặc định đối phương tự hiểu tiêu chuẩn trưởng thành của mình. Nói thẳng 1 ranh giới ngay tuần đầu sẽ tránh 80% sự hụt hẫng." },
      { q: en ? "What subconscious money reflex leaks cash when stressed?" : "Phản xạ vô thức nào dễ làm rò rỉ tiền bạc lúc căng thẳng?", a: en ? "Lock a 24-hour rule on non-essential purchases whenever energy dips." : "Khoá cứng quy tắc đợi đủ 24 giờ cho mọi khoản chi ngoài kế hoạch lúc căng thẳng cảm xúc." }
    ]
  };
}

function latestByApp(assessments) {
  const map = {};
  for (const a of assessments) {
    if (!map[a.app_key]) map[a.app_key] = a;
  }
  return map;
}

function computeSynthesis(assessments, lang = "vi") {
  const en = lang === "en";
  const latest = latestByApp(assessments);
  const completed = ["polarity", "mindmirror", "firstglance", "mindage"].filter((k) => Boolean(latest[k]));
  const count = completed.length;

  const polM = latest.polarity?.result?.metrics || {};
  const mmM = latest.mindmirror?.result?.metrics || {};
  const fgM = latest.firstglance?.result?.metrics || {};
  const maM = latest.mindage?.result?.metrics || {};

  const polScore = latest.polarity ? Math.round(Math.max(polM.mp || 50, polM.fp || 50) * 0.55 + (polM.adapt || 70) * 0.45) : 0;
  const geniusScore = latest.mindmirror ? Number(mmM.score || 0) : 0;
  const presenceScore = latest.firstglance ? Number(fgM.score || 0) : 0;
  const composureScore = latest.mindage ? Number(maM.score || 0) : 0;

  const vals = [polScore, geniusScore, presenceScore, composureScore].filter((v) => v > 0);
  const overallIndex = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;

  const pillars = [
    { key: "polarity", label: en ? "Polarity" : "Cân bằng cực", score: polScore, done: Boolean(latest.polarity) },
    { key: "mindmirror", label: en ? "Cognition" : "Tư duy", score: geniusScore, done: Boolean(latest.mindmirror) },
    { key: "firstglance", label: en ? "Presence" : "Thần thái", score: presenceScore, done: Boolean(latest.firstglance) },
    { key: "mindage", label: en ? "Composure" : "Điềm tĩnh", score: composureScore, done: Boolean(latest.mindage) }
  ];
  const nextRecommended = pillars.find((p) => !p.done)?.key || null;

  if (count === 0) {
    return {
      completed_count: 0,
      total_apps: 4,
      completed_apps: [],
      overall_index: 0,
      archetype: en ? "Your MIRRA DNA Awaits" : "Bản đồ MIRRA DNA chưa khởi tạo",
      tagline: en ? "Complete at least 1 assessment to generate your cross-app identity radar." : "Hoàn thành ít nhất 1 bài đo để hệ thống dựng Bản đồ Tổng hợp 4 chiều của riêng bạn.",
      pillars,
      superpower: "",
      cross_blindspot: "",
      weekly_ritual: [],
      next_recommended: "polarity"
    };
  }

  const topG = mmM.top_genius || "";
  const maStyle = maM.style || "";
  const fgWarm = Number(fgM.warm || 0);
  const fgAuth = Number(fgM.auth || 0);
  const arch = (latest.polarity && (polM.fp || 0) >= 62 && !["einstein", "tesla"].includes(topG))
    ? {
        name: en ? "The Magnetic Empath" : "Người Dẫn Sóng Cảm Xúc",
        sup: en ? "Your emotional accuracy and warmth open doors faster than credentials ever can." : "Độ nhạy cảm xúc và thần thái gần gũi giúp bạn mở khoá niềm tin nhanh hơn bất kỳ lý lịch nào.",
        bs: en ? "Absorbing others' urgency as your own obligation." : "Dễ ôm nỗi lo của người xung quanh thành trách nhiệm của mình."
      }
    : (latest.polarity && (polM.mp || 0) >= 62) || ["einstein", "tesla"].includes(topG) || (latest.firstglance && count === 1 && fgAuth > fgWarm + 4)
    ? {
        name: en ? "The Precision Visionary" : "Kiến Trúc Sư Tầm Nhìn",
        sup: en ? "You see clean structure inside noise and naturally project quiet conviction." : "Bạn nhìn ra trật tự rõ ràng giữa mớ hỗn độn và tạo niềm tin bằng sự điềm tĩnh sắc bén.",
        bs: en ? "Over-engineering solo decisions before sharing unfinished thoughts with allies." : "Xu hướng tự hoàn thiện mọi thứ một mình quá lâu trước khi chia sẻ với đồng đội hoặc người thương."
      }
    : (latest.polarity && (polM.fp || 0) >= 62) || maStyle === "anxious" || (latest.firstglance && count === 1 && fgWarm >= fgAuth)
    ? {
        name: en ? "The Magnetic Empath" : "Người Dẫn Sóng Cảm Xúc",
        sup: en ? "Your emotional accuracy and warmth open doors faster than credentials ever can." : "Độ nhạy cảm xúc và thần thái gần gũi giúp bạn mở khoá niềm tin nhanh hơn bất kỳ lý lịch nào.",
        bs: en ? "Absorbing others' urgency as your own obligation." : "Dễ ôm nỗi lo của người xung quanh thành trách nhiệm của mình."
      }
    : topG === "davinci"
    ? {
        name: en ? "The Aesthetic Systems Maker" : "Kiến Trúc Sư Thẩm Mỹ",
        sup: en ? "You fuse visual taste, human psychology, and structured engineering into memorable craft." : "Bạn ghép gu thẩm mỹ tinh tế với tâm lý người dùng và hệ thống mạch lạc tạo nên sản phẩm khác biệt.",
        bs: en ? "Delaying the final 10% launch while chasing invisible polish details." : "Dễ chững lại ở 10% cuối cùng trước ngày ra mắt vì mải trau chuốt chi tiết nhỏ."
      }
    : topG === "edison"
    ? {
        name: en ? "The Relentless Builder" : "Người Kiến Tạo Thực Chiến",
        sup: en ? "You turn raw ideas into tangible output fast — learning directly from real-world traction." : "Bạn biến ý tưởng thành sản phẩm chạy thật rất nhanh — học trực tiếp từ phản hồi thị trường.",
        bs: en ? "Opening too many tracks at once before your #1 bet compounds." : "Mở nhiều mũi nhọn cùng lúc trước khi sản phẩm chủ lực kịp tích luỹ đủ đà tăng trưởng."
      }
    : {
        name: en ? "The Adaptive Catalyst" : "Chiến Lược Gia Chuyển Hoá",
        sup: en ? "You bridge sharp execution and human empathy smoothly across work and life." : "Bạn nối mượt giữa thực chiến sắc bén và thấu cảm tinh tế từ bàn họp tới đời sống.",
        bs: en ? "Being capable in every role causes others to lean on you twice as hard." : "Làm tốt quá nhiều vai khiến xung quanh mặc định bạn luôn ổn và tự gánh phần khó."
      };

  return {
    completed_count: count,
    total_apps: 4,
    completed_apps: completed,
    overall_index: overallIndex,
    archetype: arch.name,
    tagline: en ? `Synthesized from ${count}/4 completed MIRRA lenses — Average Index ${overallIndex}/100` : `Tổng hợp từ ${count}/4 bài đo đã hoàn thành — Chỉ số trung bình ${overallIndex}/100`,
    pillars,
    superpower: arch.sup,
    cross_blindspot: arch.bs,
    weekly_ritual: en
      ? ["Morning: Lock 1 non-negotiable priority before checking messages.", "Midday: Use a 20-minute buffer before answering high-stakes friction.", "Evening: Log 10 seconds in Daily Mirror Pulse."]
      : ["Sáng: Chốt đúng 1 ưu tiên sống còn trước khi mở tin nhắn.", "Trưa: Giữ khoảng đệm 20 phút trước mọi quyết định khi cảm xúc đang căng.", "Tối: Chạm 10 giây Nhịp Gương Hôm Nay để theo dõi năng lượng."],
    next_recommended: nextRecommended
  };
}

function computeDailyState(checkins, lang = "", hasAssessments = false) {
  const effLang = lang || (isEn() ? "en" : "vi");
  const sorted = [...checkins].sort((a, b) => b.date.localeCompare(a.date));
  const today = todayVn();
  const toDayNum = (s) => Math.floor(new Date(s + "T00:00:00Z").getTime() / 86400000);
  const uniq = Array.from(new Set(sorted.map((x) => x.date))).map(toDayNum).sort((a, b) => b - a);
  const todayNum = toDayNum(today);
  let streak = 0;
  if (uniq.length && (uniq[0] === todayNum || uniq[0] === todayNum - 1)) {
    let exp = uniq[0];
    for (const d of uniq) {
      if (d === exp) { streak += 1; exp -= 1; } else break;
    }
  }
  let longest = uniq.length ? 1 : 0;
  let run = 1;
  for (let i = 1; i < uniq.length; i++) {
    if (uniq[i - 1] - uniq[i] === 1) { run += 1; longest = Math.max(longest, run); } else run = 1;
  }
  const rawToday = sorted.find((x) => x.date === today) || null;
  const todayLocalized = rawToday
    ? { ...rawToday, insight: dailyInsightFor(rawToday.mood_key, effLang, hasAssessments) }
    : null;
  return {
    today: todayLocalized,
    streak,
    longest_streak: longest,
    total_checkins: sorted.length,
    recent: sorted.slice(0, 14)
  };
}

function computeDiff(older, newer, lang = "vi") {
  const en = lang === "en";
  const ak = newer.app_key;
  const om = older.result?.metrics || {};
  const nm = newer.result?.metrics || {};
  let specs = [];
  if (ak === "polarity") {
    specs = [
      ["mp", en ? "Structure" : "Cấu trúc", om.mp || 50, nm.mp || 50, "%"],
      ["fp", en ? "Intuition" : "Trực giác", om.fp || 50, nm.fp || 50, "%"],
      ["ap", en ? "Drive" : "Chủ động", om.ap || 50, nm.ap || 50, "%"],
      ["adapt", en ? "Balance" : "Linh hoạt", om.adapt || 50, nm.adapt || 50, "%"]
    ];
  } else if (ak === "mindmirror") {
    specs = ["einstein", "edison", "davinci", "tesla"].map((k) => [
      k, k === "davinci" ? "Da Vinci" : k[0].toUpperCase() + k.slice(1),
      om.geniuses?.[k]?.pct || 50, nm.geniuses?.[k]?.pct || 50, "%"
    ]);
  } else if (ak === "firstglance") {
    specs = [
      ["score", en ? "Overall" : "Tổng điểm", om.score || 70, nm.score || 70, "pt"],
      ["trust", en ? "Trust" : "Tin cậy", om.trust || 70, nm.trust || 70, "pt"],
      ["auth", en ? "Authority" : "Quyền lực", om.auth || 70, nm.auth || 70, "pt"],
      ["warm", en ? "Warmth" : "Thiện cảm", om.warm || 70, nm.warm || 70, "pt"],
      ["light", en ? "Lighting" : "Ánh sáng", om.light || 70, nm.light || 70, "%"]
    ];
  } else {
    specs = [
      ["mental", en ? "Emotional Age" : "Tuổi cảm xúc", om.mental || 26, nm.mental || 26, ""],
      ["fin_age", en ? "Financial Age" : "Tuổi tài chính", om.fin_age || 26, nm.fin_age || 26, ""],
      ["soc_age", en ? "Social Age" : "Tuổi giao tiếp", om.soc_age || 26, nm.soc_age || 26, ""],
      ["score", en ? "Composure" : "Điềm tĩnh", om.score || 70, nm.score || 70, "%"]
    ];
  }
  const deltas = specs.map(([key, label, before, after, unit]) => ({ key, label, before, after, delta: after - before, unit }));
  const top = [...deltas].sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))[0];
  const headline = !top || top.delta === 0
    ? (en ? "Highly consistent profile across both runs." : "Hồ sơ rất ổn định giữa hai lần đo.")
    : (en ? `Largest shift: ${top.label} moved ${top.delta > 0 ? "+" : ""}${top.delta}${top.unit} (${top.before} → ${top.after}).` : `Thay đổi rõ nhất: ${top.label} dịch chuyển ${top.delta > 0 ? "+" : ""}${top.delta}${top.unit} (${top.before} → ${top.after}).`);
  return {
    app_key: ak,
    older: { id: older.id, created_at: older.created_at, hero_num: older.result.hero_num, title: older.result.title },
    newer: { id: newer.id, created_at: newer.created_at, hero_num: newer.result.hero_num, title: newer.result.title },
    headline,
    deltas
  };
}

function buildSampleGuest(appKey, persona = "resonator", lang = "vi") {
  const en = lang === "en";
  const p = ["architect", "resonator", "catalyst"].includes(persona) ? persona : "resonator";
  const names = {
    architect: en ? "The Sharp Strategist" : "Mẫu Chiến Lược Sắc Bén",
    resonator: en ? "The Warm Intuitive" : "Mẫu Thấu Cảm Ấm Áp",
    catalyst: en ? "The Bold Builder" : "Mẫu Thực Chiến Bứt Phá"
  };
  if (appKey === "polarity") {
    const map = {
      architect: Array(6).fill({ m: 21, f: 5, a: 20 }),
      resonator: Array(6).fill({ m: 5, f: 21, a: 8 }),
      catalyst: Array(6).fill({ m: 14, f: 14, a: 16 })
    };
    return [computeProfile("polarity", { answers: map[p] }, lang), names[p]];
  }
  if (appKey === "mindmirror") {
    const map = {
      architect: Array(6).fill({ s: { einstein: 26, edison: 10, davinci: 14, tesla: 22 } }),
      resonator: Array(6).fill({ s: { einstein: 14, edison: 12, davinci: 28, tesla: 16 } }),
      catalyst: Array(6).fill({ s: { einstein: 10, edison: 28, davinci: 12, tesla: 14 } })
    };
    return [computeProfile("mindmirror", { answers: map[p], avg_ms: 2100 }, lang), names[p]];
  }
  if (appKey === "firstglance") {
    const pm = {
      architect: { light: 78, contrast: 86, warmth: 44, symmetry: 88, sharpness: 86, source: "Executive Sample" },
      resonator: { light: 84, contrast: 60, warmth: 86, symmetry: 82, sharpness: 80, source: "Warm Sample" },
      catalyst: { light: 68, contrast: 82, warmth: 64, symmetry: 84, sharpness: 88, source: "Bold Sample" }
    };
    return [computeProfile("firstglance", { photo_metrics: pm[p] }, lang), names[p]];
  }
  const map = {
    architect: Array(6).fill({ d: 7, f: 8, soc: 6, st: "avoidant" }),
    resonator: Array(6).fill({ d: 8, f: 7, soc: 8, st: "secure" }),
    catalyst: Array(6).fill({ d: -4, f: -2, soc: 2, st: "anxious" })
  };
  return [computeProfile("mindage", { answers: map[p], real_age: 26 }, lang), names[p]];
}

function computeEdgePairMatch(hostRes, guestRes, hostName, guestName, lang = "vi") {
  const en = lang === "en";
  const hm = hostRes?.metrics || {};
  const gm = guestRes?.metrics || {};
  const ak = hostRes?.app_key || "polarity";

  let score = 84, comm = 84, stressSync = 80, dynamicLabel = "", strength = "", conflict = "", ritual = "";

  if (ak === "polarity") {
    const diff = Math.abs(Number(hm.mp ?? 60) - Number(gm.mp ?? 40));
    score = Math.max(68, Math.min(97, 95 - Math.floor(Math.abs(diff - 30) / 2)));
    comm = Math.max(66, Math.min(96, score - 2 + (diff >= 20 ? 4 : -3)));
    stressSync = Math.max(60, Math.min(94, 88 - Math.floor(Math.abs(diff - 25) / 2)));
    dynamicLabel = diff >= 22
      ? (en ? "Magnetic Polarity Complement" : "Cặp Cực Bù Trừ Tự Nhiên")
      : (en ? "Mirror-Pace Partners" : "Cặp Song Hành Cùng Tần Số");
    strength = en ? `${hostName} and ${guestName} balance structure and intuition naturally — covering each other's blind angles.` : `${hostName} và ${guestName} bù trừ tự nhiên giữa quyết đoán và trực giác — nâng đỡ rất tốt khi có biến cố.`;
    conflict = en ? "Under stress, one pushes for instant decisions while the other needs space. Agree on a 15-minute cooldown rule." : "Khi gặp áp lực tiền bạc hoặc việc gấp, một bên muốn chốt ngay còn bên kia cần lắng lại. Luật chung: dành 15 phút hạ nhiệt trước khi chốt.";
    ritual = en ? "Weekly 10-minute Sunday check: 1 win, 1 friction, 1 clear ask." : "Check-in 10 phút tối Chủ nhật: 1 điều vui, 1 điểm cấn nhẹ, 1 mong muốn cụ thể.";
  } else if (ak === "firstglance") {
    const t1 = Number(hm.trust ?? 78), a1 = Number(hm.auth ?? 76), w1 = Number(hm.warm ?? 76);
    const t2 = Number(gm.trust ?? 78), a2 = Number(gm.auth ?? 76), w2 = Number(gm.warm ?? 76);
    const deltaSum = Math.abs(t1 - t2) + Math.abs(a1 - a2) + Math.abs(w1 - w2);
    score = Math.max(72, Math.min(97, 94 - Math.floor(deltaSum / 5)));
    comm = Math.max(70, Math.min(96, Math.round((w1 + w2) / 2)));
    stressSync = Math.max(68, Math.min(95, Math.round((t1 + t2) / 2)));
    dynamicLabel = en ? "Visual Aura Harmony" : "Tương Thích Khí Chất Khung Hình";
    strength = en ? `${hostName} and ${guestName} project ${score}% complementary first-sight chemistry.` : `${hostName} và ${guestName} tạo tổng hoà ấn tượng đầu tiên đạt ${score}%.`;
    conflict = en ? "Contrasting lighting makes one look sharper than the other. Match soft 45° daylight side by side." : "Chênh lệch độ tương phản làm một người trông sắc lạnh hơn người còn lại. Nên dùng cùng góc sáng tự nhiên 45°.";
    ritual = en ? "Keep eye-line level and warm skin tone aligned in joint photos." : "Canh ngang tầm mắt và giữ tông ấm đồng nhất khi chụp ảnh đôi.";
  } else if (ak === "mindage") {
    const m1 = Number(hm.mental ?? 28), f1 = Number(hm.fin_age ?? 28), s1 = Number(hm.soc_age ?? 28);
    const m2 = Number(gm.mental ?? 28), f2 = Number(gm.fin_age ?? 28), s2 = Number(gm.soc_age ?? 28);
    const ageGap = Math.abs(m1 - m2) + Math.abs(f1 - f2);
    score = Math.max(68, Math.min(97, 95 - Math.floor(ageGap / 2)));
    comm = Math.max(66, Math.min(96, 94 - Math.abs(s1 - s2)));
    stressSync = Math.max(64, Math.min(95, 92 - Math.abs(m1 - m2)));
    dynamicLabel = ageGap <= 8 ? (en ? "Maturity Cadence Match" : "Đồng Điệu Độ Chín Tâm Hồn") : (en ? "Cross-Pace Growth Pair" : "Cặp Bù Nhịp Trưởng Thành");
    strength = en ? `${hostName} (emotional age ${m1}) and ${guestName} (age ${m2}) align at ${score}% across life pacing.` : `${hostName} (tuổi cảm xúc ${m1}) và ${guestName} (tuổi ${m2}) đạt ${score}% độ khớp nhịp sống.`;
    conflict = en ? "Unspoken spending vs. spontaneity habits surface when tired. Lock a 24h rule for unplanned spends." : "Khác biệt ngầm về thói quen chi tiêu dễ lộ rõ khi mệt mỏi. Chốt quy tắc đợi 24 giờ cho khoản chi lớn.";
    ritual = en ? "Monthly 15-minute alignment on money comfort zone." : "Dành 15 phút mỗi đầu tháng rà lại mức chi tiêu thoải mái chung.";
  } else {
    const s1 = Number(hm.score ?? 78), s2 = Number(gm.score ?? 74);
    const bonus = hm.top_genius && gm.top_genius && hm.top_genius !== gm.top_genius ? 4 : 0;
    score = Math.max(70, Math.min(97, 92 - Math.floor(Math.abs(s1 - s2) / 2) + bonus));
    comm = Math.max(68, Math.min(96, score + 1));
    stressSync = Math.max(64, Math.min(94, score - 5));
    dynamicLabel = bonus > 0 ? (en ? "Complementary Genius Pair" : "Cặp Thiên Tài Bù Trừ Mắt Xích") : (en ? "High-Velocity Cognitive Sync" : "Đồng Bộ Tư Duy Tốc Độ Cao");
    strength = en ? `${hostName} & ${guestName} align at ${score}% cognitive cadence without lengthy debate.` : `${hostName} & ${guestName} có nhịp tư duy đồng bộ cao (${score}%) và chốt ưu tiên rất nhanh.`;
    conflict = en ? "Name 1 clear rule on ownership and deadlines to avoid unspoken pacing friction." : "Thống nhất 1 nguyên tắc rõ về đầu việc và hạn chốt để tránh tranh cãi ngầm.";
    ritual = en ? "Write shared decisions in 3 bullet lines." : "Ghi nhanh thoả thuận chung thành đúng 3 gạch đầu dòng.";
  }
  const longevity = Math.max(68, Math.min(96, Math.round((score + comm + stressSync) / 3)));
  return {
    score,
    dynamic_label: dynamicLabel,
    dimensions: [
      { label: en ? "Communication" : "Nhịp giao tiếp", score: comm, tone: "" },
      { label: en ? "Stress Sync" : "Bù trừ áp lực", score: stressSync, tone: "teal" },
      { label: en ? "Long-Term Fit" : "Độ bền dài hạn", score: longevity, tone: "green" }
    ],
    host_name: hostName,
    guest_name: guestName,
    host_title: hostRes?.title || "MIRRA",
    guest_title: guestRes?.title || "MIRRA",
    strength,
    conflict_teaser: en ? "1 hidden topic likely to spark recurring friction after 6 months..." : "Đúng 1 chủ đề ẩn dễ làm hai bạn cãi nhau lặp lại sau 6 tháng...",
    conflict_deep: conflict,
    ritual
  };
}

function decoratePairMatch(user, code, m) {
  const unlocked = hasScope(user, `pair:${code}`) || hasScope(user, "pair_deep");
  return { ...m, deep_unlocked: unlocked, conflict_deep: unlocked ? m.conflict_deep : null, ritual: unlocked ? m.ritual : null };
}

function localizeSavedMatch(st, pm, effLang) {
  let raw = pm.match;
  if (pm.match_inputs && pm.match_lang !== effLang) {
    const mi = pm.match_inputs;
    const hAsm = st.assessments.find((x) => x.id === mi.host_asm_id);
    const hRes = hAsm?.raw_payload ? computeProfile(mi.app_key, hAsm.raw_payload, effLang) : mi.host_res;
    let gRes = mi.guest_res;
    let gName = pm.guest_name;
    if (pm.is_sample && pm.sample_persona) {
      const [sRes, sName] = buildSampleGuest(mi.app_key, pm.sample_persona, effLang);
      gRes = sRes;
      if (!pm.guest_name_custom) gName = sName;
    } else if (mi.guest_asm_id) {
      const gAsm = st.assessments.find((x) => x.id === mi.guest_asm_id);
      if (gAsm?.raw_payload) gRes = computeProfile(mi.app_key, gAsm.raw_payload, effLang);
    }
    raw = computeEdgePairMatch(hRes, gRes, pm.host_name, gName, effLang);
  }
  return decoratePairMatch(st.user, pm.invite_code, raw);
}

export const edgeApi = {
  async getSession(lang = "vi") {
    const st = loadState();
    const effLang = lang === "en" ? "en" : "vi";
    return {
      user: st.user,
      pricing: EDGE_PRICING,
      capabilities: { ai_mode: "edge_engine", ai_model: "mirra-edge-v3", stripe_live: false, payos_live: false, free_quota: st.user.free_quota, version: "3.0.0" },
      history: st.assessments.map((r) => decorate(st.user, r, effLang)),
      orders: st.orders,
      synthesis: computeSynthesis(st.assessments, effLang),
      daily: computeDailyState(st.dailyCheckins, effLang, st.assessments.length > 0),
      pairs: {
        invites: Object.values(st.pairs),
        matches: st.pairMatches.map((pm) => ({ ...pm, match: localizeSavedMatch(st, pm, effLang) }))
      }
    };
  },

  async patchProfile(body) {
    const st = loadState();
    if (body.email !== undefined) st.user.email = body.email ? body.email.trim().toLowerCase() : null;
    if (body.display_name !== undefined) st.user.display_name = body.display_name ? body.display_name.trim().slice(0, 40) : null;
    if (body.lang === "vi" || body.lang === "en") st.user.lang = body.lang;
    saveState(st);
    return { user: st.user };
  },

  async restoreProfile(recoveryKey) {
    const st = loadState();
    if (recoveryKey.trim().toUpperCase() === st.user.recovery_key) {
      const lang = st.user.lang || "vi";
      return {
        restored: true,
        restored_count: 0,
        user: st.user,
        history: st.assessments.map((r) => decorate(st.user, r, lang)),
        orders: st.orders,
        synthesis: computeSynthesis(st.assessments, lang),
        daily: computeDailyState(st.dailyCheckins, lang, st.assessments.length > 0)
      };
    }
    throw new Error(
      msg(
        "Ở chế độ ngoại tuyến (Edge), mã khôi phục chỉ đối chiếu trên máy chủ chính.",
        "In offline Edge mode, recovery keys are verified on the main sync server."
      )
    );
  },

  async getSynthesis(lang = "vi") {
    const st = loadState();
    return { synthesis: computeSynthesis(st.assessments, lang) };
  },

  async getDaily() {
    const st = loadState();
    return { daily: computeDailyState(st.dailyCheckins, undefined, st.assessments.length > 0) };
  },

  async postDaily(moodKey, lang = "vi") {
    const st = loadState();
    const today = todayVn();
    const entry = {
      date: today,
      mood_key: moodKey,
      insight: dailyInsightFor(moodKey, lang, st.assessments.length > 0),
      created_at: nowVn()
    };
    st.dailyCheckins = [entry, ...st.dailyCheckins.filter((x) => x.date !== today)];
    saveState(st);
    return { daily: computeDailyState(st.dailyCheckins, lang, st.assessments.length > 0) };
  },

  async assess(body) {
    const st = loadState();
    if (!st.user.pro_unlimited && st.user.used_runs >= st.user.free_quota) {
      return { status: 402, data: { error: "quota_exceeded", used_runs: st.user.used_runs, free_quota: st.user.free_quota } };
    }
    const effLang = body.lang || "vi";
    const result = computeProfile(body.app_key, body, effLang);
    const rawPayload = {
      app_key: body.app_key,
      answers: body.answers,
      avg_ms: body.avg_ms,
      real_age: body.real_age,
      photo_metrics: body.photo_metrics
    };
    const rec = {
      id: "asm_" + randHex(8),
      share_slug: randHex(4).toUpperCase(),
      user_id: st.user.id,
      app_key: body.app_key,
      lang: effLang,
      ai_source: "mirra_edge",
      note: "",
      custom_qa: [],
      created_at: nowVn(),
      raw_payload: rawPayload,
      result
    };
    st.assessments.unshift(rec);
    st.user.used_runs += 1;
    saveState(st);
    return { status: 200, data: { user: st.user, assessment: decorate(st.user, rec, effLang), synthesis: computeSynthesis(st.assessments, effLang) } };
  },

  async getAssessment(id, lang = "") {
    const st = loadState();
    const effLang = lang || (isEn() ? "en" : "vi");
    const rec = st.assessments.find((x) => x.id === id || x.share_slug === id);
    if (!rec) throw new Error(msg("Không tìm thấy hồ sơ.", "Assessment not found.", effLang));
    return { assessment: decorate(st.user, rec, effLang) };
  },

  async saveNote(id, note) {
    const st = loadState();
    const rec = st.assessments.find((x) => x.id === id);
    if (!rec) throw new Error(msg("Không tìm thấy hồ sơ.", "Assessment not found."));
    rec.note = String(note || "").trim().slice(0, 500);
    saveState(st);
    return { assessment: decorate(st.user, rec, isEn() ? "en" : "vi") };
  },

  async askFollowup(id, question, lang = "vi") {
    const st = loadState();
    const rec = st.assessments.find((x) => x.id === id);
    if (!rec) throw new Error(msg("Không tìm thấy hồ sơ.", "Assessment not found.", lang));
    const hasMain = hasScope(st.user, `${rec.app_key}_main`) || hasScope(st.user, `asm:${rec.id}`);
    rec.custom_qa = rec.custom_qa || [];
    if (!hasMain && rec.custom_qa.length >= 1) {
      return { status: 402, data: { error: "coach_quota_exceeded" } };
    }
    const dec = decorate(st.user, rec, lang);
    const answer = buildSmartCoachAnswer(rec.app_key, dec.result, question, st.assessments, lang);
    rec.custom_qa.push({ q: question.trim(), a: answer, source: "mirra_v5_coach", created_at: nowVn() });
    saveState(st);
    return { status: 200, data: { custom_qa: rec.custom_qa, assessment: decorate(st.user, rec, lang) } };
  },

  async compareAssessments(aId, bId, lang = "vi") {
    const st = loadState();
    const a = st.assessments.find((x) => x.id === aId);
    const b = st.assessments.find((x) => x.id === bId);
    if (!a || !b || a.app_key !== b.app_key) {
      throw new Error(msg("Chỉ so sánh được 2 lần đo cùng ứng dụng.", "Select 2 runs from the same assessment.", lang));
    }
    const [older, newer] = a.created_at <= b.created_at ? [a, b] : [b, a];
    return { comparison: computeDiff(decorate(st.user, older, lang), decorate(st.user, newer, lang), lang) };
  },

  async exportData(lang = "vi") {
    const st = loadState();
    const { device_token: _drop, ...safeUser } = st.user;
    return {
      exported_at: nowVn(),
      version: "3.0.0",
      profile: safeUser,
      synthesis: computeSynthesis(st.assessments, lang),
      daily: computeDailyState(st.dailyCheckins, lang, st.assessments.length > 0),
      assessments: st.assessments.map((r) => decorate(st.user, r, lang)),
      orders: st.orders
    };
  },

  async getPublicShare(slug) {
    const st = loadState();
    const rec = st.assessments.find((x) => x.share_slug === slug.toUpperCase());
    if (!rec) throw new Error(msg("Link chia sẻ không tồn tại.", "Share link not found."));
    return { share: { share_slug: rec.share_slug, app_key: rec.app_key, lang: rec.lang, created_at: rec.created_at, result: maskResult(rec.result, false, new Set()) } };
  },

  async deleteAssessment(id, lang = "") {
    const st = loadState();
    const effLang = lang || (isEn() ? "en" : "vi");
    st.assessments = st.assessments.filter((x) => x.id !== id);
    saveState(st);
    return { deleted: true, synthesis: computeSynthesis(st.assessments, effLang) };
  },

  async getOrders() { return { orders: loadState().orders }; },
  async getOrder(id) { return { order: loadState().orders.find((o) => o.id === id) || null }; },

  async createCheckout(body) {
    const st = loadState();
    const spec = EDGE_PRICING[body.product_key] || EDGE_PRICING.pro_unlimited;
    const ord = {
      id: "ord_" + randHex(8),
      order_id: "",
      product_key: body.product_key,
      scope_key: body.scope_key,
      gateway: body.gateway,
      mode: "sandbox",
      currency: body.gateway === "payos" ? "VND" : "USD",
      amount_int: body.gateway === "payos" ? spec.vnd : spec.usd_cents,
      label: body.lang === "en" ? spec.label_en : spec.label_vi,
      label_vi: spec.label_vi,
      label_en: spec.label_en,
      qr_payload: body.gateway === "payos" ? `VIETQR|MIRRA|${spec.vnd}` : null,
      status: "pending",
      created_at: nowVn()
    };
    ord.order_id = ord.id;
    st.orders.unshift(ord);
    saveState(st);
    return { order: ord };
  },

  async confirmSandboxOrder(orderId) {
    const st = loadState();
    const effLang = isEn() ? "en" : "vi";
    const ord = st.orders.find((o) => o.id === orderId);
    if (!ord) throw new Error(msg("Không tìm thấy đơn hàng.", "Order not found.", effLang));
    ord.status = "paid";
    ord.paid_at = nowVn();
    if (ord.scope_key === "pro_unlimited") st.user.pro_unlimited = true;
    if (!st.user.entitlements.includes(ord.scope_key)) st.user.entitlements.push(ord.scope_key);
    saveState(st);
    return { order: ord, user: st.user, orders: st.orders, history: st.assessments.map((r) => decorate(st.user, r, effLang)) };
  },

  async getMyPairs(lang = "") {
    const st = loadState();
    const effLang = lang || (isEn() ? "en" : "vi");
    return {
      invites: Object.values(st.pairs),
      matches: st.pairMatches.map((pm) => ({ ...pm, match: localizeSavedMatch(st, pm, effLang) }))
    };
  },

  async createPair(body) {
    const st = loadState();
    const asm = st.assessments.find((x) => x.id === body.assessment_id);
    if (!asm) throw new Error(msg("Không tìm thấy hồ sơ gốc.", "Source profile not found."));
    const code = "MR" + randHex(4).toUpperCase();
    st.pairs[code] = { code, host_assessment_id: asm.id, host_name: body.host_name || msg("Bạn", "You"), app_key: asm.app_key, created_at: nowVn(), match_count: 0 };
    saveState(st);
    return { code, app_key: asm.app_key };
  },

  async joinPair(code, body) {
    const st = loadState();
    const effLang = body.lang === "en" ? "en" : "vi";
    const clean = code.trim().toUpperCase();
    const inv = st.pairs[clean];
    if (!inv) throw new Error(msg("Mã hợp đôi không tồn tại.", "Invite code not found.", effLang));
    const hostAsm = st.assessments.find((x) => x.id === inv.host_assessment_id);
    if (!hostAsm) throw new Error(msg("Hồ sơ chủ phòng không còn tồn tại.", "Host profile no longer exists.", effLang));
    const hostDec = decorate(st.user, hostAsm, effLang);
    let guestRes, guestName, effPersona = body.sample_persona || "resonator";
    if (body.use_sample || !body.assessment_id) {
      if (inv.app_key === "mindage") {
        const styleToPersona = { secure: "resonator", avoidant: "architect", anxious: "catalyst" };
        if (styleToPersona[hostDec.result?.metrics?.style] === effPersona) {
          const rot = { resonator: "architect", architect: "catalyst", catalyst: "resonator" };
          effPersona = rot[effPersona] || "architect";
        }
      }
      const [sRes, sName] = buildSampleGuest(inv.app_key, effPersona, effLang);
      guestRes = sRes;
      guestName = (body.guest_name || "").trim().slice(0, 28) || sName;
    } else {
      const guestAsm = st.assessments.find((x) => x.id === body.assessment_id);
      if (!guestAsm) throw new Error(msg("Hãy hoàn thành bài đo của bạn trước khi ghép mã.", "Complete an assessment before matching.", effLang));
      if (guestAsm.app_key !== inv.app_key) throw new Error(msg("Hồ sơ ghép cần thuộc cùng ứng dụng với mã mời.", "Both profiles must be from the same lens.", effLang));
      guestRes = decorate(st.user, guestAsm, effLang).result;
      guestName = (body.guest_name || "").trim().slice(0, 28) || (effLang === "en" ? "Partner" : "Người ấy");
    }
    const match = computeEdgePairMatch(hostDec.result, guestRes, inv.host_name, guestName, effLang);
    const saved = {
      id: "pm_" + randHex(6),
      invite_code: clean,
      host_name: inv.host_name,
      guest_name: match.guest_name,
      guest_name_custom: (body.guest_name || "").trim().slice(0, 28),
      app_key: inv.app_key,
      is_sample: Boolean(body.use_sample || !body.assessment_id),
      sample_persona: effPersona,
      match_lang: effLang,
      match_inputs: {
        app_key: inv.app_key,
        host_asm_id: hostAsm.id,
        guest_asm_id: body.use_sample ? null : body.assessment_id || null,
        host_res: hostDec.result,
        guest_res: guestRes
      },
      match,
      created_at: nowVn()
    };
    st.pairMatches.unshift(saved);
    inv.match_count = (inv.match_count || 0) + 1;
    saveState(st);
    return { code: clean, match_id: saved.id, app_key: inv.app_key, match: decoratePairMatch(st.user, clean, match) };
  },

  async getPair(code) {
    const st = loadState();
    const effLang = isEn() ? "en" : "vi";
    const clean = code.trim().toUpperCase();
    const inv = st.pairs[clean];
    if (!inv) throw new Error(msg("Không tìm thấy mã hợp đôi.", "Invite code not found.", effLang));
    const list = st.pairMatches.filter((m) => m.invite_code === clean).map((m) => ({ ...m, match: localizeSavedMatch(st, m, effLang) }));
    return { code: clean, host_name: inv.host_name, app_key: inv.app_key, match: list[0]?.match || null, matches: list };
  }
};
