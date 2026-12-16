// MIRRA V5 Intelligence Engine
// Synthesizes proven behavioral mechanics from top global self-discovery apps:
// Dimensional (cross-test paradoxes), Co-Star (blunt daily mirror + AI Q&A),
// The Pattern (multi-context Bonds + conflict translation), Paired (conversation spark),
// Umax/Liven (personalized echo paywall + ranked optical fixes + 7-day habit playbook).

const PLAYBOOK_STORE = "mirra_7day_progress_v5";

/* 1. REAL-TIME QUIZ TELEMETRY & PEER BENCHMARK (Dimensional + Liven) */
export function analyzeQuizBehavior(appKey, answers = [], timingsMs = [], lang = "vi") {
  const en = lang === "en";
  const count = answers.length;
  const avgMs = timingsMs.length
    ? Math.round(timingsMs.reduce((a, b) => a + b, 0) / timingsMs.length)
    : 2200;
  const sec = Number(Math.max(0.5, avgMs / 1000).toFixed(1));
  const fasterPct = Math.max(12, Math.min(96, Math.round(98 - sec * 11)));

  let consistency = 84;
  let splitDetected = false;
  let dominantSignal = "";

  if (appKey === "polarity" && count > 0) {
    const dirs = answers.map((a) => (a.m > a.f ? 1 : a.f > a.m ? -1 : 0));
    const nonZero = dirs.filter((d) => d !== 0);
    const sameSign = nonZero.length
      ? Math.max(nonZero.filter((d) => d === 1).length, nonZero.filter((d) => d === -1).length) / nonZero.length
      : 0.72;
    consistency = Math.round(58 + sameSign * 38);
    splitDetected = nonZero.includes(1) && nonZero.includes(-1);
    const mSum = answers.reduce((s, a) => s + (a.m || 12), 0);
    const fSum = answers.reduce((s, a) => s + (a.f || 12), 0);
    dominantSignal =
      mSum > fSum + 10
        ? en ? "Structure-dominant" : "Trục Cấu trúc trội"
        : fSum > mSum + 10
          ? en ? "Intuition-dominant" : "Trục Trực giác trội"
          : en ? "Dual-axis pivot" : "Dao động cân bằng 2 cực";
  } else if (appKey === "mindmirror" && count > 0) {
    const totals = { einstein: 0, edison: 0, davinci: 0, tesla: 0 };
    answers.forEach((a) => {
      Object.keys(totals).forEach((k) => { totals[k] += Number(a.s?.[k] || 12); });
    });
    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const gap = (sorted[0]?.[1] || 0) - (sorted[1]?.[1] || 0);
    consistency = Math.max(64, Math.min(95, Math.round(70 + gap * 0.6)));
    splitDetected = gap < 14;
    const map = { einstein: "Einstein", edison: "Edison", davinci: "Da Vinci", tesla: "Tesla" };
    dominantSignal = en ? `Leaning ${map[sorted[0][0]]}` : `Nghiêng về ${map[sorted[0][0]]}`;
  } else if (appKey === "mindage" && count > 0) {
    const sts = answers.map((a) => a.st || "secure");
    const unique = new Set(sts).size;
    consistency = unique === 1 ? 94 : unique === 2 ? 78 : 64;
    splitDetected = unique >= 2;
    dominantSignal =
      sts.filter((s) => s === "secure").length >= Math.ceil(count / 2)
        ? en ? "Steady emotional anchor" : "Nhịp cảm xúc vững"
        : en ? "High-sensitivity radar" : "Radar cảm xúc nhạy";
  }

  const speedLabel =
    sec <= 2.1
      ? en ? `Decisive reflex (${sec}s · faster than ${fasterPct}%)` : `Phản xạ dứt khoát (${sec}s · nhanh hơn ${fasterPct}%)`
      : sec <= 4.0
        ? en ? `Measured pace (${sec}s · balanced scan)` : `Nhịp cân nhắc vừa (${sec}s · quét kỹ tình huống)`
        : en ? `Deep deliberator (${sec}s · high precision)` : `Suy xét sâu (${sec}s · kiểm chứng trước khi chốt)`;

  const peerNote = splitDetected
    ? en
      ? `Only ${Math.max(9, 28 - count * 2)}% show this dual-polarity shift — probing deeper.`
      : `Chỉ ${Math.max(9, 28 - count * 2)}% người có nhịp chuyển cực kép như bạn — đang đối chiếu sâu.`
    : en
      ? `${consistency}% pattern lock · ${speedLabel}.`
      : `Độ nhất quán ${consistency}% · ${speedLabel}.`;

  return {
    avgMs,
    sec,
    fasterPct,
    consistency,
    splitDetected,
    dominantSignal,
    speedLabel,
    peerNote
  };
}

