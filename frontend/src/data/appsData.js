export const UI = {
  vi: {
    brandSub: "Khám phá bản chất ẩn",
    navExplore: "Khám phá",
    navMatch: "Hợp đôi",
    navProfile: "Hồ sơ",
    tagPolarity: "Nam / Nữ tính",
    tagMirror: "So Thiên tài",
    tagGlance: "Quét ảnh 0,3s",
    tagAge: "Tuổi tâm hồn",
    proBadge: "MIRRA Pro · Không giới hạn",
    freeTriesLeft: (rem, max) => `Còn ${rem} / ${max} lượt miễn phí`,
    outOfTries: "Đã hết lượt miễn phí",
    stepOf: (cur, tot) => `CÂU ${cur} / ${tot}`,
    pressHint: "Bấm phím 1–3 hoặc chạm",
    back: "Quay lại",
    analyzing: "Đang tổng hợp hồ sơ của bạn...",
    freeHalf: "Phần 1 · Đọc miễn phí (50%)",
    fullOpen: "Đã mở khoá 100%",
    unlockHalfCta: "Mở khoá 50% còn lại + bảng Nên làm / Tránh ngay.",
    unlockHalfBtn: (price) => `Mở khoá 50% còn lại · ${price}`,
    doWeek: "NÊN LÀM TUẦN NÀY",
    dontWeek: "TRÁNH NGAY BẪY NÀY",
    moreQTitle: "Muốn biết sâu hơn? Bấm mở từng câu hỏi:",
    moreQPrice: "Mở lẻ · 25.000 ₫ / câu",
    revealAns: "Mở câu trả lời · 25.000 ₫",
    saveStory: "Tải ảnh Story 9:16",
    copyResult: "Sao chép kết quả",
    invitePair: "Rủ đo Hợp đôi",
    newRun: "Đo lượt mới",
    quotaTitle: (n) => `Bạn đã dùng hết ${n} lượt miễn phí`,
    quotaSub: "Nâng cấp MIRRA Pro 1 lần duy nhất để đo không giới hạn cả 4 trải nghiệm và mở trọn mọi phân tích sâu.",
    quotaCta: "Mở MIRRA Pro · 119.000 ₫",
    matchTitle: "Đo Độ Hợp Đôi Thực Tế",
    matchSub: "Tạo mã mời 6 ký tự từ hồ sơ của bạn gửi cho người yêu hoặc bạn thân — hệ thống tự ghép % đồng bộ và chỉ ra điểm dễ va chạm.",
    createCode: "Tạo mã mời từ hồ sơ gần nhất",
    joinCodeTitle: "Nhập mã mời từ người khác",
    joinBtn: "Ghép hồ sơ ngay",
    trySampleMatch: "Thử ghép nhanh với hồ sơ mẫu",
    profileTitle: "Hồ sơ & Lịch sử bài đo",
    syncTitle: "Đồng bộ Email & Khôi phục gói đã mua",
    syncPlaceholder: "email@example.com",
    namePlaceholder: "Tên hiển thị của bạn",
    saveProfile: "Lưu & Khôi phục đơn",
    systemStatus: "Trạng thái hệ thống",
    darkMode: "Giao diện tối",
    language: "Ngôn ngữ hiển thị",
    emptyHistory: "Chưa có hồ sơ nào. Hãy hoàn thành 1 bài đo ở tab Khám phá để lưu vào đây.",
    delete: "Xoá",
    undo: "Hoàn tác",
    copied: "Đã sao chép!"
  },
  en: {
    brandSub: "Self-Discovery Lab",
    navExplore: "Explore",
    navMatch: "Match",
    navProfile: "Profile",
    tagPolarity: "Inner Polarity",
    tagMirror: "Genius Mirror",
    tagGlance: "0.3s Photo Scan",
    tagAge: "Mental Age",
    proBadge: "MIRRA Pro · Unlimited",
    freeTriesLeft: (rem, max) => `${rem} / ${max} free runs left`,
    outOfTries: "Free limit reached",
    stepOf: (cur, tot) => `STEP ${cur} OF ${tot}`,
    pressHint: "Press 1–3 or tap",
    back: "Back",
    analyzing: "Synthesizing your personal profile...",
    freeHalf: "Part 1 · Free 50% Preview",
    fullOpen: "100% Unlocked",
    unlockHalfCta: "Unlock the hidden 50% + your Do / Don't weekly reset.",
    unlockHalfBtn: (price) => `Unlock Hidden 50% · ${price}`,
    doWeek: "DO THIS WEEK",
    dontWeek: "AVOID THIS TRAP",
    moreQTitle: "Want to dig deeper? Unlock individual questions:",
    moreQPrice: "Add-on · $0.99 each",
    revealAns: "Reveal Answer · $0.99",
    saveStory: "Save 9:16 Story PNG",
    copyResult: "Copy Summary",
    invitePair: "Compare With Friend",
    newRun: "New Run",
    quotaTitle: (n) => `You used all ${n} free assessments`,
    quotaSub: "Upgrade once to MIRRA Pro for unlimited runs across all 4 experiences and every hidden deep report.",
    quotaCta: "Unlock MIRRA Pro · $4.99",
    matchTitle: "2-Person Compatibility Match",
    matchSub: "Generate a 6-character invite code from your latest profile and send it to a partner or friend to compute real sync % & hidden conflict zones.",
    createCode: "Create Invite Code From Latest Profile",
    joinCodeTitle: "Join With Someone's Invite Code",
    joinBtn: "Match Profiles Now",
    trySampleMatch: "Try Instant Match With Sample Profile",
    profileTitle: "Profile & Saved Assessments",
    syncTitle: "Email Sync & Restore Purchases",
    syncPlaceholder: "name@example.com",
    namePlaceholder: "Your display name",
    saveProfile: "Save & Restore Purchases",
    systemStatus: "System Capabilities",
    darkMode: "Dark Mode",
    language: "Interface Language",
    emptyHistory: "No saved profiles yet. Complete any assessment in Explore to build your archive.",
    delete: "Delete",
    undo: "Undo",
    copied: "Copied!"
  }
};

