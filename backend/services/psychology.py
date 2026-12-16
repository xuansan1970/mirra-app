from __future__ import annotations
from typing import Any


def compute_base_profile(app_key: str, payload: dict[str, Any], lang: str = "vi") -> dict[str, Any]:
    en = lang == "en"
    answers = payload.get("answers") or []

    if app_key == "polarity":
        m = sum(int(a.get("m", 12)) for a in answers) if answers else 68
        f = sum(int(a.get("f", 12)) for a in answers) if answers else 32
        act = sum(int(a.get("a", 14)) for a in answers) if answers else 72
        total = max(1, m + f)
        mp = max(15, min(88, round((m / total) * 100)))
        fp = 100 - mp
        ap = max(20, min(92, round((act / max(1, len(answers) * 22)) * 100))) if answers else 72

        if mp >= 62:
            title = "The Architect (Structured)" if en else "Nhóm Kiến Tạo (Nam tính trội)"
            half_free = (
                "You bring rare structure, crisp boundaries, and fast composure when everyone else hesitates. People instinctively lean on your direction."
                if en
                else "Bạn nổi trội ở tư duy rành mạch, giữ trục rất vững và ra quyết định sắc bén ngay khi xung quanh bối rối."
            )
            cliffhanger = (
                "Yet 1 hidden reflex under acute pressure flips this polarity and quietly fuels 60% of friction in your closest bonds..."
                if en
                else "Nhưng có đúng 1 phản xạ ngầm khi bị áp lực đang làm lật ngược cực năng lượng này và gây ra 60% ma sát trong các mối quan hệ gần nhất của bạn..."
            )
            deep_text = (
                "When cornered, your intuitive receptivity locks shut. You default into solo-control mode, carrying heavy weight alone while unintentionally making people who care about you feel shut out."
                if en
                else "Khi bị dồn vào chân tường, phần trực giác và cảm xúc của bạn tự động đóng khoá. Bạn chuyển sang chế độ tự gánh một mình và vô tình khiến người muốn quan tâm cảm thấy bị đẩy ra ngoài."
            )
            do_list = (
                ["Ask 'Do you want solutions or just listening?' before advising.", "Protect 1 unscheduled hour every week to let intuition surface."]
                if en
                else ["Hỏi 'Bạn cần gỡ cách hay chỉ cần mình nghe?' trước khi đưa giải pháp.", "Giữ 1 buổi mỗi tuần không lịch trình để trực giác lên tiếng."]
            )
            dont_list = (
                ["Do not hide half-formed struggles until burnout hits.", "Do not mistake emotional silence for strength."]
                if en
                else ["Đừng giấu hết áp lực một mình cho tới khi kiệt sức.", "Đừng nhầm giữa sự im lặng chịu đựng và sự bản lĩnh."]
            )
            addons = [
                {
                    "q": "Who magnetizes you most — and who drains you fastest?" if en else "Kiểu người nào hút bạn mạnh nhất — và ai làm bạn cạn pin nhanh nhất?",
                    "a": (
                        "You are magnetized by warm, expressive, high-intuition partners who soften your guarded pace — and drained fastest by passive-aggressive communicators who hide what they want."
                        if en
                        else "Bạn bị hút mạnh nhất bởi người ấm áp, trực giác tinh tế — người làm dịu nhịp căng thẳng bạn hay giấu. Ngược lại, kiểu người nói bóng gió, thiếu thẳng thắn sẽ rút cạn năng lượng của bạn cực nhanh."
                    ),
                },
                {
                    "q": "What hidden side takes over during arguments or money stress?" if en else "Khi cãi nhau hoặc căng thẳng tiền bạc, cực ẩn nào điều khiển bạn?",
                    "a": (
                        "Under conflict, structured minds flip into abrupt emotional cuts — making final calls too fast just to end tension. Rule: enforce a 20-minute pause before closing any heated talk."
                        if en
                        else "Khi xung đột cao, người thiên lý trí thường bất ngờ cắt đứt cực đoan chỉ để chấm dứt cảm giác khó chịu. Quy tắc gỡ: dừng đúng 20 phút trước khi chốt bất kỳ quyết định nào lúc nóng."
                    ),
                },
            ]
        elif fp >= 62:
            title = "The Resonator (Intuitive)" if en else "Nhóm Thấu Cảm (Nữ tính trội)"
            half_free = (
                "Your emotional radar picks up subtle shifts in tone, trust, and intention long before anyone puts them into words."
                if en
                else "Radar trực giác của bạn đọc vị rất nhanh thay đổi nhỏ nhất trong thái độ và ẩn ý đối phương trước cả khi họ mở lời."
            )
            cliffhanger = (
                "However, 1 quiet reflex under pressure turns this gift into silent exhaustion — and causes you to say yes when you mean no..."
                if en
                else "Tuy nhiên có 1 phản xạ âm thầm khi bị áp lực biến thế mạnh này thành sự kiệt sức — khiến bạn hay gật đầu lúc bên trong muốn từ chối..."
            )
            deep_text = (
                "When tension rises, you absorb other people's moods as personal responsibility, delaying firm boundaries until sudden withdrawal feels like your only escape."
                if en
                else "Khi căng thẳng dồn lên, bạn dễ hấp thụ tâm trạng người khác thành trách nhiệm của mình, trì hoãn đặt ranh giới cho tới lúc cạn kiệt rồi đột ngột rút lui."
            )
            do_list = (
                ["Write 1 non-negotiable boundary before agreeing to new favors.", "Pick 1 high-impact task each morning before opening messages."]
                if en
                else ["Chốt rõ 1 ranh giới trước khi nhận thêm việc từ người khác.", "Chọn xong 1 việc quan trọng nhất mỗi sáng trước khi mở tin nhắn."]
            )
            dont_list = (
                ["Do not confuse understanding someone with rescuing them.", "Do not swallow small frustrations until they explode."]
                if en
                else ["Đừng nhầm giữa 'hiểu bạn buồn' và 'phải gánh thay bạn'.", "Đừng nuốt các khó chịu nhỏ cho tới lúc dứt áo đột ngột."]
            )
            addons = [
                {
                    "q": "Who magnetizes you most — and who drains you fastest?" if en else "Kiểu người nào hút bạn mạnh nhất — và ai làm bạn cạn pin nhanh nhất?",
                    "a": (
                        "You naturally gravitate toward calm, clear-cut decision makers who provide steady direction — and burn out fastest around emotionally inconsistent partners."
                        if en
                        else "Bạn bị hút mạnh nhất bởi người điềm tĩnh, dứt khoát và nhất quán — tạo khung an toàn để bạn thả lỏng. Người thất thường cảm xúc sẽ làm bạn cạn năng lượng nhanh nhất."
                    ),
                },
                {
                    "q": "What hidden side takes over during arguments or money stress?" if en else "Khi cãi nhau hoặc căng thẳng tiền bạc, cực ẩn nào điều khiển bạn?",
                    "a": (
                        "Under financial or relational pressure, intuitive minds freeze and over-analyze worst-case scripts. Ground yourself with 3 concrete facts written on paper before reacting."
                        if en
                        else "Dưới áp lực tiền bạc hay mâu thuẫn, người trực giác dễ đóng băng vì tự vẽ quá nhiều kịch bản xấu. Hãy viết đúng 3 sự thật có số liệu ra giấy trước khi phản hồi."
                    ),
                },
            ]
        else:
            title = "The Integrator (Dual Balance)" if en else "Nhóm Chuyển Hoá (Cân bằng hiếm)"
            half_free = (
                "Rare dual-axis balance: you switch smoothly between sharp execution at work and warm intuition in close relationships."
                if en
                else "Tỷ lệ cân bằng hiếm gặp: bạn chuyển mạch mượt giữa sự dứt khoát sắc lạnh trong công việc và độ tinh tế ấm áp với người thân."
            )
            cliffhanger = (
                "Yet being capable in both roles creates 1 silent trap that makes people offload twice the emotional and strategic weight onto you..."
                if en
                else "Nhưng làm tốt cả hai vai lại tạo ra đúng 1 cái bẫy ngầm khiến người xung quanh tự động dồn gấp đôi trách nhiệm lên vai bạn..."
            )
            deep_text = (
                "Because you adapt effortlessly, teams and partners expect you to be both the strategist and the emotional caretaker — leaving very little room where you get to simply lean back."
                if en
                else "Vì bạn xoay sở quá linh hoạt, cả đồng nghiệp lẫn người thương đều mặc định bạn vừa là chỗ dựa lý trí, vừa là người xoa dịu cảm xúc — lâu ngày sinh cảm giác cô đơn ngầm."
            )
            do_list = (
                ["State openly which role you want in shared decisions.", "Guard 20 minutes of quiet decompression after social days."]
                if en
                else ["Nói thẳng vai trò bạn muốn nhận trong các quyết định chung.", "Giữ 20 phút yên tĩnh tuyệt đối sau những ngày giao tiếp dày."]
            )
            dont_list = (
                ["Do not automatically fill every awkward silence.", "Do not carry two roles when nobody asked."]
                if en
                else ["Đừng tự đứng ra chữa cháy mọi khoảng lặng khó xử.", "Đừng âm thầm gánh hai vai khi chưa thống nhất."]
            )
            addons = [
                {
                    "q": "Who magnetizes you most — and who drains you fastest?" if en else "Kiểu người nào hút bạn mạnh nhất — và ai làm bạn cạn pin nhanh nhất?",
                    "a": (
                        "You thrive with emotionally mature peers who match your adaptability — and lose interest fast with rigid people who lock you into one static role."
                        if en
                        else "Bạn chỉ thật sự bền lâu với người trưởng thành cảm xúc và linh hoạt tương đương — rất nhanh mệt với người cứng nhắc ép bạn vào một vai cố định."
                    ),
                },
                {
                    "q": "What hidden side takes over during arguments or money stress?" if en else "Khi cãi nhau hoặc căng thẳng tiền bạc, cực ẩn nào điều khiển bạn?",
                    "a": (
                        "You oscillate between hyper-logical detachment and sudden emotional overload. Name your need in one direct sentence instead of over-accommodating."
                        if en
                        else "Bạn dễ dao động giữa thái độ lạnh lùng phân tích và bùng nổ cảm xúc dồn nén. Hãy nói thẳng nhu cầu của mình trong 1 câu ngắn thay vì nhường nhịn vòng vo."
                    ),
                },
            ]

        return {
            "app_key": "polarity",
            "hero_num": f"{mp}% / {fp}%",
            "hero_sub": "Masculine · Feminine" if en else "Tỷ lệ Nam · Nữ tính",
            "title": title,
            "half_free": half_free,
            "cliffhanger": cliffhanger,
            "metrics": {"mp": mp, "fp": fp, "ap": ap, "score": max(mp, fp)},
            "bento": [
                {"l": "Structure" if en else "Cấu trúc", "v": f"{mp}%", "p": mp, "c": ""},
                {"l": "Intuition" if en else "Trực giác", "v": f"{fp}%", "p": fp, "c": "teal"},
                {"l": "Drive" if en else "Chủ động", "v": f"{ap}%", "p": ap, "c": "orange"},
                {"l": "Balance" if en else "Linh hoạt", "v": f"{100 - abs(mp - fp)}%", "p": 100 - abs(mp - fp), "c": "green"},
            ],
            "deep_title": "Hidden Polarity Shift Under Stress" if en else "50% còn lại: Bản năng ẩn khi bị áp lực",
            "deep_text": deep_text,
            "do_list": do_list,
            "dont_list": dont_list,
            "addons": addons,
        }

    if app_key == "mindmirror":
        totals = {"einstein": 0, "edison": 0, "davinci": 0, "tesla": 0}
        for a in answers:
            sc = a.get("s") or {}
            for k in totals:
                totals[k] += int(sc.get(k, 14))
        if not answers:
            totals = {"einstein": 116, "edison": 88, "davinci": 94, "tesla": 90}
        max_raw = max(1, len(answers) * 28 if answers else 135)
        pcts = {k: max(48, min(96, round((v / max_raw) * 100))) for k, v in totals.items()}
        top_key = max(pcts, key=pcts.get)
        top_score = pcts[top_key]
        avg_ms = payload.get("avg_ms") or 2600
        sec = round(max(0.6, float(avg_ms) / 1000.0), 1)
        g_meta = {
            "einstein": {
                "name": "Albert Einstein",
                "note": "First-principles questioning & cutting complexity to one clean truth." if en else "Đặt câu hỏi từ nguyên lý gốc & gọt sạch chi tiết nhiễu.",
                "gap": "Waiting for a spotless mental model slows down small real-world proofs." if en else "Thói quen chờ mô hình thật hoàn chỉnh làm chậm bước tung bản thử ra thị trường.",
            },
            "edison": {
                "name": "Thomas Edison",
                "note": "Relentless iteration & packaging ideas so millions gladly pay." if en else "Thử sai tốc độ cao & đóng gói dễ bán cho hàng triệu người bình thường.",
                "gap": "Running too many parallel bets can dilute your #1 breakout engine." if en else "Mở nhiều mũi nhọn song song dễ làm phân tán nguồn lực trước khi 1 mũi chạm đỉnh.",
            },
            "davinci": {
                "name": "Leonardo da Vinci",
                "note": "Fusing visual taste, human psychology, and technical structure." if en else "Kết hợp thẩm mỹ tinh tế, tâm lý con người và tư duy hệ thống.",
                "gap": "Sparking fresh prototypes easily while leaving final shipping at 90%." if en else "Hứng khởi cực mạnh lúc khởi tạo nhưng dễ chậm chốt 10% cuối cùng để thu tiền.",
            },
            "tesla": {
                "name": "Nikola Tesla",
                "note": "Simulating whole future architectures years before mainstream adoption." if en else "Mô phỏng trọn hệ thống tương lai trong đầu sớm hơn số đông nhiều năm.",
                "gap": "Under-packaging deep vision into a 3-second mass-market pitch." if en else "Đóng gói chưa đủ đơn giản để người dùng phổ thông hiểu và rút ví ngay trong 3 giây.",
            },
        }
        top_info = g_meta[top_key]
        return {
            "app_key": "mindmirror",
            "hero_num": f"{top_score}%",
            "hero_sub": f"{top_info['name']} · {'Reflex' if en else 'Phản xạ'} {sec}s",
            "title": f"Closest Match: {top_info['name']}" if en else f"Gần nhất với {top_info['name']}",
            "half_free": (
                f"Your {sec}s decision reflex and pattern style put you in the top {max(2, 100 - top_score)}% for {top_info['name']}-type cognition."
                if en
                else f"Tốc độ phản xạ {sec} giây và cách đặt vấn đề đưa bạn vào Top {max(2, 100 - top_score)}% mang nét tư duy {top_info['name']}."
            ),
            "cliffhanger": (
                f"You share {top_info['name']}'s raw instinct — yet 1 specific weekly bottleneck quietly separates your ideas from real-world scale..."
                if en
                else f"Bạn có sẵn bản năng sắc bén giống {top_info['name']} — nhưng có đúng 1 điểm nghẽn lặp lại mỗi tuần đang chặn ý tưởng của bạn ra kết quả lớn..."
            ),
            "metrics": {"score": top_score, "top_genius": top_key, "sec": sec, "geniuses": {k: {"name": g_meta[k]["name"], "pct": pcts[k], "note": g_meta[k]["note"]} for k in g_meta}},
            "bento": [
                {"l": "Einstein", "v": f"{pcts['einstein']}%", "p": pcts["einstein"], "c": ""},
                {"l": "Edison", "v": f"{pcts['edison']}%", "p": pcts["edison"], "c": "green"},
                {"l": "Da Vinci", "v": f"{pcts['davinci']}%", "p": pcts["davinci"], "c": "teal"},
                {"l": "Reflex" if en else "Phản xạ", "v": f"{sec}s", "p": min(96, max(45, round(100 - sec * 7))), "c": "orange"},
            ],
            "deep_title": "The 1 Missing Lever" if en else "50% còn lại: Đúng 1 mắt xích đang thiếu",
            "deep_text": top_info["gap"],
            "do_list": (
                ["Force every strong idea into a 48-hour live user test.", "Measure 1 single paid conversion metric every Sunday."]
                if en
                else ["Ép mọi ý tưởng lớn thành bản chạy thử có người dùng thật trong 48 giờ.", "Mỗi tuần chỉ bám đúng 1 chỉ số chuyển đổi tạo tiền."]
            ),
            "dont_list": (
                ["Do not open 3 new side bets before 1 produces cashflow.", "Do not over-explain complexity to everyday users."]
                if en
                else ["Đừng mở thêm 3 nhánh phụ khi mũi nhọn #1 chưa ra dòng tiền.", "Đừng giải thích dài dòng với người tiêu dùng phổ thông."]
            ),
            "addons": [
                {
                    "q": "What would this genius cut first from your weekly routine?" if en else "Nếu thiên tài này ở vị trí bạn, thứ đầu tiên ông sẽ cắt bỏ là gì?",
                    "a": (
                        "Cut half-built side tracks and polish loops. Lock 1 flagship product for 30 days and let real user clicks — not theory — drive every tweak."
                        if en
                        else "Cắt ngay các nhánh làm dở dang và vòng lặp chỉnh đẹp vô tận. Khoá đúng 1 sản phẩm chủ lực trong 30 ngày và để hành vi bấm thật của khách dẫn đường."
                    ),
                },
                {
                    "q": "What co-founder profile doubles your execution speed?" if en else "Kiểu cộng sự nào ghép với não bộ bạn sẽ nhân đôi tốc độ ra tiền?",
                    "a": (
                        "Pair with an execution-obsessed distributor who thrives on daily content, paid funnels, and fast sales loops while you own product architecture."
                        if en
                        else "Ghép với người cực mạnh khâu kéo traffic, phân phối nội dung hằng ngày và chốt đơn nhanh, để bạn toàn tâm cho sản phẩm và chiến lược."
                    ),
                },
            ],
        }

    if app_key == "firstglance":
        pm = payload.get("photo_metrics") or {"light": 82, "contrast": 74, "warmth": 62, "symmetry": 86, "source": "Portrait"}
        light = int(pm.get("light", 82))
        contrast = int(pm.get("contrast", 74))
        warmth = int(pm.get("warmth", 62))
        symmetry = int(pm.get("symmetry", 86))
        trust = max(52, min(97, round(light * 0.42 + symmetry * 0.38 + warmth * 0.20)))
        auth = max(50, min(96, round(contrast * 0.48 + symmetry * 0.36 + (100 - warmth) * 0.16)))
        warm = max(48, min(97, round(warmth * 0.55 + light * 0.30 + symmetry * 0.15)))
        myst = max(42, min(95, round(contrast * 0.45 + (100 - light) * 0.40 + 22)))
        overall = round((trust + auth + warm) / 3)
        potential = min(99, overall + 12)
        title = (
            ("High-Trust First Presence" if en else "Thần Thái Đáng Tin Cậy Ngay Giây Đầu")
            if trust >= auth
            else ("Commanding Executive Presence" if en else "Khí Chất Sắc Bén & Quyền Lực")
        )
        return {
            "app_key": "firstglance",
            "hero_num": f"{overall}/100",
            "hero_sub": f"0.3s Score · {pm.get('source', 'Portrait')}",
            "title": title,
            "half_free": (
                f"Pixel audit scored {light}% lighting balance and {symmetry}% symmetry — projecting clear first-sight credibility."
                if en
                else f"Phân tích ảnh ghi nhận cân sáng {light}% và cân đối bố cục {symmetry}% — tạo cảm giác tin cậy rõ rệt ở 0,3 giây đầu."
            ),
            "cliffhanger": (
                "Yet 2 subtle framing & lighting cues are quietly capping your perceived trust by roughly 14 points..."
                if en
                else "Tuy nhiên có 2 tín hiệu ánh sáng & bố cục vô thức đang âm thầm kéo điểm tin cậy của ảnh này thấp hơn tiềm năng khoảng 14 điểm..."
            ),
            "metrics": {"score": overall, "light": light, "contrast": contrast, "warmth": warmth, "symmetry": symmetry, "trust": trust, "auth": auth, "warm": warm, "myst": myst},
            "bento": [
                {"l": "Overall" if en else "Tổng điểm", "v": str(overall), "p": overall, "c": ""},
                {"l": "Potential" if en else "Tiềm năng", "v": str(potential), "p": potential, "c": "green"},
                {"l": "Trust" if en else "Tin cậy", "v": str(trust), "p": trust, "c": "green"},
                {"l": "Authority" if en else "Quyền lực", "v": str(auth), "p": auth, "c": ""},
                {"l": "Warmth" if en else "Thiện cảm", "v": str(warm), "p": warm, "c": "teal"},
                {"l": "Intrigue" if en else "Bí ẩn", "v": str(myst), "p": myst, "c": "orange"},
            ],
            "deep_title": "2 Subconscious First-Sight Signals" if en else "50% còn lại: 2 Tín hiệu vô thức người lạ đọc ra",
            "deep_text": (
                "High shadow contrast lifts intrigue (+18%) but quietly signals guardedness to strangers. Turning 45° toward soft natural light lifts perceived trust by +12 points immediately."
                if light < 66 and en
                else "Bóng tương phản mạnh giúp ảnh bí ẩn hơn (+18%) nhưng khiến đối tác mới hơi dè chừng. Xoay mặt 45° đón ánh sáng tự nhiên kéo điểm tin cậy tăng ngay +12 điểm."
                if light < 66
                else "Balanced exposure maximizes approachability; adding gentle background separation behind the shoulders elevates executive authority noticeably."
                if en
                else "Ánh sáng đều giúp ghi điểm thiện cảm rất tốt; chỉ cần tách nền nhẹ vùng vai sẽ đẩy độ uy tín lên rõ rệt khi dùng cho ảnh công việc."
            ),
            "do_list": (
                ["Face 45° toward soft window light (+12 trust).", "Leave 12% clean headroom above the crown."]
                if en
                else ["Đón ánh sáng cửa sổ góc 45° (+12 điểm tin cậy).", "Chừa 12% khoảng thoáng trên đỉnh đầu để khung thở tự tin."]
            ),
            "dont_list": (
                ["Avoid harsh overhead shadows under eyes.", "Avoid tight chin crops on business profiles."]
                if en
                else ["Tránh đèn chiếu thẳng đỉnh đầu tạo bóng dưới mắt.", "Tránh cắt sát cằm nếu dùng làm ảnh đại diện công việc."]
            ),
            "addons": [
                {
                    "q": "What 10-second edit boosts this photo +14 points?" if en else "2 chỉnh sửa tốn 10 giây tăng ngay +14 điểm cho ảnh này?",
                    "a": (
                        "1) Lift facial exposure +8% to remove fatigue cues. 2) Align eyes cleanly on the upper-third line and include shoulder framing."
                        if en
                        else "1) Nâng nhẹ độ sáng vùng mặt +8% để xoá cảm giác mệt mỏi. 2) Đặt mắt ngang đường 1/3 trên và lấy rộng hết bờ vai."
                    ),
                },
                {
                    "q": "Stronger for Business/LinkedIn or Social/Dating?" if en else "Bức ảnh này hợp cho Công việc hay Mạng xã hội hơn?",
                    "a": (
                        ("Stronger for LinkedIn, pitch decks & client trust (+16% authority edge)." if en else "Hợp vượt trội cho LinkedIn, CV và gặp đối tác (+16% điểm uy tín).")
                        if auth >= warm
                        else ("Stronger for social connection & instant approachability (+15% warmth edge)." if en else "Hợp mạnh cho kết nối xã hội & tạo thiện cảm nhanh (+15% độ gần gũi).")
                    ),
                },
            ],
        }

    # MindAge
    bio = max(16, min(72, int(payload.get("real_age") or 26)))
    d_emo = sum(int(a.get("d", 6)) for a in answers) if answers else 22
    d_fin = sum(int(a.get("f", a.get("d", 6))) for a in answers) if answers else 24
    styles = {"secure": 0, "anxious": 0, "avoidant": 0}
    for a in answers:
        st = a.get("st", "secure")
        styles[st] = styles.get(st, 0) + 1
    top_st = max(styles, key=styles.get) if answers else "secure"
    mental = max(16, min(76, round(bio + d_emo * 0.45)))
    fin_age = max(16, min(76, round(bio + d_fin * 0.48)))
    gap = mental - bio
    mat = max(50, min(96, round(60 + d_emo * 0.9)))
    gap_txt = (
        (f"+{gap} yrs older" if en else f"Già hơn +{gap} tuổi")
        if gap > 0
        else (f"{abs(gap)} yrs younger" if en else f"Trẻ hơn {abs(gap)} tuổi")
        if gap < 0
        else ("Exact match" if en else "Khớp tuổi thật")
    )
    title_map = {
        "secure": ("Grounded Anchor (Secure)" if en else "Mỏ Neo Vững Vàng (An toàn)"),
        "anxious": ("High-Radar Heart (Attuned)" if en else "Trái Tim Nhạy Sóng"),
        "avoidant": ("Self-Reliant Strategist" if en else "Chiến Lược Gia Độc Lập"),
    }
    return {
        "app_key": "mindage",
        "hero_num": str(mental),
        "hero_sub": f"{'Mental Age' if en else 'Tuổi tâm hồn'} · {gap_txt}",
        "title": title_map[top_st],
        "half_free": (
            f"Your ID reads {bio}, your emotional engine runs at age {mental}, and your financial maturity mirrors age {fin_age}."
            if en
            else f"Giấy tờ ghi {bio} tuổi, cảm xúc vận hành ở mức {mental} tuổi, còn kỷ luật tài chính tương đương {fin_age} tuổi."
        ),
        "cliffhanger": (
            "This age gap shields you from naive mistakes — yet quietly fuels 1 repeating blindspot in love and money..."
            if en
            else "Khoảng cách tuổi tâm hồn này giúp bạn tránh sai lầm ngây thơ — nhưng lại âm thầm tạo ra đúng 1 điểm mù lặp lại trong tình cảm & tiền bạc..."
        ),
        "metrics": {"score": mat, "bio": bio, "mental": mental, "fin_age": fin_age, "style": top_st},
        "bento": [
            {"l": "Real Age" if en else "Tuổi thật", "v": str(bio), "p": min(100, round(bio * 1.3)), "c": "teal"},
            {"l": "Emotional" if en else "Cảm xúc", "v": str(mental), "p": min(100, round(mental * 1.3)), "c": ""},
            {"l": "Financial" if en else "Tài chính", "v": str(fin_age), "p": min(100, round(fin_age * 1.3)), "c": "green"},
            {"l": "Composure" if en else "Điềm tĩnh", "v": f"{mat}%", "p": mat, "c": "orange"},
        ],
        "deep_title": "Your Repeating Blindspot" if en else "50% còn lại: Điểm mù lặp đi lặp lại",
        "deep_text": (
            "Ambiguous silence triggers urgency — pushing you into rushed compromises or comfort spending before clarity arrives."
            if top_st == "anxious" and en
            else "Sự im lặng mập mờ kích hoạt cảm giác vội vàng — dễ làm bạn nhượng bộ sớm hoặc chi tiền giải toả cảm xúc."
            if top_st == "anxious"
            else "Carrying everything solo protects pride short term, yet quietly creates distance and makes you skip collaboration leverage."
            if en
            else "Tự gánh mọi thứ một mình giúp bạn thấy an toàn trước mắt nhưng vô tình tạo khoảng cách với người thân và bỏ lỡ đòn bẩy hợp tác."
        ),
        "do_list": (
            ["Pause 20 minutes before answering ambiguous messages.", "State 1 clear standard early in love and work."]
            if en
            else ["Dừng 20 phút trước khi phản hồi tin nhắn mập mờ.", "Nói rõ 1 tiêu chuẩn ngay từ đầu trong cả tình cảm lẫn hợp tác."]
        ),
        "dont_list": (
            ["Do not make unplanned purchases within 24h of stress.", "Do not expect others to read your maturity unspoken."]
            if en
            else ["Đừng chốt chi tiền lớn trong vòng 24 giờ khi đang mệt cảm xúc.", "Đừng mặc định người khác tự hiểu kỳ vọng của mình."]
        ),
        "addons": [
            {
                "q": "Why do the same relationship frustrations keep returning?" if en else "Vì sao cùng 1 kiểu tình huống khó xử hay quay lại trong tình cảm?",
                "a": (
                    "You unconsciously expect partners to match your maturity level unspoken. Stating 1 boundary early eliminates 80% of silent resentment."
                    if en
                    else "Bạn vô thức mặc định đối phương tự hiểu tiêu chuẩn trưởng thành của mình. Nói thẳng 1 ranh giới ngay tuần đầu sẽ tránh 80% sự hụt hẫng ngầm."
                ),
            },
            {
                "q": "What subconscious money reflex leaks cash when stressed?" if en else "Phản xạ vô thức nào dễ làm rò rỉ tiền bạc của bạn lúc căng thẳng?",
                "a": (
                    "Stress triggers either quick reward spending or overly fearful hoarding that misses asymmetric opportunities. Lock a 24-hour rule on non-essential spends."
                    if en
                    else "Khi mệt cảm xúc, bạn dễ mua thưởng bốc đồng hoặc giữ khư khư bỏ lỡ cơ hội tốt. Khoá quy tắc đợi đủ 24 giờ cho mọi khoản chi ngoài kế hoạch."
                ),
            },
        ],
    }