/* 2. ADAPTIVE FINAL CLARIFYING PROBE (Tailored dynamically to user's actual answers!) */
export function buildAdaptiveProbe(appKey, answers = [], lang = "vi") {
  const en = lang === "en";
  if (answers.length < 3) return null;

  if (appKey === "polarity") {
    const mSum = answers.reduce((s, a) => s + (a.m || 12), 0);
    const fSum = answers.reduce((s, a) => s + (a.f || 12), 0);
    if (mSum > fSum + 16) {
      return {
        adaptiveTag: en ? "ADAPTIVE PROBE · HIGH STRUCTURE DETECTED" : "CÂU ĐỐI CHIẾU · PHÁT HIỆN CẤU TRÚC CAO",
        q: en
          ? "Your answers lean sharply rational — when someone you love suddenly goes cold for 48h, what actually happens inside?"
          : "Các câu trước bạn rất lý trí — vậy nếu người bạn thương đột ngột im lặng 48 giờ không lý do, bên trong bạn phản xạ thế nào?",
        opts: [
          { t: en ? "I stay visibly calm and wait for facts before reaching out." : "Giữ mặt lạnh bình tĩnh, đợi rõ lý do rồi mới nói thẳng 1 lần.", m: 23, f: 3, a: 21 },
          { t: en ? "My chest tightens quietly even though I refuse to show it." : "Bên ngoài tỏ ra ổn nhưng bên trong bất an và tua lại từng tin nhắn.", m: 9, f: 19, a: 10 },
          { t: en ? "I send one warm, direct check-in to clear the air fast." : "Nhắn thẳng 1 câu ấm áp hỏi xem họ có ổn không để khỏi đoán mò.", m: 15, f: 14, a: 16 }
        ]
      };
    }
    if (fSum > mSum + 16) {
      return {
        adaptiveTag: en ? "ADAPTIVE PROBE · HIGH INTUITION DETECTED" : "CÂU ĐỐI CHIẾU · PHÁT HIỆN TRỰC GIÁC CAO",
        q: en
          ? "Your empathy radar is unusually high — when someone repeatedly crosses your boundary, what is your true breaking point?"
          : "Radar thấu cảm của bạn rất cao — khi một người lặp đi lặp lại việc vượt ranh giới, phản xạ thật cuối cùng của bạn là:",
        opts: [
          { t: en ? "I cut contact decisively with zero drama once trust breaks." : "Cắt gọn dứt khoát một lần không giải thích dài dòng nữa.", m: 21, f: 6, a: 20 },
          { t: en ? "I keep absorbing it until I burn out and quietly vanish." : "Nhịn thêm nhiều lần rồi kiệt sức và tự động rút lui trong im lặng.", m: 4, f: 23, a: 6 },
          { t: en ? "I name one clear non-negotiable rule and test if they respect it." : "Nói thẳng 1 nguyên tắc rõ ràng và xem họ có thật sự tôn trọng không.", m: 14, f: 14, a: 15 }
        ]
      };
    }
    return {
      adaptiveTag: en ? "ADAPTIVE PROBE · DUAL POLARITY SPLIT" : "CÂU ĐỐI CHIẾU · PHÁT HIỆN CHUYỂN CỰC KÉP",
      q: en
        ? "You switch effortlessly between logic and empathy — which role secretly exhausts you faster?"
        : "Bạn đang chuyển mạch rất đều giữa lý trí và cảm xúc — vai nào thực sự làm bạn cạn pin nhanh hơn?",
      opts: [
        { t: en ? "Constantly holding everyone's feelings when I want speed." : "Phải dỗ dành cảm xúc người khác trong khi tôi chỉ muốn chốt việc nhanh.", m: 21, f: 5, a: 20 },
        { t: en ? "Always being the 'strong decisive one' with nobody to lean on." : "Lúc nào cũng phải làm chỗ dựa cứng cáp mà không ai hỏi tôi có mệt không.", m: 5, f: 21, a: 8 },
        { t: en ? "Switching roles mid-day without 20 minutes of quiet space." : "Chuyển vai liên tục cả ngày mà không có 20 phút yên tĩnh cho riêng mình.", m: 13, f: 15, a: 13 }
      ]
    };
  }

  if (appKey === "mindmirror") {
    return {
      adaptiveTag: en ? "ADAPTIVE PROBE · EXECUTION BOTTLENECK" : "CÂU ĐỐI CHIẾU · ĐIỂM NGHẼN THỰC THI",
      q: en
        ? "If you had 72 hours to turn one idea into $5,000 real revenue, what move feels most natural?"
        : "Nếu chỉ có đúng 72 giờ để biến 1 ý tưởng thành doanh thu thật, bước đi nào tự nhiên nhất với bạn?",
      opts: [
        { t: en ? "Strip the offer to one undeniable core truth nobody else noticed." : "Gọt sạch tính năng phụ, giữ đúng 1 điểm đánh trúng nỗi đau lớn nhất.", s: { einstein: 28, edison: 12, davinci: 15, tesla: 18 } },
        { t: en ? "Put a payment link live tonight and iterate from real buyer replies." : "Đưa link thanh toán lên ngay tối nay rồi sửa trực tiếp theo phản hồi khách.", s: { einstein: 8, edison: 29, davinci: 12, tesla: 10 } },
        { t: en ? "Craft a visual hook so magnetic people share it on sight." : "Dựng trải nghiệm thị giác cuốn tới mức khách nhìn 3 giây là muốn chia sẻ.", s: { einstein: 12, edison: 14, davinci: 29, tesla: 14 } },
        { t: en ? "Architect a self-compounding system 3–5 years ahead of current norms." : "Kiến trúc 1 hệ thống cốt lõi tự nhân bản vượt chuẩn hiện tại 3–5 năm.", s: { einstein: 14, edison: 10, davinci: 12, tesla: 29 } }
      ]
    };
  }

  if (appKey === "mindage") {
    return {
      adaptiveTag: en ? "ADAPTIVE PROBE · PRESSURE MATURITY" : "CÂU ĐỐI CHIẾU · ĐỘ CHÍN KHI ÁP LỰC",
      q: en
        ? "Looking back 3 years from now, which personal mistake would sting you most?"
        : "Nhìn lại sau 3 năm nữa, kiểu sai lầm nào khiến bạn thấy tiếc nhất?",
      opts: [
        { t: en ? "Saying yes to the wrong people just to keep temporary harmony." : "Gật đầu với sai người hoặc sai việc chỉ vì ngại mất lòng.", d: 8, f: 8, soc: 8, st: "secure" },
        { t: en ? "Over-thinking what others thought instead of moving boldly." : "Quá bận tâm người khác nghĩ gì mà bỏ lỡ thời điểm vàng.", d: -4, f: -3, soc: -3, st: "anxious" },
        { t: en ? "Staying overly guarded and missing deep partnership leverage." : "Quá phòng thủ tự làm một mình mà bỏ lỡ người đồng hành xứng tầm.", d: 6, f: 7, soc: 5, st: "avoidant" }
      ]
    };
  }
  return null;
}

