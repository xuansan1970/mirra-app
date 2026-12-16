// MIRRA V6 — MASSIVE CURIOSITY VAULT & RAPID-FIRE DICHOTOMY ENGINE
// Inspired by We're Not Really Strangers (3-level escalator), Dimensional (trait calibration),
// Paired (2-person blind reveal), and How We Feel (nuanced emotional telemetry).
// Zero emojis · 100% bilingual VI / EN · Same-origin ./art/*.webp imagery.

export const VAULT_STORAGE_KEY = "mirra_vault_state_v6";

export const CURIOSITY_PACKS = [
  {
    id: "shadow",
    tone: "cobalt",
    art: "./art/deck-shadow.webp",
    vi: {
      name: "Bóng Tối & Bản Năng",
      tag: "Shadow Self · 12 thẻ",
      sub: "Bóc trần cơ chế phòng vệ, nỗi sợ bị nhìn thấu và thói quen tự cản bước mình."
    },
    en: {
      name: "Shadow Self & Instincts",
      tag: "Shadow Work · 12 cards",
      sub: "Expose hidden defense mechanisms, fear of being seen, and quiet self-sabotage."
    },
    cards: [
      {
        id: "sh1",
        level: 1,
        rarityA: 34,
        vi: {
          q: "Khi bị chê đúng chỗ đau, phản xạ trong 3 giây đầu của bạn là gì?",
          optA: "Im lặng ghi nhận nhưng tự lạnh dần với người nói.",
          optB: "Phản biện ngay lập tức để chứng minh họ nhìn phiến diện.",
          decodeA: "Kiểu phòng vệ rút lui (Quiet Withdrawal): bạn giữ thể diện bề ngoài rất giỏi, nhưng âm thầm hạ cấp mức tin cậy của đối phương vĩnh viễn.",
          decodeB: "Kiểu phòng vệ lý trí (Intellectual Armor): bạn dùng logic để chặn cảm giác bị tổn thương trước khi nó kịp chạm vào lòng tự trọng.",
          trait: "Phòng vệ ngầm"
        },
        en: {
          q: "When criticism hits a real nerve, what happens in the first 3 seconds?",
          optA: "Stay calm outside while quietly pulling away from them.",
          optB: "Debate immediately to prove their view is incomplete.",
          decodeA: "Quiet Withdrawal armor: you look composed on the surface while permanently downgrading trust behind closed doors.",
          decodeB: "Intellectual Armor: your brain deploys rapid logic so vulnerability never gets a chance to land.",
          trait: "Defense Reflex"
        }
      },
      {
        id: "sh2",
        level: 1,
        rarityA: 41,
        vi: {
          q: "Bạn sợ điều nào hơn trong sâu thẳm?",
          optA: "Nỗ lực hết sức rồi vẫn trở thành người bình thường.",
          optB: "Đạt được thành công lớn nhưng không ai thực sự hiểu mình.",
          decodeA: "Nỗi sợ tầm thường (Fear of Mediocrity): động cơ cực mạnh giúp bạn bứt tốc, nhưng cũng là nguồn gốc khiến bạn hiếm khi thấy đủ.",
          decodeB: "Nỗi sợ cô độc trên đỉnh (Isolation Paradox): bạn sẵn sàng tự giảm tốc độ vô thức để không bị tách khỏi vòng tròn thân quen.",
          trait: "Động lực lõi"
        },
        en: {
          q: "Which quiet fear runs deeper underneath your ambition?",
          optA: "Giving everything and still ending up ordinary.",
          optB: "Reaching the top and realizing nobody truly knows you.",
          decodeA: "Fear of Mediocrity fuels relentless drive, yet quietly blocks you from enjoying any milestone for more than 48 hours.",
          decodeB: "The Isolation Paradox: you occasionally self-throttle so growth never leaves your inner circle behind.",
          trait: "Core Driver"
        }
      },
      {
        id: "sh3",
        level: 1,
        rarityA: 29,
        vi: {
          q: "Nếu một người bạn rất quý bỗng vượt xa bạn về thu nhập và danh tiếng, cảm xúc thật đầu tiên là:",
          optA: "Mừng thật lòng, nhưng trong lòng nhói nhẹ tự hỏi mình chậm ở đâu.",
          optB: "Tự động phân tích xem họ gặp thời hay có lợi thế gì mình chưa có.",
          decodeA: "Ghen tỵ sạch (Benchmark Envy): não bạn dùng thành công của người khác làm gương soi tiến độ thay vì công cụ hạ thấp họ.",
          decodeB: "Cơ chế bảo vệ bản ngã (Ego Cushion): việc tìm yếu tố ngoại cảnh giúp dịu áp lực ngay lúc đó, nhưng dễ làm chậm bài học thật.",
          trait: "Bản ngã so sánh"
        },
        en: {
          q: "If a close friend suddenly out-earns and outshines you overnight, your unfiltered first reaction is:",
          optA: "Genuinely happy, paired with a sharp sting asking where I fell behind.",
          optB: "Mentally scanning what luck or unfair edge helped them get there.",
          decodeA: "Benchmark Envy: your mind turns someone else's leap into a mirror for your own ceiling rather than resentment.",
          decodeB: "Ego Cushioning: attributing speed to external breaks protects pride briefly, but delays extracting their real playbook.",
          trait: "Ego Mirror"
        }
      },
      {
        id: "sh4",
        level: 1,
        rarityA: 37,
        vi: {
          q: "Bạn hay trì hoãn nhất ở loại công việc nào?",
          optA: "Việc quan trọng nhất quyết định tương lai — vì sợ làm chưa hoàn hảo.",
          optB: "Việc nhỏ lặp đi lặp lại — vì thấy tốn chất xám và nhàm chán.",
          decodeA: "Trì hoãn vì cầu toàn (Perfectionist Freeze): bạn không lười; bạn đang tránh cảm giác đối diện với khoảng cách giữa chuẩn trong đầu và bản nháp đầu tiên.",
          decodeB: "Trì hoãn vì thiếu kích thích (Dopamine Drift): não bạn chỉ bật hết công suất khi gặp thử thách mới hoặc sát giờ chót.",
          trait: "Nút thắt trì hoãn"
        },
        en: {
          q: "Which task do you procrastinate on the hardest?",
          optA: "The single career-defining task — because it has to be flawless.",
          optB: "Routine admin work — because it feels beneath your real capacity.",
          decodeA: "Perfectionist Freeze: you are not lazy; you are avoiding the gap between your sky-high taste and a messy first draft.",
          decodeB: "Dopamine Drift: your nervous system only locks in under novelty or last-minute urgency.",
          trait: "Friction Trigger"
        }
      },
      {
        id: "sh5",
        level: 2,
        rarityA: 26,
        vi: {
          q: "Phiên bản bạn GHÉT NHẤT ở người khác thường phản chiếu điều gì trong chính bạn?",
          optA: "Một phần tính cách tôi từng bị phạt hoặc ép phải giấu đi từ nhỏ.",
          optB: "Thứ tôi đang phải gồng rất mệt để kiểm soát mỗi ngày.",
          decodeA: "Hiệu ứng Chiếu bóng Jung (Jungian Projection): thứ ta ghét cay ghét đắng ở người ngoài thường là quyền tự do ta từng tự cấm bản thân.",
          decodeB: "Áp lực tự kiểm soát (Over-Control Friction): khi thấy ai đó sống cẩu thả hoặc ích kỷ thoải mái, phần kỷ luật bên trong bạn nổi giận thay cho sự kìm nén của chính mình.",
          trait: "Bóng tối nội tâm"
        },
        en: {
          q: "The trait you dislike most in other people usually reflects what inside you?",
          optA: "A trait I was punished for showing and forced to hide early on.",
          optB: "An impulse I spend huge daily energy keeping under tight control.",
          decodeA: "Jungian Shadow Projection: intense irritation at someone's boldness often points to permission you denied yourself.",
          decodeB: "Over-Control Friction: watching others stay careless triggers the exhausted disciplinarian inside you.",
          trait: "Shadow Mirror"
        }
      },
      {
        id: "sh6",
        level: 2,
        rarityA: 32,
        vi: {
          q: "Khi mọi thứ trong đời đang êm đẹp bất thường, trong đầu bạn có giọng nói nào vang lên?",
          optA: "'Sắp có biến gì đó rồi' — bắt đầu quét rủi ro phòng trước.",
          optB: "'Mình đang đứng yên quá lâu' — muốn tự tạo thử thách mới.",
          decodeA: "Cảnh giác mãn tính (Hyper-Vigilance): hệ thần kinh quen sống trong áp lực đến mức sự bình yên bị hiểu nhầm là khoảng lặng trước bão.",
          decodeB: "Nghiện tăng trưởng (Restless Edge): bạn dùng áp lực như nhiên liệu chứng minh giá trị bản thân thay vì cho phép mình tận hưởng.",
          trait: "Ngưỡng bình yên"
        },
        en: {
          q: "When life gets unusually peaceful, what voice quietly whispers in your head?",
          optA: "'Something is about to go wrong' — scanning for hidden risks.",
          optB: "'I am getting too comfortable' — itching to start a new storm.",
          decodeA: "Hyper-Vigilance: a nervous system raised on pressure often misreads calm as an unguarded moment before impact.",
          decodeB: "Restless Edge: you confuse tension with momentum, creating fresh friction whenever life feels too quiet.",
          trait: "Peace Threshold"
        }
      },
      {
        id: "sh7",
        level: 2,
        rarityA: 45,
        vi: {
          q: "Bạn thường nói 'Không sao đâu' khi thực chất bên trong đang muốn nói điều gì nhất?",
          optA: "'Tôi mệt vì luôn phải là người hiểu chuyện trước.'",
          optB: "'Giá như bạn tự nhận ra mà tôi không cần phải giải thích.'",
          decodeA: "Bẫy người trưởng thành sớm: bạn ôm vai trò bình tĩnh quá giỏi nên mọi người quên mất bạn cũng cần được dựa vào.",
          decodeB: "Kỳ vọng đọc tâm (Unspoken Test): bạn coi việc đối phương tự hiểu là thước đo tình cảm — điều dễ tạo hụt hẫng lặp lại.",
          trait: "Lời chưa nói"
        },
        en: {
          q: "When you say 'It's fine,' what is the real sentence stuck behind your teeth?",
          optA: "'I am exhausted from always being the reasonable one first.'",
          optB: "'I wish you noticed without me having to spell it out.'",
          decodeA: "The Composed Trap: because you stay steady so effortlessly, people forget you need rescue too.",
          decodeB: "Mind-Reading Test: treating unprompted intuition as proof of care quietly breeds silent resentment.",
          trait: "Unspoken Need"
        }
      },
      {
        id: "sh8",
        level: 2,
        rarityA: 38,
        vi: {
          q: "Điều gì làm bạn mất tôn trọng bản thân nhanh hơn?",
          optA: "Hạ tiêu chuẩn sống hoặc cảm xúc chỉ để giữ một người ở lại.",
          optB: "Nói rất rõ kế hoạch nhưng lại bỏ dở giữa chừng khi thấy khó.",
          decodeA: "Lõi giá trị Chủ quyền: sự tự trọng của bạn gắn chặt với ranh giới cá nhân — hễ tự bán rẻ ranh giới là năng lượng tụt ngay.",
          decodeB: "Lõi giá trị Cam kết: lời hứa với chính mình là cột trụ tinh thần lớn nhất; thất hứa với bản thân đau hơn bị người ngoài từ chối.",
          trait: "Cột trụ tự trọng"
        },
        en: {
          q: "Which breaks your self-respect faster?",
          optA: "Lowering my standards just to keep someone from leaving.",
          optB: "Announcing a bold goal and quitting halfway when friction hits.",
          decodeA: "Sovereignty Core: your self-worth runs on boundary integrity — compromising it drains energy immediately.",
          decodeB: "Word-Integrity Core: breaking a private promise to yourself hurts far more than external rejection.",
          trait: "Integrity Axis"
        }
      },
      {
        id: "sh9",
        level: 3,
        proTease: true,
        rarityA: 24,
        vi: {
          q: "Thứ bạn đang cố chứng minh cho gia đình hoặc quá khứ — ngay cả khi giờ chẳng ai còn đòi hỏi nữa — là gì?",
          optA: "Rằng tôi đủ mạnh để không bao giờ phải phụ thuộc hay nhờ vả ai.",
          optB: "Rằng lựa chọn khác biệt của tôi là đúng và xứng đáng được công nhận.",
          decodeA: "Lời thề độc lập tuyệt đối (Hyper-Independence Vow): lớp giáp này từng bảo vệ bạn rất tốt, nhưng giờ chính nó đang chặn những cộng sự và tình yêu xứng đáng bước vào.",
          decodeB: "Động cơ chứng minh ngầm: bạn vẫn đang chạy cho một khán đài vô hình. Khi thôi cần cái gật đầu từ quá khứ, tốc độ sáng tạo của bạn sẽ tăng gấp đôi.",
          trait: "Lời thề quá khứ"
        },
        en: {
          q: "What are you still secretly proving to your past — even though nobody is keeping score anymore?",
          optA: "That I am strong enough to never need saving or depend on anyone.",
          optB: "That my unconventional path was right all along.",
          decodeA: "Hyper-Independence Vow: the armor that protected you years ago is now the exact wall blocking high-trust love and leverage.",
          decodeB: "Invisible Audience Loop: once you stop performing for an old scoreboard, your genuine creative velocity doubles.",
          trait: "Hidden Vow"
        }
      },
      {
        id: "sh10",
        level: 3,
        proTease: true,
        rarityA: 31,
        vi: {
          q: "Nếu phải bỏ đi 1 chiếc mặt nạ xã hội bạn đeo giỏi nhất, bạn sẽ thấy trống trải ở đâu?",
          optA: "Mặt nạ 'Tôi luôn kiểm soát được mọi tình huống'.",
          optB: "Mặt nạ 'Tôi vui vẻ, dễ chịu và không làm phiền ai'.",
          decodeA: "Nỗi sợ mất kiểm soát: bạn nhầm lẫn giữa việc được tin tưởng và việc phải bất khả chiến bại. Thực tế, khoảnh khắc bạn thừa nhận 1 giới hạn thật lại khiến người giỏi nể bạn nhất.",
          decodeB: "Mặt nạ Hoà khí: bạn mua sự dễ chịu ngắn hạn bằng sự cạn kiệt dài hạn. Một câu từ chối thẳng sẽ lọc sạch 70% mối quan hệ hút pin.",
          trait: "Mặt nạ xã hội"
        },
        en: {
          q: "If you dropped the social mask you wear best, what raw truth would be left exposed?",
          optA: "The mask of 'I always have everything under total control.'",
          optB: "The mask of 'I am easygoing and never a burden.'",
          decodeA: "Control Armor: you equate reliability with invincibility — yet admitting one honest edge makes high-caliber people trust you more.",
          decodeB: "Harmony Mask: trading short-term pleasantness for long-term burnout. One crisp 'no' filters out 70% of energy leaks.",
          trait: "Social Mask"
        }
      },
      {
        id: "sh11",
        level: 3,
        proTease: true,
        rarityA: 28,
        vi: {
          q: "Kiểu sai lầm nào bạn biết rõ là bẫy nhưng vẫn lặp lại ít nhất 2 lần trong 3 năm qua?",
          optA: "Ở lại một mối quan hệ hoặc công việc quá lâu chỉ vì tiếc công đã bỏ ra.",
          optB: "Cắt đứt quá nhanh ngay khi cảm thấy dấu hiệu không an toàn đầu tiên.",
          decodeA: "Bẫy chi phí chìm cảm xúc (Emotional Sunk Cost): lòng trung thành của bạn rất đẹp, nhưng đôi khi biến thành cái cớ để không phải bắt đầu lại.",
          decodeB: "Phản xạ cắt cầu phủ đầu (Preemptive Exit): bạn rời đi trước để không bao giờ ở thế bị bỏ lại — vô tình đóng sập luôn những kết nối chỉ cần 1 cuộc nói chuyện thẳng.",
          trait: "Vòng lặp 3 năm"
        },
        en: {
          q: "Which pattern do you recognize as a trap yet still repeated at least twice in 3 years?",
          optA: "Staying too long in a role or relationship out of loyalty to past investment.",
          optB: "Cutting ties too fast at the first hint of vulnerability or friction.",
          decodeA: "Emotional Sunk Cost: your loyalty is rare, yet occasionally disguises fear of starting clean.",
          decodeB: "Preemptive Exit: leaving first guarantees you never feel abandoned — while closing doors that only needed one honest talk.",
          trait: "3-Year Loop"
        }
      },
      {
        id: "sh12",
        level: 3,
        proTease: true,
        rarityA: 35,
        vi: {
          q: "Nếu ngày mai không ai biết bạn làm gì hay thành công cỡ nào, bạn vẫn muốn dành trọn 5 năm tới cho điều gì?",
          optA: "Xây một sản phẩm / tác phẩm chạm tới hàng triệu người dùng thật.",
          optB: "Sống tự do địa lý, làm chủ thời gian và ở cạnh đúng 5 người quan trọng nhất.",
          decodeA: "Bản chất Kiến tạo (Legacy Builder): khao khát thật của bạn nằm ở dấu ấn hệ thống — tiền chỉ là phiếu điểm phụ.",
          decodeB: "Bản chất Chủ quyền (Sovereign Living): bạn không cần sân khấu lớn; bạn cần tự do tuyệt đối khỏi lịch trình do người khác vẽ.",
          trait: "Khát vọng trần"
        },
        en: {
          q: "If nobody could ever applaud or know your status, what would you still spend 5 years building?",
          optA: "A lasting product or creation used by millions in real life.",
          optB: "Total autonomy over my calendar beside the 5 people who matter most.",
          decodeA: "Legacy Builder DNA: you crave real-world architectural impact; applause is purely secondary.",
          decodeB: "Sovereign Living DNA: you don't want a bigger spotlight — you want zero chains on your time.",
          trait: "Unfiltered Goal"
        }
      }
    ]
  },
  {
    id: "love",
    tone: "amber",
    art: "./art/deck-love.webp",
    vi: {
      name: "Tình Yêu & Lực Hút",
      tag: "Love & Attachment · 12 thẻ",
      sub: "Giải mã kiểu gắn bó, tín hiệu hút nhau vô thức và lý do các mối quan hệ rẽ hướng."
    },
    en: {
      name: "Love & Magnetic Pull",
      tag: "Attachment · 12 cards",
      sub: "Decode your attachment style, subconscious chemistry triggers, and hidden friction loops."
    },
    cards: [
      {
        id: "lv1",
        level: 1,
        rarityA: 42,
        vi: {
          q: "Trong tình yêu, điều nào làm bạn 'đổ' nhanh hơn ngay cả khi lý trí bảo nên chậm lại?",
          optA: "Một người cực kỳ sắc sảo, điềm tĩnh và đọc trúng suy nghĩ chưa nói của tôi.",
          optB: "Một người ấm áp, chân thành rõ ràng khiến tôi không phải đoán già đoán non.",
          decodeA: "Lực hút Trí tuệ – Bắt sóng (Cognitive Chemistry): bạn nghiện cảm giác được 'nhìn xuyên qua lớp vỏ'. Rủi ro: dễ nhầm sự bí ẩn với sự phù hợp dài hạn.",
          decodeB: "Lực hút An toàn (Emotional Clarity): hệ thần kinh bạn chọn sự nhất quán làm tiêu chuẩn cao nhất của sự quyến rũ.",
          trait: "Công tắc lực hút"
        },
        en: {
          q: "What makes you fall faster — even when logic tells you to slow down?",
          optA: "Someone razor-sharp who reads what I didn't say out loud.",
          optB: "Someone warm and unmistakably consistent so I never have to guess.",
          decodeA: "Cognitive Chemistry: you crave feeling decoded. Watch out for mistaking mystery for long-term compatibility.",
          decodeB: "Clarity Magnetism: your nervous system reads emotional steadiness as the highest form of attraction.",
          trait: "Attraction Switch"
        }
      },
      {
        id: "lv2",
        level: 1,
        rarityA: 36,
        vi: {
          q: "Khi bắt đầu thích một người rất nhiều, hành vi thật của bạn biến đổi thế nào?",
          optA: "Tự nhiên trở nên lạnh hơn hoặc kiểm soát từng tin nhắn để khỏi lộ điểm yếu.",
          optB: "Dành ưu tiên gần như tuyệt đối và muốn biết rõ vị trí của mình ngay.",
          decodeA: "Gắn bó Né tránh nhẹ (Cool Guard): càng quan tâm bạn càng tỏ ra bình thản — dễ khiến đối phương hiểu nhầm bạn không có tình cảm.",
          decodeB: "Gắn bó Nhiệt thành (All-In Signal): bạn yêu rõ ràng và nhanh, nhưng dễ hụt hơi nếu nhịp phản hồi của người kia chậm hơn bạn 1 tông.",
          trait: "Phản xạ khi rung động"
        },
        en: {
          q: "When you start falling hard for someone, how does your behavior actually shift?",
          optA: "I turn slightly cooler and edit my texts so I don't look exposed.",
          optB: "I prioritize them fast and want clarity on where we stand.",
          decodeA: "Cool Guard Reflex: the deeper you care, the calmer you act — often tricking great partners into thinking you're uninterested.",
          decodeB: "All-In Signal: you love transparently, yet feel immediate turbulence when someone replies at half your tempo.",
          trait: "Crush Reflex"
        }
      },
      {
        id: "lv3",
        level: 1,
        rarityA: 48,
        vi: {
          q: "Ngôn ngữ yêu thương nào khiến bạn cảm nhận rõ nhất rằng mình được trân trọng?",
          optA: "Hành động chủ động gánh bớt việc hoặc nhớ đúng chi tiết nhỏ tôi từng nhắc.",
          optB: "Cuộc trò chuyện sâu lúc nửa đêm không điện thoại, lắng nghe trọn vẹn.",
          decodeA: "Ngôn ngữ Hành động & Tinh tế: lời hứa đẹp không ăn thua với bạn; bạn đo tình yêu bằng sự chú tâm cụ thể trong đời thực.",
          decodeB: "Ngôn ngữ Hiện diện Sâu: sự hiện diện trọn vẹn không xao nhãng là tài sản hiếm nhất chạm thẳng vào trái tim bạn.",
          trait: "Ngôn ngữ tình cảm"
        },
        en: {
          q: "Which gesture convinces you most deeply that someone truly loves you?",
          optA: "Proactively lightening my load or remembering one tiny detail I mentioned weeks ago.",
          optB: "An undivided late-night conversation with zero phones and complete presence.",
          decodeA: "Precision Care: big speeches fade fast for you; thoughtful micro-actions prove real devotion.",
          decodeB: "Deep Presence: undivided mental attention is your rarest emotional currency.",
          trait: "Love Currency"
        }
      },
      {
        id: "lv4",
        level: 1,
        rarityA: 33,
        vi: {
          q: "Điều gì làm tình cảm trong bạn nguội nhanh nhất dù người kia vẫn rất tốt?",
          optA: "Thiếu định hướng sống, hay than vãn nhưng không chịu thay đổi.",
          optB: "Thiếu tinh tế cảm xúc, vô tâm trước những lúc tôi cần sự dịu dàng.",
          decodeA: "Sức hút tôn trọng (Respect-First Love): với bạn, sự nể trọng là nền móng của tình yêu — mất sự nể trọng là lửa tắt ngay.",
          decodeB: "Sức hút cộng hưởng (Resonance-First Love): bạn cần một người đồng hành cảm xúc, không phải một bản hợp đồng sống chung.",
          trait: "Điểm tắt cảm xúc"
        },
        en: {
          q: "What cools your romantic feelings fastest — even if the person is genuinely kind?",
          optA: "Zero ambition or complaining repeatedly without taking action.",
          optB: "Emotional tone-deafness during moments when I needed warmth.",
          decodeA: "Respect-First Attraction: admiration powers your romance; once respect erodes, desire vanishes.",
          decodeB: "Resonance-First Attraction: emotional attunement is non-negotiable for lasting intimacy.",
          trait: "Cooling Trigger"
        }
      },
      {
        id: "lv5",
        level: 2,
        rarityA: 30,
        vi: {
          q: "Trong một trận cãi nhau lớn, bạn thường cần điều gì trước để chịu làm hoà?",
          optA: "Không gian yên tĩnh 30 phút để đầu óc nguội lại rồi nói rõ giải pháp.",
          optB: "Một cái ôm hoặc câu xác nhận 'Mình vẫn đứng cùng phe với bạn' trước khi phân tích đúng sai.",
          decodeA: "Cơ chế Hạ nhiệt Logic: ép bạn nói chuyện ngay lúc cảm xúc đang nóng chỉ làm bạn khoá chặt cửa lòng hơn.",
          decodeB: "Cơ chế Neo An Toàn: sự im lặng kéo dài làm bạn tổn thương gấp đôi câu nói nóng giận; chỉ cần 1 tín hiệu kết nối là cơn bão tan ngay.",
          trait: "Nút gỡ xung đột"
        },
        en: {
          q: "During a heated argument, what do you actually need first in order to repair?",
          optA: "30 quiet minutes to cool down so we can solve it without saying ugly things.",
          optB: "One reassuring touch or 'we're still on the same team' before dissecting facts.",
          decodeA: "Cooldown Processor: forcing immediate resolution while flooded shuts your emotional doors tighter.",
          decodeB: "Anchor-First Repair: prolonged cold silence wounds you twice as hard as blunt words.",
          trait: "Repair Key"
        }
      },
      {
        id: "lv6",
        level: 2,
        rarityA: 27,
        vi: {
          q: "Bạn từng rơi vào kiểu mối quan hệ nào nhiều hơn?",
          optA: "Tôi cho đi và gánh vác quá nhiều cho tới lúc kiệt sức rồi rời đi dứt khoát.",
          optB: "Tôi giữ 20% khoảng cách an toàn nên người kia luôn thấy mình chưa chạm tới hết.",
          decodeA: "Chu kỳ Người gánh đội (Over-Giver Burnout): bạn nhẫn nại rất lâu nhưng một khi đã hết giới hạn thì đóng cửa không quay đầu.",
          decodeB: "Bức tường 80% (Glass Wall Intimacy): bạn tử tế và gần gũi đến 80%, nhưng 20% lõi yếu đuối nhất vẫn khoá kín.",
          trait: "Khuôn mẫu yêu"
        },
        en: {
          q: "Which relationship pattern have you lived through more often?",
          optA: "Over-giving quietly until total burnout, then walking away cold overnight.",
          optB: "Keeping a safe 20% emotional reserve so partners feel they never fully reach me.",
          decodeA: "Over-Giver Snap: your patience looks endless — until one invisible threshold breaks permanently.",
          decodeB: "The 80% Glass Wall: warm and generous up to 80%, while guarding the final 20% behind bolted glass.",
          trait: "Relationship Loop"
        }
      },
      {
        id: "lv7",
        level: 2,
        rarityA: 39,
        vi: {
          q: "Giữa một người yêu bạn 100% nhưng hơi nhạt nhòa và một người cuốn hút mãnh liệt nhưng thất thường, thực tế trước đây bạn hay nghiêng về ai?",
          optA: "Người cuốn hút khó đoán — vì sự bình yên từng làm tôi thấy thiếu lửa.",
          optB: "Người vững vàng rõ ràng — vì tôi đã quá mệt với tàu lượn cảm xúc.",
          decodeA: "Bẫy Hoá học Lo âu (Dopamine Spike): não bộ dễ nhầm sự bất an của cảm xúc lên xuống thành 'tình yêu định mệnh'.",
          decodeB: "Giai đoạn Trưởng thành Gắn bó: bạn đã phân biệt rạch ròi giữa kịch tính ngắn hạn và sự quyến rũ bền vững.",
          trait: "Lựa chọn thực tế"
        },
        en: {
          q: "Honestly looking at your past: did you lean toward steady warmth or magnetic unpredictability?",
          optA: "Magnetic unpredictability — steady peace once felt a little too quiet.",
          optB: "Steady clarity — emotional rollercoasters drain my focus immediately.",
          decodeA: "Intermittent Chemistry Trap: nervous-system spikes often masquerade as 'soulmate intensity'.",
          decodeB: "Secure Calibration: you know the difference between nervous chaos and real depth.",
          trait: "Chemistry Bias"
        }
      },
      {
        id: "lv8",
        level: 2,
        rarityA: 44,
        vi: {
          q: "Nếu người yêu có 1 khuyết điểm nhỏ nhưng bạn cực ghét, bạn sẽ:",
          optA: "Góp ý thẳng nhưng nhẹ nhàng ngay tuần đầu để không tích tụ.",
          optB: "Quan sát thêm vài tuần xem đó là thói quen cố hữu hay chỉ nhất thời.",
          decodeA: "Kiểu Thẳng thắn Sớm: ngăn chặn 80% khủng hoảng tháng thứ 6 nhờ làm rõ kỳ vọng ngay từ đầu.",
          decodeB: "Kiểu Quan sát Kín: bạn thu thập dữ liệu rất kỹ trước khi phán xét — nhưng nhớ đừng để đối phương nhận án bất ngờ khi họ chưa từng được góp ý.",
          trait: "Xử lý bất đồng"
        },
        en: {
          q: "If a new partner has one small habit that genuinely bothers you, you:",
          optA: "Bring it up warmly in week one before silent irritation builds.",
          optB: "Observe quietly for weeks to see if it's a pattern or a fluke.",
          decodeA: "Early Honesty prevents 80% of month-six blowups by calibrating norms early.",
          decodeB: "Silent Observer: thoughtful and fair, just be careful not to deliver a surprise verdict before giving them a real chance.",
          trait: "Feedback Style"
        }
      },
      {
        id: "lv9",
        level: 3,
        proTease: true,
        rarityA: 25,
        vi: {
          q: "Điều khó khăn nhất khi yêu một người giống hệt tính cách của bạn là gì?",
          optA: "Cả hai đều quá kiêu hãnh và cứng đầu, không ai chịu xuống nước trước.",
          optB: "Cả hai đều quá nhạy cảm, dễ tự suy diễn im lặng của nhau thành sự xa cách.",
          decodeA: "Xung đột Hai Vương miện: cần 1 quy ước rõ ai dẫn nhịp khi tranh cãi và 1 mật mã 'hạ vũ khí' chung.",
          decodeB: "Cộng hưởng Suy diễn: cần quy tắc xác minh thẳng bằng 1 câu hỏi đơn giản thay vì tự viết kịch bản trong đầu.",
          trait: "Gương phản chiếu"
        },
        en: {
          q: "What would be the hardest part of dating an exact clone of yourself?",
          optA: "Both of us are too proud to soften first after a clash.",
          optB: "Both of us over-read quiet pauses as fading love.",
          decodeA: "Two Crowns Friction: requires a shared ceasefire phrase so pride never outlives the love.",
          decodeB: "Mirror Overthinking: requires a 1-sentence reality-check habit instead of silent assumptions.",
          trait: "Mirror Blindspot"
        }
      },
      {
        id: "lv10",
        level: 3,
        proTease: true,
        rarityA: 31,
        vi: {
          q: "Trong tình yêu dài hạn, ranh giới nào bạn tuyệt đối KHÔNG BAO GIỜ thoả hiệp?",
          optA: "Sự tôn trọng không gian riêng tư và sự nghiệp độc lập của mỗi người.",
          optB: "Sự minh bạch tuyệt đối — thà nói thật mất lòng còn hơn giấu giếm.",
          decodeA: "Tình yêu Song hành: bạn cần 2 cá thể tự đứng vững rồi mới chọn đi cùng nhau, không phải 2 nửa bám víu.",
          decodeB: "Tình yêu Minh bạch: lòng tin của bạn chỉ xây bằng sự thật — một lời nói dối nhỏ phá sạch 100 hành động đẹp.",
          trait: "Ranh giới lõi"
        },
        en: {
          q: "In a lifelong partnership, which boundary is 100% non-negotiable for you?",
          optA: "Protecting personal space and independent ambition for both of us.",
          optB: "Radical honesty — even painful truth beats polite hiding.",
          decodeA: "Parallel Sovereign Love: two whole orbits choosing to travel together, never codependent.",
          decodeB: "Glass-Clear Trust: one hidden lie erases a hundred grand gestures.",
          trait: "Core Boundary"
        }
      },
      {
        id: "lv11",
        level: 3,
        proTease: true,
        rarityA: 37,
        vi: {
          q: "Bạn thực sự đang tìm một người yêu để làm gì ở giai đoạn hiện tại?",
          optA: "Một đồng đội cùng nâng tầm cuộc sống, tư duy và tài chính.",
          optB: "Một chốn về bình yên nơi tôi có thể tháo hết giáp chiến đấu ngoài kia.",
          decodeA: "Cặp đôi Kiến tạo (Power Duo): hãy lọc đối tác theo năng lực cùng giải quyết vấn đề và tốc độ trưởng thành.",
          decodeB: "Cặp đôi Trú ẩn (Sanctuary Bond): hãy lọc đối tác theo sự ấm áp ổn định và khả năng giữ bình tĩnh khi bạn yếu lòng.",
          trait: "Bản chất đồng hành"
        },
        en: {
          q: "At this exact chapter of your life, what role do you truly crave in a partner?",
          optA: "A sharp co-pilot who sharpens my thinking, ambition, and life craft.",
          optB: "A quiet sanctuary where I can drop all the armor I wear outside.",
          decodeA: "Power Duo Chapter: filter for shared growth speed and high-stakes teamwork.",
          decodeB: "Sanctuary Chapter: filter for nervous-system calm and emotional generosity.",
          trait: "Partner Chapter"
        }
      },
      {
        id: "lv12",
        level: 3,
        proTease: true,
        rarityA: 29,
        vi: {
          q: "Một câu hỏi bạn chưa bao giờ dám hỏi thẳng người cũ — nhưng vẫn tò mò câu trả lời thật:",
          optA: "'Lúc ở bên mình, khoảnh khắc nào khiến bạn thấy khó yêu mình nhất?'",
          optB: "'Có phải thực ra cả hai đã dừng cố gắng từ rất lâu trước ngày chia tay?'",
          decodeA: "Sự dũng cảm nhìn điểm mù: câu hỏi này chứng tỏ bạn đã đủ bản lĩnh biến vết xước cũ thành năng lực yêu sâu hơn ở chương tới.",
          decodeB: "Nhận thức về sự trượt dài: lần tới bạn sẽ phát hiện sớm sự im lặng rạn nứt ngay tháng đầu thay vì đợi đến phút cuối.",
          trait: "Bài học tình cũ"
        },
        en: {
          q: "One honest question you never asked an ex — yet still wonder the real answer to:",
          optA: "'Which part of loving me felt hardest for you?'",
          optB: "'Did we both quietly stop trying months before the actual ending?'",
          decodeA: "Blindspot Courage: wanting the unfiltered mirror shows you're ready for a far healthier next chapter.",
          decodeB: "Drift Awareness: next time you'll spot emotional quiet-quitting early instead of waiting for silence to harden.",
          trait: "Unfinished Lesson"
        }
      }
    ]
  },
  {
    id: "money",
    tone: "emerald",
    art: "./art/deck-money.webp",
    vi: {
      name: "Tiền Bạc & Thịnh Vượng",
      tag: "Money Mindset · 12 thẻ",
      sub: "Phản xạ vô thức với tiền, trần thu nhập tâm lý và bẫy chi tiêu cảm xúc."
    },
    en: {
      name: "Money & Wealth Reflex",
      tag: "Wealth Psychology · 12 cards",
      sub: "Uncover hidden scarcity loops, invisible income ceilings, and emotional spending traps."
    },
    cards: [
      {
        id: "mn1",
        level: 1,
        rarityA: 35,
        vi: {
          q: "Khi tài khoản vừa về một khoản lớn, cảm xúc chiếm sóng mạnh nhất là:",
          optA: "Cảm giác an toàn — muốn chia ngay vào quỹ dự phòng và đầu tư.",
          optB: "Cảm giác tự do — muốn nâng cấp ngay chất lượng sống hoặc công cụ làm việc.",
          decodeA: "Tâm lý Pháo đài (Fortress Builder): bạn bảo vệ vốn cực tốt, nhưng đôi khi giữ tiền mặt quá chặt khiến cơ hội nhân tài sản trôi qua.",
          decodeB: "Tâm lý Đòn bẩy (Velocity Spender): bạn biết dùng tiền mua thời gian và năng lượng, chỉ cần khoá trần tự động 30% trước khi chi.",
          trait: "Phản xạ dòng tiền"
        },
        en: {
          q: "The moment a large payout hits your bank account, which feeling dominates?",
          optA: "Relief and safety — immediately moving it into reserves and assets.",
          optB: "Expansion and freedom — upgrading my tools, time, or lifestyle.",
          decodeA: "Fortress Builder: elite downside protection, just watch out for sitting in cash past high-asymmetry windows.",
          decodeB: "Velocity Spender: strong instinct for buying time and energy — automate a 30% vault sweep before spending.",
          trait: "Cashflow Instinct"
        }
      },
      {
        id: "mn2",
        level: 1,
        rarityA: 28,
        vi: {
          q: "Bạn thường bị 'rò rỉ tiền' âm thầm nhiều nhất vào lúc nào?",
          optA: "Sau một tuần làm việc kiệt sức — mua tự thưởng để bù cảm xúc.",
          optB: "Sĩ diện hoặc ngại từ chối trong các buổi gặp xã giao / giúp người thân.",
          decodeA: "Chi tiêu bù kiệt sức (Fatigue Tax): cách tiết kiệm hiệu quả nhất cho bạn không phải cắt cà phê, mà là cắt nguồn gây stress trong tuần.",
          decodeB: "Thuế hoà khí (Social Tax): lòng hào phóng rất đẹp, nhưng hãy lập sẵn ngân sách 'tặng & mời' cố định mỗi tháng để không tự rút ruột mình.",
          trait: "Lỗ rò tài chính"
        },
        en: {
          q: "When does money quietly leak out of your account fastest?",
          optA: "After an exhausting week — reward spending to decompress.",
          optB: "Being overly generous or hating to look stingy in social settings.",
          decodeA: "Fatigue Tax: your highest-ROI financial hack isn't skipping coffee — it's fixing weekly burnout triggers.",
          decodeB: "Social Generosity Tax: pre-assign a monthly generosity budget so warmth never undercuts security.",
          trait: "Leak Pattern"
        }
      },
      {
        id: "mn3",
        level: 1,
        rarityA: 43,
        vi: {
          q: "Nếu phải tăng thu nhập gấp 3 trong 18 tháng, bạn tin con đường nào hợp ADN của mình nhất?",
          optA: "Xây một sản phẩm số / hệ thống tự bán được cho số đông (đòn bẩy sản phẩm).",
          optB: "Trở thành top 1% chuyên môn sâu và bán giá cao cho đúng vài khách hàng lớn.",
          decodeA: "ADN Đòn bẩy Quy mô (Scale Builder): chấp nhận 6 tháng đầu ít tiền để xây cỗ máy lặp lại không phụ thuộc giờ công.",
          decodeB: "ADN Chuyên gia Giá cao (High-Ticket Craft): dòng tiền nhanh, biên lợi nhuận cực cao, nhưng phải biết đóng gói uy tín cá nhân.",
          trait: "Đòn bẩy thu nhập"
        },
        en: {
          q: "To 3x your income in 18 months, which lever matches your true wiring?",
          optA: "Building a digital product or repeatable system that scales without my hours.",
          optB: "Becoming top-1% in a high-ticket craft for a few elite clients.",
          decodeA: "Scale Builder DNA: tolerates quiet build months to unlock non-linear leverage.",
          decodeB: "High-Ticket Craft DNA: fast cashflow and high margins — your bottleneck is visible authority.",
          trait: "Wealth Lever"
        }
      },
      {
        id: "mn4",
        level: 1,
        rarityA: 31,
        vi: {
          q: "Khi báo giá công sức của mình cho khách hàng hoặc đàm phán lương, bạn hay rơi vào cảm giác nào?",
          optA: "Hơi ngại nếu đẩy giá cao, sợ người ta thấy mình quá đắt rồi bỏ đi.",
          optB: "Tự tin chốt giá đúng giá trị tạo ra — không hợp ngân sách thì vui vẻ đi tiếp.",
          decodeA: "Trần tự định giá thấp (Underpricing Reflex): bạn đang định giá bằng số giờ mình làm thay vì giá trị bài toán bạn giải cho khách.",
          decodeB: "Tư duy Định giá Giá trị (Value Anchor): bản lĩnh hiếm giúp bạn giữ biên lợi nhuận khỏe và hút đúng khách tôn trọng chất xám.",
          trait: "Bản lĩnh báo giá"
        },
        en: {
          q: "When quoting your price or negotiating pay, what quietly happens inside?",
          optA: "A slight flinch that asking too high might push them away.",
          optB: "Calm certainty in my value — if budgets don't fit, I walk away cleanly.",
          decodeA: "Underpricing Reflex: you're pricing your hours instead of the business outcome you unlock.",
          decodeB: "Value Anchor Mindset: rare pricing poise that attracts high-respect clients automatically.",
          trait: "Pricing Nerve"
        }
      },
      {
        id: "mn5",
        level: 2,
        rarityA: 26,
        vi: {
          q: "Cơ hội rủi ro cao: bỏ 30% tiền tiết kiệm vào dự án riêng có 40% cơ hội thắng lớn gấp 10, bạn:",
          optA: "Chia nhỏ ra thử trước 5% để kiểm chứng thị trường rồi mới rót tiếp.",
          optB: "Tất tay quyết liệt nếu phân tích thấy cửa thắng thật — chơi nhỏ khó bứt.",
          decodeA: "Nhà chiến lược Bất đối xứng (Asymmetric Bet): giữ sống sót là số 1, nhưng một khi có dữ liệu chứng minh thì đạp ga rất mạnh.",
          decodeB: "Người đặt cược Táo bạo (High-Conviction Risk): tạo ra cú nhảy đột phá nhanh, nhưng cần 1 người bạn đồng hành giữ van an toàn.",
          trait: "Khẩu vị rủi ro"
        },
        en: {
          q: "A venture offers 10x upside at 40% odds if you commit 30% of your savings. You:",
          optA: "Test with 5% first to gather real proof before scaling capital.",
          optB: "Commit boldly if conviction holds — tiny bets rarely change life trajectories.",
          decodeA: "Asymmetric Strategist: protects survival first, then scales ruthlessly once signal is real.",
          decodeB: "High-Conviction Gambler: built for step-function leaps — pair yourself with a steady downside guardian.",
          trait: "Risk Appetite"
        }
      },
      {
        id: "mn6",
        level: 2,
        rarityA: 40,
        vi: {
          q: "Tiền bạc với bạn mang ý nghĩa sâu xa nhất là biểu tượng của điều gì?",
          optA: "Quyền nói 'KHÔNG' với mọi công việc và con người mình không tôn trọng.",
          optB: "Khả năng bảo vệ gia đình và tạo trải nghiệm sống xứng tầm.",
          decodeA: "Tự do Chủ quyền: mục tiêu tài chính của bạn là số năm tự do (runway), không phải đồ hiệu phô trương.",
          decodeB: "Tài chính Trách nhiệm: động lực lớn nhất của bạn nằm ở giá trị mang lại cho người thân — cực kỳ bền bỉ khi gặp khó.",
          trait: "Biểu tượng tiền"
        },
        en: {
          q: "At the deepest level, what does money actually symbolize to you?",
          optA: "The power to say 'NO' to anyone or any room I don't respect.",
          optB: "Protecting my family and crafting an extraordinary shared life.",
          decodeA: "Sovereignty Wealth: you measure richness in runway and autonomy, never loud logos.",
          decodeB: "Stewardship Wealth: your endurance under pressure multiplies when building for people you love.",
          trait: "Money Meaning"
        }
      },
      {
        id: "mn7",
        level: 2,
        rarityA: 34,
        vi: {
          q: "Niềm tin cũ về tiền bạn thừa hưởng từ gia đình nhưng đang âm thầm kìm mình lại là:",
          optA: "'Kiếm tiền phải cực khổ đánh đổi sức khoẻ mới bền.'",
          optB: "'An toàn, ổn định vẫn hơn — đừng mạo hiểm mất công sức tích góp.'",
          decodeA: "Định kiến Khổ mới có tiền: khiến bạn tự thấy áy náy khi kiếm được tiền nhanh bằng tư duy và đòn bẩy công nghệ.",
          decodeB: "Định kiến Ổn định Ảo: trong kỷ nguyên AI, đứng yên ở một nguồn thu duy nhất mới là lựa chọn rủi ro cao nhất.",
          trait: "Lập trình cũ"
        },
        en: {
          q: "Which inherited money script from childhood still quietly slows you down?",
          optA: "'Real money only counts if you suffer and grind hard for it.'",
          optB: "'Play it safe — don't risk what you already secured.'",
          decodeA: "Struggle Script: causes subtle guilt whenever smart leverage pays off faster than brute sweat.",
          decodeB: "False-Safety Script: in an AI-accelerated economy, relying on one static income stream is the riskiest move.",
          trait: "Inherited Script"
        }
      },
      {
        id: "mn8",
        level: 2,
        rarityA: 47,
        vi: {
          q: "Khi mua một món đồ hoặc dịch vụ đắt gấp đôi mặt bằng nhưng tiết kiệm 5 giờ/tuần, bạn:",
          optA: "Mua ngay không đắn đo — thời gian và đầu óc thoáng đắt hơn nhiều.",
          optB: "Cân nhắc rất kỹ xem có tự làm được để đỡ tốn tiền không.",
          decodeA: "Tư duy Tỷ giá Thời gian: dấu hiệu rõ nhất của người chuẩn bị bước sang nấc thu nhập mới.",
          decodeB: "Tư duy Tự lực Cao: giỏi kiểm soát chi phí giai đoạn đầu, nhưng sẽ tự tạo trần công suất nếu không học cách mua lại thời gian.",
          trait: "Tỷ giá thời gian"
        },
        en: {
          q: "A tool or service costs twice the average but buys back 5 focused hours every week. You:",
          optA: "Buy immediately — clear focus compounds faster than saved cash.",
          optB: "Hesitate and see if I can DIY it first to stay lean.",
          decodeA: "Time-Valuation Mindset: the clearest predictor of breaking into the next income bracket.",
          decodeB: "Bootstrap Reflex: admirable discipline early on, but eventually caps your hourly ceiling.",
          trait: "Time Valuation"
        }
      },
      {
        id: "mn9",
        level: 3,
        proTease: true,
        rarityA: 23,
        vi: {
          q: "Con số tài sản nào sẽ khiến bạn thực sự thở phào và ngừng lo lắng về ngày mai?",
          optA: "Không phải con số cố định — mà là dòng tiền thụ động phủ 150% chi phí sống.",
          optB: "Một cột mốc tài sản ròng đủ lớn để nghỉ 5 năm không cần làm việc.",
          decodeA: "Kiến trúc Dòng tiền (Cashflow Freedom): giải phóng bạn nhanh hơn 4 lần so với việc chạy theo con số tài sản tĩnh.",
          decodeB: "Kiến trúc Tích luỹ (Runway Vault): bạn cần nhìn thấy số dư vật lý chắc chắn mới yên tâm tung sức đánh ván lớn.",
          trait: "Ngưỡng đủ"
        },
        en: {
          q: "What financial milestone would make your shoulders physically drop in relief?",
          optA: "Not a lump sum — recurring cashflow covering 150% of living costs.",
          optB: "A concrete net-worth reserve large enough to step away for 5 years.",
          decodeA: "Cashflow Architecture reaches psychological freedom 4x faster than chasing an arbitrary net-worth number.",
          decodeB: "Runway Vault Architecture: visible liquid reserves unlock your boldest creative swings.",
          trait: "Enough Number"
        }
      },
      {
        id: "mn10",
        level: 3,
        proTease: true,
        rarityA: 29,
        vi: {
          q: "Thứ đắt giá nhất bạn từng mất vì 'tiếc tiền' hoặc chần chừ quá lâu là gì?",
          optA: "Một mối hợp tác hoặc cơ hội đi sớm vào xu hướng mới.",
          optB: "Hàng tháng trời tự mày mò thứ đáng lẽ chỉ cần trả tiền học trong 3 ngày.",
          decodeA: "Chi phí cơ hội ẩn: bạn nhớ rất rõ bài học này — lần tới khi trực giác và dữ liệu cùng gật đầu, hãy đặt giới hạn quyết trong 48 giờ.",
          decodeB: "Thuế tự học chậm: mua tốc độ từ người đi trước luôn là khoản đầu tư rẻ nhất trong sự nghiệp.",
          trait: "Chi phí cơ hội"
        },
        en: {
          q: "What was the most expensive thing you ever lost by playing too cheap or waiting too long?",
          optA: "An early wave or partnership before the market got crowded.",
          optB: "Months of DIY struggle over something a mentor or tool would've solved in 3 days.",
          decodeA: "Hidden Opportunity Cost: next time data and intuition align, set a 48-hour decision clock.",
          decodeB: "DIY Speed Tax: buying compressed experience from someone ahead is always the cheapest ROI.",
          trait: "Opportunity Cost"
        }
      },
      {
        id: "mn11",
        level: 3,
        proTease: true,
        rarityA: 36,
        vi: {
          q: "Nếu buộc phải chọn: giàu thầm lặng không ai biết hay nổi tiếng có tầm ảnh hưởng lớn với thu nhập khá?",
          optA: "Giàu thầm lặng — tiền nhiều, đời riêng yên tĩnh tuyệt đối.",
          optB: "Tầm ảnh hưởng lớn — vì thương hiệu cá nhân tự mở ra mọi cánh cửa và dòng tiền.",
          decodeA: "Ẩn sĩ Thịnh vượng (Stealth Wealth): bạn giữ tự do cá nhân làm tối thượng, rất hợp xây sản phẩm B2B hoặc app ngách toàn cầu.",
          decodeB: "Nam châm Ảnh hưởng (Distribution Magnet): ánh sáng là lợi thế cạnh tranh của bạn — đừng ngại bước ra sân khấu.",
          trait: "Vị thế giàu có"
        },
        en: {
          q: "Forced choice: quietly wealthy with total privacy, or widely influential with solid wealth?",
          optA: "Quietly wealthy — high capital, zero public spotlight.",
          optB: "Wide influence — personal gravity unlocks every door and cashflow.",
          decodeA: "Stealth Wealth Wiring: ideal for high-margin products, software, and behind-the-scenes equity.",
          decodeB: "Distribution Magnet: visibility is your unfair edge — stop hiding behind the curtain.",
          trait: "Wealth Posture"
        }
      },
      {
        id: "mn12",
        level: 3,
        proTease: true,
        rarityA: 33,
        vi: {
          q: "1 hành động tài chính bạn biết chắc phải làm trong 30 ngày tới nhưng vẫn đang né tránh:",
          optA: "Cắt bỏ một nguồn tốn thời gian/tiền bạc không còn sinh lời nữa.",
          optB: "Tung sản phẩm hoặc gửi lời chào bán thật đầu tiên để thị trường trả tiền.",
          decodeA: "Quy tắc Cắt tỉa: mỗi khoản lỗ năng lượng bạn cắt đi ngay lập tức trả lại 20% băng thông cho cơ hội sinh lời gấp 5.",
          decodeB: "Cú nhảy Thị trường: mọi mô hình trên giấy đều bằng 0 cho tới đồng doanh thu đầu tiên từ người lạ.",
          trait: "Hành động 30 ngày"
        },
        en: {
          q: "One financial move you know you must make in the next 30 days yet keep postponing:",
          optA: "Cutting a draining project or expense that no longer compounds.",
          optB: "Putting a real offer in front of strangers and charging money.",
          decodeA: "Pruning Rule: cutting one dead branch immediately frees 20% bandwidth for a 5x bet.",
          decodeB: "First-Dollar Threshold: every strategy stays theoretical until a stranger pays voluntarily.",
          trait: "30-Day Move"
        }
      }
    ]
  },
  {
    id: "genius",
    tone: "cobalt",
    art: "./art/deck-genius.webp",
    vi: {
      name: "Tư Duy Thiên Tài & Đột Phá",
      tag: "Genius & Strategy · 12 thẻ",
      sub: "Tình huống hóc búa của nhà sáng lập, kiến trúc sư tư duy và kẻ phá luật."
    },
    en: {
      name: "Genius & Breakout Thinking",
      tag: "Strategy · 12 cards",
      sub: "Founder-grade mental models, contrarian bets, and asymmetric problem solving."
    },
    cards: [
      {
        id: "gn1",
        level: 1,
        rarityA: 31,
        vi: {
          q: "Đối thủ sao chép y hệt sản phẩm của bạn và bán rẻ hơn 40%. Nước đi đầu tiên?",
          optA: "Nâng trải nghiệm & thương hiệu lên hẳn phân khúc khác để cuộc đua giá vô nghĩa.",
          optB: "Tăng tốc tung tính năng lõi mà họ mất 6 tháng mới hiểu cách vận hành.",
          decodeA: "Tư duy Da Vinci / Apple: biến thẩm mỹ, cảm xúc và đẳng cấp thành hào thành không thể copy bằng giá rẻ.",
          decodeB: "Tư duy Edison / Velocity: tốc độ lặp sản phẩm và am hiểu khách hàng thực tế là vũ khí bóp nghẹt mọi kẻ sao chép.",
          trait: "Chiến lược hào thành"
        },
        en: {
          q: "A competitor clones your product and undercuts your price by 40%. First move?",
          optA: "Elevate craft, emotion, and brand positioning so price wars become irrelevant.",
          optB: "Out-ship them with a core feature loop they'd need 6 months to replicate.",
          decodeA: "Da Vinci / Brand Moat: turns taste and emotional resonance into a wall cheap clones can't cross.",
          decodeB: "Edison / Velocity Moat: shipping speed anchored in live user feedback outruns every copycat.",
          trait: "Moat Strategy"
        }
      },
      {
        id: "gn2",
        level: 1,
        rarityA: 39,
        vi: {
          q: "Khi ai cũng đồng tình 100% với ý tưởng của bạn trong phòng họp, bạn thấy thế nào?",
          optA: "Bắt đầu thấy lo — ý tưởng ai cũng gật ngay thường là thứ đã quá bão hoà.",
          optB: "Hào hứng đẩy nhanh tiến độ — có sự đồng thuận sớm thì triển khai mới mượt.",
          decodeA: "Bản năng Phản số đông (Contrarian Radar): những đột phá lớn nhất ban đầu luôn bị nửa phòng thấy 'hơi kỳ'.",
          decodeB: "Bản năng Hoà nhịp (Execution Flow): bạn biến năng lượng tập thể thành tốc độ ra thị trường rất nhanh.",
          trait: "Radar đột phá"
        },
        en: {
          q: "When everyone in a room instantly agrees 100% with your idea, what do you feel?",
          optA: "Suspicious — ideas everyone nods at immediately are usually already crowded.",
          optB: "Energized — early alignment means faster real-world execution.",
          decodeA: "Contrarian Radar: breakthrough bets almost always sound slightly strange to half the room at first.",
          decodeB: "Execution Flow: you convert collective momentum into rapid market delivery.",
          trait: "Breakout Radar"
        }
      },
      {
        id: "gn3",
        level: 1,
        rarityA: 34,
        vi: {
          q: "Ý tưởng hay nhất của bạn thường xuất hiện trong hoàn cảnh nào?",
          optA: "Lúc đang tắm, đi dạo một mình hoặc sắp ngủ — khi không cố ép não nghĩ.",
          optB: "Khi đang tranh luận sắc bén với một người ngang tầm hoặc bị dồn deadline.",
          decodeA: "Mạng lưới Mặc định (Default Mode Genius — Einstein/Tesla): càng cho não khoảng trống không màn hình, đột phá càng nổ mạnh.",
          decodeB: "Sáng tạo Ma sát (Friction Spark — Edison): bạn cần đối trọng trí tuệ và áp lực thật để bật hết công suất.",
          trait: "Nguồn sáng tạo"
        },
        en: {
          q: "Where do your single sharpest ideas actually strike?",
          optA: "In the shower, solo walks, or half-asleep — when I stop forcing it.",
          optB: "Mid-debate with a sharp peer or under a tight real deadline.",
          decodeA: "Default-Mode Genius (Einstein/Tesla): unscheduled phone-free space is your hidden creative factory.",
          decodeB: "Friction Spark (Edison): live intellectual sparring and high stakes unlock your highest gear.",
          trait: "Idea Engine"
        }
      },
      {
        id: "gn4",
        level: 1,
        rarityA: 29,
        vi: {
          q: "Bạn có 10 ý tưởng hay cùng lúc nhưng chỉ có sức làm 1. Bạn chọn bằng tiêu chí nào?",
          optA: "Ý tưởng có tốc độ kiểm chứng khách hàng trả tiền nhanh nhất trong 14 ngày.",
          optB: "Ý tưởng tôi sẵn sàng làm bền bỉ suốt 3 năm kể cả khi chưa ai chú ý.",
          decodeA: "Bộ lọc Thị trường (Cash-Proof Filter): chống bẫy yêu sản phẩm ảo, tạo vòng lặp vốn nhanh.",
          decodeB: "Bộ lọc Ám ảnh (Obsession Filter): lợi thế dài hạn lớn nhất vì đối thủ sẽ bỏ cuộc sau tháng thứ 6.",
          trait: "Bộ lọc ý tưởng"
        },
        en: {
          q: "You have 10 exciting ideas and bandwidth for exactly 1. How do you pick?",
          optA: "The one that proves real willingness to pay within 14 days.",
          optB: "The one I'd obsess over for 3 years even with zero applause.",
          decodeA: "Cash-Proof Filter prevents falling in love with unvalidated fantasies.",
          decodeB: "Obsession Filter creates an uncopyable endurance edge after competitors quit in month six.",
          trait: "Idea Filter"
        }
      },
      {
        id: "gn5",
        level: 2,
        rarityA: 37,
        vi: {
          q: "Một sản phẩm 'đủ tốt 80% nhưng ra sớm 3 tuần' hay 'tinh xảo 99% nhưng ra trễ 3 tuần'?",
          optA: "Ra sớm 80% — dữ liệu người dùng thật đáng giá hơn 10 lần suy đoán trong phòng kín.",
          optB: "Tinh xảo 99% — ấn tượng đầu tiên quyết định họ có kể cho bạn bè hay bỏ đi mãi mãi.",
          decodeA: "Tư duy Tốc độ Thực nghiệm: thắng ở tốc độ học từ thị trường — nhưng nhớ giữ 1 điểm chạm tạo wow rõ rệt.",
          decodeB: "Tư duy Thủ công Đỉnh cao: thắng ở hiệu ứng lan truyền tự nhiên (Word-of-Mouth) vì sản phẩm tự nói thay quảng cáo.",
          trait: "Chuẩn xuất xưởng"
        },
        en: {
          q: "Ship at 80% three weeks early, or craft to 99% and launch three weeks later?",
          optA: "Ship at 80% — live user behavior beats indoor guesswork 10 to 1.",
          optB: "Craft to 99% — first impression decides whether people share it or vanish forever.",
          decodeA: "Experimental Velocity wins learning cycles — just protect one undeniable 'wow' moment.",
          decodeB: "Craft-Led Virality turns the product itself into its own distribution engine.",
          trait: "Launch Standard"
        }
      },
      {
        id: "gn6",
        level: 2,
        rarityA: 30,
        vi: {
          q: "Nếu AI làm được 80% việc kỹ thuật trong 2 năm tới, thứ gì ở bạn sẽ tăng giá gấp 10?",
          optA: "Gu thẩm mỹ, khả năng đặt câu hỏi đúng và nhìn ra insight con người.",
          optB: "Khả năng kết nối nhiều mảnh rời rạc thành một hệ thống hoàn chỉnh có người dùng.",
          decodeA: "Lợi thế Taste & Insight: khi mọi thứ đều tạo được miễn phí, gu chọn lọc và chiều sâu cảm xúc trở thành tài sản khan hiếm nhất.",
          decodeB: "Lợi thế Kiến trúc Hệ thống (Systems Integrator): AI tạo từng mảnh lẻ rất giỏi, nhưng người ghép thành cỗ máy sống mới nắm phần lớn giá trị.",
          trait: "Lợi thế kỷ nguyên AI"
        },
        en: {
          q: "When AI handles 80% of execution in 2 years, what part of you 10x's in value?",
          optA: "Taste, sharper questions, and reading unspoken human psychology.",
          optB: "Connecting separate tools into one cohesive living system people actually use.",
          decodeA: "Taste & Human Insight: when generation becomes free, editorial discernment becomes priceless.",
          decodeB: "Systems Integrator: AI generates fragments; the orchestrator captures the compounding value.",
          trait: "AI-Era Edge"
        }
      },
      {
        id: "gn7",
        level: 2,
        rarityA: 27,
        vi: {
          q: "Khi dự án tâm huyết thất bại hoàn toàn, bài học bạn rút ra nhanh nhất thường nằm ở đâu?",
          optA: "Giải quyết vấn đề tôi thấy hay, nhưng thị trường không đủ đau để rút ví.",
          optB: "Sản phẩm tốt nhưng cách kể chuyện và phân phối quá yếu.",
          decodeA: "Định luật Nỗi đau Thật: lần sau bắt đầu bằng 10 cuộc trò chuyện thật trước khi viết dòng code hay thiết kế đầu tiên.",
          decodeB: "Định luật Phân phối 50/50: dành nửa thời gian cho kênh lan truyền (hook, visual, viral loop) ngang bằng thời gian làm sản phẩm.",
          trait: "Cú rút kinh nghiệm"
        },
        en: {
          q: "When a beloved project flops, where does the real root cause usually live?",
          optA: "Solving an intellectually cool problem that wasn't urgent enough to pay for.",
          optB: "Strong product buried under weak storytelling and distribution.",
          decodeA: "Pain-First Law: talk to 10 real buyers before building frame one.",
          decodeB: "50/50 Distribution Law: engineer the shareable hook with the same rigor as the product.",
          trait: "Post-Mortem Lens"
        }
      },
      {
        id: "gn8",
        level: 2,
        rarityA: 41,
        vi: {
          q: "Bạn giải bài toán khó nhanh hơn khi:",
          optA: "Cắt bỏ hết mọi thứ thừa cho tới khi chỉ còn đúng 1 nút thắt gốc.",
          optB: "Nhìn sang một ngành hoàn toàn khác để mượn giải pháp đem về áp dụng.",
          decodeA: "Tư duy Nguyên lý Gốc (First Principles): sức mạnh tối giản tuyệt đối của bạn làm rối rắm tự tan biến.",
          decodeB: "Tư duy Lai ghép Liên ngành (Cross-Pollination): mọi ý tưởng tỷ đô đều là sự kết hợp mới giữa 2 ngành chưa từng gặp nhau.",
          trait: "Thuật toán não"
        },
        en: {
          q: "You crack impossible problems faster by:",
          optA: "Stripping away every layer until only one root bottleneck remains.",
          optB: "Borrowing a proven mechanic from a totally unrelated industry.",
          decodeA: "First-Principles Reduction: radical simplification turns chaos into one crisp lever.",
          decodeB: "Cross-Industry Synthesis: category-creating products almost always collide two distant worlds.",
          trait: "Mental Algorithm"
        }
      },
      {
        id: "gn9",
        level: 3,
        proTease: true,
        rarityA: 25,
        vi: {
          q: "Niềm tin 'dị biệt' nào bạn tin là thật dù 90% người xung quanh sẽ phản đối?",
          optA: "Phần lớn người thành công lớn không phải giỏi nhất — mà là hiểu tâm lý đám đông nhất.",
          optB: "Sự tập trung vào đúng 1 thứ nhỏ làm tới mức xuất sắc đánh bại mọi chiến lược đa nhiệm.",
          decodeA: "Tư duy Tâm lý Thị trường: bạn nhìn thấy dòng chảy vô hình đằng sau quyết định mua hàng và sự chú ý.",
          decodeB: "Tư duy Độc đạo (Single-Point Mastery): chiều sâu cực đoan tạo ra lực hút mà chiều rộng không bao giờ chạm tới.",
          trait: "Chân lý dị biệt"
        },
        en: {
          q: "Which contrarian truth do you believe even if 90% of peers disagree?",
          optA: "Outsized winners rarely have the best specs — they understand human psychology best.",
          optB: "Obsessive depth on one narrow craft crushes broad multitasking every time.",
          decodeA: "Market Psychology Lens: you read the invisible emotional currents driving attention and wallets.",
          decodeB: "Extreme Depth Lens: vertical mastery creates magnetic pull horizontal noise never matches.",
          trait: "Contrarian Truth"
        }
      },
      {
        id: "gn10",
        level: 3,
        proTease: true,
        rarityA: 32,
        vi: {
          q: "Điểm mù nguy hiểm nhất của chính kiểu tư duy thông minh bạn đang sở hữu là gì?",
          optA: "Nghĩ quá nhanh nên thiếu kiên nhẫn với người cần thời gian tiếp thu.",
          optB: "Nhìn ra quá nhiều phương án hay cùng lúc nên khó khoá chặt 1 hướng duy nhất.",
          decodeA: "Tốc độ Lệch pha: học cách đặt 2 câu hỏi dẫn dắt thay vì nhảy thẳng sang đáp án sẽ nhân đôi khả năng lãnh đạo.",
          decodeB: "Bẫy Đa phương án: giới hạn tối đa 1 mục tiêu chủ lực trong 90 ngày là chìa khoá biến trí tuệ thành tài sản.",
          trait: "Điểm mù trí tuệ"
        },
        en: {
          q: "What is the biggest hidden tax of your particular brand of intelligence?",
          optA: "Seeing the answer fast makes me impatient with slower rooms.",
          optB: "Seeing too many viable angles makes locking one path feel claustrophobic.",
          decodeA: "Velocity Gap: asking two guiding questions instead of jumping to the verdict doubles your influence.",
          decodeB: "Optionality Trap: locking a strict 90-day single bet turns brilliance into compounding equity.",
          trait: "IQ Blindspot"
        }
      },
      {
        id: "gn11",
        level: 3,
        proTease: true,
        rarityA: 28,
        vi: {
          q: "Nếu có cơ hội ngồi ăn tối 2 tiếng với một nhân vật lịch sử, bạn hỏi điều gì trước?",
          optA: "'Khoảnh khắc nào ông suýt bỏ cuộc nhất và điều gì giữ ông ở lại?'",
          optB: "'Nếu sống ở năm 2026 với AI trong tay, ông sẽ xây thứ gì đầu tiên?'",
          decodeA: "Tâm thế Người kiến tạo bền bỉ: bạn quan tâm tới cấu trúc tâm lý vượt bão hơn là ánh hào quang cuối cùng.",
          decodeB: "Tâm thế Nhà tiên phong tương lai: đầu óc bạn luôn hướng về điểm uốn công nghệ tiếp theo.",
          trait: "Câu hỏi thiên tài"
        },
        en: {
          q: "Over a private 2-hour dinner with a historical genius, which question comes first?",
          optA: "'What exact night did you almost quit, and what kept you going?'",
          optB: "'If you woke up in 2026 with AI tools, what would you build first?'",
          decodeA: "Endurance Architect: you study emotional resilience under doubt more than trophy moments.",
          decodeB: "Frontier Scout: your instincts stay permanently tuned to the next paradigm shift.",
          trait: "Genius Question"
        }
      },
      {
        id: "gn12",
        level: 3,
        proTease: true,
        rarityA: 36,
        vi: {
          q: "Di sản 10 năm tới bạn muốn tên mình gắn liền với cảm giác nào?",
          optA: "Một hệ sinh thái hoặc sản phẩm làm cuộc sống hàng triệu người thông minh hơn.",
          optB: "Một chuẩn mực thẩm mỹ và tư duy khiến người làm nghề phải lấy làm thước đo.",
          decodeA: "Tầm nhìn Hệ điều hành: giống Steve Jobs hay những người xây nền tảng — bạn muốn định hình cách thế giới vận hành.",
          decodeB: "Tầm nhìn Chuẩn mực: bạn xây di sản bằng chất lượng không khoan nhượng đến từng milimet.",
          trait: "Di sản 10 năm"
        },
        en: {
          q: "Ten years from now, what should your name evoke in your industry?",
          optA: "An ecosystem or product that upgraded how millions live or think.",
          optB: "An unmistakable benchmark of taste and rigor peers measure themselves against.",
          decodeA: "Operating-System Vision: built to shape behavior at platform scale.",
          decodeB: "Benchmark Craft Vision: legacy anchored in unmistakable, uncompromising quality.",
          trait: "10-Year Legacy"
        }
      }
    ]
  },
  {
    id: "social",
    tone: "cobalt",
    art: "./art/deck-social.webp",
    vi: {
      name: "Đọc Vị & Khí Chất Xã Hội",
      tag: "Social Magnetism · 12 thẻ",
      sub: "Ấn tượng 0,3 giây đầu, ngôn ngữ quyền lực ngầm và cách tạo lực hút tự nhiên."
    },
    en: {
      name: "Social Magnetism & Reading Rooms",
      tag: "Presence · 12 cards",
      sub: "Master the first 300ms impression, quiet power signals, and effortless charisma."
    },
    cards: [
      {
        id: "sc1",
        level: 1,
        rarityA: 33,
        vi: {
          q: "Trong 30 giây đầu gặp người lạ, tín hiệu nào khiến bạn đánh giá họ cực cao?",
          optA: "Ánh mắt vững, nói chậm rõ và không vội chứng tỏ bản thân.",
          optB: "Sự tò mò chân thành — đặt đúng câu hỏi khiến tôi thấy họ đang thật sự nghe.",
          decodeA: "Tín hiệu Quyền lực Trầm (Quiet Status): bạn bị thuyết phục bởi sự điềm tĩnh hơn mọi lời khoe khoang.",
          decodeB: "Tín hiệu Cộng hưởng Cao (Active Presence): khả năng lắng nghe chủ động là vũ khí giao tiếp có sức sát thương cao nhất với bạn.",
          trait: "Bộ lọc ấn tượng"
        },
        en: {
          q: "In the first 30 seconds of meeting someone new, what instantly earns your respect?",
          optA: "Steady eyes, unhurried pace, and zero rush to prove themselves.",
          optB: "Genuine curiosity — asking one sharp question that proves they're truly listening.",
          decodeA: "Quiet Status Signal: composure convinces you infinitely faster than credential dropping.",
          decodeB: "Active Presence Signal: focused curiosity is the highest-leverage social magnetism in your book.",
          trait: "Impression Radar"
        }
      },
      {
        id: "sc2",
        level: 1,
        rarityA: 42,
        vi: {
          q: "Điều gì ở bạn thường khiến người mới gặp hiểu nhầm trước khi thân?",
          optA: "Trông hơi lạnh, khó gần hoặc kiêu — dù bên trong rất nhiệt tình.",
          optB: "Trông quá dễ tính, hiền hoà — nên họ bất ngờ khi thấy tôi cực kỳ quyết liệt trong việc.",
          decodeA: "Vỏ bọc Băng (Cool Exterior): chỉ cần thêm 1 nhịp gật đầu hoặc câu mở ấm trong 5 giây đầu, điểm thiện cảm tăng ngay +20%.",
          decodeB: "Năng lượng Thép Bọc Nhung (Velvet Steel): lợi thế đàm phán khổng lồ vì đối phương thường đánh giá thấp độ sắc của bạn cho tới khi bạn ra quyết định.",
          trait: "Hiểu nhầm 0,3s"
        },
        en: {
          q: "What do strangers most commonly misread about you before getting close?",
          optA: "That I look distant or intimidating — when I'm actually warm inside.",
          optB: "That I'm too easygoing — until they see how ruthless my standards really are.",
          decodeA: "Cool Exterior: one warm micro-nod in the first 5 seconds raises approachability +20% without losing edge.",
          decodeB: "Velvet Steel: an elite negotiation advantage — people underestimate your sharpness until you move.",
          trait: "First-Sight Myth"
        }
      },
      {
        id: "sc3",
        level: 1,
        rarityA: 37,
        vi: {
          q: "Khi bước vào một buổi tiệc toàn người giỏi và có vị thế, chiến thuật tự nhiên của bạn:",
          optA: "Chọn đúng 2–3 người có năng lượng sâu nhất để nói chuyện chất lượng.",
          optB: "Lướt nhanh làm quen rộng để nắm bản đồ kết nối rồi mới đào sâu.",
          decodeA: "Chiến thuật Chiều sâu (Depth Sniper): ít mối quan hệ nhưng tỷ lệ chuyển thành đồng minh thật cực cao.",
          decodeB: "Chiến thuật Trạm kết nối (Super-Connector): bạn tạo ra cơ hội nhờ nối được 2 người cần nhau lại với nhau.",
          trait: "Chiến thuật kết nối"
        },
        en: {
          q: "Walking into a room packed with accomplished strangers, your natural move is:",
          optA: "Find 2–3 high-signal people and go deep instead of collecting cards.",
          optB: "Scan and connect broadly first to map the room's energy.",
          decodeA: "Depth Sniper: fewer contacts, exponentially higher real-alliance conversion.",
          decodeB: "Super-Connector: your power comes from bridging two worlds that needed each other.",
          trait: "Room Strategy"
        }
      },
      {
        id: "sc4",
        level: 1,
        rarityA: 29,
        vi: {
          q: "Khi ai đó cố tình ngắt lời bạn trong cuộc họp quan trọng, bạn xử lý thế nào?",
          optA: "Dừng 1 giây, nhìn thẳng mắt họ rồi nói tiếp êm nhưng chắc: 'Để tôi chốt nốt ý này.'",
          optB: "Nhường họ nói hết rồi dùng chính điểm yếu trong câu họ vừa nói để xoay cục diện.",
          decodeA: "Quyền lực Trực diện: giữ khung vững mà không cần nâng giọng — cực kỳ hút sự nể trọng của người cầm trịch.",
          decodeB: "Quyền lực Thái cực (Judo Rhetoric): để đối phương tự bộc lộ hết bài trước khi tung cú chốt gọn gàng.",
          trait: "Bản lĩnh phòng họp"
        },
        en: {
          q: "Someone deliberately interrupts you mid-sentence in a high-stakes meeting. You:",
          optA: "Pause one beat, hold eye contact, and calmly say: 'Let me finish this point.'",
          optB: "Let them finish, then pivot using the exact flaw in what they just said.",
          decodeA: "Frame Control: holding ground without raising volume immediately commands senior respect.",
          decodeB: "Verbal Judo: letting them reveal their full hand before landing the cleanest counter.",
          trait: "Meeting Poise"
        }
      },
      {
        id: "sc5",
        level: 2,
        rarityA: 35,
        vi: {
          q: "Dấu hiệu nhỏ nào giúp bạn nhận ra ngay một người đang KHÔNG thành thật với mình?",
          optA: "Họ giải thích quá chi tiết những thứ tôi còn chưa kịp hỏi.",
          optB: "Lời nói rất lịch sự nhưng ánh mắt và nhịp phản hồi bị lệch 0,5 giây.",
          decodeA: "Radar Logic: bạn phát hiện sự dư thừa thông tin — dấu hiệu kinh điển của kịch bản chuẩn bị sẵn.",
          decodeB: "Radar Vi biểu cảm: trực giác cơ thể bạn đọc được độ trễ cảm xúc nhanh hơn lời nói.",
          trait: "Radar phát hiện giả"
        },
        en: {
          q: "Which subtle tell tips you off fastest when someone isn't being fully honest?",
          optA: "Over-explaining details I never even asked about.",
          optB: "Polite words paired with a half-second mismatch in eye or voice cadence.",
          decodeA: "Logic Radar: excessive unprompted detail is the classic signature of a rehearsed story.",
          decodeB: "Micro-Signal Radar: your nervous system detects timing incongruence before words finish.",
          trait: "Truth Radar"
        }
      },
      {
        id: "sc6",
        level: 2,
        rarityA: 41,
        vi: {
          q: "Sau một ngày giao tiếp dày đặc với nhiều người, năng lượng của bạn thế nào?",
          optA: "Cạn sạch — bắt buộc cần ít nhất 1 giờ im lặng hoàn toàn một mình.",
          optB: "Phụ thuộc đối tượng — gặp người hợp tư duy thì càng nói càng tỉnh.",
          decodeA: "Hướng nội Chiến lược: giao tiếp rất giỏi khi bật chế độ, nhưng pin xã hội có hạn mức cứng cần bảo vệ.",
          decodeB: "Hướng trung Chọn lọc (Selective Ambivert): chất lượng cuộc đối thoại quyết định bạn được sạc hay bị hút cạn.",
          trait: "Pin xã hội"
        },
        en: {
          q: "After a full day of back-to-back conversations, where is your battery?",
          optA: "Near zero — I need at least one completely silent solo hour.",
          optB: "Depends on who — sharp minds actually charge me higher.",
          decodeA: "Strategic Introvert: high social skill on stage, strict solo recharge requirement off stage.",
          decodeB: "Selective Ambivert: conversation caliber — not headcount — dictates your energy.",
          trait: "Social Battery"
        }
      },
      {
        id: "sc7",
        level: 2,
        rarityA: 30,
        vi: {
          q: "Để thuyết phục một người cực kỳ bảo thủ, cách nào bạn dùng hiệu quả nhất?",
          optA: "Đặt 3 câu hỏi đúng để chính họ tự nói ra kết luận tôi muốn.",
          optB: "Đưa bằng chứng thực tế gọn gàng không thể chối cãi rồi cho họ quyền chọn.",
          decodeA: "Thuật dẫn dắt Socratic: con người không bao giờ chống lại ý tưởng do chính miệng họ vừa kết luận.",
          decodeB: "Thuật Bằng chứng + Tự chủ: bảo vệ thể diện đối phương bằng cách trao quyền chốt cuối.",
          trait: "Đòn thuyết phục"
        },
        en: {
          q: "To persuade a deeply stubborn decision-maker, which tactic works best for you?",
          optA: "Ask 3 precision questions so they arrive at my conclusion themselves.",
          optB: "Lay out undeniable proof cleanly and hand them the final choice.",
          decodeA: "Socratic Framing: nobody argues with an idea they believe they just invented.",
          decodeB: "Proof + Autonomy: lets ego stay intact while data quietly closes the deal.",
          trait: "Persuasion Lever"
        }
      },
      {
        id: "sc8",
        level: 2,
        rarityA: 38,
        vi: {
          q: "Bạn xử lý thế nào với những lời khen hào phóng dành cho mình?",
          optA: "Mỉm cười cảm ơn gọn gàng nhưng trong đầu tự đánh giá xem họ khen thật hay xã giao.",
          optB: "Thường khiêm tốn gạt đi hoặc chia công ngay cho tập thể.",
          decodeA: "Bộ lọc Lời khen Tỉnh táo: giúp bạn không bị ảo tưởng khi thành công, chỉ cần nhớ cho phép mình tận hưởng công nhận thật.",
          decodeB: "Phản xạ Khiêm nhường: dễ tạo thiện cảm, nhưng trong môi trường cạnh tranh hãy nói 'Cảm ơn, tôi rất vui vì nó hữu ích' thay vì tự hạ giá.",
          trait: "Đón nhận lời khen"
        },
        en: {
          q: "How do you react when someone gives you a bold compliment?",
          optA: "Say thank you calmly while quietly gauging if it's genuine or tactical.",
          optB: "Downplay it quickly or redirect credit to luck or the team.",
          decodeA: "Calibrated Reception keeps ego grounded — just don't reject honest appreciation.",
          decodeB: "Deflection Habit feels polite, yet replacing it with a crisp 'Thank you' instantly raises perceived authority.",
          trait: "Praise Reflex"
        }
      },
      {
        id: "sc9",
        level: 3,
        proTease: true,
        rarityA: 24,
        vi: {
          q: "Sức hút mạnh nhất mà bạn ĐANG CÓ nhưng lại ít khai thác nhất là gì?",
          optA: "Sự bình tĩnh khác thường giữa lúc mọi người xung quanh đang hoảng loạn.",
          optB: "Khả năng gọi tên đúng cảm xúc hoặc vấn đề mà cả phòng đang ngại nói.",
          decodeA: "Hiệu ứng Mỏ neo (Calm Anchor): trong khủng hoảng, người giữ nhịp tim thấp nhất tự động trở thành lãnh đạo của căn phòng.",
          decodeB: "Hiệu ứng Gọi tên Sự thật (Elephant-in-the-Room Voice): một câu nói trúng tim đen tạo ra sự nể trọng ngang 10 bài thuyết trình.",
          trait: "Khí chất ẩn"
        },
        en: {
          q: "Which rare charisma asset do you ALREADY have yet underuse?",
          optA: "Unusual calm while everyone else in the room starts panicking.",
          optB: "Naming the exact unspoken truth everyone was tip-toeing around.",
          decodeA: "Calm Anchor Effect: in any storm, the person with the lowest pulse automatically leads the room.",
          decodeB: "Truth-Teller Gravity: one incisive sentence earns more authority than a 40-slide deck.",
          trait: "Hidden Charisma"
        }
      },
      {
        id: "sc10",
        level: 3,
        proTease: true,
        rarityA: 29,
        vi: {
          q: "Trong vòng tròn 5 người bạn gặp nhiều nhất hiện tại, điều gì đang cần nâng cấp nhất?",
          optA: "Cần thêm ít nhất 1–2 người đang ở nấc cao hơn để kéo chuẩn tư duy mình lên.",
          optB: "Cần giảm thời gian cho những buổi gặp chỉ xoay quanh chuyện phiếm và than phiền.",
          decodeA: "Luật Tiệm cận (Proximity Law): nâng chuẩn môi trường luôn nhanh và đỡ tốn ý chí gấp 5 lần việc tự gồng một mình.",
          decodeB: "Vệ sinh Năng lượng: mỗi giờ ở cạnh người bi quan tốn thêm 3 giờ để kéo tinh thần bạn về vạch xuất phát.",
          trait: "Vòng tròn 5 người"
        },
        en: {
          q: "Looking honestly at the 5 people you spend the most time with, what needs upgrading first?",
          optA: "Adding 1–2 peers playing at a higher level to pull my standards up.",
          optB: "Cutting back hangouts that revolve around gossip or endless venting.",
          decodeA: "Proximity Law: upgrading your room beats solo willpower 5 to 1.",
          decodeB: "Energy Hygiene: one hour of chronic cynicism costs three hours of creative recovery.",
          trait: "Inner Circle"
        }
      },
      {
        id: "sc11",
        level: 3,
        proTease: true,
        rarityA: 34,
        vi: {
          q: "Khi rời khỏi một căn phòng, bạn muốn người ta nhớ về mình bằng 1 cụm từ nào?",
          optA: "'Sắc bén, đáng tin và làm gì cũng ra chất riêng.'",
          optB: "'Ở cạnh người này thấy nhẹ lòng, sáng đầu và có thêm cảm hứng.'",
          decodeA: "Dấu ấn Bản lĩnh: hãy đồng bộ giọng nói, ảnh đại diện và nhịp chốt lời gọn dứt khoát.",
          decodeB: "Dấu ấn Truyền sáng: sức mạnh của bạn nằm ở cảm giác nâng tầm người đối diện — thương hiệu cá nhân cực bền.",
          trait: "Dấu ấn cá nhân"
        },
        en: {
          q: "Right after you leave a room, which sentence do you want people saying about you?",
          optA: "'Sharp, utterly reliable, and everything they touch has taste.'",
          optB: "'Being around them makes you think clearer and feel inspired.'",
          decodeA: "Authority Signature: reinforce it through crisp pacing, clean visuals, and zero fluff.",
          decodeB: "Catalyst Signature: people never forget someone who makes them feel smarter in their own skin.",
          trait: "Reputation Echo"
        }
      },
      {
        id: "sc12",
        level: 3,
        proTease: true,
        rarityA: 31,
        vi: {
          q: "Nếu phải bỏ một thói quen giao tiếp để trở nên quyền lực hơn ngay tuần này, đó là:",
          optA: "Bỏ thói quen giải thích quá dài hoặc xin lỗi khi mình không làm sai.",
          optB: "Bỏ thói quen trả lời ngay lập tức — tập dừng 2 giây trước khi nói.",
          decodeA: "Năng lượng Không-Xin-Lỗi: câu ngắn, rõ và dừng đúng chỗ lập tức nhân đôi trọng lượng lời nói.",
          decodeB: "Quy tắc 2 Giây Vàng: khoảng lặng chủ động 2 giây báo hiệu sự tự chủ tuyệt đối mà không cần cố gồng.",
          trait: "Nâng cấp khí chất"
        },
        en: {
          q: "Drop one communication habit this week to immediately command more presence:",
          optA: "Over-explaining my decisions or apologizing when nothing is wrong.",
          optB: "Answering too fast — practice a calm 2-second pause before replying.",
          decodeA: "Zero-Overexplaining: concise statements followed by comfortable silence double perceived power.",
          decodeB: "The 2-Second Pause signals total self-command without saying a single extra word.",
          trait: "Presence Upgrade"
        }
      }
    ]
  },
  {
    id: "latenight",
    tone: "navy",
    art: "./art/deck-latenight.webp",
    blindModeReady: true,
    vi: {
      name: "Đêm Khuya & Đối Thoại 2 Người",
      tag: "WNRS × Paired · 12 thẻ",
      sub: "Bộ thẻ phá băng cực sâu dành cho 2 người — có chế độ Trả lời Ẩn rồi cùng mở."
    },
    en: {
      name: "Late-Night & 2-Person Deck",
      tag: "WNRS × Paired · 12 cards",
      sub: "Unforgettable escalating questions for two — includes Paired-style Blind Reveal."
    },
    cards: [
      {
        id: "ln1",
        level: 1,
        rarityA: 46,
        vi: {
          q: "Ấn tượng đầu tiên của người kia về tôi (hoặc tôi về họ) khác thực tế hiện tại ở điểm nào nhất?",
          optA: "Tưởng rất lạnh lùng/nghiêm túc nhưng hoá ra rất ấm và hài hước.",
          optB: "Tưởng vô tư dễ đoán nhưng bên trong suy nghĩ sâu và nhạy cảm hơn nhiều.",
          decodeA: "Độ lệch Vỏ – Lõi: càng thân nhau, lớp vỏ bảo vệ càng tan nhanh — dấu hiệu của không gian tin cậy cao.",
          decodeB: "Chiều sâu Ngầm: những cuộc trò chuyện sau 11 giờ đêm mới là lúc hai bạn chạm đúng tần số thật.",
          trait: "Ấn tượng thật"
        },
        en: {
          q: "How did your first impression of each other differ most from reality today?",
          optA: "Looked serious or guarded at first, turned out surprisingly warm and funny.",
          optB: "Looked carefree on the surface, turned out far deeper and more sensitive.",
          decodeA: "Shell-to-Core Shift: the faster the outer armor melts, the higher the psychological safety.",
          decodeB: "Hidden Depth: after-11pm conversations are where your real wavelength unlocks.",
          trait: "Real Impression"
        }
      },
      {
        id: "ln2",
        level: 1,
        rarityA: 39,
        vi: {
          q: "Nếu hai ta có 48 giờ hoàn toàn biến mất khỏi mọi thông báo công việc, bạn chọn làm gì?",
          optA: "Lái xe ra biển hoặc núi yên tĩnh, nấu ăn chậm và nói chuyện thâu đêm.",
          optB: "Bay ngẫu hứng sang một thành phố mới, đi bộ lạc phố ăn ngon và chụp ảnh.",
          decodeA: "Nhịp Sạc Tĩnh (Sanctuary Recharge): hai bạn gắn kết mạnh nhất qua sự tĩnh lặng và chăm sóc gần gũi.",
          decodeB: "Nhịp Sạc Khám Phá (Novelty Recharge): trải nghiệm mới lạ là chất xúc tác làm tình cảm luôn tươi như ngày đầu.",
          trait: "Nhịp nghỉ ngơi"
        },
        en: {
          q: "With 48 hours completely off-grid together, how would you spend it?",
          optA: "Quiet coast or cabin, slow cooking, and talking past midnight.",
          optB: "Spontaneous flight to an unfamiliar city, getting lost and chasing great food.",
          decodeA: "Sanctuary Recharge: stillness and unhurried presence deepen your bond fastest.",
          decodeB: "Novelty Recharge: shared adventure keeps chemistry vivid year after year.",
          trait: "Shared Rhythm"
        }
      },
      {
        id: "ln3",
        level: 1,
        rarityA: 35,
        vi: {
          q: "Khi đang áp lực nặng trong lòng, bạn muốn người ngồi cạnh mình làm gì nhất?",
          optA: "Chỉ ngồi cạnh yên tĩnh hoặc pha cho ly nước ấm, đừng hỏi dồn.",
          optB: "Hỏi nhẹ 'Muốn xả hết ra không?' và lắng nghe không phán xét.",
          decodeA: "Không gian Tĩnh: sự hiện diện không gây áp lực giúp hệ thần kinh dịu lại nhanh nhất.",
          decodeB: "Không gian Mở: được gọi tên nỗi nặng trong lòng ngay lúc đó cắt giảm 60% căng thẳng.",
          trait: "Cách nâng đỡ"
        },
        en: {
          q: "When you're carrying heavy stress, what is the best thing the person next to you can do?",
          optA: "Just sit quietly nearby or bring a warm drink — no rapid questions.",
          optB: "Gently ask 'Want to vent it out?' and listen without fixing.",
          decodeA: "Quiet Presence lets an overloaded nervous system reset without performance pressure.",
          decodeB: "Open Space cuts internal pressure in half the moment feelings can be spoken safely.",
          trait: "Support Style"
        }
      },
      {
        id: "ln4",
        level: 1,
        rarityA: 44,
        vi: {
          q: "Chi tiết nhỏ nào của đối phương khiến bạn âm thầm thích nhưng chưa từng nói ra?",
          optA: "Ánh mắt tập trung cao độ lúc họ say mê nói về thứ họ giỏi.",
          optB: "Cách họ tinh tế để ý một điều rất nhỏ mà người khác không thấy.",
          decodeA: "Lực hút Đam mê: năng lượng lúc một người sống đúng chất của họ luôn quyến rũ hơn mọi sự cố gắng.",
          decodeB: "Lực hút Chú tâm: cảm giác 'được nhìn thấy thật sự' là keo dán bền nhất giữa hai con người.",
          trait: "Chi tiết gây thương nhớ"
        },
        en: {
          q: "What tiny unmentioned detail about the other person do you secretly admire?",
          optA: "The way their eyes lock in when talking about something they love.",
          optB: "How they notice tiny details everyone else walks right past.",
          decodeA: "Passion Gravity: competence paired with genuine enthusiasm never stops being magnetic.",
          decodeB: "Attentive Care: feeling genuinely noticed is the strongest emotional glue two people share.",
          trait: "Secret Favorite"
        }
      },
      {
        id: "ln5",
        level: 2,
        rarityA: 32,
        vi: {
          q: "Nỗi sợ thầm kín nhất về tương lai 3 năm tới mà bạn hiếm khi kể với ai là gì?",
          optA: "Sợ bỏ lỡ thời điểm vàng để bứt phá sự nghiệp và tự do tài chính.",
          optB: "Sợ càng trưởng thành càng bận rộn rồi đánh mất sự gắn kết với người mình thương.",
          decodeA: "Áp lực Thời điểm Vàng: chia sẻ nỗi sợ này biến áp lực đơn độc thành kế hoạch có người đồng hành.",
          decodeB: "Nỗi sợ Trượt nhịp: nhận ra sớm giúp hai bạn chủ động giữ 1 buổi hẹn cố định mỗi tuần không bị công việc nuốt chửng.",
          trait: "Nỗi sợ 3 năm"
        },
        en: {
          q: "What quiet fear about the next 3 years do you rarely admit out loud?",
          optA: "Missing my peak window for career and financial breakthrough.",
          optB: "Getting so busy growing up that we drift apart from the people who matter.",
          decodeA: "Peak-Window Pressure: naming it turns lonely urgency into shared strategy.",
          decodeB: "Drift Awareness: protecting one sacred weekly ritual stops ambition from eroding closeness.",
          trait: "3-Year Fear"
        }
      },
      {
        id: "ln6",
        level: 2,
        rarityA: 38,
        vi: {
          q: "Trong mối quan hệ này, điều gì bạn nghĩ đối phương ĐANG HIỂU NHẦM nhẹ về mình?",
          optA: "Khi tôi im lặng không phải tôi giận — mà là não tôi đang cần xử lý riêng.",
          optB: "Khi tôi hỏi nhiều hoặc góp ý thẳng không phải kiểm soát — mà là vì tôi thật sự quan tâm.",
          decodeA: "Từ điển Im lặng: chỉ cần nhắn trước 1 câu 'Cho mình 20 phút sắp xếp đầu óc nhé' là xoá 90% hiểu lầm.",
          decodeB: "Từ điển Quan tâm: bọc góp ý bằng 1 câu xác nhận thiện chí giúp người nghe mở lòng thay vì phòng thủ.",
          trait: "Giải mã hiểu nhầm"
        },
        en: {
          q: "What is one small thing the other person might slightly misread about you?",
          optA: "My silence isn't anger — it's my brain sorting feelings privately.",
          optB: "My direct questions aren't control — they're how I show I care.",
          decodeA: "Silence Translator: one 5-word note ('Need 20 mins to think') erases 90% of false alarms.",
          decodeB: "Care Translator: framing directness with warmth turns defensiveness into teamwork.",
          trait: "Misread Signal"
        }
      },
      {
        id: "ln7",
        level: 2,
        rarityA: 31,
        vi: {
          q: "Nếu phải chấm điểm mức độ thật lòng của chính bạn tối nay (từ vỏ bọc đến trần trụi), bạn đang ở đâu?",
          optA: "Khoảng 70% — đủ sâu nhưng vẫn giữ vài góc riêng chưa tiện mở.",
          optB: "Trên 90% — chẳng còn gì phải giấu nếu người đối diện cũng mở lòng.",
          decodeA: "Nhịp Mở Có Chọn Lọc: sự tin cậy tăng theo tầng — mỗi lần mở thêm 10% an toàn sẽ kéo hai người gần gấp đôi.",
          decodeB: "Tần số Trần trụi: bạn trân trọng những cuộc đối thoại thật đến tận xương tuỷ hơn 100 buổi xã giao.",
          trait: "Độ mở tối nay"
        },
        en: {
          q: "Honestly rating your openness tonight from guarded to unfiltered, where are you?",
          optA: "Around 70% — real and warm, still keeping a few private corners locked.",
          optB: "90%+ — ready to drop all armor if the person across from me meets me there.",
          decodeA: "Layered Trust: trust compounds step by step; each safe 10% reveal doubles closeness.",
          decodeB: "Unfiltered Frequency: one fearless conversation beats a hundred polite evenings.",
          trait: "Openness Level"
        }
      },
      {
        id: "ln8",
        level: 2,
        rarityA: 40,
        vi: {
          q: "Điều điên rồ nhưng đáng nhớ nhất bạn muốn hai ta cùng làm trước khi bước sang tuổi mới?",
          optA: "Một dự án chung thật sự — cùng nhau xây thứ gì đó mang dấu ấn cả hai.",
          optB: "Một chuyến đi xa không lịch trình để sống chậm trọn vẹn 1 tuần.",
          decodeA: "Cộng hưởng Sáng tạo: cùng xây dựng 1 mục tiêu chung tiết lộ 100% tính cách thật và tạo niềm tự hào chung.",
          decodeB: "Cộng hưởng Ký ức: những khoảnh khắc rời khỏi quỹ đạo quen thuộc là thứ cả hai nhớ suốt 10 năm sau.",
          trait: "Lời hẹn chung"
        },
        en: {
          q: "What bold memory do you want to create together before next year ends?",
          optA: "Build a real creative or business project carrying both our fingerprints.",
          optB: "Take an unscheduled week-long trip far from routine.",
          decodeA: "Co-Creation Bond: building something real together multiplies mutual respect fast.",
          decodeB: "Memory Anchor: stepping outside routine creates stories you'll retell a decade later.",
          trait: "Shared Bucket"
        }
      },
      {
        id: "ln9",
        level: 3,
        proTease: true,
        rarityA: 26,
        vi: {
          q: "Nếu phải cảm ơn đối phương vì 1 điều họ làm thay đổi bạn tốt hơn — bạn sẽ nói gì?",
          optA: "Cách họ nhìn ra điểm mạnh mà chính tôi từng nghi ngờ bản thân.",
          optB: "Sự điềm tĩnh và chân thành khiến tôi học cách sống chậm và thật hơn.",
          decodeA: "Hiệu ứng Gương Nâng Tầm: ở cạnh người nhìn thấy phiên bản tốt nhất của bạn là đặc quyền lớn nhất cuộc đời.",
          decodeB: "Hiệu ứng Làm Dịu: tình cảm đích thực không làm cuộc đời ồn hơn — nó làm lòng bạn vững hơn.",
          trait: "Lời cảm ơn sâu"
        },
        en: {
          q: "If you thanked the other person for one way they changed you for the better, what would it be?",
          optA: "Seeing potential in me during moments I quietly doubted myself.",
          optB: "Their steadiness teaching me how to slow down and be more real.",
          decodeA: "Elevating Mirror: being seen at your highest ceiling transforms who you dare become.",
          decodeB: "Grounding Force: genuine love doesn't make life louder — it makes your core steadier.",
          trait: "Deep Gratitude"
        }
      },
      {
        id: "ln10",
        level: 3,
        proTease: true,
        rarityA: 30,
        vi: {
          q: "Câu hỏi khó nhất bạn muốn nghe câu trả lời 100% thành thật từ người đối diện ngay bây giờ:",
          optA: "'Có điều gì ở tôi khiến bạn từng ngại góp ý vì sợ tôi buồn không?'",
          optB: "'Trong mắt bạn, phiên bản tốt nhất của chúng ta 2 năm nữa trông thế nào?'",
          decodeA: "Cánh cửa Trưởng thành: câu hỏi này tháo bỏ mọi quả bom nổ chậm trước khi chúng kịp hình thành.",
          decodeB: "Đồng bộ Tầm nhìn: khi hai người nhìn thấy cùng 1 bức tranh 2 năm tới, mọi khó khăn hiện tại tự nhỏ đi phân nửa.",
          trait: "Câu hỏi đắt giá"
        },
        en: {
          q: "The single bravest question you want an unfiltered answer to right now:",
          optA: "'Is there anything about me you hesitated to mention because you didn't want to hurt me?'",
          optB: "'What does the best version of us look like 2 years from tonight?'",
          decodeA: "Growth Doorway: inviting honest feedback disarms hidden friction before it hardens.",
          decodeB: "Shared Horizon: aligning on a 2-year picture shrinks today's small clashes in half.",
          trait: "Brave Question"
        }
      },
      {
        id: "ln11",
        level: 3,
        proTease: true,
        rarityA: 34,
        vi: {
          q: "Giữa hai lựa chọn: luôn đồng thuận êm ấm hay dám tranh luận sắc bén để cùng lớn lên?",
          optA: "Dám tranh luận thẳng trên nền tôn trọng — êm ấm giả tạo sớm muộn cũng rạn.",
          optB: "Ưu tiên giữ ấm và chọn đúng thời điểm dịu dàng để góp ý.",
          decodeA: "Đối thoại Sắc bén: va chạm lành mạnh tạo ra sự thấu hiểu sâu gấp 5 lần sự lịch sự bề mặt.",
          decodeB: "Đối thoại Êm sâu: sự dịu dàng đúng lúc giúp sự thật đi thẳng vào tim mà không làm xước lòng tự trọng.",
          trait: "Kiểu đồng hành"
        },
        en: {
          q: "Which builds a stronger bond: smooth harmony or fearless honest debates?",
          optA: "Respectful direct debates — polite silence eventually cracks.",
          optB: "Warm harmony first, timing hard truths gently so they truly land.",
          decodeA: "Constructive Friction forges 5x deeper trust than surface politeness.",
          decodeB: "Gentle Precision delivers honesty without bruising dignity.",
          trait: "Bond Philosophy"
        }
      },
      {
        id: "ln12",
        level: 3,
        proTease: true,
        rarityA: 29,
        vi: {
          q: "Sau cuộc trò chuyện tối nay, 1 điều nhỏ nào bạn muốn cả hai bắt đầu giữ thành thói quen chung?",
          optA: "Mỗi tuần dành 30 phút không điện thoại hỏi nhau 1 câu thật sâu.",
          optB: "Thống nhất 1 mật mã hạ nhiệt khi cả hai bắt đầu mệt hoặc căng.",
          decodeA: "Nghi thức Kết nối Tuần: chỉ 30 phút không màn hình giữ kết nối bền hơn mọi món quà đắt tiền.",
          decodeB: "Mật mã Hạ nhiệt: công cụ đơn giản nhất giúp bảo vệ tình cảm trước những ngày áp lực công việc đỉnh điểm.",
          trait: "Nghi thức mới"
        },
        en: {
          q: "After tonight, what one tiny ritual should you turn into a shared habit?",
          optA: "30 phone-free minutes every week asking one real question.",
          optB: "One shared ceasefire code word whenever stress runs high.",
          decodeA: "Weekly Depth Ritual protects intimacy better than grand occasional gestures.",
          decodeB: "Ceasefire Code Word shields the relationship on your hardest work weeks.",
          trait: "New Ritual"
        }
      }
    ]
  }
];

