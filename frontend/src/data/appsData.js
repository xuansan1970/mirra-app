export const UI = {
  vi: {
    brandSub: "Phòng thí nghiệm tự hiểu mình",
    navExplore: "Khám phá",
    navDna: "Bản đồ DNA",
    navMatch: "Hợp đôi",
    navProfile: "Hồ sơ",
    tagPolarity: "Cấu trúc / Trực giác",
    tagMirror: "Đối chiếu 4 Thiên tài",
    tagGlance: "Quét ảnh 0,3 giây",
    tagAge: "4 Mốc tuổi tâm hồn",
    proBadge: "MIRRA Pro",
    proBadgeFull: "MIRRA Pro không giới hạn",
    freeTriesLeft: (rem, max) => `Còn ${rem}/${max} lượt miễn phí`,
    outOfTries: "Hết lượt miễn phí",
    stepOf: (cur, tot) => `Câu ${cur} / ${tot}`,
    pressHint: "Phím 1–4 chọn nhanh, phím ← quay lại",
    back: "Quay lại",
    exitQuiz: "Tạm thoát",
    analyzing: "Đang tổng hợp hồ sơ của bạn...",
    freeHalf: "Bản xem trước 50%",
    fullOpen: "Đã mở khoá 100%",
    unlockHalfCta: "Mở khoá 50% bản chất ẩn cùng bảng hành động Nên làm và Tránh ngay trong tuần này.",
    unlockHalfBtn: (price) => `Mở khoá 50% ẩn (${price})`,
    doWeek: "Nên làm tuần này",
    dontWeek: "Tránh ngay bẫy này",
    moreQTitle: "Đào sâu thêm theo từng câu hỏi chuyên biệt",
    moreQPrice: "25.000 ₫ mỗi câu",
    revealAns: "Mở câu trả lời (25.000 ₫)",
    saveStory: "Story 9:16",
    saveSquare: "Ảnh 1:1",
    printPdf: "In PDF A4",
    copyResult: "Sao chép toàn bộ",
    copyShareLink: "Chép link chia sẻ",
    invitePair: "Rủ đo Hợp đôi",
    newRun: "Đo lại",
    quotaTitle: (n) => `Bạn đã dùng hết ${n} lượt miễn phí`,
    quotaSub: "Nâng cấp MIRRA Pro một lần duy nhất để đo không giới hạn cả 4 trải nghiệm và mở trọn mọi phân tích sâu.",
    quotaCta: "Mở MIRRA Pro (119.000 ₫)",
    matchTitle: "Đo Độ Hợp Đôi Thực Tế",
    matchSub: "Tạo mã 6 ký tự từ hồ sơ của bạn để so độ đồng bộ cùng người thương, bạn thân hoặc cộng sự. Một mã hỗ trợ ghép nhiều người.",
    createCode: "Tạo mã mời từ hồ sơ đã chọn",
    joinCodeTitle: "Nhập mã mời từ người khác",
    joinBtn: "Ghép bằng hồ sơ của tôi",
    trySampleMatch: "Ghép thử với mẫu đối chiếu",
    profileTitle: "Kho hồ sơ đã lưu",
    syncTitle: "Tài khoản và Mã khôi phục",
    syncPlaceholder: "email@example.com",
    namePlaceholder: "Tên hiển thị của bạn",
    saveProfile: "Lưu thay đổi",
    darkMode: "Giao diện tối",
    language: "Ngôn ngữ hiển thị",
    emptyHistory: "Chưa có hồ sơ nào. Hoàn thành bài đo đầu tiên ở tab Khám phá để lưu vào đây và khởi tạo Bản đồ DNA.",
    delete: "Xoá",
    undo: "Hoàn tác",
    copied: " Đã copy!",
    copyShort: "Sao chép",
    doneBadge: "Đã đo",
    dnaTitle: "Bản Đồ Tổng Hợp MIRRA DNA",
    dnaSub: "Tổng hợp đa chiều từ 4 bài đo của bạn thành một chân dung thống nhất, đi kèm Check-in năng lượng mỗi ngày.",
    dailyTitle: "Nhịp Gương Hôm Nay",
    dailySub: "Chạm trạng thái hiện tại để nhận 1 góc nhìn ngắn và 1 hành động 3 phút khớp hồ sơ của bạn.",
    receiptsTitle: "Lịch sử giao dịch và mở khoá",
    restoreTitle: "Khôi phục gói và hồ sơ sang máy này",
    restorePlaceholder: "Nhập mã MR-XXXX-XXXX",
    restoreBtn: "Khôi phục",
    searchPlaceholder: "Tìm theo tên kết quả hoặc ứng dụng...",
    allApps: "Tất cả",
    sortNewest: "Mới nhất",
    sortScore: "Điểm cao nhất",
    compareBtn: "So sánh 2 lần đo",
    compareDone: "Thoát so sánh",
    exportJson: "Xuất dữ liệu JSON",
    noteTitle: "Ghi chú cá nhân cho lần đo này",
    notePlaceholder: "Ghi lại 1 nhận ra quan trọng hoặc việc bạn muốn thử trong tuần này...",
    saveNote: "Lưu ghi chú",
    coachTitle: "Hỏi cố vấn MIRRA theo hồ sơ này",
    coachSub: "Đặt 1 câu hỏi cụ thể về tình cảm, công việc hoặc quyết định đang băn khoăn.",
    coachPlaceholder: "Ví dụ: Tôi nên xử lý sao khi bất đồng quan điểm với sếp?",
    coachAskBtn: "Nhận góc nhìn",
    coachFreeTag: "Tặng 1 câu hỏi miễn phí",
    coachProTag: "Hỏi không giới hạn",
    draftResume: (appName, step, total) => `Bạn đang làm dở ${appName} (Câu ${step}/${total}).`,
    draftResumeBtn: "Tiếp tục làm",
    draftDiscard: "Bỏ nháp",
    nextLensTitle: "Bước tiếp theo để hoàn thiện Bản đồ MIRRA DNA",
    blurPreviewVi: "Khi áp lực tăng đột ngột, phản xạ trội của bạn tự động khoá lại và đẩy điểm mù thẳng vào mối quan hệ gần nhất. Hành động tuần này: chốt rõ 1 ranh giới trước khi nhận thêm việc và giữ 20 phút hạ nhiệt trước mọi quyết định quan trọng.",
    blurPreviewPairVi: "Dưới áp lực thời gian hoặc tiền bạc, một bên muốn chốt ngay cho xong trong khi bên kia cần không gian lắng lại trước. Thống nhất quy tắc tạm dừng 15 phút giúp giảm 80% tranh cãi lặp lại sau tháng thứ sáu."
  },
  en: {
    brandSub: "Personal Insight Studio",
    navExplore: "Explore",
    navDna: "DNA Map",
    navMatch: "Match",
    navProfile: "Profile",
    tagPolarity: "Structure / Intuition",
    tagMirror: "4-Genius Mirror",
    tagGlance: "0.3s Photo Scan",
    tagAge: "4-Age Gap",
    proBadge: "MIRRA Pro",
    proBadgeFull: "MIRRA Pro Unlimited",
    freeTriesLeft: (rem, max) => `${rem}/${max} free runs left`,
    outOfTries: "Free limit reached",
    stepOf: (cur, tot) => `Step ${cur} of ${tot}`,
    pressHint: "Press 1–4 to pick, ← to go back",
    back: "Back",
    exitQuiz: "Exit",
    analyzing: "Synthesizing your personal profile...",
    freeHalf: "Free 50% Preview",
    fullOpen: "100% Unlocked",
    unlockHalfCta: "Unlock the hidden 50% plus your Do and Don't weekly reset checklist.",
    unlockHalfBtn: (price) => `Unlock Hidden 50% (${price})`,
    doWeek: "Do This Week",
    dontWeek: "Avoid This Trap",
    moreQTitle: "Go deeper with targeted follow-up questions",
    moreQPrice: "$0.99 each",
    revealAns: "Reveal Answer ($0.99)",
    saveStory: "Story 9:16",
    saveSquare: "Card 1:1",
    printPdf: "Print A4 PDF",
    copyResult: "Copy Full Report",
    copyShareLink: "Copy Share Link",
    invitePair: "Invite to Match",
    newRun: "Retake",
    quotaTitle: (n) => `You used all ${n} free assessments`,
    quotaSub: "Upgrade once to MIRRA Pro for unlimited runs across all 4 experiences and every deep insight report.",
    quotaCta: "Unlock MIRRA Pro ($4.99)",
    matchTitle: "2-Person Compatibility Match",
    matchSub: "Create a 6-character invite code from your profile and compare real sync % with a partner, friend, or co-founder.",
    createCode: "Generate Invite Code",
    joinCodeTitle: "Join With an Invite Code",
    joinBtn: "Match My Profile",
    trySampleMatch: "Try Sample Comparison",
    profileTitle: "Saved Assessment Archive",
    syncTitle: "Account & Recovery Key",
    syncPlaceholder: "name@example.com",
    namePlaceholder: "Your display name",
    saveProfile: "Save Changes",
    darkMode: "Dark Mode",
    language: "Interface Language",
    emptyHistory: "No saved profiles yet. Complete an assessment in Explore to start your archive and build your DNA Map.",
    delete: "Delete",
    undo: "Undo",
    copied: " Copied!",
    copyShort: "Copy",
    doneBadge: "Done",
    dnaTitle: "MIRRA Cross-App Identity DNA",
    dnaSub: "Synthesizes all 4 assessments into one cohesive personal blueprint, paired with your daily energy check-in.",
    dailyTitle: "Daily Mirror Pulse",
    dailySub: "Tap your current state for one tailored reflection and a 3-minute micro-action grounded in your profile.",
    receiptsTitle: "Orders & Unlocked Receipts",
    restoreTitle: "Restore Access & History on This Device",
    restorePlaceholder: "Enter MR-XXXX-XXXX",
    restoreBtn: "Restore",
    searchPlaceholder: "Search titles or assessments...",
    allApps: "All",
    sortNewest: "Newest",
    sortScore: "Highest Score",
    compareBtn: "Compare 2 Runs",
    compareDone: "Exit Compare",
    exportJson: "Export JSON",
    noteTitle: "Personal Reflection Note",
    notePlaceholder: "Write one takeaway or experiment you want to try this week...",
    saveNote: "Save Note",
    coachTitle: "Ask MIRRA Coach About This Result",
    coachSub: "Ask a specific question about work, relationships, or a decision on your mind.",
    coachPlaceholder: "e.g. How should I handle high-stakes disagreement with my co-founder?",
    coachAskBtn: "Get Advice",
    coachFreeTag: "1 free question included",
    coachProTag: "Unlimited questions",
    draftResume: (appName, step, total) => `Unfinished ${appName} session (Step ${step}/${total}).`,
    draftResumeBtn: "Resume",
    draftDiscard: "Discard",
    nextLensTitle: "Next step to complete your MIRRA DNA",
    blurPreviewVi: "When pressure climbs unexpectedly, your dominant reflex locks down and shifts your blindspot straight onto the people closest to you. Do this week: lock 1 clear boundary before accepting extra weight.",
    blurPreviewPairVi: "Under deadline or money pressure, one partner pushes for instant closure while the other withdraws to process privately. Agreeing on a 15-minute cooldown rule removes 80% of recurring friction."
  }
};