/* 3. HYPER-PERSONALIZED UMAX/NEBULA ECHO SEALED PREVIEWS */
export function buildDynamicSealedPreviews(assessment, behavior, lang = "vi") {
  const en = lang === "en";
  const r = assessment?.result || {};
  const m = r.metrics || {};
  const appKey = assessment?.app_key || "polarity";
  const speedTag = behavior?.sec ? ` (${behavior.sec}s)` : "";

  if (appKey === "polarity") {
    const mp = m.mp ?? 64;
    const fp = m.fp ?? 36;
    return [
      {
        tag: en ? `01 · ${r.title} UNDER PRESSURE` : `01 · CÚ LẬT CỦA ${String(r.title || "").toUpperCase()}`,
        pre: en
          ? `At ${mp}%/${fp}%${speedTag}, acute pressure flips your blind axis into `
          : `Với tỷ lệ ${mp}%/${fp}%${speedTag}, khi bị dồn ép bản năng bạn lập tức trượt sang `,
        hidden: en ? "silent solo control that shuts out closeness" : "chế độ tự gánh im lặng và đẩy người thân ra xa",
        post: "."
      },
      {
        tag: en ? "02 · ENERGY MAGNET VS DRAIN" : "02 · KIỂU NGƯỜI HÚT BẠN VS RÚT CẠN PIN",
        pre: en ? "Your profile loses ~60% emotional clarity around " : "Nhóm của bạn mất tới 60% năng lượng khi gặp kiểu người ",
        hidden: en ? "indirect communicators who withhold real needs" : "nói bóng gió, thiếu thẳng thắn và bất nhất cảm xúc",
        post: "."
      },
      {
        tag: en ? "03 · CUSTOM 7-DAY RESET PLAYBOOK" : "03 · LỘ TRÌNH 7 NGÀY + BẢNG NÊN / TRÁNH",
        pre: en ? "Includes your 4-quadrant stress map + 7 daily micro-rituals to " : "Mở biểu đồ dịch chuyển 4 vùng + lộ trình 7 ngày giúp bạn ",
        hidden: en ? "break recurring friction before it escalates" : "ngắt vòng lặp xung đột ngay từ phút thứ 20",
        post: "."
      }
    ];
  }

  if (appKey === "mindmirror") {
    const topName = m.geniuses?.[m.top_genius]?.name || "Einstein";
    const sec = m.sec || behavior?.sec || 2.1;
    return [
      {
        tag: en ? `01 · ${topName.toUpperCase()} BOTTLENECK (${sec}s)` : `01 · ĐIỂM NGHẼN KIỂU ${topName.toUpperCase()} (${sec}s)`,
        pre: en
          ? `Matching ${topName} at ${r.hero_num} gives high vision — yet quietly leaks momentum via `
          : `Đạt ${r.hero_num} gần ${topName} giúp bạn nhìn sâu — nhưng đang rò rỉ tốc độ vì `,
        hidden: en ? "over-refining internally before live market friction" : "trì hoãn tung bản thử nhỏ để chờ mô hình hoàn hảo",
        post: "."
      },
      {
        tag: en ? "02 · CO-FOUNDER MULTIPLIER" : "02 · MẢNH GHÉP CỘNG SỰ NHÂN ĐÔI TỐC ĐỘ",
        pre: en ? "To 2x real output in 30 days, pair your mind with " : "Để nhân đôi kết quả trong 30 ngày, não bộ bạn cần ghép với ",
        hidden: en ? "a ruthless distribution & daily conversion builder" : "người cực mạnh kéo traffic và chốt doanh thu mỗi ngày",
        post: "."
      },
      {
        tag: en ? "03 · 7-DAY EXECUTION PROTOCOL" : "03 · LỘ TRÌNH THỰC CHIẾN 7 NGÀY + BELL CURVE",
        pre: en ? "Unlocks your Outlier Bell Curve + 7 daily focus locks to " : "Mở đường cong phân phối Thiên tài + 7 bước khóa kỷ luật ",
        hidden: en ? "ship one revenue-generating proof this week" : "ép ý tưởng số 1 ra kết quả đo được ngay tuần này",
        post: "."
      }
    ];
  }

  if (appKey === "firstglance") {
    const fixes = buildFirstGlanceSmartFixes(m, lang);
    const topFix = fixes[0];
    return [
      {
        tag: en ? `01 · #1 DRAG DETECTED (${topFix.lift})` : `01 · LỖI KÉO TỤT ĐIỂM SỐ 1 (${topFix.lift})`,
        pre: en
          ? `Your scan (${r.hero_num}) flagged ${topFix.metricName} at ${topFix.currentVal}% — quietly signalling `
          : `Ảnh (${r.hero_num}) có chỉ số ${topFix.metricName} ở mức ${topFix.currentVal}% — âm thầm tạo cảm giác `,
        hidden: en ? "unconscious guardedness in the first 300ms" : "dè chừng và giảm tin cậy trong 0,3 giây đầu",
        post: "."
      },
      {
        tag: en ? "02 · EXACT 10-SECOND GLOW-UP RECIPE" : "02 · CÔNG THỨC SỬA 10 GIÂY TĂNG TỚI +14 ĐIỂM",
        pre: en ? "3 ranked optical tweaks tailored to this exact frame: " : "3 bước chỉnh ánh sáng & góc máy đo riêng cho khung ảnh này: ",
        hidden: en ? "45-degree soft key light + upper-third eye line" : "đón sáng cửa sổ 45 độ + nâng mắt ngang đường 1/3 trên",
        post: "."
      },
      {
        tag: en ? "03 · BEST CHANNEL FIT + 7-DAY PRESENCE PLAN" : "03 · KÊNH TỐI ƯU NHẤT + LỘ TRÌNH 7 NGÀY",
        pre: en ? "Pinpoints whether this portrait wins higher on " : "Chỉ rõ ảnh này ăn điểm vượt trội hơn trên ",
        hidden: en ? "LinkedIn / Client Pitch vs Social / Dating" : "LinkedIn / Gặp đối tác hay Mạng xã hội / Hẹn hò",
        post: "."
      }
    ];
  }

  const bio = m.bio || 26;
  const mental = m.mental || 32;
  const fin = m.fin_age || 30;
  return [
    {
      tag: en ? `01 · AGE GAP BLINDSPOT (${bio} vs ${mental})` : `01 · ĐIỂM MÙ LỆCH TUỔI (${bio} vs ${mental})`,
      pre: en
        ? `Running at emotional age ${mental} & financial age ${fin} quietly creates `
        : `Tuổi cảm xúc ${mental} & tài chính ${fin} đang âm thầm tạo ra `,
      hidden: en ? "unspoken maturity expectations that isolate you" : "tiêu chuẩn ngầm khiến bạn hay hụt hẫng với người cùng tuổi",
      post: "."
    },
    {
      tag: en ? "02 · STRESS MONEY LEAK" : "02 · PHẢN XẠ RÒ RỈ TIỀN KHI MỆT",
      pre: en ? "When emotionally drained, your default reflex swings into " : "Khi mệt cảm xúc, phản xạ vô thức đẩy bạn sang ",
      hidden: en ? "impulsive comfort rewards or defensive hoarding" : "chi tiêu giải toả bốc đồng hoặc phòng thủ bỏ lỡ cơ hội",
      post: "."
    },
    {
      tag: en ? "03 · 4-AGE CHART + 7-DAY RESET" : "03 · BIỂU ĐỒ 4 MỐC TUỔI + LỘ TRÌNH 7 NGÀY",
      pre: en ? "Unlock your full 4-age gap breakdown + 7 daily habits to " : "Mở đủ 4 mốc tuổi + 7 hành động mỗi ngày giúp ",
      hidden: en ? "align love boundaries and financial discipline" : "khớp nhịp tình cảm và giữ kỷ luật tài chính vững vàng",
      post: "."
    }
  ];
}