// RAPID-FIRE "THIS OR THAT" DICHOTOMY DECK (DIMENSIONAL / TINDER-FOR-PSYCHOLOGY MECHANIC)
// 30 addictive 1-second instinct dilemmas — live crowd rarity % + live 5-axis micro-DNA calibration!
export const RAPID_DILEMMAS = [
  { id: "r1", axis: "bold", pctA: 31, vi: { q: "Nhảy việc sang dự án mới rủi ro cao gấp 3 lương, hay ở lại nắm chắc vị trí trưởng nhóm?", a: "Nhảy sang ván lớn", b: "Giữ chắc vị thế" }, en: { q: "Leap to a risky 3x-upside venture or lock in a guaranteed leadership promotion?", a: "Take the 3x leap", b: "Lock the steady title" } },
  { id: "r2", axis: "direct", pctA: 38, vi: { q: "Nghe sự thật mất lòng ngay hôm nay, hay để sự êm ấm kéo dài thêm 6 tháng?", a: "Sự thật ngay lập tức", b: "Giữ nhịp êm dịu" }, en: { q: "Hear a painful truth today or preserve smooth harmony for 6 more months?", a: "Unfiltered truth now", b: "Keep the peace" } },
  { id: "r3", axis: "solo", pctA: 44, vi: { q: "Tự xây 100% theo gu mình với tốc độ vừa phải, hay chia 50% cổ phần để đi nhanh gấp 4?", a: "Giữ trọn quyền kiểm soát", b: "Chia quyền để bứt tốc" }, en: { q: "Keep 100% control at steady pace or split 50% to scale 4x faster?", a: "Keep 100% control", b: "Split for 4x speed" } },
  { id: "r4", axis: "depth", pctA: 29, vi: { q: "Có 3 người bạn tri kỷ hiểu tận ruột gan, hay mạng lưới 300 mối quan hệ quyền lực?", a: "3 tri kỷ sâu sắc", b: "300 kết nối đòn bẩy" }, en: { q: "3 ride-or-die confidants or 300 high-leverage power contacts?", a: "3 deep confidants", b: "300 power contacts" } },
  { id: "r5", axis: "wealth", pctA: 36, vi: { q: "Biết chính xác ngày mình đạt tự do tài chính, hay giữ bất ngờ của hành trình?", a: "Biết rõ ngày đích", b: "Tận hưởng bất ngờ" }, en: { q: "Know the exact date you hit financial freedom or keep the journey unscripted?", a: "Know the exact date", b: "Keep it unscripted" } },
  { id: "r6", axis: "bold", pctA: 27, vi: { q: "Thất bại công khai để học bài học 10 năm trong 1 tháng, hay đi an toàn chậm 5 năm?", a: "Vấp nhanh học sâu", b: "Đi chắc không trượt" }, en: { q: "Fail publicly and learn a decade in 30 days, or advance safely over 5 years?", a: "Fail fast, learn deep", b: "Advance safely" } },
  { id: "r7", axis: "direct", pctA: 42, vi: { q: "Yêu người đọc vị bạn chỉ qua 1 ánh nhìn, hay người luôn hỏi rõ bạn cần gì?", a: "Đọc vị bằng ánh nhìn", b: "Hỏi thẳng rõ ràng" }, en: { q: "Date someone who reads your eyes or someone who always asks directly?", a: "Read my eyes", b: "Ask directly" } },
  { id: "r8", axis: "solo", pctA: 33, vi: { q: "Làm việc đỉnh cao lúc 1 giờ sáng một mình, hay 6 giờ sáng đón bình minh?", a: "1 giờ sáng tĩnh lặng", b: "6 giờ sáng tinh khôi" }, en: { q: "Peak creative flow at 1am solo or 6am fresh morning light?", a: "1am quiet zone", b: "6am sunrise clarity" } },
  { id: "r9", axis: "depth", pctA: 35, vi: { q: "Đọc được suy nghĩ thật của người đối diện trong 10 giây, hay quay ngược 1 quyết định cũ?", a: "Đọc suy nghĩ 10 giây", b: "Sửa 1 quyết định cũ" }, en: { q: "Read someone's unfiltered thoughts for 10s or undo 1 past decision?", a: "Read thoughts 10s", b: "Undo 1 decision" } },
  { id: "r10", axis: "wealth", pctA: 28, vi: { q: "Tiền nhiều nhưng lịch kín mít 12 tiếng/ngày, hay thu nhập khá nhưng 100% làm chủ lịch?", a: "Tiền cực cao · lịch dày", b: "Thu nhập tốt · tự do lịch" }, en: { q: "Massive pay with packed 12h days or strong pay with 100% calendar freedom?", a: "Max pay, full schedule", b: "Strong pay, free time" } },
  { id: "r11", axis: "bold", pctA: 41, vi: { q: "Đứng trên sân khấu nói trước 5.000 người, hay ngồi sau cánh gà đạo diễn cả show?", a: "Cầm micro sân khấu", b: "Đạo diễn sau cánh gà" }, en: { q: "Command a stage of 5,000 or direct the entire show from behind the scenes?", a: "Take the mic", b: "Direct backstage" } },
  { id: "r12", axis: "direct", pctA: 34, vi: { q: "Bị hiểu nhầm nhưng giữ im lặng cho thời gian trả lời, hay đính chính dứt khoát ngay?", a: "Để kết quả trả lời", b: "Đính chính rõ ngay" }, en: { q: "Let results clear up a rumor over time or correct the record immediately?", a: "Let results speak", b: "Correct it immediately" } },
  { id: "r13", axis: "solo", pctA: 46, vi: { q: "Đi du lịch một mình tới nơi hoàn toàn lạ, hay đi cùng nhóm bạn thân quen thuộc?", a: "Solo khám phá", b: "Cùng hội thân" }, en: { q: "Solo trip to an unfamiliar country or group getaway with close friends?", a: "Solo exploration", b: "Close-friend trip" } },
  { id: "r14", axis: "depth", pctA: 32, vi: { q: "Một mối tình mãnh liệt khó quên 1 năm, hay tình yêu bình yên bền bỉ 10 năm?", a: "Mãnh liệt khó quên", b: "Bình yên bền bỉ" }, en: { q: "One unforgettable electric year or ten peaceful grounded years?", a: "Electric intensity", b: "Grounded decade" } },
  { id: "r15", axis: "wealth", pctA: 39, vi: { q: "Chi 50 triệu học từ người giỏi nhất ngành trong 3 ngày, hay tự tiết kiệm nghiên cứu 6 tháng?", a: "Mua tốc độ 3 ngày", b: "Tự nghiên cứu 6 tháng" }, en: { q: "Invest \$2k to learn from the best in 3 days or self-study free for 6 months?", a: "Buy 3-day speed", b: "Self-study 6 months" } },
  { id: "r16", axis: "bold", pctA: 30, vi: { q: "Tạo ra xu hướng mới chấp nhận bị chê ban đầu, hay tối ưu xu hướng đang thắng để hái tiền?", a: "Tạo luật chơi mới", b: "Tối ưu sóng đang lên" }, en: { q: "Invent a weird new category or perfect a proven booming wave?", a: "Invent new rules", b: "Master proven wave" } },
  { id: "r17", axis: "direct", pctA: 37, vi: { q: "Tha thứ nhưng không bao giờ tin như cũ, hay cắt đứt sạch sẽ ngay lần đầu phản bội?", a: "Tha thứ nhưng giữ khoảng cách", b: "Cắt đứt dứt khoát" }, en: { q: "Forgive while keeping permanent distance, or cut ties cleanly on strike one?", a: "Forgive with walls", b: "Clean permanent cut" } },
  { id: "r18", axis: "solo", pctA: 31, vi: { q: "Sống ở một siêu đô thị nhịp nhanh đầy cơ hội, hay thành phố biển yên tĩnh làm việc từ xa?", a: "Siêu đô thị bứt tốc", b: "Phố biển làm từ xa" }, en: { q: "Fast electric megacity or calm coastal city working remotely?", a: "Electric megacity", b: "Calm coastal remote" } },
  { id: "r19", axis: "depth", pctA: 43, vi: { q: "Được người khác nể phục trí tuệ, hay được yêu quý vì năng lượng ấm áp?", a: "Được nể vì trí tuệ", b: "Được yêu vì ấm áp" }, en: { q: "Be deeply respected for sharp intellect or adored for warm energy?", a: "Respected for mind", b: "Adored for warmth" } },
  { id: "r20", axis: "wealth", pctA: 26, vi: { q: "Đầu tư vào tài sản an toàn tăng 10%/năm, hay dồn lực xây doanh nghiệp riêng của mình?", a: "Tăng đều an toàn", b: "Dồn lực xây của riêng" }, en: { q: "Compound steadily at 10% annually or pour capital into your own venture?", a: "Steady compounding", b: "Bet on own venture" } },
  { id: "r21", axis: "bold", pctA: 40, vi: { q: "Chốt quyết định quan trọng bằng 70% dữ liệu ngay hôm nay, hay chờ đủ 95% dữ liệu tuần sau?", a: "Chốt ngay ở 70%", b: "Đợi chắc 95%" }, en: { q: "Decide today with 70% data or wait a week for 95% certainty?", a: "Move at 70%", b: "Wait for 95%" } },
  { id: "r22", axis: "direct", pctA: 33, vi: { q: "Nói 'Không' gọn lỏn không giải thích, hay từ chối khéo kèm một lý do mềm?", a: "'Không' ngắn gọn", b: "Từ chối mềm khéo" }, en: { q: "A crisp 'No' with zero excuses or a soft diplomatic decline?", a: "Crisp short 'No'", b: "Soft diplomatic decline" } },
  { id: "r23", axis: "solo", pctA: 35, vi: { q: "Đọc 1 cuốn sách sâu trong im lặng, hay nghe 1 podcast sắc bén khi di chuyển?", a: "Đọc sâu tĩnh lặng", b: "Nghe nhanh khi di chuyển" }, en: { q: "Read one deep book in silence or absorb sharp podcasts on the move?", a: "Deep silent book", b: "Sharp audio on move" } },
  { id: "r24", axis: "depth", pctA: 29, vi: { q: "Biết mọi điểm mù xấu nhất của bản thân, hay chỉ biết đúng 1 thiên phú lớn nhất?", a: "Biết sạch điểm mù", b: "Biết 1 thiên phú đỉnh" }, en: { q: "See every hidden blindspot or uncover your single greatest superpower?", a: "See all blindspots", b: "Unlock top superpower" } },
  { id: "r25", axis: "wealth", pctA: 45, vi: { q: "Sở hữu ngôi nhà tối giản tuyệt đẹp ở quê hương, hay 2 vali sống khắp thế giới 3 năm?", a: "Tổ ấm tối giản cố định", b: "2 vali đi khắp thế giới" }, en: { q: "Own a serene architectural home base or live from 2 bags globally for 3 years?", a: "Serene home base", b: "2-bag global nomad" } },
  { id: "r26", axis: "bold", pctA: 34, vi: { q: "Cộng sự thiên tài nhưng hơi khó tính, hay đồng đội dễ thương nhưng tốc độ trung bình?", a: "Thiên tài sắc cạnh", b: "Đồng đội êm hoà" }, en: { q: "A brilliant sharp-edged co-founder or a sweet steady teammate?", a: "Sharp-edged genius", b: "Warm steady peer" } },
  { id: "r27", axis: "direct", pctA: 38, vi: { q: "Góp ý công khai để cả đội cùng lớn, hay kéo riêng ra nói 1-1 giữ thể diện?", a: "Thẳng minh bạch cả đội", b: "1-1 giữ thể diện" }, en: { q: "Transparent team feedback or private 1-on-1 dignity first?", a: "Open team candor", b: "Private 1-on-1" } },
  { id: "r28", axis: "solo", pctA: 41, vi: { q: "Tắt hết mạng xã hội 30 ngày để bứt dự án lớn, hay xây thương hiệu cá nhân mỗi ngày?", a: "Ẩn mình 30 ngày bứt tốc", b: "Xuất hiện đều mỗi ngày" }, en: { q: "Go dark 30 days to ship something huge, or build public brand daily?", a: "30-day monk mode", b: "Daily public signal" } },
  { id: "r29", axis: "depth", pctA: 31, vi: { q: "Tin vào trực giác lần gặp đầu tiên, hay chỉ tin sau 3 lần thấy họ xử lý khủng hoảng?", a: "Trực giác giây đầu", b: "Quan sát qua khủng hoảng" }, en: { q: "Trust your first-meeting gut feeling or judge only after watching them handle stress?", a: "First-sight instinct", b: "Proof under stress" } },
  { id: "r30", axis: "wealth", pctA: 37, vi: { q: "Lập tức nhận 1 tỷ hôm nay, hay 50% cơ hội nhận 5 tỷ sau 12 tháng?", a: "Nhận chắc 1 tỷ ngay", b: "50% lấy 5 tỷ năm sau" }, en: { q: "Guaranteed \$50k today or 50% shot at \$250k in 12 months?", a: "Guaranteed \$50k now", b: "50% shot at \$250k" } }
];