export const APPS = {
  polarity: {
    key: "polarity",
    name: "Polarity",
    productKey: "polarity_main",
    priceVi: "49.000 ₫",
    priceEn: "$1.99",
    vi: {
      titlePre: "Bên trong bạn thiên ",
      em1: "Nam tính",
      titleMid: " hay ",
      em2: "Nữ tính",
      titlePost: "?",
      sub: "5 tình huống đời thực trong 30 giây đo tỷ lệ giữa cực Cấu trúc – Quyết đoán và cực Trực giác – Thấu cảm.",
      hook: "Đa số người tưởng mình rất lý trí — cho tới khi áp lực lật ngược bản năng ẩn bên trong họ.",
      cta: "Bắt đầu đo ngay",
      qs: [
        { q: "Kế hoạch quan trọng bất ngờ bể sát giờ G, bạn làm gì đầu tiên?", opts: [
          { t: "Khoanh vùng lỗi, cắt việc thừa và chốt ngay phương án B.", m: 22, f: 4, a: 20 },
          { t: "Dừng 1 phút cảm nhận không khí và hỏi nhanh người liên quan.", m: 5, f: 21, a: 8 },
          { t: "Trấn an tinh thần cả nhóm rồi chia lại đầu việc gọn.", m: 14, f: 14, a: 15 }
        ]},
        { q: "Trong phòng toàn người lạ, bạn tự nhiên rơi vào vai nào?", opts: [
          { t: "Mở chủ đề và dẫn hướng câu chuyện cho rõ mục tiêu.", m: 21, f: 5, a: 22 },
          { t: "Quan sát sắc mặt, bắt sóng rất nhanh ai đang ngại nói.", m: 4, f: 22, a: 6 },
          { t: "Nghe kỹ trước rồi hỏi đúng 1 câu sâu khiến người khác mở lòng.", m: 13, f: 15, a: 13 }
        ]},
        { q: "Trước một quyết định lớn về tiền bạc hoặc tình cảm, lá phiếu cuối thuộc về:", opts: [
          { t: "Con số rõ ràng, lợi – hại rạch ròi trên giấy.", m: 22, f: 4, a: 18 },
          { t: "Cảm giác trực giác báo bình yên hay cấn nhẹ ngay lần đầu.", m: 4, f: 22, a: 9 },
          { t: "Kiểm tra số liệu xong rồi đối chiếu lại bằng trực giác.", m: 14, f: 14, a: 14 }
        ]},
        { q: "Khi người thân đang buồn và kể lể, bản năng tự nhiên của bạn là:", opts: [
          { t: "Đưa ngay 2–3 cách giải quyết cụ thể để họ đỡ khổ nhanh.", m: 20, f: 6, a: 20 },
          { t: "Ngồi im lắng nghe trọn vẹn để họ thấy được thấu hiểu trước.", m: 5, f: 22, a: 7 },
          { t: "Lắng nghe hết rồi hỏi họ muốn gỡ cách hay chỉ cần mình ngồi cạnh.", m: 13, f: 15, a: 13 }
        ]},
        { q: "Cách sạc lại năng lượng nhanh nhất của bạn sau tuần kiệt sức?", opts: [
          { t: "Chốt xong 1 thử thách rõ rệt hoặc vận động mạnh một mình.", m: 21, f: 5, a: 21 },
          { t: "Không gian ấm, nhạc nhẹ, trò chuyện sâu với 1 người hợp gu.", m: 5, f: 21, a: 7 },
          { t: "Tự do đi đâu đó không lịch trình, vừa quan sát vừa suy ngẫm.", m: 12, f: 16, a: 11 }
        ]}
      ]
    },
    en: {
      titlePre: "Is your inner drive ",
      em1: "Masculine",
      titleMid: " or ",
      em2: "Feminine",
      titlePost: "?",
      sub: "5 real-world scenarios in 30 seconds mapping Structure & Direction versus Intuition & Resonance.",
      hook: "Most people assume they know their dominant side — until sudden pressure flips their hidden polarity.",
      cta: "Start 30s Assessment",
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
    productKey: "mindmirror_main",
    priceVi: "69.000 ₫",
    priceEn: "$2.99",
    vi: {
      titlePre: "Bạn giống ",
      em1: "Einstein",
      titleMid: " hay ",
      em2: "Edison",
      titlePost: " — và thiếu đúng 1 gì?",
      sub: "5 bài đo tư duy có đồng hồ tốc độ phản xạ trực tiếp để định vị bạn trên đường cong thiên tài.",
      hook: "Giữa người nghĩ ra ý tưởng hay và người biến nó thành kết quả lớn chỉ cách nhau đúng 1 phản xạ.",
      cta: "So sánh não bộ ngay",
      qs: [
        { q: "Hệ thống làm đúng hướng dẫn nhưng vẫn chạy sai, bước đầu bạn làm gì?", opts: [
          { t: "Nghi ngờ ngược lại giả định gốc ban đầu.", s: { einstein: 28, edison: 8, davinci: 16, tesla: 18 } },
          { t: "Tháo ra thử nhanh nhiều cách cho tới khi chạy thật.", s: { einstein: 8, edison: 28, davinci: 14, tesla: 12 } },
          { t: "Vẽ sơ đồ toàn bộ hệ thống để tìm mắt xích bị đứt.", s: { einstein: 14, edison: 12, davinci: 28, tesla: 16 } }
        ]},
        { q: "Khi nảy ra một ý tưởng kiếm tiền mới, điều làm bạn hào hứng nhất?", opts: [
          { t: "Tìm ra 1 quy luật giải thích được cả thị trường lớn.", s: { einstein: 28, edison: 12, davinci: 14, tesla: 16 } },
          { t: "Đóng gói siêu đơn giản để hàng triệu người sẵn sàng trả $2.", s: { einstein: 6, edison: 28, davinci: 14, tesla: 10 } },
          { t: "Ghép thẩm mỹ đẹp với công nghệ thành dấu ấn riêng.", s: { einstein: 14, edison: 12, davinci: 28, tesla: 14 } }
        ]},
        { q: "Cho bạn 1 giờ hoàn toàn không điện thoại, đầu óc bạn tự trôi về đâu?", opts: [
          { t: "Tự hỏi ngược 'Nếu mọi thứ đảo lại thì chuyện gì xảy ra?'", s: { einstein: 26, edison: 8, davinci: 16, tesla: 18 } },
          { t: "Tìm cách rút ngắn phân nửa thời gian làm việc hiện tại.", s: { einstein: 8, edison: 26, davinci: 12, tesla: 10 } },
          { t: "Quan sát ánh sáng, tỷ lệ và những chi tiết tinh tế xung quanh.", s: { einstein: 12, edison: 10, davinci: 28, tesla: 14 } }
        ]},
        { q: "Đám đông chê ý tưởng của bạn khó làm, phản xạ của bạn là:", opts: [
          { t: "Kiểm lại logic gốc — đúng thì vẫn bình tĩnh đi tiếp.", s: { einstein: 26, edison: 14, davinci: 16, tesla: 16 } },
          { t: "Tung nhanh bản thử nhỏ để thị trường tự trả lời.", s: { einstein: 10, edison: 28, davinci: 14, tesla: 12 } },
          { t: "Làm hình ảnh trực quan để họ nhìn 3 giây là hiểu ngay.", s: { einstein: 12, edison: 14, davinci: 26, tesla: 12 } }
        ]},
        { q: "Điểm bạn thường hơn số đông mỗi ngày là gì?", opts: [
          { t: "Gọt mớ hỗn độn thành đúng 1 câu sắc bén.", s: { einstein: 28, edison: 12, davinci: 14, tesla: 14 } },
          { t: "Bền bỉ chỉnh từng chút cho tới khi ra doanh thu thật.", s: { einstein: 8, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Nhìn ra sự cân đối mà người khác lướt qua.", s: { einstein: 12, edison: 10, davinci: 28, tesla: 14 } }
        ]}
      ]
    },
    en: {
      titlePre: "Are you wired like ",
      em1: "Einstein",
      titleMid: " or ",
      em2: "Edison",
      titlePost: "?",
      sub: "5 timed cognitive reflexes with a live stopwatch plotting your percentile on the Genius Bell Curve.",
      hook: "Between a clever thought and a breakout win sits one single mental habit you repeat every week.",
      cta: "Benchmark My Mind",
      qs: [
        { q: "A system fails despite following the manual. First move?", opts: [
          { t: "Challenge the root assumption nobody questioned.", s: { einstein: 28, edison: 8, davinci: 16, tesla: 18 } },
          { t: "Run rapid trial-and-error swaps until it physically works.", s: { einstein: 8, edison: 28, davinci: 14, tesla: 12 } },
          { t: "Sketch the entire flow visually to spot the broken link.", s: { einstein: 14, edison: 12, davinci: 28, tesla: 16 } }
        ]},
        { q: "When a business idea strikes, what excites you most?", opts: [
          { t: "Uncovering one clean principle behind a huge market.", s: { einstein: 28, edison: 12, davinci: 14, tesla: 16 } },
          { t: "Packaging it so simply millions happily pay $2.", s: { einstein: 6, edison: 28, davinci: 14, tesla: 10 } },
          { t: "Fusing aesthetics and engineering into an iconic feel.", s: { einstein: 14, edison: 12, davinci: 28, tesla: 14 } }
        ]},
        { q: "With one phone-free hour, where does your mind drift?", opts: [
          { t: "Running 'what if the opposite were true?' scenarios.", s: { einstein: 26, edison: 8, davinci: 16, tesla: 18 } },
          { t: "Finding ways to double output and real revenue speed.", s: { einstein: 8, edison: 26, davinci: 12, tesla: 10 } },
          { t: "Noticing light, proportion, and subtle human cues.", s: { einstein: 12, edison: 10, davinci: 28, tesla: 14 } }
        ]},
        { q: "When people call your idea unrealistic, you:", opts: [
          { t: "Recheck first principles and move calmly if logic holds.", s: { einstein: 26, edison: 14, davinci: 16, tesla: 16 } },
          { t: "Ship a rough demo fast and let real users decide.", s: { einstein: 10, edison: 28, davinci: 14, tesla: 12 } },
          { t: "Make it visually self-evident in 3 seconds.", s: { einstein: 12, edison: 14, davinci: 26, tesla: 12 } }
        ]},
        { q: "Where do you consistently beat the average crowd?", opts: [
          { t: "Distilling chaotic noise into one crystal-clear insight.", s: { einstein: 28, edison: 12, davinci: 14, tesla: 14 } },
          { t: "Relentless iteration until cashflow becomes real.", s: { einstein: 8, edison: 28, davinci: 12, tesla: 10 } },
          { t: "Catching taste and proportion others scroll past.", s: { einstein: 12, edison: 10, davinci: 28, tesla: 14 } }
        ]}
      ]
    }
  },
  firstglance: {
    key: "firstglance",
    name: "FirstGlance",
    productKey: "firstglance_main",
    priceVi: "49.000 ₫",
    priceEn: "$1.99",
    vi: {
      titlePre: "Người lạ chấm bạn bao nhiêu điểm trong ",
      em1: "0,3 giây",
      titleMid: "",
      em2: "",
      titlePost: " đầu?",
      sub: "Tải ảnh chân dung, chụp trực tiếp từ Camera hoặc chọn bối cảnh mẫu để quét 6 chỉ số ấn tượng 300ms.",
      hook: "Đa số ảnh đại diện mất oan 14 điểm độ tin cậy chỉ vì 2 tín hiệu ánh sáng & bố cục.",
      upBtn: "Chọn ảnh từ máy",
      camBtn: "Chụp bằng Camera",
      captureBtn: "Chụp ảnh ngay",
      samples: [
        { id: "work", name: "Ảnh công việc ánh sáng đều (LinkedIn / CV)", light: 84, contrast: 74, warmth: 60, symmetry: 88 },
        { id: "social", name: "Ảnh đời thường ánh sáng ấm (Mạng xã hội)", light: 76, contrast: 58, warmth: 84, symmetry: 80 },
        { id: "contrast", name: "Ảnh tương phản mạnh / ngược sáng (Bí ẩn)", light: 50, contrast: 88, warmth: 38, symmetry: 74 }
      ]
    },
    en: {
      titlePre: "How do strangers score you in ",
      em1: "0.3 seconds",
      titleMid: "",
      em2: "",
      titlePost: "?",
      sub: "Upload a portrait, snap from your live camera, or pick a lighting preset for a 6-metric 300ms audit.",
      hook: "Most profile photos quietly lose 14 trust points from 2 fixable lighting & framing cues.",
      upBtn: "Upload Photo",
      camBtn: "Use Camera",
      captureBtn: "Capture Now",
      samples: [
        { id: "work", name: "Balanced Daylight Portrait (LinkedIn / Work)", light: 84, contrast: 74, warmth: 60, symmetry: 88 },
        { id: "social", name: "Warm Natural Light (Social / Dating)", light: 76, contrast: 58, warmth: 84, symmetry: 80 },
        { id: "contrast", name: "High-Contrast Low Key (Editorial)", light: 50, contrast: 88, warmth: 38, symmetry: 74 }
      ]
    }
  },
  mindage: {
    key: "mindage",
    name: "MindAge",
    productKey: "mindage_main",
    priceVi: "69.000 ₫",
    priceEn: "$2.99",
    vi: {
      titlePre: "Tuổi tâm hồn bạn đang ",
      em1: "già",
      titleMid: " hay ",
      em2: "trẻ",
      titlePost: " hơn giấy tờ?",
      sub: "Đo 3 mốc tuổi thật: Sinh học · Cảm xúc · Tài chính để lộ diện điểm mù lặp đi lặp lại.",
      hook: "Khoảng cách tuổi tâm hồn quá lớn giải thích vì sao bạn hay thấy lạc nhịp với người cùng tuổi.",
      ageLbl: "Tuổi thật hiện tại của bạn",
      cta: "Đo tuổi tâm hồn ngay",
      qs: [
        { q: "Người bạn quý đột nhiên nhắn tin ngắn cụt hơn mọi hôm, bạn nghĩ gì trước?", opts: [
          { t: "Chắc họ đang bận việc, để xong rồi nói tiếp.", d: 8, f: 7, st: "secure" },
          { t: "Đọc lại tin trước xem mình có lỡ nói sai gì không.", d: -5, f: -4, st: "anxious" },
          { t: "Chủ động lùi lại trước cho an toàn cảm xúc.", d: 5, f: 4, st: "avoidant" }
        ]},
        { q: "Cuối tuần đang mệt nhưng có tiệc đông người, bạn chọn:", opts: [
          { t: "Từ chối lịch sự, nghỉ ngơi không áy náy.", d: 9, f: 8, st: "secure" },
          { t: "Vẫn đi vì ngại mất lòng hoặc sợ bỏ lỡ chuyện vui.", d: -6, f: -5, st: "anxious" },
          { t: "Viện cớ bận việc để khỏi giải thích nhiều.", d: 4, f: 5, st: "avoidant" }
        ]},
        { q: "Bất ngờ có khoản tiền dư ngoài dự kiến, phản xạ đầu tiên:", opts: [
          { t: "Cất phần dự phòng trước, trích một phần nhỏ tự thưởng.", d: 8, f: 11, st: "secure" },
          { t: "Mua ngay món thích bấy lâu để ăn mừng cảm giác vui.", d: -6, f: -9, st: "anxious" },
          { t: "Cất kín hết vì luôn lo tháng sau có biến cố.", d: 7, f: 8, st: "avoidant" }
        ]},
        { q: "Lỡ mắc lỗi nhỏ trước đám đông, cảm giác khó chịu ở lại bao lâu?", opts: [
          { t: "Sửa ngay, rút kinh nghiệm rồi quên sau vài phút.", d: 8, f: 7, st: "secure" },
          { t: "Đêm nằm ngủ vẫn tua lại cảnh đó và tự trách mình.", d: -5, f: -4, st: "anxious" },
          { t: "Bề ngoài bình thản nhưng tự nhủ đừng phụ thuộc ai.", d: 6, f: 6, st: "avoidant" }
        ]},
        { q: "12 tháng qua của bạn giống câu nào nhất?", opts: [
          { t: "Bớt ồn ào, chọn lọc kỹ hơn người và việc đáng thời gian.", d: 9, f: 9, st: "secure" },
          { t: "Chạy nhanh với nhiều dự định nhưng đôi lúc thấy chênh vênh.", d: -4, f: -3, st: "anxious" },
          { t: "Tự gánh gần hết mọi chuyện một mình vì ngại nhờ vả.", d: 7, f: 7, st: "avoidant" }
        ]}
      ]
    },
    en: {
      titlePre: "Is your mental age ",
      em1: "older",
      titleMid: " or ",
      em2: "younger",
      titlePost: " than your ID?",
      sub: "Compare 3 ages — Biological, Emotional & Financial — to reveal your repeating blindspot.",
      hook: "A wide mental age gap quietly explains why you often feel out of sync with same-age peers.",
      ageLbl: "Your current biological age",
      cta: "Reveal Mental Age",
      qs: [
        { q: "Someone close suddenly texts shorter than usual. First thought?", opts: [
          { t: "They are probably busy; I will check in later.", d: 8, f: 7, st: "secure" },
          { t: "Re-read my last texts to see if I said something wrong.", d: -5, f: -4, st: "anxious" },
          { t: "Pull back quietly first to stay protected.", d: 5, f: 4, st: "avoidant" }
        ]},
        { q: "You are drained on Friday and invited to a loud party:", opts: [
          { t: "Decline warmly and rest with zero guilt.", d: 9, f: 8, st: "secure" },
          { t: "Go anyway so nobody feels disappointed.", d: -6, f: -5, st: "anxious" },
          { t: "Use a work excuse to avoid explaining.", d: 4, f: 5, st: "avoidant" }
        ]},
        { q: "Unexpected extra money lands in your account. First instinct?", opts: [
          { t: "Lock my safety buffer first, then enjoy a small reward.", d: 8, f: 11, st: "secure" },
          { t: "Treat myself right away while the win feels fresh.", d: -6, f: -9, st: "anxious" },
          { t: "Hide it all away in case next month goes sideways.", d: 7, f: 8, st: "avoidant" }
        ]},
        { q: "After a minor public mistake, how long does it sting?", opts: [
          { t: "Fix it, log the lesson, move on in minutes.", d: 8, f: 7, st: "secure" },
          { t: "Replay it in my head right before falling asleep.", d: -5, f: -4, st: "anxious" },
          { t: "Look calm outside while vowing to rely only on myself.", d: 6, f: 6, st: "avoidant" }
        ]},
        { q: "Which sentence mirrors your past 12 months best?", opts: [
          { t: "Quieter, sharper, and far more selective with energy.", d: 9, f: 9, st: "secure" },
          { t: "Moving fast with big goals, yet still craving certainty.", d: -4, f: -3, st: "anxious" },
          { t: "Carrying almost everything solo because asking feels risky.", d: 7, f: 7, st: "avoidant" }
        ]}
      ]
    }
  }
};