/* 4. FIRSTGLANCE RANKED SMART OPTICAL DIAGNOSIS (Umax-style Glow-Up Plan) */
export function buildFirstGlanceSmartFixes(metrics = {}, lang = "vi") {
  const en = lang === "en";
  const light = Number(metrics.light ?? 78);
  const contrast = Number(metrics.contrast ?? 72);
  const warmth = Number(metrics.warmth ?? 64);
  const symmetry = Number(metrics.symmetry ?? 82);

  const items = [
    {
      key: "light",
      metricName: en ? "Lighting Balance" : "Cân bằng ánh sáng",
      currentVal: light,
      gap: Math.max(0, 90 - light),
      lift: `+${Math.max(3, Math.min(12, Math.round((92 - light) * 0.35)))} pt`,
      fix: en
        ? "Rotate 45° toward soft natural window light and lift facial shadows +8% to remove subtle fatigue cues."
        : "Xoay mặt góc 45° đón ánh sáng cửa sổ tự nhiên và nâng sáng vùng mắt +8% để xoá cảm giác mệt mỏi."
    },
    {
      key: "symmetry",
      metricName: en ? "Framing & Symmetry" : "Đối xứng & Bố cục",
      currentVal: symmetry,
      gap: Math.max(0, 92 - symmetry),
      lift: `+${Math.max(3, Math.min(9, Math.round((94 - symmetry) * 0.32)))} pt`,
      fix: en
        ? "Raise lens strictly to eye level, align eyes on the upper-third grid line, and include full shoulder width."
        : "Đặt camera đúng tầm mắt, căn mắt ngang đường 1/3 trên và lấy trọn bờ vai để tăng cảm giác vững chãi."
    },
    {
      key: "warmth",
      metricName: en ? "Color Warmth & Approachability" : "Độ ấm & Thiện cảm",
      currentVal: warmth,
      gap: Math.max(0, 82 - warmth),
      lift: `+${Math.max(2, Math.min(8, Math.round(Math.abs(74 - warmth) * 0.28)))} pt`,
      fix: en
        ? "Shift white balance slightly warmer (+300K) and relax lower eyelids into a subtle micro-smile."
        : "Kéo cân bằng trắng ấm nhẹ (+300K) và thả lỏng mí dưới tạo ánh nhìn thân thiện tự nhiên."
    },
    {
      key: "contrast",
      metricName: en ? "Depth & Separation" : "Tách nền & Độ sâu",
      currentVal: contrast,
      gap: Math.max(0, 84 - contrast),
      lift: `+${Math.max(2, Math.min(7, Math.round((86 - contrast) * 0.25)))} pt`,
      fix: en
        ? "Step 1.5 meters away from the wall behind you so natural depth-of-field elevates executive focus."
        : "Đứng cách tường nền ít nhất 1,5 mét để tạo độ xoá phông tự nhiên, đẩy mạnh khí chất uy tín."
    }
  ];

  return items.sort((a, b) => b.gap - a.gap).slice(0, 3);
}