// HOW WE FEEL (RULER FRAMEWORK) — 12 NUANCED EMOTIONAL STATES MAPPED CLEANLY TO THE 4 BACKEND BUCKETS
export const NUANCED_MOODS = {
  vi: [
    { id: "laser", bucket: "focused", quad: "high-calm", label: "Sắc bén", desc: "Đầu sáng · tập trung cao" },
    { id: "grounded", bucket: "focused", quad: "low-calm", label: "Vững tâm", desc: "Bình tĩnh · kiểm soát tốt" },
    { id: "decisive", bucket: "focused", quad: "high-calm", label: "Quyết đoán", desc: "Sẵn sàng chốt việc lớn" },
    { id: "electric", bucket: "inspired", quad: "high-pos", label: "Hứng khởi", desc: "Ý tưởng bật liên tục" },
    { id: "curious", bucket: "inspired", quad: "high-pos", label: "Tò mò", desc: "Muốn khám phá góc mới" },
    { id: "warm", bucket: "inspired", quad: "low-pos", label: "Ấm lòng", desc: "Cởi mở · dễ kết nối" },
    { id: "overloaded", bucket: "scattered", quad: "high-neg", label: "Quá tải", desc: "Quá nhiều vòng lặp mở" },
    { id: "restless", bucket: "scattered", quad: "high-neg", label: "Bồn chồn", desc: "Sốt ruột muốn đi nhanh" },
    { id: "torn", bucket: "scattered", quad: "high-neg", label: "Giằng co", desc: "Đang cân nhắc 2 hướng" },
    { id: "drained", bucket: "drained", quad: "low-neg", label: "Cạn pin", desc: "Cần tách khỏi màn hình" },
    { id: "guarded", bucket: "drained", quad: "low-neg", label: "Khép kín", desc: "Muốn ở một mình yên tĩnh" },
    { id: "foggy", bucket: "drained", quad: "low-neg", label: "Mơ hồ", desc: "Thiếu 1 điểm neo rõ ràng" }
  ],
  en: [
    { id: "laser", bucket: "focused", quad: "high-calm", label: "Laser Sharp", desc: "Clear · locked in" },
    { id: "grounded", bucket: "focused", quad: "low-calm", label: "Grounded", desc: "Calm · steady control" },
    { id: "decisive", bucket: "focused", quad: "high-calm", label: "Decisive", desc: "Ready to execute" },
    { id: "electric", bucket: "inspired", quad: "high-pos", label: "Electric", desc: "Ideas firing fast" },
    { id: "curious", bucket: "inspired", quad: "high-pos", label: "Curious", desc: "Hungry to explore" },
    { id: "warm", bucket: "inspired", quad: "low-pos", label: "Warm", desc: "Open · magnetic" },
    { id: "overloaded", bucket: "scattered", quad: "high-neg", label: "Overloaded", desc: "Too many open tabs" },
    { id: "restless", bucket: "scattered", quad: "high-neg", label: "Restless", desc: "Itching to accelerate" },
    { id: "torn", bucket: "scattered", quad: "high-neg", label: "Torn", desc: "Pulled two ways" },
    { id: "drained", bucket: "drained", quad: "low-neg", label: "Drained", desc: "Low social battery" },
    { id: "guarded", bucket: "drained", quad: "low-neg", label: "Guarded", desc: "Craving solo quiet" },
    { id: "foggy", bucket: "drained", quad: "low-neg", label: "Foggy", desc: "Need one crisp anchor" }
  ]
};

