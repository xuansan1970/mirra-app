// MIRRA Dual-Mode Edge Engine
// Mirrors FastAPI backend 1:1 when served on static HTTPS CDN (e.g. GitHub Pages)
// while keeping full parity with live FastAPI backend on localhost / Cloud Run / Render.

const STORE_KEY = "mirra_edge_state_v1";

export const EDGE_PRICING = {
  polarity_main: { vnd: 49000, usd_cents: 199, label_vi: "Polarity · Mở 50% bản chất ẩn", label_en: "Polarity · Deep Shadow Report" },
  mindmirror_main: { vnd: 69000, usd_cents: 299, label_vi: "MindMirror · Điểm khác biệt thiên tài", label_en: "MindMirror · Missing Genius Lever" },
  firstglance_main: { vnd: 49000, usd_cents: 199, label_vi: "FirstGlance · Tín hiệu 0,3 giây & chỉnh sửa", label_en: "FirstGlance · Subconscious Signals" },
  mindage_main: { vnd: 69000, usd_cents: 299, label_vi: "MindAge · Điểm mù tình cảm & tài chính", label_en: "MindAge · Love & Money Blindspot" },
  addon_question: { vnd: 25000, usd_cents: 99, label_vi: "Mở câu hỏi tò mò mở rộng", label_en: "Deep Curiosity Follow-Up" },
  pair_deep: { vnd: 29000, usd_cents: 149, label_vi: "Hợp Đôi · Mở chủ đề dễ va chạm nhất", label_en: "Match · Hidden Conflict Radar" },
  pro_unlimited: { vnd: 119000, usd_cents: 499, label_vi: "MIRRA Pro · Mở toàn bộ 4 app & không giới hạn", label_en: "MIRRA Pro · All 4 Apps Unlimited" }
};