/* 5. INTERACTIVE 7-DAY PERSONALIZED RESET PLAYBOOK (Liven / BetterMe Habit Loop) */
export function build7DayPlaybook(assessment, lang = "vi") {
  const en = lang === "en";
  const key = assessment?.app_key || "polarity";
  const m = assessment?.result?.metrics || {};

  if (key === "polarity") {
    const highM = (m.mp ?? 55) >= 58;
    return en
      ? [
          { day: 1, title: "Name the mode", task: highM ? "Before offering advice today, ask: 'Solutions or listening?'" : "Write down 1 boundary before saying yes to any request." },
          { day: 2, title: "20-minute rule", task: "Pause 20 minutes before replying to any tense text or email." },
          { day: 3, title: "Drop the armor", task: highM ? "Share 1 unfinished worry with someone you trust." : "Make 1 crisp decision in under 60 seconds without polling others." },
          { day: 4, title: "Energy audit", task: "Notice which 1 conversation drained you today and why." },
          { day: 5, title: "Unscheduled hour", task: "Block 45 phone-free minutes with zero productivity target." },
          { day: 6, title: "Direct ask", task: "Ask plainly for one thing you need instead of hinting." },
          { day: 7, title: "Retake check", task: "Log your Daily Mirror Pulse and compare how calm you feel." }
        ]
      : [
          { day: 1, title: "Gọi tên chế độ", task: highM ? "Trước khi đưa lời khuyên hôm nay, hỏi trước: 'Bạn cần gỡ cách hay chỉ cần mình nghe?'" : "Viết rõ 1 ranh giới trước khi gật đầu nhận thêm việc hộ người khác." },
          { day: 2, title: "Luật 20 phút", task: "Dừng đúng 20 phút trước khi trả lời bất kỳ tin nhắn gây căng thẳng nào." },
          { day: 3, title: "Thử cực đối lập", task: highM ? "Chia sẻ 1 điều bạn đang còn băn khoăn (chưa hoàn hảo) với người tin cậy." : "Chốt dứt khoát 1 quyết định nhỏ trong 60 giây không cần hỏi ý kiến xung quanh." },
          { day: 4, title: "Soi điểm cạn pin", task: "Ghi nhanh 1 cuộc nói chuyện khiến bạn tụt năng lượng nhất hôm nay." },
          { day: 5, title: "45 phút không lịch", task: "Giữ 45 phút không điện thoại, không KPI để trực giác tự sắp xếp lại." },
          { day: 6, title: "Nói thẳng nhu cầu", task: "Nói rõ 1 mong muốn của mình trong 1 câu ngắn thay vì im lặng tự gánh." },
          { day: 7, title: "Chốt nhịp tuần", task: "Chấm Nhịp Gương ở tab DNA để xem độ vững cảm xúc sau 7 ngày." }
        ];
  }

  if (key === "mindmirror") {
    return en
      ? [
          { day: 1, title: "Kill 2 side loops", task: "Archive 2 half-built distractions and pick 1 flagship bet." },
          { day: 2, title: "1-sentence pitch", task: "Compress your top idea into 12 plain words anyone grasps in 3s." },
          { day: 3, title: "48h live proof", task: "Put a rough prototype in front of 3 real people today." },
          { day: 4, title: "Capture friction", task: "Log the exact moment users hesitate — fix only that." },
          { day: 5, title: "Opposite partner", task: "Message 1 person whose skill is your exact blindspot." },
          { day: 6, title: "Single North Star", task: "Track 1 conversion or revenue number instead of vanity views." },
          { day: 7, title: "Sunday cut", task: "Drop 1 task that felt busy all week but moved zero numbers." }
        ]
      : [
          { day: 1, title: "Cắt 2 nhánh phụ", task: "Tạm cất 2 việc làm dở để khóa đúng 1 mũi nhọn quan trọng nhất tuần." },
          { day: 2, title: "Chốt 1 câu 3 giây", task: "Rút ý tưởng chủ lực thành 1 câu ngắn mà người bình thường nghe là hiểu ngay." },
          { day: 3, title: "Thử thật trong 48h", task: "Đưa bản nháp chạy thử cho ít nhất 3 người thật bấm trải nghiệm hôm nay." },
          { day: 4, title: "Bắt đúng điểm khựng", task: "Ghi lại chỗ người dùng khựng lại lâu nhất — chỉ sửa đúng 1 điểm đó." },
          { day: 5, title: "Kết nối mảnh ghép", task: "Nhắn cho 1 người giỏi đúng khâu phân phối/bán hàng mà bạn đang yếu." },
          { day: 6, title: "1 chỉ số duy nhất", task: "Đo đúng 1 con số chuyển đổi/doanh thu thay vì chạy theo lượt xem ảo." },
          { day: 7, title: "Cắt việc bận ảo", task: "Loại bỏ 1 thói quen tốn nhiều giờ nhất tuần qua nhưng không ra kết quả." }
        ];
  }

  if (key === "firstglance") {
    return en
      ? [
          { day: 1, title: "45° window test", task: "Snap 3 portraits facing a bright window at 45° with no overhead lamp." },
          { day: 2, title: "Eye-level tripod", task: "Raise camera lens to exact eye height — never shoot upward from chin." },
          { day: 3, title: "Depth separation", task: "Stand 1.5m from a clean neutral wall for natural background blur." },
          { day: 4, title: "Micro-smile eyes", task: "Practice a relaxed eye-squint smile for 30s before tapping shutter." },
          { day: 5, title: "Re-scan & compare", task: "Upload your best shot into FirstGlance and verify +8 to +14pt lift." },
          { day: 6, title: "Channel sync", task: "Update LinkedIn / Work avatar with your highest-authority frame." },
          { day: 7, title: "Social proof check", task: "Note reply speed & first-impression feedback across the week." }
        ]
      : [
          { day: 1, title: "Test sáng 45°", task: "Chụp thử 3 tấm xoay mặt góc 45° hướng cửa sổ, tắt đèn trần chiếu thẳng đầu." },
          { day: 2, title: "Nâng lens tầm mắt", task: "Đặt điện thoại ngang đúng tầm mắt — bỏ hẳn góc chụp hất từ dưới cằm." },
          { day: 3, title: "Tách nền 1,5m", task: "Đứng cách tường nền tối thiểu 1,5 mét để khung vai nổi khối rõ rệt." },
          { day: 4, title: "Thả lỏng ánh mắt", task: "Tập nụ cười mỉm bằng khóe mắt 30 giây trước khi bấm chụp." },
          { day: 5, title: "Quét lại đối chiếu", task: "Đưa ảnh mới vào FirstGlance đo lại để thấy điểm tăng thực tế +8 đến +14 điểm." },
          { day: 6, title: "Đồng bộ ảnh đại diện", task: "Cập nhật tấm điểm cao nhất lên Zalo/LinkedIn/CV ngay hôm nay." },
          { day: 7, title: "Đo phản hồi thật", task: "Quan sát độ thiện cảm và tốc độ phản hồi của đối tác/người mới quen." }
        ];
  }

  return en
    ? [
        { day: 1, title: "24h spend pause", task: "Apply a 24-hour wait before any unplanned non-essential buy." },
        { day: 2, title: "No mind-reading", task: "State 1 expectation out loud instead of assuming others notice." },
        { day: 3, title: "Calm text delay", task: "Wait 15 minutes before reacting to short or ambiguous messages." },
        { day: 4, title: "Safety buffer", task: "Automate or set aside a fixed % into your safety reserve first." },
        { day: 5, title: "Clean 'No'", task: "Decline 1 low-value obligation politely with zero long excuses." },
        { day: 6, title: "Peer calibration", task: "Spend 1 hour talking with someone 5+ years ahead in clarity." },
        { day: 7, title: "Weekly pulse", task: "Review your 7-day mood streak and lock 1 habit for next month." }
      ]
    : [
        { day: 1, title: "Luật đợi 24 giờ", task: "Áp dụng quy tắc đợi đủ 24h cho mọi khoản mua sắm ngoài kế hoạch hôm nay." },
        { day: 2, title: "Bỏ đoán ý ngầm", task: "Nói rõ 1 kỳ vọng quan trọng thay vì mặc định đối phương phải tự hiểu." },
        { day: 3, title: "Chậm 15 phút", task: "Chờ 15 phút trước khi phản hồi tin nhắn ngắn cụt hoặc gây lăn tăn." },
        { day: 4, title: "Khóa quỹ dự phòng", task: "Tách ngay phần tích lũy cố định trước khi chi tiêu cho phần còn lại." },
        { day: 5, title: "Từ chối nhẹ nhàng", task: "Từ chối lịch sự 1 lời mời gây mệt mỏi mà không cần viện cớ dài dòng." },
        { day: 6, title: "Nâng chuẩn vòng tròn", task: "Trò chuyện sâu 30 phút với 1 người đi trước có tư duy sắc bén hơn mình." },
        { day: 7, title: "Chốt thói quen", task: "Xem lại chuỗi Nhịp Gương 7 ngày và giữ đúng 1 kỷ luật mạnh nhất." }
      ];
}

export function loadPlaybookChecks(assessmentId) {
  try {
    const all = JSON.parse(localStorage.getItem(PLAYBOOK_STORE) || "{}");
    return all[assessmentId] || {};
  } catch {
    return {};
  }
}

export function togglePlaybookDay(assessmentId, day) {
  try {
    const all = JSON.parse(localStorage.getItem(PLAYBOOK_STORE) || "{}");
    const cur = all[assessmentId] || {};
    cur[day] = !cur[day];
    all[assessmentId] = cur;
    localStorage.setItem(PLAYBOOK_STORE, JSON.stringify(all));
    return cur;
  } catch {
    return {};
  }
}