// ARCHETYPE COLLECTOR GALLERY (DIMENSIONAL / 16PERSONALITIES RETENTION SYSTEM)
export const ARCHETYPE_GALLERY = [
  {
    id: "architect",
    unlockApp: "polarity",
    art: "./art/polarity-hero.webp",
    vi: { name: "Kiến Trúc Sư Bản Lĩnh", sub: "Cấu trúc · Làm chủ nhịp độ", rare: "Hiếm 14%" },
    en: { name: "Sovereign Architect", sub: "Structure · Precision Drive", rare: "Rare 14%" }
  },
  {
    id: "visionary",
    unlockApp: "mindmirror",
    art: "./art/mindmirror-hero.webp",
    vi: { name: "Nhà Phá Luật Thiên Tài", sub: "Nguyên lý gốc · Nhìn trước sóng", rare: "Hiếm 11%" },
    en: { name: "First-Principles Visionary", sub: "Genius Curve · Pattern Leap", rare: "Rare 11%" }
  },
  {
    id: "magnet",
    unlockApp: "firstglance",
    art: "./art/firstglance-hero.webp",
    vi: { name: "Tâm Điểm 0,3 Giây", sub: "Khí chất quang học · Tin cậy cao", rare: "Hiếm 18%" },
    en: { name: "300ms Presence Magnet", sub: "Optical Trust · Calm Aura", rare: "Rare 18%" }
  },
  {
    id: "sage",
    unlockApp: "mindage",
    art: "./art/mindage-hero.webp",
    vi: { name: "Linh Hồn Đi Trước Tuổi", sub: "4 Mốc tuổi · Ranh giới vững", rare: "Hiếm 16%" },
    en: { name: "Old-Soul Strategist", sub: "4-Age Alignment · Calm Edge", rare: "Rare 16%" }
  }
];