def mask_result_for_user(result: dict[str, Any], has_main: bool, unlocked_addons: set[int]) -> dict[str, Any]:
    """Server-side paywall enforcement: locked deep text is never sent raw until entitled."""
    out = dict(result)
    out["main_unlocked"] = has_main
    if not has_main:
        out["deep_text"] = None
        out["do_list"] = []
        out["dont_list"] = []
    masked_addons = []
    for idx, ad in enumerate(result.get("addons", [])):
        is_open = has_main and (idx in unlocked_addons) or (idx in unlocked_addons)
        masked_addons.append({
            "index": idx,
            "q": ad["q"],
            "unlocked": is_open,
            "a": ad["a"] if is_open else None,
        })
    out["addons"] = masked_addons
    return out


def compute_pair_match(host_res: dict[str, Any], guest_res: dict[str, Any], host_name: str, guest_name: str, lang: str = "vi") -> dict[str, Any]:
    en = lang == "en"
    h_m = host_res.get("metrics", {})
    g_m = guest_res.get("metrics", {})

    if host_res.get("app_key") == "polarity" and guest_res.get("app_key") == "polarity":
        diff = abs(int(h_m.get("mp", 60)) - int(g_m.get("mp", 40)))
        # Complementary polarity scores highest around 25-45% gap
        score = max(68, min(96, 94 - abs(diff - 30) // 2))
        strength = (
            f"{host_name} and {guest_name} balance structure and intuition naturally — covering each other's blind angles."
            if en
            else f"{host_name} và {guest_name} bù trừ tự nhiên giữa quyết đoán và trực giác — nâng đỡ rất tốt khi có biến cố."
        )
        conflict = (
            "Under deadline or money stress, one pushes for instant decisions while the other needs quiet emotional space first. Agree on a 15-minute cooldown rule."
            if en
            else "Khi gặp áp lực tiền bạc hoặc việc gấp, một bên muốn chốt ngay lập tức trong khi bên kia cần không gian lắng lại trước. Luật chung: luôn dành 15 phút hạ nhiệt trước khi chốt."
        )
    else:
        s1 = int(h_m.get("score", 78))
        s2 = int(g_m.get("score", 74))
        score = max(70, min(95, 92 - abs(s1 - s2) // 2))
        strength = (
            f"{host_name} & {guest_name} share strong cognitive cadence ({score}% sync) and read priorities fast."
            if en
            else f"{host_name} & {guest_name} có nhịp tư duy đồng bộ cao ({score}%) và hiểu ý nhau rất nhanh."
        )
        conflict = (
            "Both carry unspoken expectations on pacing and personal boundaries. Naming 1 clear rule on money & time prevents recurring friction."
            if en
            else "Cả hai đều có tiêu chuẩn ngầm riêng về nhịp độ và không gian cá nhân nhưng ít nói ra sớm. Thống nhất 1 nguyên tắc rõ về thời gian & tài chính sẽ tránh 80% tranh cãi."
        )

    return {
        "score": score,
        "host_name": host_name,
        "guest_name": guest_name,
        "host_title": host_res.get("title", ""),
        "guest_title": guest_res.get("title", ""),
        "strength": strength,
        "conflict_teaser": (
            "1 hidden topic likely to spark recurring friction after 6 months..."
            if en
            else "Đúng 1 chủ đề ẩn dễ làm hai bạn cãi nhau lặp lại sau 6 tháng..."
        ),
        "conflict_deep": conflict,
    }