/* 6. DIMENSIONAL CROSS-TEST PARADOX ENGINE + CO-STAR DAILY VERDICT */
export function buildCrossTestParadoxes(history = [], lang = "vi") {
  const en = lang === "en";
  const latest = {};
  history.forEach((h) => {
    if (!latest[h.app_key]) latest[h.app_key] = h.result;
  });

  const paradoxes = [];
  const pol = latest.polarity?.metrics;
  const mir = latest.mindmirror?.metrics;
  const gl = latest.firstglance?.metrics;
  const age = latest.mindage?.metrics;

  if (pol && mir) {
    const topG = mir.geniuses?.[mir.top_genius]?.name?.split(" ").pop() || "Einstein";
    if ((pol.mp ?? 50) >= 60) {
      paradoxes.push({
        pair: "Polarity × MindMirror",
        title: en ? `The Solo ${topG} Architect` : `Nghịch lý Kiến trúc sư ${topG} cô độc`,
        body: en
          ? `Your ${pol.mp}% Structure drive + ${mir.score}% ${topG} cognition spots truths fast — yet when others hesitate, you silently take over instead of delegating.`
          : `Cấu trúc ${pol.mp}% ghép tư duy ${topG} (${mir.score}%) giúp bạn nhìn ra giải pháp cực nhanh — nhưng khi đồng đội chậm nhịp, bạn hay âm thầm ôm hết thay vì giao việc.`
      });
    } else {
      paradoxes.push({
        pair: "Polarity × MindMirror",
        title: en ? `The Empathic Visionary (${topG})` : `Nhà sáng tạo thấu cảm kiểu ${topG}`,
        body: en
          ? `High intuition (${pol.fp}%) fused with ${topG} pattern vision lets you read hidden human desires — your only trap is delaying bold launches to keep everyone comfortable.`
          : `Trực giác ${pol.fp}% kết hợp não bộ ${topG} giúp bạn đọc vị nhu cầu con người cực sắc — cái bẫy duy nhất là hay chần chừ chốt lớn vì ngại làm người khác khó chịu.`
      });
    }
  }

  if (pol && age) {
    const gap = (age.mental ?? 28) - (age.bio ?? 26);
    paradoxes.push({
      pair: "Polarity × MindAge",
      title: gap >= 4
        ? (en ? "Old-Soul Guardedness" : "Sự tỉnh táo quá sớm so với tuổi")
        : (en ? "High-Drive Youthful Momentum" : "Động lực trẻ giàu biên độ bứt phá"),
      body: gap >= 4
        ? (en
            ? `Operating +${gap} years older emotionally while holding ${pol.mp}%/${pol.fp}% polarity makes you ultra-reliable — yet quietly selective about who gets to see your real vulnerabilities.`
            : `Vận hành già dặn hơn +${gap} tuổi cùng trục ${pol.mp}%/${pol.fp}% khiến mọi người luôn dựa vào bạn — nhưng rất ít người được thấy lúc bạn thật sự mệt.`)
        : (en
            ? `Your emotional age (${age.mental}) stays agile alongside ${pol.mp}%/${pol.fp}% polarity — protecting curiosity and fast pivots as long as you guard one financial anchor.`
            : `Tuổi cảm xúc (${age.mental}) linh hoạt kết hợp trục ${pol.mp}%/${pol.fp}% giúp bạn thích nghi rất nhanh — chỉ cần khóa thêm 1 nguyên tắc kỷ luật tài chính.`)
    });
  }

  if (gl && (pol || age)) {
    const authHigher = (gl.auth ?? 75) >= (gl.warm ?? 75);
    paradoxes.push({
      pair: "FirstGlance × Identity",
      title: authHigher
        ? (en ? "The High-Authority Halo" : "Hiệu ứng Uy tín áp đảo giây đầu")
        : (en ? "Warmth-First Trust Magnetism" : "Từ trường thiện cảm ngay 0,3 giây"),
      body: authHigher
        ? (en
            ? `Strangers assign you ${gl.auth}/100 authority in 0.3s — opening doors fast in business, while requiring one warm opening sentence so new connections don't assume you're distant.`
            : `Người lạ chấm ngay ${gl.auth}/100 điểm uy tín trong 0,3 giây — cực lợi khi đàm phán, chỉ cần mở đầu bằng 1 câu ấm áp để đối phương không nghĩ bạn khó gần.`)
        : (en
            ? `Your ${gl.warm}/100 warmth disarms rooms effortlessly — pair it with sharper framing when pitching high-stakes deals to project equal authority.`
            : `Độ thiện cảm ${gl.warm}/100 giúp bạn phá băng cực nhanh — khi gặp đối tác lớn chỉ cần thêm ánh sáng tách nền để đẩy điểm quyền lực ngang hàng.`)
    });
  }

  // Co-Star Style Daily Verdict (Do / Don't Today tailored to DNA)
  const daySeed = new Date().getDate();
  const verdict = en
    ? {
        headline: (pol?.mp ?? 55) >= 60
          ? "Stop solving what nobody asked you to carry today."
          : "Protect your morning focus before absorbing other people's urgency.",
        doToday: daySeed % 2 === 0
          ? "Send one crisp, direct message you postponed all week."
          : "Lock 45 uninterrupted minutes on your highest-leverage task first.",
        dontToday: daySeed % 2 === 0
          ? "Over-explain a boundary that only needs one calm sentence."
          : "Make an impulsive emotional commitment after 8 PM."
      }
    : {
        headline: (pol?.mp ?? 55) >= 60
          ? "Hôm nay dừng gánh hộ những việc không ai nhờ bạn giải quyết."
          : "Giữ trọn 60 phút đầu ngày cho mình trước khi nhận áp lực từ người khác.",
        doToday: daySeed % 2 === 0
          ? "Gửi đúng 1 tin nhắn thẳng thắn mà bạn đã chần chừ cả tuần."
          : "Khóa 45 phút không thông báo cho đúng 1 đầu việc tạo ra tiền hoặc bước ngoặt.",
        dontToday: daySeed % 2 === 0
          ? "Giải thích vòng vo cho một ranh giới chỉ cần nói gọn trong 1 câu."
          : "Chốt quyết định tiền bạc hoặc tình cảm khi đã mệt sau 20 giờ tối."
      };

  return { paradoxes, verdict };
}