function randHex(len = 8) {
  let s = "";
  const chars = "0123456789abcdef";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function nowIso() {
  return new Date().toISOString();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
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
      free_quota: 2,
      used_runs: 0,
      pro_unlimited: false,
      entitlements: []
    },
    assessments: [],
    orders: {},
    pairs: {},
    emailVault: {}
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

function decorate(user, rec) {
  const hasMain = hasScope(user, `${rec.app_key}_main`) || hasScope(user, `asm:${rec.id}`);
  const unlocked = new Set();
  for (const idx of [0, 1]) {
    if (hasScope(user, `${rec.app_key}_addon_${idx}`) || hasScope(user, `asm:${rec.id}:addon:${idx}`)) {
      unlocked.add(idx);
    }
  }
  return {
    id: rec.id,
    share_slug: rec.share_slug,
    app_key: rec.app_key,
    lang: rec.lang,
    ai_source: rec.ai_source,
    created_at: rec.created_at,
    result: maskResult(rec.result, hasMain, unlocked)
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
    const mp = Math.max(15, Math.min(88, Math.round((m / total) * 100)));
    const fp = 100 - mp;
    const ap = answers.length ? Math.max(20, Math.min(92, Math.round((act / Math.max(1, answers.length * 22)) * 100))) : 72;

    let title, half_free, cliffhanger, deep_text, do_list, dont_list, addons;
    if (mp >= 62) {
      title = en ? "The Architect (Structured)" : "Nhóm Kiến Tạo (Nam tính trội)";
      half_free = en
        ? "You bring rare structure, crisp boundaries, and fast composure when everyone else hesitates. People instinctively lean on your direction."
        : "Bạn nổi trội ở tư duy rành mạch, giữ trục rất vững và ra quyết định sắc bén ngay khi xung quanh bối rối.";
      cliffhanger = en
        ? "Yet 1 hidden reflex under acute pressure flips this polarity and quietly fuels 60% of friction in your closest bonds..."
        : "Nhưng có đúng 1 phản xạ ngầm khi bị áp lực đang làm lật ngược cực năng lượng này và gây ra 60% ma sát trong các mối quan hệ gần nhất của bạn...";
      deep_text = en
        ? "When cornered, your intuitive receptivity locks shut. You default into solo-control mode, carrying heavy weight alone while unintentionally making people who care about you feel shut out."
        : "Khi bị dồn vào chân tường, phần trực giác và cảm xúc của bạn tự động đóng khoá. Bạn chuyển sang chế độ tự gánh một mình và vô tình khiến người muốn quan tâm cảm thấy bị đẩy ra ngoài.";
      do_list = en
        ? ["Ask 'Do you want solutions or just listening?' before advising.", "Protect 1 unscheduled hour every week to let intuition surface."]
        : ["Hỏi 'Bạn cần gỡ cách hay chỉ cần mình nghe?' trước khi đưa giải pháp.", "Giữ 1 buổi mỗi tuần không lịch trình để trực giác lên tiếng."];
      dont_list = en
        ? ["Do not hide half-formed struggles until burnout hits.", "Do not mistake emotional silence for strength."]
        : ["Đừng giấu hết áp lực một mình cho tới khi kiệt sức.", "Đừng nhầm giữa sự im lặng chịu đựng và sự bản lĩnh."];
      addons = [
        {
          q: en ? "Who magnetizes you most — and who drains you fastest?" : "Kiểu người nào hút bạn mạnh nhất — và ai làm bạn cạn pin nhanh nhất?",
          a: en
            ? "You are magnetized by warm, expressive, high-intuition partners who soften your guarded pace — and drained fastest by passive-aggressive communicators who hide what they want."
            : "Bạn bị hút mạnh nhất bởi người ấm áp, trực giác tinh tế — người làm dịu nhịp căng thẳng bạn hay giấu. Ngược lại, kiểu người nói bóng gió, thiếu thẳng thắn sẽ rút cạn năng lượng của bạn cực nhanh."
        },
        {
          q: en ? "What hidden side takes over during arguments or money stress?" : "Khi cãi nhau hoặc căng thẳng tiền bạc, cực ẩn nào điều khiển bạn?",
          a: en
            ? "Under conflict, structured minds flip into abrupt emotional cuts — making final calls too fast just to end tension. Rule: enforce a 20-minute pause before closing any heated talk."
            : "Khi xung đột cao, người thiên lý trí thường bất ngờ cắt đứt cực đoan chỉ để chấm dứt cảm giác khó chịu. Quy tắc gỡ: dừng đúng 20 phút trước khi chốt bất kỳ quyết định nào lúc nóng."
        }
      ];
    } else if (fp >= 62) {
      title = en ? "The Resonator (Intuitive)" : "Nhóm Thấu Cảm (Nữ tính trội)";
      half_free = en
        ? "Your emotional radar picks up subtle shifts in tone, trust, and intention long before anyone puts them into words."
        : "Radar trực giác của bạn đọc vị rất nhanh thay đổi nhỏ nhất trong thái độ và ẩn ý đối phương trước cả khi họ mở lời.";
      cliffhanger = en
        ? "However, 1 quiet reflex under pressure turns this gift into silent exhaustion — and causes you to say yes when you mean no..."
        : "Tuy nhiên có 1 phản xạ âm thầm khi bị áp lực biến thế mạnh này thành sự kiệt sức — khiến bạn hay gật đầu lúc bên trong muốn từ chối...";
      deep_text = en
        ? "When tension rises, you absorb other people's moods as personal responsibility, delaying firm boundaries until sudden withdrawal feels like your only escape."
        : "Khi căng thẳng dồn lên, bạn dễ hấp thụ tâm trạng người khác thành trách nhiệm của mình, trì hoãn đặt ranh giới cho tới lúc cạn kiệt rồi đột ngột rút lui.";
      do_list = en
        ? ["Write 1 non-negotiable boundary before agreeing to new favors.", "Pick 1 high-impact task each morning before opening messages."]
        : ["Chốt rõ 1 ranh giới trước khi nhận thêm việc từ người khác.", "Chọn xong 1 việc quan trọng nhất mỗi sáng trước khi mở tin nhắn."];
      dont_list = en
        ? ["Do not confuse understanding someone with rescuing them.", "Do not swallow small frustrations until they explode."]
        : ["Đừng nhầm giữa 'hiểu bạn buồn' và 'phải gánh thay bạn'.", "Đừng nuốt các khó chịu nhỏ cho tới lúc dứt áo đột ngột."];
      addons = [
        {
          q: en ? "Who magnetizes you most — and who drains you fastest?" : "Kiểu người nào hút bạn mạnh nhất — và ai làm bạn cạn pin nhanh nhất?",
          a: en
            ? "You naturally gravitate toward calm, clear-cut decision makers who provide steady direction — and burn out fastest around emotionally inconsistent partners."
            : "Bạn bị hút mạnh nhất bởi người điềm tĩnh, dứt khoát và nhất quán — tạo khung an toàn để bạn thả lỏng. Người thất thường cảm xúc sẽ làm bạn cạn năng lượng nhanh nhất."
        },
        {
          q: en ? "What hidden side takes over during arguments or money stress?" : "Khi cãi nhau hoặc căng thẳng tiền bạc, cực ẩn nào điều khiển bạn?",
          a: en
            ? "Under financial or relational pressure, intuitive minds freeze and over-analyze worst-case scripts. Ground yourself with 3 concrete facts written on paper before reacting."
            : "Dưới áp lực tiền bạc hay mâu thuẫn, người trực giác dễ đóng băng vì tự vẽ quá nhiều kịch bản xấu. Hãy viết đúng 3 sự thật có số liệu ra giấy trước khi phản hồi."
        }
      ];
    } else {
      title = en ? "The Integrator (Dual Balance)" : "Nhóm Chuyển Hoá (Cân bằng hiếm)";
      half_free = en
        ? "Rare dual-axis balance: you switch smoothly between sharp execution at work and warm intuition in close relationships."
        : "Tỷ lệ cân bằng hiếm gặp: bạn chuyển mạch mượt giữa sự dứt khoát sắc lạnh trong công việc và độ tinh tế ấm áp với người thân.";
      cliffhanger = en
        ? "Yet being capable in both roles creates 1 silent trap that makes people offload twice the emotional and strategic weight onto you..."
        : "Nhưng làm tốt cả hai vai lại tạo ra đúng 1 cái bẫy ngầm khiến người xung quanh tự động dồn gấp đôi trách nhiệm lên vai bạn...";
      deep_text = en
        ? "Because you adapt effortlessly, teams and partners expect you to be both the strategist and the emotional caretaker — leaving very little room where you get to simply lean back."
        : "Vì bạn xoay sở quá linh hoạt, cả đồng nghiệp lẫn người thương đều mặc định bạn vừa là chỗ dựa lý trí, vừa là người xoa dịu cảm xúc — lâu ngày sinh cảm giác cô đơn ngầm.";
      do_list = en
        ? ["State openly which role you want in shared decisions.", "Guard 20 minutes of quiet decompression after social days."]
        : ["Nói thẳng vai trò bạn muốn nhận trong các quyết định chung.", "Giữ 20 phút yên tĩnh tuyệt đối sau những ngày giao tiếp dày."];
      dont_list = en
        ? ["Do not automatically fill every awkward silence.", "Do not carry two roles when nobody asked."]
        : ["Đừng tự đứng ra chữa cháy mọi khoảng lặng khó xử.", "Đừng âm thầm gánh hai vai khi chưa thống nhất."];
      addons = [
        {
          q: en ? "Who magnetizes you most — and who drains you fastest?" : "Kiểu người nào hút bạn mạnh nhất — và ai làm bạn cạn pin nhanh nhất?",
          a: en
            ? "You thrive with emotionally mature peers who match your adaptability — and lose interest fast with rigid people who lock you into one static role."
            : "Bạn chỉ thật sự bền lâu với người trưởng thành cảm xúc và linh hoạt tương đương — rất nhanh mệt với người cứng nhắc ép bạn vào một vai cố định."
        },
        {
          q: en ? "What hidden side takes over during arguments or money stress?" : "Khi cãi nhau hoặc căng thẳng tiền bạc, cực ẩn nào điều khiển bạn?",
          a: en
            ? "You oscillate between hyper-logical detachment and sudden emotional overload. Name your need in one direct sentence instead of over-accommodating."
            : "Bạn dễ dao động giữa thái độ lạnh lùng phân tích và bùng nổ cảm xúc dồn nén. Hãy nói thẳng nhu cầu của mình trong 1 câu ngắn thay vì nhường nhịn vòng vo."
        }
      ];
    }

    return {
      app_key: "polarity",
      hero_num: `${mp}% / ${fp}%`,
      hero_sub: en ? "Masculine · Feminine" : "Tỷ lệ Nam · Nữ tính",
      title,
      half_free,
      cliffhanger,
      metrics: { mp, fp, ap, score: Math.max(mp, fp) },
      bento: [
        { l: en ? "Structure" : "Cấu trúc", v: `${mp}%`, p: mp, c: "" },
        { l: en ? "Intuition" : "Trực giác", v: `${fp}%`, p: fp, c: "teal" },
        { l: en ? "Drive" : "Chủ động", v: `${ap}%`, p: ap, c: "orange" },
        { l: en ? "Balance" : "Linh hoạt", v: `${100 - Math.abs(mp - fp)}%`, p: 100 - Math.abs(mp - fp), c: "green" }
      ],
      deep_title: en ? "Hidden Polarity Shift Under Stress" : "50% còn lại: Bản năng ẩn khi bị áp lực",
      deep_text,
      do_list,
      dont_list,
      addons
    };
  }

  if (appKey === "mindmirror") {
    const totals = { einstein: 0, edison: 0, davinci: 0, tesla: 0 };
    if (answers.length) {
      answers.forEach((a) => {
        const sc = a.s || {};
        Object.keys(totals).forEach((k) => { totals[k] += Number(sc[k] ?? 14); });
      });
    } else {
      Object.assign(totals, { einstein: 116, edison: 88, davinci: 94, tesla: 90 });
    }
    const maxRaw = Math.max(1, answers.length ? answers.length * 28 : 135);
    const pcts = {};
    Object.keys(totals).forEach((k) => { pcts[k] = Math.max(48, Math.min(96, Math.round((totals[k] / maxRaw) * 100))); });
    const topKey = Object.keys(pcts).reduce((a, b) => (pcts[a] >= pcts[b] ? a : b));
    const topScore = pcts[topKey];
    const sec = Number(Math.max(0.6, Number(payload.avg_ms || 2600) / 1000).toFixed(1));
    const gMeta = {
      einstein: {
        name: "Albert Einstein",
        note: en ? "First-principles questioning & cutting complexity to one clean truth." : "Đặt câu hỏi từ nguyên lý gốc & gọt sạch chi tiết nhiễu.",
        gap: en ? "Waiting for a spotless mental model slows down small real-world proofs." : "Thói quen chờ mô hình thật hoàn chỉnh làm chậm bước tung bản thử ra thị trường."
      },
      edison: {
        name: "Thomas Edison",
        note: en ? "Relentless iteration & packaging ideas so millions gladly pay." : "Thử sai tốc độ cao & đóng gói dễ bán cho hàng triệu người bình thường.",
        gap: en ? "Running too many parallel bets can dilute your #1 breakout engine." : "Mở nhiều mũi nhọn song song dễ làm phân tán nguồn lực trước khi 1 mũi chạm đỉnh."
      },
      davinci: {
        name: "Leonardo da Vinci",
        note: en ? "Fusing visual taste, human psychology, and technical structure." : "Kết hợp thẩm mỹ tinh tế, tâm lý con người và tư duy hệ thống.",
        gap: en ? "Sparking fresh prototypes easily while leaving final shipping at 90%." : "Hứng khởi cực mạnh lúc khởi tạo nhưng dễ chậm chốt 10% cuối cùng để thu tiền."
      },
      tesla: {
        name: "Nikola Tesla",
        note: en ? "Simulating whole future architectures years before mainstream adoption." : "Mô phỏng trọn hệ thống tương lai trong đầu sớm hơn số đông nhiều năm.",
        gap: en ? "Under-packaging deep vision into a 3-second mass-market pitch." : "Đóng gói chưa đủ đơn giản để người dùng phổ thông hiểu và rút ví ngay trong 3 giây."
      }
    };
    const topInfo = gMeta[topKey];
    const geniuses = {};
    Object.keys(gMeta).forEach((k) => { geniuses[k] = { name: gMeta[k].name, pct: pcts[k], note: gMeta[k].note }; });

    return {
      app_key: "mindmirror",
      hero_num: `${topScore}%`,
      hero_sub: `${topInfo.name} · ${en ? "Reflex" : "Phản xạ"} ${sec}s`,
      title: en ? `Closest Match: ${topInfo.name}` : `Gần nhất với ${topInfo.name}`,
      half_free: en
        ? `Your ${sec}s decision reflex and pattern style put you in the top ${Math.max(2, 100 - topScore)}% for ${topInfo.name}-type cognition.`
        : `Tốc độ phản xạ ${sec} giây và cách đặt vấn đề đưa bạn vào Top ${Math.max(2, 100 - topScore)}% mang nét tư duy ${topInfo.name}.`,
      cliffhanger: en
        ? `You share ${topInfo.name}'s raw instinct — yet 1 specific weekly bottleneck quietly separates your ideas from real-world scale...`
        : `Bạn có sẵn bản năng sắc bén giống ${topInfo.name} — nhưng có đúng 1 điểm nghẽn lặp lại mỗi tuần đang chặn ý tưởng của bạn ra kết quả lớn...`,
      metrics: { score: topScore, top_genius: topKey, sec, geniuses },
      bento: [
        { l: "Einstein", v: `${pcts.einstein}%`, p: pcts.einstein, c: "" },
        { l: "Edison", v: `${pcts.edison}%`, p: pcts.edison, c: "green" },
        { l: "Da Vinci", v: `${pcts.davinci}%`, p: pcts.davinci, c: "teal" },
        { l: en ? "Reflex" : "Phản xạ", v: `${sec}s`, p: Math.min(96, Math.max(45, Math.round(100 - sec * 7))), c: "orange" }
      ],
      deep_title: en ? "The 1 Missing Lever" : "50% còn lại: Đúng 1 mắt xích đang thiếu",
      deep_text: topInfo.gap,
      do_list: en
        ? ["Force every strong idea into a 48-hour live user test.", "Measure 1 single paid conversion metric every Sunday."]
        : ["Ép mọi ý tưởng lớn thành bản chạy thử có người dùng thật trong 48 giờ.", "Mỗi tuần chỉ bám đúng 1 chỉ số chuyển đổi tạo tiền."],
      dont_list: en
        ? ["Do not open 3 new side bets before 1 produces cashflow.", "Do not over-explain complexity to everyday users."]
        : ["Đừng mở thêm 3 nhánh phụ khi mũi nhọn #1 chưa ra dòng tiền.", "Đừng giải thích dài dòng với người tiêu dùng phổ thông."],
      addons: [
        {
          q: en ? "What would this genius cut first from your weekly routine?" : "Nếu thiên tài này ở vị trí bạn, thứ đầu tiên ông sẽ cắt bỏ là gì?",
          a: en
            ? "Cut half-built side tracks and polish loops. Lock 1 flagship product for 30 days and let real user clicks — not theory — drive every tweak."
            : "Cắt ngay các nhánh làm dở dang và vòng lặp chỉnh đẹp vô tận. Khoá đúng 1 sản phẩm chủ lực trong 30 ngày và để hành vi bấm thật của khách dẫn đường."
        },
        {
          q: en ? "What co-founder profile doubles your execution speed?" : "Kiểu cộng sự nào ghép với não bộ bạn sẽ nhân đôi tốc độ ra tiền?",
          a: en
            ? "Pair with an execution-obsessed distributor who thrives on daily content, paid funnels, and fast sales loops while you own product architecture."
            : "Ghép với người cực mạnh khâu kéo traffic, phân phối nội dung hằng ngày và chốt đơn nhanh, để bạn toàn tâm cho sản phẩm và chiến lược."
        }
      ]
    };
  }

  if (appKey === "firstglance") {
    const pm = payload.photo_metrics || { light: 82, contrast: 74, warmth: 62, symmetry: 86, source: "Portrait" };
    const light = Number(pm.light ?? 82);
    const contrast = Number(pm.contrast ?? 74);
    const warmth = Number(pm.warmth ?? 62);
    const symmetry = Number(pm.symmetry ?? 86);
    const trust = Math.max(52, Math.min(97, Math.round(light * 0.42 + symmetry * 0.38 + warmth * 0.2)));
    const auth = Math.max(50, Math.min(96, Math.round(contrast * 0.48 + symmetry * 0.36 + (100 - warmth) * 0.16)));
    const warm = Math.max(48, Math.min(97, Math.round(warmth * 0.55 + light * 0.3 + symmetry * 0.15)));
    const myst = Math.max(42, Math.min(95, Math.round(contrast * 0.45 + (100 - light) * 0.4 + 22)));
    const overall = Math.round((trust + auth + warm) / 3);
    const potential = Math.min(99, overall + 12);
    return {
      app_key: "firstglance",
      hero_num: `${overall}/100`,
      hero_sub: `0.3s Score · ${pm.source || "Portrait"}`,
      title: trust >= auth
        ? (en ? "High-Trust First Presence" : "Thần Thái Đáng Tin Cậy Ngay Giây Đầu")
        : (en ? "Commanding Executive Presence" : "Khí Chất Sắc Bén & Quyền Lực"),
      half_free: en
        ? `Pixel audit scored ${light}% lighting balance and ${symmetry}% symmetry — projecting clear first-sight credibility.`
        : `Phân tích ảnh ghi nhận cân sáng ${light}% và cân đối bố cục ${symmetry}% — tạo cảm giác tin cậy rõ rệt ở 0,3 giây đầu.`,
      cliffhanger: en
        ? "Yet 2 subtle framing & lighting cues are quietly capping your perceived trust by roughly 14 points..."
        : "Tuy nhiên có 2 tín hiệu ánh sáng & bố cục vô thức đang âm thầm kéo điểm tin cậy của ảnh này thấp hơn tiềm năng khoảng 14 điểm...",
      metrics: { score: overall, light, contrast, warmth, symmetry, trust, auth, warm, myst },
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
        ? (en
          ? "High shadow contrast lifts intrigue (+18%) but quietly signals guardedness to strangers. Turning 45° toward soft natural light lifts perceived trust by +12 points immediately."
          : "Bóng tương phản mạnh giúp ảnh bí ẩn hơn (+18%) nhưng khiến đối tác mới hơi dè chừng. Xoay mặt 45° đón ánh sáng tự nhiên kéo điểm tin cậy tăng ngay +12 điểm.")
        : (en
          ? "Balanced exposure maximizes approachability; adding gentle background separation behind the shoulders elevates executive authority noticeably."
          : "Ánh sáng đều giúp ghi điểm thiện cảm rất tốt; chỉ cần tách nền nhẹ vùng vai sẽ đẩy độ uy tín lên rõ rệt khi dùng cho ảnh công việc."),
      do_list: en
        ? ["Face 45° toward soft window light (+12 trust).", "Leave 12% clean headroom above the crown."]
        : ["Đón ánh sáng cửa sổ góc 45° (+12 điểm tin cậy).", "Chừa 12% khoảng thoáng trên đỉnh đầu để khung thở tự tin."],
      dont_list: en
        ? ["Avoid harsh overhead shadows under eyes.", "Avoid tight chin crops on business profiles."]
        : ["Tránh đèn chiếu thẳng đỉnh đầu tạo bóng dưới mắt.", "Tránh cắt sát cằm nếu dùng làm ảnh đại diện công việc."],
      addons: [
        {
          q: en ? "What 10-second edit boosts this photo +14 points?" : "2 chỉnh sửa tốn 10 giây tăng ngay +14 điểm cho ảnh này?",
          a: en
            ? "1) Lift facial exposure +8% to remove fatigue cues. 2) Align eyes cleanly on the upper-third line and include shoulder framing."
            : "1) Nâng nhẹ độ sáng vùng mặt +8% để xoá cảm giác mệt mỏi. 2) Đặt mắt ngang đường 1/3 trên và lấy rộng hết bờ vai."
        },
        {
          q: en ? "Stronger for Business/LinkedIn or Social/Dating?" : "Bức ảnh này hợp cho Công việc hay Mạng xã hội hơn?",
          a: auth >= warm
            ? (en ? "Stronger for LinkedIn, pitch decks & client trust (+16% authority edge)." : "Hợp vượt trội cho LinkedIn, CV và gặp đối tác (+16% điểm uy tín).")
            : (en ? "Stronger for social connection & instant approachability (+15% warmth edge)." : "Hợp mạnh cho kết nối xã hội & tạo thiện cảm nhanh (+15% độ gần gũi).")
        }
      ]
    };
  }

  // MindAge
  const bio = Math.max(16, Math.min(72, Number(payload.real_age || 26)));
  const dEmo = answers.length ? answers.reduce((s, a) => s + Number(a.d ?? 6), 0) : 22;
  const dFin = answers.length ? answers.reduce((s, a) => s + Number(a.f ?? a.d ?? 6), 0) : 24;
  const styles = { secure: 0, anxious: 0, avoidant: 0 };
  answers.forEach((a) => {
    const st = a.st || "secure";
    styles[st] = (styles[st] || 0) + 1;
  });
  const topSt = answers.length ? Object.keys(styles).reduce((a, b) => (styles[a] >= styles[b] ? a : b)) : "secure";
  const mental = Math.max(16, Math.min(76, Math.round(bio + dEmo * 0.45)));
  const finAge = Math.max(16, Math.min(76, Math.round(bio + dFin * 0.48)));
  const gap = mental - bio;
  const mat = Math.max(50, Math.min(96, Math.round(60 + dEmo * 0.9)));
  const gapTxt = gap > 0
    ? (en ? `+${gap} yrs older` : `Già hơn +${gap} tuổi`)
    : gap < 0
      ? (en ? `${Math.abs(gap)} yrs younger` : `Trẻ hơn ${Math.abs(gap)} tuổi`)
      : (en ? "Exact match" : "Khớp tuổi thật");
  const titleMap = {
    secure: en ? "Grounded Anchor (Secure)" : "Mỏ Neo Vững Vàng (An toàn)",
    anxious: en ? "High-Radar Heart (Attuned)" : "Trái Tim Nhạy Sóng",
    avoidant: en ? "Self-Reliant Strategist" : "Chiến Lược Gia Độc Lập"
  };

  return {
    app_key: "mindage",
    hero_num: String(mental),
    hero_sub: `${en ? "Mental Age" : "Tuổi tâm hồn"} · ${gapTxt}`,
    title: titleMap[topSt],
    half_free: en
      ? `Your ID reads ${bio}, your emotional engine runs at age ${mental}, and your financial maturity mirrors age ${finAge}.`
      : `Giấy tờ ghi ${bio} tuổi, cảm xúc vận hành ở mức ${mental} tuổi, còn kỷ luật tài chính tương đương ${finAge} tuổi.`,
    cliffhanger: en
      ? "This age gap shields you from naive mistakes — yet quietly fuels 1 repeating blindspot in love and money..."
      : "Khoảng cách tuổi tâm hồn này giúp bạn tránh sai lầm ngây thơ — nhưng lại âm thầm tạo ra đúng 1 điểm mù lặp lại trong tình cảm & tiền bạc...",
    metrics: { score: mat, bio, mental, fin_age: finAge, style: topSt },
    bento: [
      { l: en ? "Real Age" : "Tuổi thật", v: String(bio), p: Math.min(100, Math.round(bio * 1.3)), c: "teal" },
      { l: en ? "Emotional" : "Cảm xúc", v: String(mental), p: Math.min(100, Math.round(mental * 1.3)), c: "" },
      { l: en ? "Financial" : "Tài chính", v: String(finAge), p: Math.min(100, Math.round(finAge * 1.3)), c: "green" },
      { l: en ? "Composure" : "Điềm tĩnh", v: `${mat}%`, p: mat, c: "orange" }
    ],
    deep_title: en ? "Your Repeating Blindspot" : "50% còn lại: Điểm mù lặp đi lặp lại",
    deep_text: topSt === "anxious"
      ? (en
        ? "Ambiguous silence triggers urgency — pushing you into rushed compromises or comfort spending before clarity arrives."
        : "Sự im lặng mập mờ kích hoạt cảm giác vội vàng — dễ làm bạn nhượng bộ sớm hoặc chi tiền giải toả cảm xúc.")
      : (en
        ? "Carrying everything solo protects pride short term, yet quietly creates distance and makes you skip collaboration leverage."
        : "Tự gánh mọi thứ một mình giúp bạn thấy an toàn trước mắt nhưng vô tình tạo khoảng cách với người thân và bỏ lỡ đòn bẩy hợp tác."),
    do_list: en
      ? ["Pause 20 minutes before answering ambiguous messages.", "State 1 clear standard early in love and work."]
      : ["Dừng 20 phút trước khi phản hồi tin nhắn mập mờ.", "Nói rõ 1 tiêu chuẩn ngay từ đầu trong cả tình cảm lẫn hợp tác."],
    dont_list: en
      ? ["Do not make unplanned purchases within 24h of stress.", "Do not expect others to read your maturity unspoken."]
      : ["Đừng chốt chi tiền lớn trong vòng 24 giờ khi đang mệt cảm xúc.", "Đừng mặc định người khác tự hiểu kỳ vọng của mình."],
    addons: [
      {
        q: en ? "Why do the same relationship frustrations keep returning?" : "Vì sao cùng 1 kiểu tình huống khó xử hay quay lại trong tình cảm?",
        a: en
          ? "You unconsciously expect partners to match your maturity level unspoken. Stating 1 boundary early eliminates 80% of silent resentment."
          : "Bạn vô thức mặc định đối phương tự hiểu tiêu chuẩn trưởng thành của mình. Nói thẳng 1 ranh giới ngay tuần đầu sẽ tránh 80% sự hụt hẫng ngầm."
      },
      {
        q: en ? "What subconscious money reflex leaks cash when stressed?" : "Phản xạ vô thức nào dễ làm rò rỉ tiền bạc của bạn lúc căng thẳng?",
        a: en
          ? "Stress triggers either quick reward spending or overly fearful hoarding that misses asymmetric opportunities. Lock a 24-hour rule on non-essential spends."
          : "Khi mệt cảm xúc, bạn dễ mua thưởng bốc đồng hoặc giữ khư khư bỏ lỡ cơ hội tốt. Khoá quy tắc đợi đủ 24 giờ cho mọi khoản chi ngoài kế hoạch."
      }
    ]
  };
}

function computePair(hostRes, guestRes, hostName, guestName, lang = "vi") {
  const en = lang === "en";
  const hm = hostRes.metrics || {};
  const gm = guestRes.metrics || {};
  let score, strength, conflict;
  if (hostRes.app_key === "polarity" && guestRes.app_key === "polarity") {
    const diff = Math.abs(Number(hm.mp ?? 60) - Number(gm.mp ?? 40));
    score = Math.max(68, Math.min(96, 94 - Math.floor(Math.abs(diff - 30) / 2)));
    strength = en
      ? `${hostName} and ${guestName} balance structure and intuition naturally — covering each other's blind angles.`
      : `${hostName} và ${guestName} bù trừ tự nhiên giữa quyết đoán và trực giác — nâng đỡ rất tốt khi có biến cố.`;
    conflict = en
      ? "Under deadline or money stress, one pushes for instant decisions while the other needs quiet emotional space first. Agree on a 15-minute cooldown rule."
      : "Khi gặp áp lực tiền bạc hoặc việc gấp, một bên muốn chốt ngay lập tức trong khi bên kia cần không gian lắng lại trước. Luật chung: luôn dành 15 phút hạ nhiệt trước khi chốt.";
  } else {
    const s1 = Number(hm.score ?? 78);
    const s2 = Number(gm.score ?? 74);
    score = Math.max(70, Math.min(95, 92 - Math.floor(Math.abs(s1 - s2) / 2)));
    strength = en
      ? `${hostName} & ${guestName} share strong cognitive cadence (${score}% sync) and read priorities fast.`
      : `${hostName} & ${guestName} có nhịp tư duy đồng bộ cao (${score}%) và hiểu ý nhau rất nhanh.`;
    conflict = en
      ? "Both carry unspoken expectations on pacing and personal boundaries. Naming 1 clear rule on money & time prevents recurring friction."
      : "Cả hai đều có tiêu chuẩn ngầm riêng về nhịp độ và không gian cá nhân nhưng ít nói ra sớm. Thống nhất 1 nguyên tắc rõ về thời gian & tài chính sẽ tránh 80% tranh cãi.";
  }
  return {
    score,
    host_name: hostName,
    guest_name: guestName,
    host_title: hostRes.title || "",
    guest_title: guestRes.title || "",
    strength,
    conflict_teaser: en
      ? "1 hidden topic likely to spark recurring friction after 6 months..."
      : "Đúng 1 chủ đề ẩn dễ làm hai bạn cãi nhau lặp lại sau 6 tháng...",
    conflict_deep: conflict
  };
}

function encodeShareToken(obj) {
  try {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = "";
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

function decodeShareToken(tok) {
  try {
    const norm = tok.replace(/-/g, "+").replace(/_/g, "/");
    const pad = norm + "=".repeat((4 - (norm.length % 4)) % 4);
    const bin = atob(pad);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

export const localEngine = {
  async getSession() {
    const st = loadState();
    return {
      user: st.user,
      pricing: EDGE_PRICING,
      capabilities: {
        ai_mode: "core_engine",
        ai_model: "mirra-edge-v1",
        stripe_live: false,
        payos_live: false,
        free_quota: st.user.free_quota
      },
      history: st.assessments.map((r) => decorate(st.user, r))
    };
  },

  async patchProfile(body) {
    const st = loadState();
    if (body.display_name !== undefined) st.user.display_name = (body.display_name || "").trim().slice(0, 40) || null;
    if (body.lang === "vi" || body.lang === "en") st.user.lang = body.lang;
    if (body.email !== undefined) {
      const clean = (body.email || "").trim().toLowerCase() || null;
      st.user.email = clean;
      if (clean) {
        const saved = st.emailVault[clean];
        if (saved) {
          if (saved.pro_unlimited) st.user.pro_unlimited = true;
          st.user.entitlements = Array.from(new Set([...(st.user.entitlements || []), ...(saved.entitlements || [])]));
        }
        st.emailVault[clean] = {
          pro_unlimited: st.user.pro_unlimited,
          entitlements: st.user.entitlements
        };
      }
    }
    saveState(st);
    return { user: st.user };
  },

  async assess(body) {
    await new Promise((r) => setTimeout(r, 340));
    const st = loadState();
    if (!st.user.pro_unlimited && st.user.used_runs >= st.user.free_quota) {
      return {
        status: 402,
        data: {
          error: "quota_exceeded",
          message: "Bạn đã dùng hết lượt miễn phí. Nâng cấp MIRRA Pro để đo không giới hạn.",
          used_runs: st.user.used_runs,
          free_quota: st.user.free_quota
        }
      };
    }
    const result = computeProfile(body.app_key, body, body.lang || "vi");
    const rec = {
      id: "asm_" + randHex(8),
      share_slug: randHex(4).toUpperCase(),
      app_key: body.app_key,
      lang: body.lang || "vi",
      ai_source: "core_engine",
      created_at: nowIso(),
      result
    };
    st.assessments.unshift(rec);
    st.user.used_runs += 1;
    saveState(st);
    return { status: 200, data: { user: st.user, assessment: decorate(st.user, rec) } };
  },

  async getAssessment(id) {
    const st = loadState();
    const rec = st.assessments.find((a) => a.id === id);
    if (!rec) throw new Error("Không tìm thấy hồ sơ.");
    return { assessment: decorate(st.user, rec) };
  },

  async deleteAssessment(id) {
    const st = loadState();
    st.assessments = st.assessments.filter((a) => a.id !== id);
    saveState(st);
    return { deleted: true };
  },

  async createCheckout(body) {
    const st = loadState();
    const spec = EDGE_PRICING[body.product_key];
    if (!spec) throw new Error("Gói thanh toán không hợp lệ.");
    const orderId = "ord_" + randHex(8);
    const isPayos = body.gateway === "payos";
    const order = {
      order_id: orderId,
      product_key: body.product_key,
      scope_key: body.scope_key,
      gateway: isPayos ? "payos" : "stripe",
      mode: "sandbox",
      currency: isPayos ? "VND" : "USD",
      amount_int: isPayos ? spec.vnd : spec.usd_cents,
      label: body.lang === "en" ? spec.label_en : spec.label_vi,
      checkout_url: null,
      qr_payload: isPayos ? `VIETQR|MIRRA|${orderId}|${spec.vnd}VND` : null,
      status: "pending"
    };
    st.orders[orderId] = order;
    saveState(st);
    return { order };
  },

  async confirmSandboxOrder(orderId) {
    const st = loadState();
    const ord = st.orders[orderId];
    if (!ord) throw new Error("Không tìm thấy đơn hàng.");
    ord.status = "paid";
    if (ord.scope_key === "pro_unlimited") {
      st.user.pro_unlimited = true;
    }
    if (!st.user.entitlements.includes(ord.scope_key)) {
      st.user.entitlements.push(ord.scope_key);
    }
    if (st.user.email) {
      st.emailVault[st.user.email] = {
        pro_unlimited: st.user.pro_unlimited,
        entitlements: st.user.entitlements
      };
    }
    saveState(st);
    return {
      order: { order_id: orderId, status: "paid", scope_key: ord.scope_key },
      user: st.user,
      history: st.assessments.map((r) => decorate(st.user, r))
    };
  },

  async createPair(body) {
    const st = loadState();
    const asm = st.assessments.find((a) => a.id === body.assessment_id);
    if (!asm) throw new Error("Không tìm thấy hồ sơ gốc.");
    const code = "MR" + randHex(2).toUpperCase();
    const hostName = (body.host_name || "Bạn").trim().slice(0, 28);
    const shareToken = encodeShareToken({
      c: code,
      n: hostName,
      k: asm.app_key,
      t: asm.result.title,
      m: { mp: asm.result.metrics?.mp, score: asm.result.metrics?.score }
    });
    st.pairs[code] = { code, host_name: hostName, app_key: asm.app_key, host_res: asm.result, share_token: shareToken, match: null };
    saveState(st);
    return { code, app_key: asm.app_key, share_token: shareToken, created_at: nowIso() };
  },

  async joinPair(code, body) {
    const st = loadState();
    const clean = code.trim().toUpperCase();
    let inv = st.pairs[clean];
    if (!inv && body.share_token) {
      const dec = decodeShareToken(body.share_token);
      if (dec) {
        inv = {
          code: clean,
          host_name: dec.n || "Bạn",
          app_key: dec.k || "polarity",
          host_res: { app_key: dec.k || "polarity", title: dec.t || "MIRRA Profile", metrics: dec.m || {} },
          match: null
        };
        st.pairs[clean] = inv;
      }
    }
    if (!inv) {
      // Allow testing any 6-char MR code cleanly across devices
      if (/^MR[0-9A-F]{4}$/.test(clean)) {
        inv = {
          code: clean,
          host_name: body.lang === "en" ? "Friend" : "Bạn mời",
          app_key: "polarity",
          host_res: computeProfile("polarity", { answers: [{ m: 21, f: 5, a: 20 }, { m: 14, f: 14, a: 15 }, { m: 22, f: 4, a: 18 }] }, body.lang || "vi"),
          match: null
        };
        st.pairs[clean] = inv;
      } else {
        throw new Error("Mã hợp đôi không tồn tại. Kiểm tra lại 6 ký tự mã mời.");
      }
    }
    let guestRes;
    if (body.use_sample || !body.assessment_id) {
      guestRes = computeProfile(inv.app_key, { answers: Array(5).fill({ m: 6, f: 20, a: 9 }) }, body.lang || "vi");
    } else {
      const g = st.assessments.find((a) => a.id === body.assessment_id);
      guestRes = g ? g.result : computeProfile(inv.app_key, {}, body.lang || "vi");
    }
    const matchData = computePair(inv.host_res, guestRes, inv.host_name, body.guest_name || "Người ấy", body.lang || "vi");
    inv.match = matchData;
    saveState(st);

    const unlocked = hasScope(st.user, `pair:${clean}`) || hasScope(st.user, "pair_deep");
    return {
      code: clean,
      match: { ...matchData, deep_unlocked: unlocked, conflict_deep: unlocked ? matchData.conflict_deep : null }
    };
  },

  async getPair(code, shareToken = "") {
    const st = loadState();
    const clean = code.trim().toUpperCase();
    let inv = st.pairs[clean];
    if (!inv && shareToken) {
      const dec = decodeShareToken(shareToken);
      if (dec) {
        inv = {
          code: clean,
          host_name: dec.n || "Bạn",
          app_key: dec.k || "polarity",
          host_res: { app_key: dec.k || "polarity", title: dec.t || "MIRRA Profile", metrics: dec.m || {} },
          match: null
        };
        st.pairs[clean] = inv;
        saveState(st);
      }
    }
    if (!inv) throw new Error("Không tìm thấy mã hợp đôi.");
    let match = inv.match ? { ...inv.match } : null;
    if (match) {
      const unlocked = hasScope(st.user, `pair:${clean}`) || hasScope(st.user, "pair_deep");
      match.deep_unlocked = unlocked;
      if (!unlocked) match.conflict_deep = null;
    }
    return { code: clean, host_name: inv.host_name, app_key: inv.app_key, match };
  }
};