export const DAILY_MOODS = {
  vi: [
    { key: "focused", label: "Sắc bén", desc: "Đầu óc rõ ràng" },
    { key: "inspired", label: "Hứng khởi", desc: "Nhiều ý tưởng" },
    { key: "scattered", label: "Phân tán", desc: "Quá nhiều việc" },
    { key: "drained", label: "Cạn pin", desc: "Cần hạ nhịp" }
  ],
  en: [
    { key: "focused", label: "Focused", desc: "Clear mind" },
    { key: "inspired", label: "Inspired", desc: "Creative surge" },
    { key: "scattered", label: "Scattered", desc: "Too many loops" },
    { key: "drained", label: "Drained", desc: "Low battery" }
  ]
};

export const SAMPLE_PERSONAS = {
  vi: [
    { key: "resonator", label: "Thấu cảm ấm áp" },
    { key: "architect", label: "Chiến lược sắc bén" },
    { key: "catalyst", label: "Thực chiến bứt phá" }
  ],
  en: [
    { key: "resonator", label: "Warm Intuitive" },
    { key: "architect", label: "Sharp Strategist" },
    { key: "catalyst", label: "Bold Builder" }
  ]
};

export const APPS = {
  polarity: {
    key: "polarity",
    name: "Polarity",
    tone: "cobalt",
    productKey: "polarity_main",
    priceVi: "49.000 ₫",
    priceEn: "$1.99",
    durationVi: "6 tình huống, 30 giây",
    durationEn: "6 scenarios, 30 sec",
    vi: {
      title: "Bên trong bạn thiên Cấu trúc hay Trực giác?",
      sub: "6 tình huống đời thực đo tỷ lệ giữa cực Cấu trúc – Quyết đoán và cực Trực giác – Thấu cảm, đi kèm mô phỏng cú lật ngược khi gặp áp lực.",
      hook: "Đa số người tưởng mình rất lý trí cho tới khi áp lực bất ngờ làm đảo chiều bản năng ẩn bên trong họ.",
      cta: "Bắt đầu đo Polarity",
      coachPrompts: [
        "Cách giao tiếp với người yêu khi tôi bị căng thẳng?",
        "Môi trường công việc nào hợp với tỷ lệ cực này?",
        "Làm sao tránh tự gánh hết áp lực một mình?"
      ],
      qs: [
        { q: "Kế hoạch quan trọng bất ngờ bể sát giờ G, phản xạ đầu tiên của bạn?", opts: [
          { t: "Khoanh vùng lỗi, cắt việc thừa và chốt ngay phương án B.", m: 22, f: 4, a: 20 },
          { t: "Dừng 1 phút cảm nhận không khí và hỏi nhanh cảm giác người liên quan.", m: 5, f: 21, a: 8 },
          { t: "Trấn an tinh thần cả nhóm rồi chia lại đầu việc gọn.", m: 14, f: 14, a: 15 }
        ]},
        { q: "Trong phòng toàn người lạ, bạn tự nhiên rơi vào vai nào?", opts: [
          { t: "Mở chủ đề và dẫn hướng câu chuyện cho rõ mục tiêu.", m: 21, f: 5, a: 22 },
          { t: "Quan sát sắc mặt, bắt sóng rất nhanh ai đang ngại nói.", m: 4, f: 22, a: 6 },
          { t: "Nghe kỹ trước rồi hỏi đúng 1 câu sâu khiến người khác mở lòng.", m: 13, f: 15, a: 13 }
        ]},
        { q: "Trước quyết định lớn về tiền bạc hoặc tình cảm, lá phiếu cuối thuộc về:", opts: [
          { t: "Con số rõ ràng, lợi – hại rạch ròi trên giấy.", m: 22, f: 4, a: 18 },
          { t: "Cảm giác trực giác báo bình yên hay cấn nhẹ ngay lần đầu.", m: 4, f: 22, a: 9 },
          { t: "Kiểm tra số liệu xong rồi đối chiếu lại bằng trực giác.", m: 14, f: 14, a: 14 }
        ]},
        { q: "Khi người thân đang buồn và kể lể, bản năng tự nhiên của bạn là:", opts: [
          { t: "Đưa ngay 2–3 cách giải quyết cụ thể để họ đỡ khổ nhanh.", m: 20, f: 6, a: 20 },
          { t: "Ngồi im lắng nghe trọn vẹn để họ thấy được thấu hiểu trước.", m: 5, f: 22, a: 7 },
          { t: "Lắng nghe hết rồi hỏi họ muốn gỡ cách hay chỉ cần mình ngồi cạnh.", m: 13, f: 15, a: 13 }
        ]},
        { q: "Khi xảy ra bất đồng gay gắt với người gần nhất, bạn thường:", opts: [
          { t: "Đi thẳng vào sự thật, muốn giải quyết dứt điểm ngay trong tối đó.", m: 22, f: 4, a: 21 },
          { t: "Cảm nhận tổn thương trước, cần sự dịu dàng rồi mới nói tiếp được.", m: 4, f: 22, a: 7 },
          { t: "Chủ động xin tạm dừng 15 phút để cả hai hạ nhiệt rồi nói thẳng.", m: 14, f: 14, a: 14 }
        ]},
        { q: "Cách sạc lại năng lượng nhanh nhất của bạn sau tuần kiệt sức?", opts: [
          { t: "Chốt xong 1 thử thách rõ rệt hoặc vận động mạnh một mình.", m: 21, f: 5, a: 21 },
          { t: "Không gian ấm, nhạc nhẹ, trò chuyện sâu với 1 người hợp gu.", m: 5, f: 21, a: 7 },
          { t: "Tự do đi đâu đó không lịch trình, vừa quan sát vừa suy ngẫm.", m: 12, f: 16, a: 11 }
        ]}
      ]
    },
    en: {
      title: "Are you led by Structure or Intuition?",
      sub: "6 real-world scenarios mapping Structure and Direction versus Intuition and Resonance, with a live stress-shift simulator.",
      hook: "Most people assume they know their dominant side until sudden pressure flips their hidden polarity.",
      cta: "Start Polarity Check",
      coachPrompts: [
        "How should I communicate with my partner under stress?",
        "What work environment fits this polarity split?",
        "How do I stop carrying heavy pressure alone?"
      ],
      qs: [
        { q: "A high-stakes plan collapses an hour before launch. First reflex?", opts: [
          { t: "Isolate the break, cut noise, and lock Plan B immediately.", m: 22, f: 4, a: 20 },
          { t: "Pause to read the room and check how everyone feels.", m: 5, f: 21, a: 8 },
          { t: "Steady the energy first, then assign crisp next steps.", m: 14, f: 14, a: 15 }
        ]},
        { q: "In a room full of strangers, which role comes naturally?", opts: [
          { t: "Setting the topic and steering the flow decisively.", m: 21, f: 5, a: 22 },
          { t: "Reading subtle cues and sensing who feels left out.", m: 4, f: 22, a: 6 },
          { t: "Listening quietly, then asking one sharp question.", m: 13, f: 15, a: 13 }
        ]},
        { q: "On a major life decision, what gets the final deciding vote?", opts: [
          { t: "Hard numbers, measurable upside, and clear downside limits.", m: 22, f: 4, a: 18 },
          { t: "An unmistakable gut signal of calm or quiet friction.", m: 4, f: 22, a: 9 },
          { t: "Verify numbers first, then trust instinct to pull the trigger.", m: 14, f: 14, a: 14 }
        ]},
        { q: "When someone close vents about a tough problem, your instinct is:", opts: [
          { t: "Offer 2–3 practical fixes to remove the stress fast.", m: 20, f: 6, a: 20 },
          { t: "Hold quiet space so they feel genuinely heard first.", m: 5, f: 22, a: 7 },
          { t: "Listen deeply, then ask if they want advice or company.", m: 13, f: 15, a: 13 }
        ]},
        { q: "During a sharp disagreement with someone you love, you tend to:", opts: [
          { t: "Push straight to the facts and resolve it before sleeping.", m: 22, f: 4, a: 21 },
          { t: "Feel the emotional rupture first and need warmth before logic.", m: 4, f: 22, a: 7 },
          { t: "Call a 15-minute reset so both sides talk clearly.", m: 14, f: 14, a: 14 }
        ]},
        { q: "What recharges you fastest after an exhausting week?", opts: [
          { t: "Finishing a concrete challenge or intense solo workout.", m: 21, f: 5, a: 21 },
          { t: "Warm atmosphere, music, and deep talk with one trusted person.", m: 5, f: 21, a: 7 },
          { t: "Unscheduled roaming to observe and reset quietly.", m: 12, f: 16, a: 11 }
        ]}
      ]
    }
  },
  mindmirror: {
    key: "mindmirror",
    name: "MindMirror",
    tone: "emerald",
    productKey: "mindmirror_main",
    priceVi: "69.000 ₫",
    priceEn: "$2.99",
    durationVi: "6 phản xạ bấm giờ, 4 thiên tài",
    durationEn: "6 timed reflexes, 4 geniuses",
    vi: {
      title: "Não bộ bạn gần Einstein, Tesla, Edison hay Da Vinci?",
      sub: "6 tình huống bấm giờ phản xạ trực tiếp giúp đối chiếu cân bằng cả 4 kiểu tư duy thiên tài trên đường cong phân phối.",
      hook: "Giữa người nghĩ ra ý tưởng sắc bén và người biến nó thành kết quả lớn thường chỉ cách nhau đúng 1 thói quen lặp lại.",
      cta: "Bắt đầu đo MindMirror",
      coachPrompts: [
        "Thói quen làm việc nào giúp tôi nhân đôi tốc độ ra sản phẩm?",
        "Tôi nên tìm cộng sự kiểu nào để bù điểm yếu?",
        "Cách chọn 1 dự án chủ lực thay vì làm dàn trải?"
      ],
      qs: [
        { q: "Hệ thống làm đúng hướng dẫn nhưng vẫn chạy sai, bước đầu bạn làm gì?", opts: [
          { t: "Nghi ngờ ngược lại giả định gốc ban đầu xem có sai nền tảng không.", s: { einstein: 28, edison: 8, davinci: 12, tesla: 16 } },
          { t: "Tháo ra thử nhanh nhiều phương án thực tế cho tới khi chạy thật.", s: { einstein: 8, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Vẽ sơ đồ toàn bộ luồng trải nghiệm để nhìn ra điểm đứt gãy.", s: { einstein: 12, edison: 10, davinci: 28, tesla: 14 } },
          { t: "Tưởng tượng mô phỏng toàn bộ hệ thống chạy trong đầu để thấy xung đột.", s: { einstein: 14, edison: 8, davinci: 14, tesla: 28 } }
        ]},
        { q: "Khi nảy ra một ý tưởng sản phẩm mới, điều làm bạn hào hứng nhất?", opts: [
          { t: "Tìm ra 1 quy luật tinh gọn giải thích được cả thị trường lớn.", s: { einstein: 28, edison: 10, davinci: 12, tesla: 14 } },
          { t: "Đóng gói siêu dễ hiểu để hàng triệu người sẵn sàng rút ví ngay.", s: { einstein: 6, edison: 28, davinci: 14, tesla: 8 } },
          { t: "Ghép thẩm mỹ tinh tế với công nghệ thành một dấu ấn khó nhầm lẫn.", s: { einstein: 12, edison: 12, davinci: 28, tesla: 12 } },
          { t: "Xây một kiến trúc đi trước số đông 3–5 năm làm thay đổi cuộc chơi.", s: { einstein: 14, edison: 10, davinci: 12, tesla: 28 } }
        ]},
        { q: "Cho bạn 1 giờ hoàn toàn không điện thoại, đầu óc bạn tự trôi về đâu?", opts: [
          { t: "Tự đặt câu hỏi ngược: 'Nếu điều ai cũng tin là sai thì sao?'", s: { einstein: 28, edison: 8, davinci: 12, tesla: 16 } },
          { t: "Nghĩ cách rút ngắn phân nửa thời gian làm việc hoặc tăng doanh thu.", s: { einstein: 8, edison: 28, davinci: 10, tesla: 10 } },
          { t: "Quan sát ánh sáng, tỷ lệ, hành vi người xung quanh để lấy chất liệu.", s: { einstein: 10, edison: 10, davinci: 28, tesla: 12 } },
          { t: "Chạy thử trong đầu cả một hệ thống lớn với các mảnh ghép ăn khớp nhau.", s: { einstein: 14, edison: 8, davinci: 14, tesla: 28 } }
        ]},
        { q: "Đám đông chê ý tưởng của bạn khó thành công, phản xạ tự nhiên của bạn:", opts: [
          { t: "Kiểm lại logic nguyên lý gốc — nếu vững thì điềm tĩnh đi tiếp.", s: { einstein: 28, edison: 12, davinci: 12, tesla: 14 } },
          { t: "Tung nhanh bản thử nhỏ trong 48 giờ để thị trường tự trả lời.", s: { einstein: 10, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Làm bản mẫu trực quan đẹp mắt để họ nhìn 3 giây là bị thuyết phục.", s: { einstein: 10, edison: 14, davinci: 28, tesla: 10 } },
          { t: "Âm thầm hoàn thiện nguyên mẫu đột phá rồi chứng minh bằng kết quả thật.", s: { einstein: 14, edison: 12, davinci: 12, tesla: 28 } }
        ]},
        { q: "Khi học một lĩnh vực hoàn toàn mới, bạn tiếp thu nhanh nhất bằng cách:", opts: [
          { t: "Đào thẳng vào bản chất cốt lõi rồi tự suy ra phần còn lại.", s: { einstein: 28, edison: 10, davinci: 12, tesla: 16 } },
          { t: "Nhảy thẳng vào làm thử, sai đâu sửa đó ngay trên dự án thật.", s: { einstein: 8, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Kết nối kiến thức mới với hình ảnh, thiết kế và tâm lý người dùng.", s: { einstein: 12, edison: 12, davinci: 28, tesla: 12 } },
          { t: "Nhìn bản đồ tổng thể từ trên cao để thấy mọi quy luật vận hành.", s: { einstein: 16, edison: 10, davinci: 14, tesla: 28 } }
        ]},
        { q: "Lợi thế khiến bạn thường hơn số đông mỗi ngày là gì?", opts: [
          { t: "Gọt mớ hỗn độn phức tạp thành đúng 1 chân lý ngắn gọn.", s: { einstein: 28, edison: 12, davinci: 12, tesla: 14 } },
          { t: "Bền bỉ lặp đi lặp lại cho tới khi ra con số tăng trưởng thật.", s: { einstein: 8, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Nhìn ra độ tinh tế và cảm giác thẩm mỹ mà người khác lướt qua.", s: { einstein: 10, edison: 10, davinci: 28, tesla: 12 } },
          { t: "Nhìn thấy xu hướng lớn trước khi thị trường kịp gọi tên.", s: { einstein: 14, edison: 10, davinci: 12, tesla: 28 } }
        ]}
      ]
    },
    en: {
      title: "Are you wired like Einstein, Tesla, Edison, or Da Vinci?",
      sub: "6 timed cognitive reflexes with a live stopwatch, balanced across all 4 genius archetypes on the outlier bell curve.",
      hook: "Between a clever thought and a breakout win sits one single mental habit you repeat every week.",
      cta: "Benchmark My Mind",
      coachPrompts: [
        "What weekly habit will double my shipping speed?",
        "What co-founder profile complements my brain?",
        "How do I focus on one flagship project instead of five?"
      ],
      qs: [
        { q: "A system fails despite following the manual. First move?", opts: [
          { t: "Challenge the root assumption nobody questioned.", s: { einstein: 28, edison: 8, davinci: 12, tesla: 16 } },
          { t: "Run rapid trial-and-error swaps until it physically works.", s: { einstein: 8, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Sketch the entire experience visually to spot the broken link.", s: { einstein: 12, edison: 10, davinci: 28, tesla: 14 } },
          { t: "Simulate the entire architecture mentally to locate the conflict.", s: { einstein: 14, edison: 8, davinci: 14, tesla: 28 } }
        ]},
        { q: "When a business idea strikes, what excites you most?", opts: [
          { t: "Uncovering one clean principle behind a huge market.", s: { einstein: 28, edison: 10, davinci: 12, tesla: 14 } },
          { t: "Packaging it so simply millions happily pay right away.", s: { einstein: 6, edison: 28, davinci: 14, tesla: 8 } },
          { t: "Fusing aesthetics and engineering into an iconic feel.", s: { einstein: 12, edison: 12, davinci: 28, tesla: 12 } },
          { t: "Designing a future system 3–5 years ahead of the crowd.", s: { einstein: 14, edison: 10, davinci: 12, tesla: 28 } }
        ]},
        { q: "With one phone-free hour, where does your mind drift?", opts: [
          { t: "Running 'what if the opposite were true?' thought experiments.", s: { einstein: 28, edison: 8, davinci: 12, tesla: 16 } },
          { t: "Finding ways to double output and real revenue speed.", s: { einstein: 8, edison: 28, davinci: 10, tesla: 10 } },
          { t: "Noticing light, proportion, and subtle human cues.", s: { einstein: 10, edison: 10, davinci: 28, tesla: 12 } },
          { t: "Mental blueprints of interconnected future systems.", s: { einstein: 14, edison: 8, davinci: 14, tesla: 28 } }
        ]},
        { q: "When people call your idea unrealistic, you:", opts: [
          { t: "Recheck first principles and move calmly if logic holds.", s: { einstein: 28, edison: 12, davinci: 12, tesla: 14 } },
          { t: "Ship a rough demo in 48 hours and let real users decide.", s: { einstein: 10, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Make it visually self-evident in 3 seconds.", s: { einstein: 10, edison: 14, davinci: 28, tesla: 10 } },
          { t: "Quietly build a working breakthrough that speaks for itself.", s: { einstein: 14, edison: 12, davinci: 12, tesla: 28 } }
        ]},
        { q: "When learning a brand-new field, how do you master it fastest?", opts: [
          { t: "Strip it down to 3 governing laws and derive the rest.", s: { einstein: 28, edison: 10, davinci: 12, tesla: 16 } },
          { t: "Jump straight into live experiments and iterate fast.", s: { einstein: 8, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Connect concepts with visual craft and human psychology.", s: { einstein: 12, edison: 12, davinci: 28, tesla: 12 } },
          { t: "Map the whole ecosystem from above before zooming in.", s: { einstein: 16, edison: 10, davinci: 14, tesla: 28 } }
        ]},
        { q: "Where do you consistently beat the average crowd?", opts: [
          { t: "Distilling chaotic noise into one crystal-clear truth.", s: { einstein: 28, edison: 12, davinci: 12, tesla: 14 } },
          { t: "Relentless iteration until cashflow becomes real.", s: { einstein: 8, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Catching taste and proportion others scroll past.", s: { einstein: 10, edison: 10, davinci: 28, tesla: 12 } },
          { t: "Spotting major shifts years before the mainstream.", s: { einstein: 14, edison: 10, davinci: 12, tesla: 28 } }
        ]}
      ]
    }
  },
  firstglance: {
    key: "firstglance",
    name: "FirstGlance",
    tone: "amber",
    productKey: "firstglance_main",
    priceVi: "49.000 ₫",
    priceEn: "$1.99",
    durationVi: "Quét 6 chỉ số, không lưu ảnh gốc",
    durationEn: "6-metric scan, zero photo storage",
    vi: {
      title: "Người lạ chấm bạn bao nhiêu điểm trong 0,3 giây đầu?",
      sub: "Tải ảnh chân dung, chụp trực tiếp qua Camera có lưới căn mắt 1/3, hoặc thử bối cảnh mẫu. Ảnh xử lý xong là xoá ngay.",
      hook: "Đa số ảnh đại diện mất oan 10–14 điểm độ tin cậy chỉ vì 2 tín hiệu ánh sáng và bố cục hoàn toàn chỉnh được.",
      upBtn: "Chọn ảnh từ máy",
      camBtn: "Mở Camera",
      captureBtn: "Chụp ảnh ngay",
      dropHint: "Kéo thả ảnh chân dung vào khung hoặc chọn nhanh bối cảnh mẫu",
      coachPrompts: [
        "Ảnh này đặt làm avatar LinkedIn và CV đã đủ uy tín chưa?",
        "Chụp lại với góc sáng nào để tăng điểm Thiện cảm nhanh nhất?",
        "Trang phục và nền màu nào hợp khí chất ảnh này?"
      ],
      samples: [
        { id: "work", name: "Ảnh công việc ánh sáng đều (LinkedIn / CV)", tag: "Uy tín", light: 84, contrast: 74, warmth: 60, symmetry: 88, sharpness: 86 },
        { id: "social", name: "Ảnh đời thường ánh sáng ấm (Mạng xã hội)", tag: "Thiện cảm", light: 78, contrast: 58, warmth: 84, symmetry: 82, sharpness: 80 },
        { id: "contrast", name: "Ảnh tương phản mạnh / ngược sáng (Bí ẩn)", tag: "Khí chất", light: 50, contrast: 88, warmth: 38, symmetry: 74, sharpness: 84 },
        { id: "studio", name: "Chân dung Studio sắc nét (Doanh nhân)", tag: "Lãnh đạo", light: 80, contrast: 82, warmth: 54, symmetry: 92, sharpness: 92 }
      ]
    },
    en: {
      title: "How do strangers score you in 0.3 seconds?",
      sub: "Upload a portrait, snap from your live camera with rule-of-thirds framing, or test a lighting preset. Photos are never stored.",
      hook: "Most profile photos quietly lose 10–14 trust points from 2 fixable lighting and framing cues.",
      upBtn: "Upload Photo",
      camBtn: "Open Camera",
      captureBtn: "Capture Now",
      dropHint: "Drop a portrait here or choose a lighting preset",
      coachPrompts: [
        "Is this portrait strong enough for LinkedIn and client decks?",
        "What lighting tweak raises warmth fastest?",
        "What backdrop colors suit this visual presence?"
      ],
      samples: [
        { id: "work", name: "Balanced Daylight Portrait (LinkedIn / CV)", tag: "Trust", light: 84, contrast: 74, warmth: 60, symmetry: 88, sharpness: 86 },
        { id: "social", name: "Warm Natural Light (Social / Dating)", tag: "Warmth", light: 78, contrast: 58, warmth: 84, symmetry: 82, sharpness: 80 },
        { id: "contrast", name: "High-Contrast Low Key (Editorial)", tag: "Intrigue", light: 50, contrast: 88, warmth: 38, symmetry: 74, sharpness: 84 },
        { id: "studio", name: "Crisp Studio Headshot (Executive)", tag: "Authority", light: 80, contrast: 82, warmth: 54, symmetry: 92, sharpness: 92 }
      ]
    }
  },
  mindage: {
    key: "mindage",
    name: "MindAge",
    tone: "navy",
    productKey: "mindage_main",
    priceVi: "69.000 ₫",
    priceEn: "$2.99",
    durationVi: "6 tình huống, 4 mốc tuổi",
    durationEn: "6 scenarios, 4 age axes",
    vi: {
      title: "Tuổi tâm hồn bạn đang già hay trẻ hơn giấy tờ?",
      sub: "Đối chiếu 4 mốc tuổi thực tế gồm Sinh học, Cảm xúc, Tài chính và Giao tiếp để lộ diện điểm mù lặp lại.",
      hook: "Khoảng cách tuổi tâm hồn quá lớn giải thích vì sao bạn hay thấy lạc nhịp với người cùng trang lứa.",
      ageLbl: "Tuổi thật hiện tại của bạn",
      cta: "Bắt đầu đo MindAge",
      coachPrompts: [
        "Vì sao tôi hay thấy lệch nhịp với người cùng tuổi?",
        "Quy tắc quản lý tiền bạc nào hợp với tuổi tài chính này?",
        "Làm sao giữ sự chín chắn mà không bị nặng nề?"
      ],
      qs: [
        { q: "Người bạn quý đột nhiên nhắn tin ngắn cụt hơn mọi hôm, bạn nghĩ gì trước?", opts: [
          { t: "Chắc họ đang bận việc, để xong rồi nói tiếp.", d: 8, f: 7, soc: 8, st: "secure" },
          { t: "Đọc lại tin trước xem mình có lỡ nói sai gì không.", d: -5, f: -4, soc: -3, st: "anxious" },
          { t: "Chủ động lùi lại trước cho an toàn cảm xúc.", d: 5, f: 4, soc: 3, st: "avoidant" }
        ]},
        { q: "Cuối tuần đang mệt nhưng có tiệc đông người, bạn chọn:", opts: [
          { t: "Từ chối lịch sự, nghỉ ngơi không áy náy.", d: 9, f: 8, soc: 9, st: "secure" },
          { t: "Vẫn đi vì ngại mất lòng hoặc sợ bỏ lỡ chuyện vui.", d: -6, f: -5, soc: -4, st: "anxious" },
          { t: "Viện cớ bận việc để khỏi phải giải thích nhiều.", d: 4, f: 5, soc: 4, st: "avoidant" }
        ]},
        { q: "Bất ngờ có khoản tiền dư ngoài dự kiến, phản xạ đầu tiên:", opts: [
          { t: "Cất phần dự phòng trước, trích một phần nhỏ tự thưởng.", d: 8, f: 11, soc: 6, st: "secure" },
          { t: "Mua ngay món thích bấy lâu để ăn mừng cảm giác vui.", d: -6, f: -9, soc: -4, st: "anxious" },
          { t: "Cất kín hết vì luôn lo tháng sau có biến cố.", d: 7, f: 8, soc: 5, st: "avoidant" }
        ]},
        { q: "Lỡ mắc lỗi nhỏ trước đám đông, cảm giác khó chịu ở lại bao lâu?", opts: [
          { t: "Sửa ngay, rút kinh nghiệm rồi quên sau vài phút.", d: 8, f: 7, soc: 8, st: "secure" },
          { t: "Đêm nằm ngủ vẫn tua lại cảnh đó và tự trách mình.", d: -5, f: -4, soc: -5, st: "anxious" },
          { t: "Bề ngoài bình thản nhưng tự nhủ đừng phụ thuộc ai.", d: 6, f: 6, soc: 4, st: "avoidant" }
        ]},
        { q: "Trước một cơ hội công việc mới có rủi ro nhưng tiềm năng cao, bạn:", opts: [
          { t: "Tính rõ kịch bản xấu nhất chịu được rồi bình tĩnh quyết.", d: 9, f: 10, soc: 7, st: "secure" },
          { t: "Hỏi ý kiến rất nhiều người xung quanh vì sợ chọn sai.", d: -5, f: -5, soc: -3, st: "anxious" },
          { t: "Tự âm thầm cân đo rồi chốt một mình, xong mới báo.", d: 6, f: 7, soc: 5, st: "avoidant" }
        ]},
        { q: "12 tháng qua của bạn giống câu nào nhất?", opts: [
          { t: "Bớt ồn ào, chọn lọc kỹ hơn người và việc đáng thời gian.", d: 9, f: 9, soc: 9, st: "secure" },
          { t: "Chạy nhanh với nhiều dự định nhưng đôi lúc thấy chênh vênh.", d: -4, f: -3, soc: -2, st: "anxious" },
          { t: "Tự gánh gần hết mọi chuyện một mình vì ngại nhờ vả.", d: 7, f: 7, soc: 6, st: "avoidant" }
        ]}
      ]
    },
    en: {
      title: "Is your mental age older or younger than your ID?",
      sub: "Compare 4 real ages — Biological, Emotional, Financial, and Social — to reveal your repeating blindspot.",
      hook: "A wide mental age gap quietly explains why you often feel out of sync with same-age peers.",
      ageLbl: "Your current biological age",
      cta: "Start MindAge Check",
      coachPrompts: [
        "Why do I feel out of sync with same-age peers?",
        "What money rule matches my financial age?",
        "How do I stay grounded without feeling overly serious?"
      ],
      qs: [
        { q: "Someone close suddenly texts shorter than usual. First thought?", opts: [
          { t: "They are probably busy; I will check in later.", d: 8, f: 7, soc: 8, st: "secure" },
          { t: "Re-read my last texts to see if I said something wrong.", d: -5, f: -4, soc: -3, st: "anxious" },
          { t: "Pull back quietly first to stay protected.", d: 5, f: 4, soc: 3, st: "avoidant" }
        ]},
        { q: "You are drained on Friday and invited to a loud party:", opts: [
          { t: "Decline warmly and rest with zero guilt.", d: 9, f: 8, soc: 9, st: "secure" },
          { t: "Go anyway so nobody feels disappointed.", d: -6, f: -5, soc: -4, st: "anxious" },
          { t: "Use a work excuse to avoid explaining.", d: 4, f: 5, soc: 4, st: "avoidant" }
        ]},
        { q: "Unexpected extra money lands in your account. First instinct?", opts: [
          { t: "Lock my safety buffer first, then enjoy a small reward.", d: 8, f: 11, soc: 6, st: "secure" },
          { t: "Treat myself right away while the win feels fresh.", d: -6, f: -9, soc: -4, st: "anxious" },
          { t: "Hide it all away in case next month goes sideways.", d: 7, f: 8, soc: 5, st: "avoidant" }
        ]},
        { q: "After a minor public mistake, how long does it sting?", opts: [
          { t: "Fix it, log the lesson, move on in minutes.", d: 8, f: 7, soc: 8, st: "secure" },
          { t: "Replay it in my head right before falling asleep.", d: -5, f: -4, soc: -5, st: "anxious" },
          { t: "Look calm outside while vowing to rely only on myself.", d: 6, f: 6, soc: 4, st: "avoidant" }
        ]},
        { q: "Faced with a high-upside career leap that carries real risk:", opts: [
          { t: "Calculate the exact downside I can absorb, then decide calmly.", d: 9, f: 10, soc: 7, st: "secure" },
          { t: "Poll several friends first to feel less anxious about choosing wrong.", d: -5, f: -5, soc: -3, st: "anxious" },
          { t: "Weigh everything privately and announce only after deciding.", d: 6, f: 7, soc: 5, st: "avoidant" }
        ]},
        { q: "Which sentence mirrors your past 12 months best?", opts: [
          { t: "Quieter, sharper, and far more selective with energy.", d: 9, f: 9, soc: 9, st: "secure" },
          { t: "Moving fast with big goals, yet still craving certainty.", d: -4, f: -3, soc: -2, st: "anxious" },
          { t: "Carrying almost everything solo because asking feels risky.", d: 7, f: 7, soc: 6, st: "avoidant" }
        ]}
      ]
    }
  }
};