/* 7. 7-DOMAIN CROSS-PROFILE AI MIRROR COACH (Co-Star × The Pattern Intelligence) */
export function buildSmartCoachAnswer(appKey, result, question, allHistory = [], lang = "vi") {
  const en = lang === "en";
  const ql = String(question || "").toLowerCase();
  const latest = {};
  allHistory.forEach((h) => {
    if (!latest[h.app_key]) latest[h.app_key] = h.result;
  });

  const pol = latest.polarity?.metrics;
  const mir = latest.mindmirror?.metrics;
  const gl = latest.firstglance?.metrics;
  const age = latest.mindage?.metrics;
  const title = result?.title || latest[appKey]?.title || "MIRRA Profile";
  const heroNum = result?.hero_num || latest[appKey]?.hero_num || "";

  const crossTag = [
    pol ? `Polarity ${pol.mp}%/${pol.fp}%` : "",
    mir ? `${mir.geniuses?.[mir.top_genius]?.name?.split(" ").pop() || "Genius"} ${mir.score}%` : "",
    age ? `${en ? "Mental Age" : "Tuổi tâm hồn"} ${age.mental}` : "",
    gl ? `FirstGlance ${gl.score}/100` : ""
  ]
    .filter(Boolean)
    .slice(0, 3)
    .join(" · ");

  const has = (arr) => arr.some((w) => ql.includes(w));
  const isLove = has(["yêu", "tình", "crush", "hẹn", "vợ", "chồng", "người yêu", "chia tay", "cô đơn", "hút", "love", "date", "partner", "crush", "attract", "relationship"]);
  const isMoney = has(["tiền", "tài chính", "đầu tư", "lương", "chi tiêu", "giàu", "bán", "doanh thu", "money", "finance", "invest", "salary", "rich", "spend"]);
  const isCareer = has(["việc", "sếp", "nghề", "startup", "khởi nghiệp", "kinh doanh", "nhảy việc", "dự án", "cộng sự", "work", "career", "job", "boss", "startup", "business", "founder"]);
  const isConflict = has(["cãi", "mâu thuẫn", "giận", "hiểu lầm", "im lặng", "xung đột", "tranh luận", "fight", "argue", "conflict", "silent", "boundary"]);
  const isStress = has(["mệt", "áp lực", "stress", "burnout", "cạn pin", "lo âu", "overthink", "ngủ", "tired", "anxious", "drain", "pressure"]);
  const isPhoto = has(["ảnh", "avatar", "mặt", "thần thái", "linkedin", "camera", "sáng", "đẹp", "photo", "face", "portrait", "look", "trust"]);

  if (isLove) {
    return en
      ? `[Cross-Read: ${crossTag || title}] Blunt truth: Your ${title} (${heroNum}) pattern often attracts intense initial chemistry, then stalls when unspoken standards aren't voiced early. Next 24h move: Name one clear preference directly instead of testing whether they 'just get it'.`
      : `[Đối chiếu: ${crossTag || title}] Nói thẳng: Kiểu ${title} (${heroNum}) rất dễ tạo lực hút ban đầu mạnh, nhưng hay hụt nhịp khi bạn giữ tiêu chuẩn ngầm mà không nói sớm. Hành động 24h tới: Mở đầu cuộc trò chuyện khó bằng đúng 1 câu thẳng thắn về điều bạn thật sự cần — đừng đợi đối phương tự đoán.`;
  }
  if (isMoney) {
    const finNote = age ? (en ? ` (Financial Age ${age.fin_age})` : ` (Tuổi tài chính ${age.fin_age})`) : "";
    return en
      ? `[Cross-Read: ${crossTag || title}] Money pattern${finNote}: Your blindspot isn't earning potential — it's emotional timing (either holding cash too rigidly out of caution or rewarding yourself impulsively after a draining week). Action: Lock a strict 24-hour cooling rule on every unplanned spend over $30.`
      : `[Đối chiếu: ${crossTag || title}] Điểm mù tiền bạc${finNote}: Vấn đề của bạn không nằm ở khả năng kiếm tiền mà ở nhịp cảm xúc — lúc mệt dễ chi thưởng bốc đồng, lúc bất an lại giữ quá chặt bỏ lỡ kèo ngon. Hành động ngay: Khóa luật đợi đủ 24 giờ cho mọi khoản chi ngoài kế hoạch và tách quỹ dự phòng ngay ngày nhận thu nhập.`;
  }
  if (isCareer) {
    const gName = mir?.geniuses?.[mir.top_genius]?.name || "Edison";
    return en
      ? `[Cross-Read: ${crossTag || title}] Career leverage: Your ${title} edge scales fastest when you own high-clarity architecture and stop polishing behind closed doors. Like ${gName}'s best loops, put 1 concrete offer in front of real buyers within 48 hours and let data beat overthinking.`
      : `[Đối chiếu: ${crossTag || title}] Đòn bẩy sự nghiệp: Lợi thế ${title} bứt phá nhanh nhất khi bạn cầm trục chiến lược/sản phẩm và dừng chỉnh sửa quá lâu trong phòng kín. Hãy tung 1 bản thử nhỏ ra người dùng thật trong 48 giờ — dữ liệu phản hồi thật luôn đánh bại mọi suy đoán trong đầu.`;
  }
  if (isConflict) {
    return en
      ? `[Cross-Read: ${crossTag || title}] Under conflict, your nervous system shifts into protective speed — either cutting things off too sharply or retreating into silence. Exact script to use next time: 'I care about fixing this, give me 15 minutes to reset so I don't react defensively.'`
      : `[Đối chiếu: ${crossTag || title}] Khi va chạm, phản xạ tự vệ của nhóm ${title} dễ đẩy bạn sang cực đoan: hoặc chốt cắt quá gắt, hoặc im lặng rút lui. Câu mẫu dùng ngay lần tới: 'Mình muốn giải quyết thật gọn chuyện này, cho mình đúng 15 phút hạ nhiệt để nói rõ không làm tổn thương nhau.'`;
  }
  if (isStress) {
    return en
      ? `[Cross-Read: ${crossTag || title}] Burnout signal: You rarely burn out from hard work — you burn out from carrying ambiguous expectations nobody formally assigned you. Reset tonight: Write down the 3 loops looping in your head, pick 1 to finish tomorrow morning, and explicitly defer the other 2.`
      : `[Đối chiếu: ${crossTag || title}] Tín hiệu cạn pin: Nhóm ${title} ít khi kiệt sức vì làm nhiều — bạn kiệt sức vì gánh những kỳ vọng mập mờ không rõ ranh giới. Gỡ ngay tối nay: Viết ra giấy đúng 3 việc đang xoay trong đầu, chọn 1 việc xử lý đầu giờ sáng mai và mạnh dạn gạt 2 việc còn lại sang tuần.`;
  }
  if (isPhoto) {
    const fixes = buildFirstGlanceSmartFixes(gl || {}, lang);
    return en
      ? `[Cross-Read: ${crossTag || title}] First-impression edge: Your #1 fastest boost (${fixes[0].lift}) is ${fixes[0].metricName}. ${fixes[0].fix}`
      : `[Đối chiếu: ${crossTag || title}] Đòn bẩy thần thái 0,3 giây: Cú nâng điểm nhanh nhất (${fixes[0].lift}) nằm ở ${fixes[0].metricName}. ${fixes[0].fix}`;
  }

  return en
    ? `[Cross-Read: ${crossTag || title}] Looking across your profile (${heroNum}): your highest leverage right now is turning quiet insight into one visible move. Ask yourself what 1 decision you already know the answer to — and execute the first 10-minute step today.`
    : `[Đối chiếu: ${crossTag || title}] Nhìn xuyên suốt hồ sơ (${heroNum}): đòn bẩy lớn nhất của bạn lúc này là biến sự thấu hiểu bên trong thành 1 hành động rõ ràng ra bên ngoài. Hãy chọn đúng 1 quyết định mà trong lòng bạn đã biết đáp án rồi — và làm bước đầu tiên tốn 10 phút ngay hôm nay.`;
}