export function loadVaultState() {
  try {
    const raw = localStorage.getItem(VAULT_STORAGE_KEY);
    if (!raw) {
      return { answeredCards: {}, savedCards: [], rapidAnswers: {}, xp: 0, streakDays: 1, lastDay: "" };
    }
    const parsed = JSON.parse(raw);
    return {
      answeredCards: parsed.answeredCards || {},
      savedCards: Array.isArray(parsed.savedCards) ? parsed.savedCards : [],
      rapidAnswers: parsed.rapidAnswers || {},
      xp: Number(parsed.xp || 0),
      streakDays: Number(parsed.streakDays || 1),
      lastDay: parsed.lastDay || ""
    };
  } catch {
    return { answeredCards: {}, savedCards: [], rapidAnswers: {}, xp: 0, streakDays: 1, lastDay: "" };
  }
}

export function saveVaultState(next) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const updated = { ...next, lastDay: today };
    localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return next;
  }
}

export function computeRapidTraits(rapidAnswers, lang = "vi") {
  const en = lang === "en";
  const counts = {
    bold: { a: 0, tot: 0 },
    direct: { a: 0, tot: 0 },
    solo: { a: 0, tot: 0 },
    depth: { a: 0, tot: 0 },
    wealth: { a: 0, tot: 0 }
  };
  for (const d of RAPID_DILEMMAS) {
    const pick = rapidAnswers[d.id];
    if (!pick) continue;
    counts[d.axis].tot += 1;
    if (pick === "A") counts[d.axis].a += 1;
  }
  const score = (k) => (counts[k].tot === 0 ? 50 : Math.round((counts[k].a / counts[k].tot) * 100));
  return [
    { key: "bold", label: en ? "Risk Velocity" : "Độ liều đột phá", val: score("bold"), tot: counts.bold.tot },
    { key: "direct", label: en ? "Radical Candor" : "Độ thẳng trực diện", val: score("direct"), tot: counts.direct.tot },
    { key: "solo", label: en ? "Sovereign Autonomy" : "Độ độc lập tự chủ", val: score("solo"), tot: counts.solo.tot },
    { key: "depth", label: en ? "Depth Craving" : "Khao khát chiều sâu", val: score("depth"), tot: counts.depth.tot },
    { key: "wealth", label: en ? "Leverage Instinct" : "Tư duy đòn bẩy tiền", val: score("wealth"), tot: counts.wealth.tot }
  ];
}