/* 8. THE PATTERN "BONDS" × PAIRED MULTI-CONTEXT COMPATIBILITY */
export function buildLensBondAnalysis(matchResult, lens = "love", lang = "vi") {
  const en = lang === "en";
  const base = Number(matchResult?.score ?? 82);
  const host = matchResult?.host_name || (en ? "You" : "Bạn");
  const guest = matchResult?.guest_name || (en ? "Partner" : "Người ấy");

  if (lens === "cofounder") {
    const sync = Math.min(97, Math.max(66, base + 2));
    const speed = Math.min(96, Math.max(64, base - 3));
    const resilience = Math.min(95, Math.max(62, base + 4));
    const lensScore = Math.round((sync + speed + resilience) / 3);
    return {
      lensScore,
      summary: en
        ? `Co-Founder synergy reaches ${lensScore}%: ${host} & ${guest} balance complementary execution (${sync}%) and pressure resilience (${resilience}%), needing explicit ownership for decision velocity (${speed}%).`
        : `Độ đồng bộ Cộng sự đạt ${lensScore}%: ${host} & ${guest} bù trừ mạnh ở năng lực (${sync}%) và sức bền áp lực (${resilience}%), chỉ cần chốt rõ người ra quyết định cuối (${speed}%).`,
      axes: [
        { label: en ? "Skill Complementarity" : "Bù trừ năng lực", val: sync, cls: "" },
        { label: en ? "Decision Velocity" : "Tốc độ chốt việc", val: speed, cls: "teal" },
        { label: en ? "Crisis Resilience" : "Độ bền khi áp lực", val: resilience, cls: "green" }
      ],
      sparkQuestion: en
        ? `Paired Spark for ${host} & ${guest}: "If our project stalls for 30 days, who cuts features first and who talks to customers?"`
        : `Câu hỏi phá băng cho ${host} & ${guest}: "Nếu dự án chững doanh thu 30 ngày liên tiếp, ai là người cắt tính năng trước và ai ra nói chuyện với khách?"`,
      translation: {
        hostThinks: en
          ? `${host} says: "Let's lock the scope and ship today." (Means: I want real momentum)`
          : `${host} nói: "Chốt gọn phạm vi rồi đẩy ra luôn hôm nay." (Ý thật: Muốn tạo đà bằng kết quả thật)`,
        guestHears: en
          ? `${guest} hears: "You're rushing without checking the blindspots."`
          : `${guest} nghe thành: "Bạn đang vội quá mà bỏ qua các chi tiết tinh tế."`
      }
    };
  }

  if (lens === "friend") {
    const sync = Math.min(98, Math.max(70, base + 4));
    const honesty = Math.min(96, Math.max(68, base + 1));
    const battery = Math.min(95, Math.max(65, base - 2));
    const lensScore = Math.round((sync + honesty + battery) / 3);
    return {
      lensScore,
      summary: en
        ? `Close-friend resonance hits ${lensScore}%: effortless vibe sync (${sync}%) and radical honesty (${honesty}%), while preserving low-maintenance personal space (${battery}%).`
        : `Độ hợp Bạn thân đạt ${lensScore}%: bắt sóng nhanh (${sync}%) và thẳng thắn tin cậy (${honesty}%), đồng thời giữ được không gian thoải mái không áp lực (${battery}%).`,
      axes: [
        { label: en ? "Vibe & Humor Sync" : "Cùng tần số nói chuyện", val: sync, cls: "green" },
        { label: en ? "Radical Honesty" : "Độ thẳng thắn tin cậy", val: honesty, cls: "" },
        { label: en ? "Low-Maintenance Ease" : "Thoải mái không áp lực", val: battery, cls: "teal" }
      ],
      sparkQuestion: en
        ? `Paired Spark for ${host} & ${guest}: "What's one honest blindspot you notice in me that I rarely admit?"`
        : `Câu hỏi phá băng cho ${host} & ${guest}: "Có đúng 1 điểm mù nào của mình mà bạn nhìn ra rất rõ nhưng ít khi nói thẳng không?"`,
      translation: {
        hostThinks: en
          ? `${host} goes quiet for a week. (Means: Recharging solo battery, zero hard feelings)`
          : `${host} đột ngột ít nhắn tin cả tuần. (Ý thật: Đang tự sạc pin, hoàn toàn không giận gì)`,
        guestHears: en
          ? `${guest} wonders: "Did I say something off last time we hung out?"`
          : `${guest} lại nghĩ: "Không biết lần gặp trước mình có lỡ nói gì làm họ phật ý không?"`
      }
    };
  }

  // Default: Romantic Love Bond (keep lensScore anchored to base so donut matches headline %)
  const pull = Math.min(97, Math.max(68, base + 2));
  const comm = Math.min(96, Math.max(64, base - 2));
  const repair = Math.min(96, Math.max(66, base));
  return {
    lensScore: base,
    summary: matchResult?.strength || "",
    axes: [
      { label: en ? "Magnetic Polarity Pull" : "Lực hút cảm xúc", val: pull, cls: "" },
      { label: en ? "Emotional Translation" : "Hiểu ý không cần nói nhiều", val: comm, cls: "teal" },
      { label: en ? "Repair After Tension" : "Tốc độ làm hòa sau cãi", val: repair, cls: "green" }
    ],
    sparkQuestion: en
      ? `Paired Tonight Prompt for ${host} & ${guest}: "When you're stressed, do you want me to solve it, sit quietly with you, or distract you?"`
      : `Câu hỏi tối nay cho ${host} & ${guest}: "Lúc bạn căng thẳng nhất, bạn muốn mình giúp gỡ cách, ngồi im cạnh bên, hay kéo đi đổi gió?"`,
    translation: {
      hostThinks: en
        ? `${host} says: "Here are 2 ways to fix it fast." (Means: I care deeply and want your pain gone)`
        : `${host} nói: "Làm theo 2 cách này là xong ngay." (Ý thật: Rất thương và muốn bạn hết mệt nhanh)`,
      guestHears: en
        ? `${guest} hears: "You're trying to close the conversation before truly feeling what I went through."`
        : `${guest} nghe thành: "Bạn muốn kết thúc câu chuyện cho lẹ mà chưa thật sự lắng nghe cảm giác của mình."`
    }
  };
}
