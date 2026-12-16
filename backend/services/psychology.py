from __future__ import annotations
from typing import Any


def _safe_int(val: Any, default: int, lo: int | None = None, hi: int | None = None) -> int:
    try:
        if isinstance(val, bool):
            out = default
        else:
            out = int(round(float(val)))
    except (TypeError, ValueError, OverflowError):
        out = default
    if lo is not None and out < lo:
        out = lo
    if hi is not None and out > hi:
        out = hi
    return out


def _safe_float(val: Any, default: float, lo: float | None = None, hi: float | None = None) -> float:
    try:
        if isinstance(val, bool):
            out = default
        else:
            out = float(val)
    except (TypeError, ValueError, OverflowError):
        out = default
    if lo is not None and out < lo:
        out = lo
    if hi is not None and out > hi:
        out = hi
    return out


def compute_base_profile(app_key: str, payload: dict[str, Any], lang: str = "vi") -> dict[str, Any]:
    en = lang == "en"
    raw_answers = payload.get("answers")
    answers = [a for a in raw_answers if isinstance(a, dict)] if isinstance(raw_answers, list) else []

    if app_key == "polarity":
        m = sum(_safe_int(a.get("m"), 12, 0, 100) for a in answers) if answers else 68
        f = sum(_safe_int(a.get("f"), 12, 0, 100) for a in answers) if answers else 32
        act = sum(_safe_int(a.get("a"), 14, 0, 100) for a in answers) if answers else 72
        total = max(1, m + f)
        mp = max(14, min(88, round((m / total) * 100)))
        fp = 100 - mp
        ap = max(20, min(94, round((act / max(1, len(answers) * 22)) * 100))) if answers else 72
        adapt = max(35, min(96, 100 - abs(mp - fp)))

        if mp >= 62:
            title = "The Architect (Structured)" if en else "Nhóm Kiến Tạo (Cấu trúc trội)"
            half_free = (
                "You bring rare structure, crisp boundaries, and fast composure when everyone else hesitates. People instinctively lean on your direction."
                if en
                else "Bạn nổi trội ở tư duy rành mạch, giữ trục rất vững và ra quyết định sắc bén ngay khi xung quanh bối rối."
            )
            cliffhanger = (
                "Yet 1 hidden reflex under acute pressure flips this polarity and quietly fuels 60% of friction in your closest bonds..."
                if en
                else "Nhưng có đúng 1 phản xạ ngầm khi bị áp lực đang làm lật ngược cực năng lượng này và gây ra 60% ma sát trong các mối quan hệ gần nhất..."
            )
            stress_note = (
                "Under pressure, Structure spikes into hyper-control while Intuition locks shut — causing abrupt emotional distance."
                if en
                else "Khi dồn áp lực, cực Cấu trúc bật sang kiểm soát tuyệt đối còn Trực giác tự khoá lại — tạo khoảng cách lạnh đột ngột."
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
            title = "The Resonator (Intuitive)" if en else "Nhóm Thấu Cảm (Trực giác trội)"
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
            stress_note = (
                "Under pressure, Empathy flips into over-absorption — you carry everyone's mood until sudden silent withdrawal."
                if en
                else "Khi căng thẳng, sự thấu cảm dễ trượt sang hấp thụ cảm xúc người khác rồi đột ngột rút lui trong im lặng."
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
            stress_note = (
                "Under pressure, you oscillate between hyper-logical fixing and emotional fatigue from holding both roles at once."
                if en
                else "Khi quá tải, bạn dao động giữa chế độ lý trí lạnh lùng và mệt mỏi cảm xúc vì phải gánh cùng lúc cả hai vai."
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
            "hero_sub": "Structure · Intuition" if en else "Cấu trúc · Trực giác",
            "title": title,
            "half_free": half_free,
            "cliffhanger": cliffhanger,
            "stress_note": stress_note,
            "metrics": {"mp": mp, "fp": fp, "ap": ap, "adapt": adapt, "score": max(mp, fp)},
            "bento": [
                {"l": "Structure" if en else "Cấu trúc", "v": f"{mp}%", "p": mp, "c": ""},
                {"l": "Intuition" if en else "Trực giác", "v": f"{fp}%", "p": fp, "c": "teal"},
                {"l": "Drive" if en else "Chủ động", "v": f"{ap}%", "p": ap, "c": "orange"},
                {"l": "Balance" if en else "Linh hoạt", "v": f"{adapt}%", "p": adapt, "c": "green"},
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
            sc = a.get("s")
            sc = sc if isinstance(sc, dict) else {}
            for k in totals:
                totals[k] += _safe_int(sc.get(k), 12, 0, 100)
        if not answers:
            totals = {"einstein": 124, "edison": 92, "davinci": 98, "tesla": 106}
        max_raw = max(1, len(answers) * 28 if answers else 140)
        pcts = {k: max(42, min(97, round((v / max_raw) * 100))) for k, v in totals.items()}
        top_key = max(pcts, key=lambda k: pcts[k])
        top_score = pcts[top_key]
        avg_ms = _safe_float(payload.get("avg_ms"), 2600.0, 200.0, 600_000.0)
        sec = round(max(0.5, avg_ms / 1000.0), 1)
        g_meta = {
            "einstein": {
                "name": "Albert Einstein",
                "short": "Einstein",
                "axis": "First-Principles" if en else "Nguyên lý gốc",
                "note": "First-principles questioning & cutting complexity to one clean truth." if en else "Đặt câu hỏi từ nguyên lý gốc & gọt sạch chi tiết nhiễu.",
                "gap": "Waiting for a spotless mental model slows down small real-world proofs. Launching messy v1 tests doubles your leverage." if en else "Thói quen chờ mô hình thật hoàn chỉnh làm chậm bước tung bản thử ra thị trường. Ra bản thử sớm sẽ nhân đôi tốc độ bứt phá.",
            },
            "edison": {
                "name": "Thomas Edison",
                "short": "Edison",
                "axis": "Rapid Execution" if en else "Thực chiến nhanh",
                "note": "Relentless iteration & packaging ideas so millions gladly pay." if en else "Thử sai tốc độ cao & đóng gói dễ bán cho hàng triệu người bình thường.",
                "gap": "Running too many parallel bets dilutes your #1 breakout engine. Ruthless focus on 1 flagship winner compounds cashflow." if en else "Mở nhiều mũi nhọn song song dễ làm phân tán nguồn lực trước khi 1 mũi chạm đỉnh. Dồn lực cho đúng 1 sản phẩm chủ lực sẽ mở khoá dòng tiền lớn.",
            },
            "davinci": {
                "name": "Leonardo da Vinci",
                "short": "Da Vinci",
                "axis": "Taste & Systems" if en else "Thẩm mỹ & Hệ thống",
                "note": "Fusing visual taste, human psychology, and technical structure." if en else "Kết hợp thẩm mỹ tinh tế, tâm lý con người và tư duy hệ thống.",
                "gap": "Sparking iconic prototypes easily while leaving final shipping at 90%. Pairing taste with strict release dates turns craft into revenue." if en else "Hứng khởi cực mạnh lúc khởi tạo nhưng dễ chậm chốt 10% cuối cùng để thu tiền. Khoá lịch phát hành cứng sẽ biến gu thẩm mỹ thành doanh thu thật.",
            },
            "tesla": {
                "name": "Nikola Tesla",
                "short": "Tesla",
                "axis": "Future Architecture" if en else "Kiến trúc tương lai",
                "note": "Simulating whole future architectures years before mainstream adoption." if en else "Mô phỏng trọn hệ thống tương lai trong đầu sớm hơn số đông nhiều năm.",
                "gap": "Under-packaging deep vision into a 3-second mass-market pitch. Translating complex systems into 1 obvious customer win unlocks scale." if en else "Đóng gói chưa đủ đơn giản để người dùng phổ thông hiểu và rút ví ngay trong 3 giây. Chuyển tầm nhìn sâu thành đúng 1 lợi ích thấy ngay sẽ mở khoá quy mô lớn.",
            },
        }
        top_info = g_meta[top_key]
        return {
            "app_key": "mindmirror",
            "hero_num": f"{top_score}%",
            "hero_sub": f"{top_info['name']} · {'Reflex' if en else 'Phản xạ'} {sec}s",
            "title": f"Closest Match: {top_info['name']}" if en else f"Gần nhất với {top_info['name']}",
            "half_free": (
                f"Your {sec}s decision reflex and cognitive framing put you in the top {max(2, 100 - top_score)}% for {top_info['name']}-type thinking."
                if en
                else f"Tốc độ phản xạ {sec} giây và cách giải bài toán đưa bạn vào Top {max(2, 100 - top_score)}% mang nét tư duy {top_info['name']}."
            ),
            "cliffhanger": (
                f"You share {top_info['name']}'s raw instinct — yet 1 specific weekly bottleneck quietly separates your ideas from real-world scale..."
                if en
                else f"Bạn có sẵn bản năng sắc bén giống {top_info['name']} — nhưng có đúng 1 điểm nghẽn lặp lại mỗi tuần đang chặn ý tưởng của bạn ra kết quả lớn..."
            ),
            "metrics": {
                "score": top_score,
                "top_genius": top_key,
                "sec": sec,
                "geniuses": {
                    k: {"name": g_meta[k]["name"], "short": g_meta[k]["short"], "axis": g_meta[k]["axis"], "pct": pcts[k], "note": g_meta[k]["note"]}
                    for k in g_meta
                },
            },
            "bento": [
                {"l": "Einstein", "v": f"{pcts['einstein']}%", "p": pcts["einstein"], "c": ""},
                {"l": "Edison", "v": f"{pcts['edison']}%", "p": pcts["edison"], "c": "green"},
                {"l": "Da Vinci", "v": f"{pcts['davinci']}%", "p": pcts["davinci"], "c": "teal"},
                {"l": "Tesla", "v": f"{pcts['tesla']}%", "p": pcts["tesla"], "c": "orange"},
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
                        "Cut half-built side tracks and endless polish loops. Lock 1 flagship product for 30 days and let real user clicks — not theory — drive every tweak."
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
        raw_pm = payload.get("photo_metrics")
        pm = raw_pm if isinstance(raw_pm, dict) else {"light": 82, "contrast": 74, "warmth": 62, "symmetry": 86, "sharpness": 78, "source": "Portrait"}
        light = _safe_int(pm.get("light"), 82, 25, 98)
        contrast = _safe_int(pm.get("contrast"), 74, 25, 98)
        warmth = _safe_int(pm.get("warmth"), 62, 25, 98)
        symmetry = _safe_int(pm.get("symmetry"), 86, 40, 98)
        sharpness = _safe_int(pm.get("sharpness"), 78, 35, 98)
        trust = max(52, min(97, round(light * 0.38 + symmetry * 0.34 + warmth * 0.16 + sharpness * 0.12)))
        auth = max(50, min(96, round(contrast * 0.42 + symmetry * 0.30 + sharpness * 0.16 + (100 - warmth) * 0.12)))
        warm = max(48, min(97, round(warmth * 0.52 + light * 0.30 + symmetry * 0.18)))
        myst = max(42, min(95, round(contrast * 0.44 + (100 - light) * 0.38 + 20)))
        overall = round((trust + auth + warm) / 3)
        potential = min(99, overall + max(8, min(16, 98 - overall)))
        gain = potential - overall
        title = (
            ("High-Trust First Presence" if en else "Thần Thái Đáng Tin Cậy Ngay Giây Đầu")
            if trust >= auth and trust >= warm
            else ("Commanding Executive Presence" if en else "Khí Chất Sắc Bén & Quyền Lực")
            if auth >= warm
            else ("Magnetic Warm Approachability" if en else "Sức Hút Ấm Áp & Dễ Gần Tự Nhiên")
        )
        return {
            "app_key": "firstglance",
            "hero_num": f"{overall}/100",
            "hero_sub": f"0.3s Score · {pm.get('source', 'Portrait')}",
            "title": title,
            "half_free": (
                f"Pixel audit scored {light}% lighting balance, {symmetry}% symmetry, and {sharpness}% clarity — projecting clear first-sight credibility."
                if en
                else f"Phân tích ảnh ghi nhận cân sáng {light}%, cân đối bố cục {symmetry}% và độ nét {sharpness}% — tạo ấn tượng rõ nét ngay 0,3 giây đầu."
            ),
            "cliffhanger": (
                f"Yet 2 subtle framing & lighting cues are quietly capping your perceived trust by roughly {gain} points..."
                if en
                else f"Tuy nhiên có 2 tín hiệu ánh sáng & bố cục vô thức đang âm thầm kéo điểm tin cậy thấp hơn tiềm năng khoảng {gain} điểm..."
            ),
            "metrics": {
                "score": overall,
                "potential": potential,
                "light": light,
                "contrast": contrast,
                "warmth": warmth,
                "symmetry": symmetry,
                "sharpness": sharpness,
                "trust": trust,
                "auth": auth,
                "warm": warm,
                "myst": myst,
            },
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
                "High shadow contrast lifts intrigue (+18%) but quietly signals guardedness to strangers. Turning 45° toward soft natural light lifts perceived trust immediately."
                if light < 66 and en
                else "Bóng tương phản mạnh giúp ảnh bí ẩn hơn (+18%) nhưng khiến đối tác mới hơi dè chừng. Xoay mặt 45° đón ánh sáng tự nhiên kéo điểm tin cậy tăng ngay lập tức."
                if light < 66
                else "Balanced exposure maximizes approachability; adding gentle background separation behind the shoulders elevates executive authority noticeably."
                if en
                else "Ánh sáng đều giúp ghi điểm thiện cảm rất tốt; chỉ cần tách nền nhẹ vùng vai và đặt mắt đúng đường 1/3 trên sẽ đẩy độ uy tín lên rõ rệt."
            ),
            "do_list": (
                ["Face 45° toward soft window light (+12 trust).", "Align eyes on upper-third line with 12% clean headroom."]
                if en
                else ["Đón ánh sáng cửa sổ góc 45° (+12 điểm tin cậy).", "Đặt mắt ngang đường 1/3 trên và chừa 12% khoảng thoáng trên đầu."]
            ),
            "dont_list": (
                ["Avoid harsh overhead shadows under eyes.", "Avoid tight chin crops on business profiles."]
                if en
                else ["Tránh đèn chiếu thẳng đỉnh đầu tạo bóng dưới mắt.", "Tránh cắt sát cằm nếu dùng làm ảnh đại diện công việc."]
            ),
            "addons": [
                {
                    "q": f"What 10-second edit boosts this photo +{gain} points?" if en else f"2 chỉnh sửa tốn 10 giây tăng ngay +{gain} điểm cho ảnh này?",
                    "a": (
                        "1) Lift facial exposure +8% and warm skin highlights slightly to remove fatigue cues. 2) Align eyes cleanly on the upper-third line with full shoulder framing."
                        if en
                        else "1) Nâng nhẹ độ sáng vùng mặt +8% và giữ tông da ấm nhẹ để xoá cảm giác mệt mỏi. 2) Đặt mắt ngang đường 1/3 trên và lấy rộng hết bờ vai."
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
    bio = _safe_int(payload.get("real_age"), 26, 16, 72)
    scale = (6.0 / len(answers)) if answers else 1.0
    d_emo = sum(_safe_int(a.get("d"), 6, -30, 30) for a in answers) * scale if answers else 22
    d_fin = sum(_safe_int(a.get("f", a.get("d")), 6, -30, 30) for a in answers) * scale if answers else 24
    d_soc = sum(_safe_int(a.get("soc", a.get("d")), 5, -30, 30) for a in answers) * scale if answers else 18
    styles = {"secure": 0, "anxious": 0, "avoidant": 0}
    for a in answers:
        st = a.get("st", "secure")
        if isinstance(st, str) and st in styles:
            styles[st] += 1
        else:
            styles["secure"] += 1
    top_st = max(styles, key=lambda k: styles[k]) if answers else "secure"
    mental = max(16, min(76, round(bio + d_emo * 0.42)))
    fin_age = max(16, min(76, round(bio + d_fin * 0.45)))
    soc_age = max(16, min(76, round(bio + d_soc * 0.36)))
    gap = mental - bio
    mat = max(48, min(97, round(62 + d_emo * 0.78)))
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
            f"Your ID reads {bio}, your emotional engine runs at age {mental}, financial discipline mirrors {fin_age}, and social pace reads {soc_age}."
            if en
            else f"Giấy tờ ghi {bio} tuổi, cảm xúc vận hành ở mức {mental} tuổi, kỷ luật tài chính tương đương {fin_age} tuổi, còn nhịp giao tiếp ở mức {soc_age} tuổi."
        ),
        "cliffhanger": (
            "This age gap shields you from naive mistakes — yet quietly fuels 1 repeating blindspot in love and money..."
            if en
            else "Khoảng cách tuổi tâm hồn này giúp bạn tránh sai lầm ngây thơ — nhưng lại âm thầm tạo ra đúng 1 điểm mù lặp lại trong tình cảm & tiền bạc..."
        ),
        "metrics": {"score": mat, "bio": bio, "mental": mental, "fin_age": fin_age, "soc_age": soc_age, "style": top_st},
        "bento": [
            {"l": "Real Age" if en else "Tuổi thật", "v": str(bio), "p": min(100, round(bio * 1.3)), "c": "teal"},
            {"l": "Emotional" if en else "Cảm xúc", "v": str(mental), "p": min(100, round(mental * 1.3)), "c": ""},
            {"l": "Financial" if en else "Tài chính", "v": str(fin_age), "p": min(100, round(fin_age * 1.3)), "c": "green"},
            {"l": "Social" if en else "Giao tiếp", "v": str(soc_age), "p": min(100, round(soc_age * 1.3)), "c": "orange"},
        ],
        "deep_title": "Your Repeating Blindspot" if en else "50% còn lại: Điểm mù lặp đi lặp lại",
        "deep_text": (
            "Ambiguous silence triggers urgency — pushing you into rushed compromises or comfort spending before clarity arrives."
            if top_st == "anxious" and en
            else "Sự im lặng mập mờ kích hoạt cảm giác vội vàng — dễ làm bạn nhượng bộ sớm hoặc chi tiền giải toả cảm xúc."
            if top_st == "anxious"
            else "Your steadiness makes people rely on you early, which can quietly pull you into carrying unspoken emotional weight for less-grounded peers."
            if top_st == "secure" and en
            else "Sự điềm tĩnh khiến người khác sớm dựa vào bạn, dễ vô tình kéo bạn vào vai gánh hộ kỳ vọng cảm xúc cho những người chưa vững bằng."
            if top_st == "secure"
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
    out["main_unlocked"] = bool(has_main)
    if not has_main:
        out["deep_text"] = None
        out["do_list"] = []
        out["dont_list"] = []
    masked_addons = []
    for idx, ad in enumerate(result.get("addons", [])):
        is_open = idx in unlocked_addons
        masked_addons.append({
            "index": idx,
            "q": ad["q"],
            "unlocked": is_open,
            "a": ad["a"] if is_open else None,
        })
    out["addons"] = masked_addons
    return out


def build_sample_guest_profile(app_key: str, persona: str = "resonator", lang: str = "vi") -> tuple[dict[str, Any], str]:
    en = lang == "en"
    p = persona if persona in ("architect", "resonator", "catalyst") else "resonator"
    names = {
        "architect": ("The Sharp Strategist" if en else "Mẫu Chiến Lược Sắc Bén"),
        "resonator": ("The Warm Intuitive" if en else "Mẫu Thấu Cảm Ấm Áp"),
        "catalyst": ("The Bold Builder" if en else "Mẫu Thực Chiến Bứt Phá"),
    }
    if app_key == "polarity":
        ans_map = {
            "architect": [{"m": 21, "f": 5, "a": 20}] * 6,
            "resonator": [{"m": 5, "f": 21, "a": 8}] * 6,
            "catalyst": [{"m": 14, "f": 14, "a": 16}] * 6,
        }
        return compute_base_profile("polarity", {"answers": ans_map[p]}, lang=lang), names[p]
    if app_key == "mindmirror":
        ans_map = {
            "architect": [{"s": {"einstein": 26, "edison": 10, "davinci": 14, "tesla": 22}}] * 6,
            "resonator": [{"s": {"einstein": 14, "edison": 12, "davinci": 28, "tesla": 16}}] * 6,
            "catalyst": [{"s": {"einstein": 10, "edison": 28, "davinci": 12, "tesla": 14}}] * 6,
        }
        return compute_base_profile("mindmirror", {"answers": ans_map[p], "avg_ms": 2100}, lang=lang), names[p]
    if app_key == "firstglance":
        pm_map = {
            "architect": {"light": 78, "contrast": 86, "warmth": 44, "symmetry": 88, "sharpness": 86, "source": "Executive Sample"},
            "resonator": {"light": 84, "contrast": 60, "warmth": 86, "symmetry": 82, "sharpness": 80, "source": "Warm Sample"},
            "catalyst": {"light": 68, "contrast": 82, "warmth": 64, "symmetry": 84, "sharpness": 88, "source": "Bold Sample"},
        }
        return compute_base_profile("firstglance", {"photo_metrics": pm_map[p]}, lang=lang), names[p]
    ans_map = {
        "architect": [{"d": 7, "f": 8, "soc": 6, "st": "avoidant"}] * 6,
        "resonator": [{"d": 8, "f": 7, "soc": 8, "st": "secure"}] * 6,
        "catalyst": [{"d": -4, "f": -2, "soc": 2, "st": "anxious"}] * 6,
    }
    return compute_base_profile("mindage", {"answers": ans_map[p], "real_age": 26}, lang=lang), names[p]


def compute_pair_match(host_res: dict[str, Any], guest_res: dict[str, Any], host_name: str, guest_name: str, lang: str = "vi") -> dict[str, Any]:
    en = lang == "en"
    h_m = host_res.get("metrics") or {}
    g_m = guest_res.get("metrics") or {}
    h_app = host_res.get("app_key")
    g_app = guest_res.get("app_key")

    if h_app == "polarity" and g_app == "polarity":
        diff = abs(_safe_int(h_m.get("mp"), 60) - _safe_int(g_m.get("mp"), 40))
        score = max(68, min(97, 95 - abs(diff - 30) // 2))
        comm = max(66, min(96, score - 2 + (4 if diff >= 20 else -3)))
        stress_sync = max(60, min(94, 88 - abs(diff - 25) // 2))
        longevity = max(68, min(96, round((score + comm + stress_sync) / 3)))
        dynamic_label = (
            ("Magnetic Polarity Complement" if en else "Cặp Cực Bù Trừ Tự Nhiên")
            if diff >= 22
            else ("Mirror-Pace Partners" if en else "Cặp Song Hành Cùng Tần Số")
        )
        strength = (
            f"{host_name} and {guest_name} balance structure and intuition naturally — covering each other's blind angles under pressure."
            if en
            else f"{host_name} và {guest_name} bù trừ tự nhiên giữa quyết đoán và trực giác — nâng đỡ rất tốt khi có biến cố."
        )
        conflict = (
            "Under deadline or money stress, one pushes for instant decisions while the other needs quiet emotional space first. Agree on a 15-minute cooldown rule before locking final calls."
            if en
            else "Khi gặp áp lực tiền bạc hoặc việc gấp, một bên muốn chốt ngay lập tức trong khi bên kia cần không gian lắng lại trước. Luật chung: luôn dành 15 phút hạ nhiệt trước khi chốt."
        )
        ritual = (
            "Weekly 10-minute Sunday check: 1 win, 1 friction, 1 clear ask."
            if en
            else "Check-in 10 phút mỗi tối Chủ nhật: 1 điều vui, 1 điểm cấn nhẹ, 1 mong muốn cụ thể."
        )
    elif h_app == "firstglance" and g_app == "firstglance":
        t1, a1, w1 = _safe_int(h_m.get("trust"), 78), _safe_int(h_m.get("auth"), 76), _safe_int(h_m.get("warm"), 76)
        t2, a2, w2 = _safe_int(g_m.get("trust"), 78), _safe_int(g_m.get("auth"), 76), _safe_int(g_m.get("warm"), 76)
        delta_sum = abs(t1 - t2) + abs(a1 - a2) + abs(w1 - w2)
        score = max(72, min(97, 94 - delta_sum // 5))
        comm = max(70, min(96, round((w1 + w2) / 2)))
        stress_sync = max(68, min(95, round((t1 + t2) / 2)))
        longevity = max(70, min(96, round((score + comm + stress_sync) / 3)))
        dynamic_label = "Visual Aura Harmony" if en else "Tương Thích Khí Chất Khung Hình"
        strength = (
            f"{host_name} and {guest_name} project {score}% complementary first-sight chemistry — balancing authority ({round((a1 + a2) / 2)}%) and approachable warmth ({comm}%)."
            if en
            else f"{host_name} và {guest_name} tạo tổng hoà ấn tượng đầu tiên đạt {score}% — cân bằng giữa độ uy tín ({round((a1 + a2) / 2)}%) và thiện cảm tự nhiên ({comm}%)."
        )
        conflict = (
            "Contrasting lighting cues make one portrait read noticeably sharper while the other feels softer. Match soft 45° daylight and headroom to look cohesive side by side."
            if en
            else "Chênh lệch độ tương phản ánh sáng làm một người trông sắc lạnh hơn người còn lại khi đứng chung khung hình. Nên cùng dùng ánh sáng tự nhiên góc 45° để đồng điệu khí chất."
        )
        ritual = (
            "Keep eye-line level and warm skin tone aligned when taking joint or team photos."
            if en
            else "Canh ngang tầm mắt và giữ tông màu ấm đồng nhất mỗi khi chụp ảnh đôi hoặc ảnh đội nhóm."
        )
    elif h_app == "mindage" and g_app == "mindage":
        m1, f1, s1_age = _safe_int(h_m.get("mental"), 28), _safe_int(h_m.get("fin_age"), 28), _safe_int(h_m.get("soc_age"), 28)
        m2, f2, s2_age = _safe_int(g_m.get("mental"), 28), _safe_int(g_m.get("fin_age"), 28), _safe_int(g_m.get("soc_age"), 28)
        age_gap = abs(m1 - m2) + abs(f1 - f2)
        score = max(68, min(97, 95 - age_gap // 2))
        comm = max(66, min(96, 94 - abs(s1_age - s2_age)))
        stress_sync = max(64, min(95, 92 - abs(m1 - m2)))
        longevity = max(68, min(96, round((score + comm + stress_sync) / 3)))
        dynamic_label = (
            ("Maturity Cadence Match" if en else "Đồng Điệu Độ Chín Tâm Hồn")
            if age_gap <= 8
            else ("Cross-Pace Growth Pair" if en else "Cặp Bù Nhịp Trưởng Thành")
        )
        strength = (
            f"{host_name} (emotional age {m1}) and {guest_name} (emotional age {m2}) align at {score}% across life pacing and financial habits."
            if en
            else f"{host_name} (tuổi cảm xúc {m1}) và {guest_name} (tuổi cảm xúc {m2}) đạt {score}% độ khớp về nhịp sống và kỷ luật tài chính."
        )
        conflict = (
            "Unspoken expectations around saving vs. spontaneity surface when tired. Set 1 shared budget boundary and a 24-hour rule for unplanned spends."
            if en
            else "Khác biệt ngầm về thói quen chi tiêu và mức độ chủ động dễ lộ rõ khi hai người mệt mỏi. Chốt trước 1 ngưỡng chi chung và quy tắc đợi 24 giờ."
        )
        ritual = (
            "Monthly 15-minute alignment on money comfort zone and energy bandwidth."
            if en
            else "Dành 15 phút mỗi đầu tháng rà lại mức chi tiêu thoải mái và lịch nghỉ ngơi chung."
        )
    else:
        # MindMirror & fallback cognitive pairing
        s1 = _safe_int(h_m.get("score"), 78)
        s2 = _safe_int(g_m.get("score"), 74)
        g1 = h_m.get("top_genius")
        g2 = g_m.get("top_genius")
        comp_bonus = 4 if (g1 and g2 and g1 != g2) else 0
        score = max(70, min(97, 92 - abs(s1 - s2) // 2 + comp_bonus))
        comm = max(68, min(96, score + 1))
        stress_sync = max(64, min(94, score - 5))
        longevity = max(70, min(96, round((score + comm + stress_sync) / 3)))
        dynamic_label = (
            ("Complementary Genius Pair" if en else "Cặp Thiên Tài Bù Trừ Mắt Xích")
            if comp_bonus > 0
            else ("High-Velocity Cognitive Sync" if en else "Đồng Bộ Tư Duy Tốc Độ Cao")
        )
        strength = (
            f"{host_name} & {guest_name} share strong cognitive cadence ({score}% sync) and align on priorities without lengthy debate."
            if en
            else f"{host_name} & {guest_name} có nhịp tư duy đồng bộ cao ({score}%) và chốt ưu tiên rất nhanh không cần tranh luận dài."
        )
        conflict = (
            "Both carry unspoken expectations on pacing and shipping criteria. Naming 1 clear rule on ownership & deadlines prevents 80% of recurring friction."
            if en
            else "Cả hai đều có tiêu chuẩn ngầm riêng về tốc độ thử nghiệm và mức độ hoàn hảo. Thống nhất 1 nguyên tắc rõ về đầu việc & hạn chốt sẽ tránh 80% tranh cãi."
        )
        ritual = (
            "Write shared decisions in 3 bullet lines so zero hidden expectations pile up."
            if en
            else "Ghi nhanh mọi thoả thuận chung thành đúng 3 gạch đầu dòng để không tích tụ kỳ vọng ngầm."
        )

    return {
        "score": score,
        "dynamic_label": dynamic_label,
        "dimensions": [
            {"label": "Communication" if en else "Nhịp giao tiếp", "score": comm, "tone": ""},
            {"label": "Stress Sync" if en else "Bù trừ áp lực", "score": stress_sync, "tone": "teal"},
            {"label": "Long-Term Fit" if en else "Độ bền dài hạn", "score": longevity, "tone": "green"},
        ],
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
        "ritual": ritual,
    }


def compute_synthesis_blueprint(latest_by_app: dict[str, dict[str, Any]], lang: str = "vi") -> dict[str, Any]:
    """Combines results from 1..4 MIRRA apps into a unified personal Identity Blueprint."""
    en = lang == "en"
    completed = [k for k in ("polarity", "mindmirror", "firstglance", "mindage") if k in latest_by_app]
    count = len(completed)

    pol = latest_by_app.get("polarity", {}).get("result", {}).get("metrics", {})
    mm = latest_by_app.get("mindmirror", {}).get("result", {}).get("metrics", {})
    fg = latest_by_app.get("firstglance", {}).get("result", {}).get("metrics", {})
    ma = latest_by_app.get("mindage", {}).get("result", {}).get("metrics", {})

    # Polarity pillar reflects Clarity & Adaptability so high-Intuition profiles are never penalized
    pol_mp = _safe_int(pol.get("mp"), 50)
    pol_fp = _safe_int(pol.get("fp"), 50)
    pol_adapt = _safe_int(pol.get("adapt"), 70)
    pol_score = round(max(pol_mp, pol_fp) * 0.55 + pol_adapt * 0.45) if "polarity" in latest_by_app else 0
    genius_score = _safe_int(mm.get("score"), 0) if "mindmirror" in latest_by_app else 0
    presence_score = _safe_int(fg.get("score"), 0) if "firstglance" in latest_by_app else 0
    composure_score = _safe_int(ma.get("score"), 0) if "mindage" in latest_by_app else 0

    completed_scores = [s for s in (pol_score, genius_score, presence_score, composure_score) if s > 0]
    overall_index = round(sum(completed_scores) / len(completed_scores)) if completed_scores else 0

    if count == 0:
        return {
            "completed_count": 0,
            "total_apps": 4,
            "completed_apps": [],
            "overall_index": 0,
            "archetype": "Your MIRRA DNA Awaits" if en else "Bản đồ MIRRA DNA chưa khởi tạo",
            "tagline": (
                "Complete at least 1 assessment to generate your cross-app identity radar."
                if en
                else "Hoàn thành ít nhất 1 bài đo để hệ thống dựng Bản đồ Tổng hợp 4 chiều của riêng bạn."
            ),
            "pillars": [
                {"key": "polarity", "label": "Polarity" if en else "Cân bằng cực", "score": 0, "done": False},
                {"key": "mindmirror", "label": "Cognition" if en else "Tư duy", "score": 0, "done": False},
                {"key": "firstglance", "label": "Presence" if en else "Thần thái", "score": 0, "done": False},
                {"key": "mindage", "label": "Composure" if en else "Điềm tĩnh", "score": 0, "done": False},
            ],
            "superpower": "",
            "cross_blindspot": "",
            "weekly_ritual": [],
            "next_recommended": "polarity",
        }

    # Determine unified cross-app archetype using all 4 completed lenses without hiding Intuition
    top_g = mm.get("top_genius", "")
    ma_style = ma.get("style", "")
    fg_warm = _safe_int(fg.get("warm"), 0)
    fg_auth = _safe_int(fg.get("auth"), 0)
    if "polarity" in latest_by_app and pol_fp >= 62 and top_g not in ("einstein", "tesla"):
        archetype = "The Magnetic Empath" if en else "Người Dẫn Sóng Cảm Xúc"
        superpower = (
            "Your emotional accuracy and warmth open doors faster than hard credentials ever can."
            if en
            else "Độ nhạy cảm xúc và thần thái gần gũi giúp bạn mở khoá niềm tin nhanh hơn bất kỳ lý lịch nào."
        )
        blindspot = (
            "Absorbing others' urgency as your own obligation — leaking focus on your #1 goal."
            if en
            else "Dễ ôm nỗi lo của người xung quanh thành trách nhiệm của mình, làm phân tán mũi nhọn mục tiêu chính."
        )
    elif ("polarity" in latest_by_app and pol_mp >= 62) or top_g in ("einstein", "tesla") or ("firstglance" in latest_by_app and count == 1 and fg_auth > fg_warm + 4):
        archetype = "The Precision Visionary" if en else "Kiến Trúc Sư Tầm Nhìn"
        superpower = (
            "You see clean structure inside noise and naturally project quiet conviction."
            if en
            else "Bạn nhìn ra trật tự rõ ràng giữa mớ hỗn độn và tạo niềm tin bằng sự điềm tĩnh sắc bén."
        )
        blindspot = (
            "Over-engineering solo decisions before sharing unfinished thoughts with allies."
            if en
            else "Xu hướng tự hoàn thiện mọi thứ một mình quá lâu trước khi mở lòng chia sẻ với đồng đội hoặc người thương."
        )
    elif ("polarity" in latest_by_app and pol_fp >= 62) or ma_style == "anxious" or ("firstglance" in latest_by_app and count == 1 and fg_warm >= fg_auth):
        archetype = "The Magnetic Empath" if en else "Người Dẫn Sóng Cảm Xúc"
        superpower = (
            "Your emotional accuracy and warmth open doors faster than hard credentials ever can."
            if en
            else "Độ nhạy cảm xúc và thần thái gần gũi giúp bạn mở khoá niềm tin nhanh hơn bất kỳ lý lịch nào."
        )
        blindspot = (
            "Absorbing others' urgency as your own obligation — leaking focus on your #1 goal."
            if en
            else "Dễ ôm nỗi lo của người xung quanh thành trách nhiệm của mình, làm phân tán mũi nhọn mục tiêu chính."
        )
    elif top_g == "davinci":
        archetype = "The Aesthetic Systems Maker" if en else "Kiến Trúc Sư Thẩm Mỹ"
        superpower = (
            "You fuse visual taste, human psychology, and structured engineering into memorable craft."
            if en
            else "Bạn ghép gu thẩm mỹ tinh tế với tâm lý người dùng và hệ thống mạch lạc tạo nên sản phẩm khác biệt."
        )
        blindspot = (
            "Delaying the final 10% launch while chasing invisible polish details."
            if en
            else "Dễ chững lại ở 10% cuối cùng trước ngày ra mắt vì mải trau chuốt chi tiết nhỏ."
        )
    elif top_g == "edison":
        archetype = "The Relentless Builder" if en else "Người Kiến Tạo Thực Chiến"
        superpower = (
            "You turn raw ideas into tangible output fast — learning directly from real-world traction instead of theory."
            if en
            else "Bạn biến ý tưởng thành sản phẩm chạy thật rất nhanh — học trực tiếp từ phản hồi thị trường thay vì ngồi đoán."
        )
        blindspot = (
            "Opening too many tracks at once before your #1 bet finishes compounding."
            if en
            else "Mở nhiều mũi nhọn cùng lúc trước khi sản phẩm chủ lực #1 kịp tích luỹ đủ đà tăng trưởng."
        )
    else:
        archetype = "The Adaptive Catalyst" if en else "Chiến Lược Gia Chuyển Hoá"
        superpower = (
            "You bridge sharp execution and human empathy — switching gears smoothly across work and life."
            if en
            else "Bạn nối mượt giữa thực chiến sắc bén và thấu cảm tinh tế — xoay chuyển linh hoạt từ bàn họp tới đời sống."
        )
        blindspot = (
            "Being capable in every role causes people to lean on you twice as hard unless you declare boundaries."
            if en
            else "Làm tốt quá nhiều vai khiến xung quanh mặc định bạn luôn ổn và tự gánh phần khó."
        )

    tagline = (
        f"Synthesized from {count}/4 completed MIRRA lenses · Average Index {overall_index}/100"
        if en
        else f"Tổng hợp từ {count}/4 bài đo đã hoàn thành · Chỉ số trung bình {overall_index}/100"
    )

    ritual = (
        [
            "Morning: Lock 1 non-negotiable priority before checking messages.",
            "Midday: Use a 20-minute buffer before answering high-stakes friction.",
            "Evening: Log 10 seconds in Daily Mirror Pulse to track energy shifts.",
        ]
        if en
        else [
            "Sáng: Chốt đúng 1 ưu tiên sống còn trước khi mở tin nhắn.",
            "Trưa: Giữ khoảng đệm 20 phút trước mọi quyết định khi cảm xúc đang căng.",
            "Tối: Chạm 10 giây Nhịp Gương Hôm Nay để theo dõi biến thiên năng lượng.",
        ]
    )

    next_rec = next((k for k in ("polarity", "mindmirror", "firstglance", "mindage") if k not in latest_by_app), None)

    return {
        "completed_count": count,
        "total_apps": 4,
        "completed_apps": completed,
        "overall_index": overall_index,
        "archetype": archetype,
        "tagline": tagline,
        "pillars": [
            {"key": "polarity", "label": "Polarity" if en else "Cân bằng cực", "score": pol_score, "done": "polarity" in latest_by_app},
            {"key": "mindmirror", "label": "Cognition" if en else "Tư duy", "score": genius_score, "done": "mindmirror" in latest_by_app},
            {"key": "firstglance", "label": "Presence" if en else "Thần thái", "score": presence_score, "done": "firstglance" in latest_by_app},
            {"key": "mindage", "label": "Composure" if en else "Điềm tĩnh", "score": composure_score, "done": "mindage" in latest_by_app},
        ],
        "superpower": superpower,
        "cross_blindspot": blindspot,
        "weekly_ritual": ritual,
        "next_recommended": next_rec,
    }


def compute_assessment_diff(older: dict[str, Any], newer: dict[str, Any], lang: str = "vi") -> dict[str, Any]:
    """Compares two assessments of the same app_key and produces clear metric deltas."""
    en = lang == "en"
    app_key = newer["app_key"]
    om = older.get("result", {}).get("metrics", {})
    nm = newer.get("result", {}).get("metrics", {})

    pairs: list[tuple[str, str, int, int, str]] = []
    if app_key == "polarity":
        pairs = [
            ("mp", "Structure" if en else "Cấu trúc", _safe_int(om.get("mp"), 50), _safe_int(nm.get("mp"), 50), "%"),
            ("fp", "Intuition" if en else "Trực giác", _safe_int(om.get("fp"), 50), _safe_int(nm.get("fp"), 50), "%"),
            ("ap", "Drive" if en else "Chủ động", _safe_int(om.get("ap"), 50), _safe_int(nm.get("ap"), 50), "%"),
            ("adapt", "Balance" if en else "Linh hoạt", _safe_int(om.get("adapt"), 50), _safe_int(nm.get("adapt"), 50), "%"),
        ]
    elif app_key == "mindmirror":
        og = om.get("geniuses", {})
        ng = nm.get("geniuses", {})
        for gk, glabel in (("einstein", "Einstein"), ("edison", "Edison"), ("davinci", "Da Vinci"), ("tesla", "Tesla")):
            pairs.append((gk, glabel, _safe_int(og.get(gk, {}).get("pct"), 50), _safe_int(ng.get(gk, {}).get("pct"), 50), "%"))
    elif app_key == "firstglance":
        pairs = [
            ("score", "Overall" if en else "Tổng điểm", _safe_int(om.get("score"), 70), _safe_int(nm.get("score"), 70), "pt"),
            ("trust", "Trust" if en else "Tin cậy", _safe_int(om.get("trust"), 70), _safe_int(nm.get("trust"), 70), "pt"),
            ("auth", "Authority" if en else "Quyền lực", _safe_int(om.get("auth"), 70), _safe_int(nm.get("auth"), 70), "pt"),
            ("warm", "Warmth" if en else "Thiện cảm", _safe_int(om.get("warm"), 70), _safe_int(nm.get("warm"), 70), "pt"),
            ("light", "Lighting" if en else "Ánh sáng", _safe_int(om.get("light"), 70), _safe_int(nm.get("light"), 70), "%"),
        ]
    else:
        pairs = [
            ("mental", "Emotional Age" if en else "Tuổi cảm xúc", _safe_int(om.get("mental"), 26), _safe_int(nm.get("mental"), 26), ""),
            ("fin_age", "Financial Age" if en else "Tuổi tài chính", _safe_int(om.get("fin_age"), 26), _safe_int(nm.get("fin_age"), 26), ""),
            ("soc_age", "Social Age" if en else "Tuổi giao tiếp", _safe_int(om.get("soc_age"), 26), _safe_int(nm.get("soc_age"), 26), ""),
            ("score", "Composure" if en else "Độ điềm tĩnh", _safe_int(om.get("score"), 70), _safe_int(nm.get("score"), 70), "%"),
        ]

    deltas = [
        {"key": k, "label": lbl, "before": b, "after": a, "delta": a - b, "unit": unit}
        for k, lbl, b, a, unit in pairs
    ]
    biggest = max(deltas, key=lambda x: abs(x["delta"])) if deltas else None
    if not biggest or biggest["delta"] == 0:
        headline = (
            "Highly consistent profile — your baseline stayed steady across both runs."
            if en
            else "Hồ sơ rất ổn định — các chỉ số giữ nguyên nhịp giữa hai lần đo."
        )
    else:
        sign = "+" if biggest["delta"] > 0 else ""
        headline = (
            f"Largest shift: {biggest['label']} moved {sign}{biggest['delta']}{biggest['unit']} ({biggest['before']} → {biggest['after']})."
            if en
            else f"Thay đổi rõ nhất: {biggest['label']} dịch chuyển {sign}{biggest['delta']}{biggest['unit']} ({biggest['before']} → {biggest['after']})."
        )

    return {
        "app_key": app_key,
        "older": {
            "id": older["id"],
            "created_at": older["created_at"],
            "hero_num": older["result"].get("hero_num"),
            "title": older["result"].get("title"),
        },
        "newer": {
            "id": newer["id"],
            "created_at": newer["created_at"],
            "hero_num": newer["result"].get("hero_num"),
            "title": newer["result"].get("title"),
        },
        "headline": headline,
        "deltas": deltas,
    }


def answer_custom_question_fallback(
    app_key: str,
    result: dict[str, Any],
    question: str,
    lang: str = "vi",
) -> str:
    """Grounded deterministic behavioral coach response when Gemini API key is unset."""
    en = lang == "en"
    q_low = (question or "").lower()
    m = result.get("metrics", {})
    title = result.get("title", "MIRRA")

    is_love = any(k in q_low for k in ["yêu", "tình", "người yêu", "vợ", "chồng", "hẹn hò", "crush", "hút", "love", "partner", "date", "relationship", "attract"])
    is_money = any(k in q_low for k in ["tiền", "tài chính", "đầu tư", "lương", "chi tiêu", "giàu", "doanh thu", "money", "finance", "invest", "salary", "spend"])
    is_conflict = any(k in q_low for k in ["cãi", "mâu thuẫn", "giận", "hiểu lầm", "im lặng", "xung đột", "fight", "argue", "conflict", "silent", "boundary"])
    is_stress = any(k in q_low for k in ["mệt", "áp lực", "stress", "burnout", "cạn pin", "lo âu", "overthink", "tired", "anxious", "pressure", "drain"])
    is_work = any(k in q_low for k in ["việc", "sếp", "công", "nghề", "kinh doanh", "startup", "cộng sự", "work", "career", "boss", "job", "founder"])

    if is_conflict:
        return (
            f"[{title}] Under conflict, your nervous system shifts into protective speed — cutting off too sharply or retreating into silence. Script to use next time: 'I care about resolving this cleanly; give me 15 minutes to reset so I don't react defensively.'"
            if en
            else f"[{title}] Khi xảy ra va chạm, phản xạ tự vệ dễ đẩy bạn sang cực đoan: hoặc chốt cắt quá gắt, hoặc im lặng rút lui. Câu mẫu dùng ngay lần tới: 'Mình muốn giải quyết gọn chuyện này, cho mình đúng 15 phút hạ nhiệt để nói rõ mà không làm tổn thương nhau.'"
        )
    if is_stress:
        return (
            f"[{title}] Burnout trigger: you rarely exhaust from hard work — you drain from carrying unspoken expectations nobody formally assigned you. Tonight: write down the 3 open loops in your head, pick 1 for tomorrow morning, and explicitly defer the other 2."
            if en
            else f"[{title}] Gốc gây cạn pin: bạn ít khi mệt vì làm nhiều — bạn mệt vì ôm những kỳ vọng mập mờ không rõ ranh giới. Tối nay viết ra giấy đúng 3 việc đang xoay trong đầu, chọn 1 việc xử lý đầu sáng mai và gạt dứt khoát 2 việc kia sang tuần."
        )
    if is_money and app_key != "firstglance":
        fin_age = int(m.get("fin_age", 28))
        return (
            f"[{title}] Money pattern (Financial Age {fin_age}): your blindspot is emotional timing — rewarding yourself impulsively after draining weeks or holding cash too defensively. Rule: enforce a 24-hour cooling pause on any unplanned purchase."
            if en
            else f"[{title}] Điểm mù tiền bạc (Tuổi tài chính {fin_age}): rủi ro nằm ở nhịp cảm xúc — lúc mệt dễ mua thưởng bốc đồng hoặc giữ quá chặt bỏ lỡ cơ hội tốt. Luật khóa: đợi đủ 24 giờ cho mọi khoản chi ngoài kế hoạch."
        )

    if app_key == "polarity":
        mp = int(m.get("mp", 60))
        if is_love:
            return (
                f"With your {title} profile ({mp}% Structure / {100 - mp}% Intuition), relationship friction usually comes from unspoken pacing differences. Action: name whether you need a solution or warm listening in the first 30 seconds of a hard talk."
                if en
                else f"Với tỷ lệ {mp}% Cấu trúc / {100 - mp}% Trực giác ({title}), ma sát tình cảm thường đến từ lệch nhịp xử lý lúc căng thẳng. Gợi ý ngay: mở đầu cuộc nói chuyện khó bằng câu 'Mình cần bàn cách gỡ hay chỉ cần nghe nhau trước?'."
            )
        if is_work:
            return (
                f"At work, your {title} leverage shines when roles and boundaries are explicit. Action: lock 1 measurable outcome before meetings start, and avoid carrying emotional cleanup nobody assigned to you."
                if en
                else f"Trong công việc, lợi thế của nhóm {title} phát huy mạnh nhất khi ranh giới trách nhiệm rõ ràng. Gợi ý ngay: chốt đúng 1 đầu ra đo được trước khi họp và ngừng tự gánh thêm phần việc không thuộc vai của mình."
            )
        return (
            f"Your {mp}% / {100 - mp}% split gives you clear natural momentum when rested, yet flips under acute pressure. Action: insert a 15-minute physical pause whenever your urge to fix or withdraw spikes."
            if en
            else f"Tỷ lệ {mp}% / {100 - mp}% tạo đà tự nhiên rất tốt khi đủ năng lượng, nhưng dễ đảo cực lúc bị ép tiến độ. Gợi ý ngay: đặt luật dừng 15 phút trước khi chốt hoặc rút lui mỗi khi cảm xúc dâng đột ngột."
        )

    if app_key == "mindmirror":
        top_g = m.get("top_genius", "einstein")
        g_name = m.get("geniuses", {}).get(top_g, {}).get("name", "your lead archetype")
        if is_work:
            return (
                f"Your {g_name} pattern excels at high-leverage framing, not repetitive busywork. Action: ship a 48-hour small test with real users instead of spending two extra weeks polishing internally."
                if en
                else f"Não bộ thiên {g_name} mạnh nhất ở đòn bẩy chiến lược, không hợp việc lặp lại vụn vặt. Gợi ý ngay: tung bản thử nhỏ ra người dùng thật trong 48 giờ thay vì dành thêm 2 tuần chỉnh đẹp nội bộ."
            )
        return (
            f"Thinking like {g_name} means your sharpest breakthroughs arrive during uninterrupted deep focus. Action: protect one 90-minute morning block daily with phone out of reach."
            if en
            else f"Tư duy kiểu {g_name} cho ra đột phá mạnh nhất trong các khung tập trung sâu không bị cắt ngang. Gợi ý ngay: khoá cứng 90 phút đầu ngày để điện thoại ngoài tầm tay cho đúng 1 bài toán lớn."
        )

    if app_key == "firstglance":
        score = int(m.get("score", 78))
        trust = int(m.get("trust", 78))
        auth = int(m.get("auth", 76))
        if is_work:
            return (
                f"Your portrait reads {score}/100 overall (Trust {trust}, Authority {auth}). For LinkedIn or client decks, keep neutral daylight on your eyes, relax your jaw slightly, and leave 12% clean headroom."
                if en
                else f"Ảnh hiện đạt {score}/100 (Tin cậy {trust}, Quyền lực {auth}). Để dùng cho LinkedIn hoặc hồ sơ đối tác, giữ ánh sáng tự nhiên chiếu góc 45°, thả lỏng vùng vai và chừa khoảng 12% thoáng phía trên đầu."
            )
        return (
            f"With Trust at {trust} and Authority at {auth}, a tiny +8% exposure lift on the face and a softer background immediately turn polite neutrality into memorable warmth."
            if en
            else f"Với điểm Tin cậy {trust} và Quyền lực {auth}, chỉ cần nâng sáng vùng mặt nhẹ +8% và làm dịu hậu cảnh phía sau sẽ biến cảm giác trung tính thành thiện cảm rõ rệt trong 0,3 giây."
        )

    # MindAge
    mental = int(m.get("mental", 30))
    fin_age = int(m.get("fin_age", 28))
    if is_love:
        return (
            f"An emotional age of {mental} means you notice maturity gaps quickly. Action: communicate 1 clear expectation early instead of testing whether someone guesses it."
            if en
            else f"Tuổi cảm xúc ở mốc {mental} khiến bạn nhận ra độ lệch trưởng thành rất sớm. Gợi ý ngay: nói rõ 1 kỳ vọng quan trọng ngay từ đầu thay vì im lặng chờ đối phương tự hiểu."
        )
    if is_work:
        return (
            f"Your financial maturity reads {fin_age}. Protect asymmetric upside by automating savings first and applying a strict 24-hour rule to any unplanned purchase made under stress."
            if en
            else f"Mốc tuổi tài chính hiện ở mức {fin_age}. Hãy tự động tách khoản dự phòng ngay khi tiền về và khoá cứng quy tắc đợi 24 giờ cho mọi khoản chi ngoài kế hoạch lúc căng thẳng."
        )
    return (
        f"Running at emotional age {mental} and financial age {fin_age} gives you rare composure. Action: reserve one weekly slot for pure play or curiosity so maturity never turns into heaviness."
        if en
        else f"Cảm xúc ở mốc {mental} và tài chính ở mốc {fin_age} giúp bạn vững hơn số đông. Gợi ý ngay: giữ 1 buổi mỗi tuần cho việc tò mò không mục tiêu để sự chín chắn không biến thành gánh nặng."
    )


def compute_daily_insight(mood_key: str, latest_by_app: dict[str, dict[str, Any]], lang: str = "vi") -> dict[str, Any]:
    en = lang == "en"
    has_profile = len(latest_by_app) > 0
    lead_title = ""
    for ak in ("polarity", "mindmirror", "firstglance", "mindage"):
        cand = latest_by_app.get(ak, {}).get("result", {}).get("title", "")
        if cand:
            lead_title = cand
            break
    suffix = f" ({lead_title})" if lead_title else ""

    catalog = {
        "focused": {
            "label": "Sharp & Focused" if en else "Sắc bén · Tập trung",
            "reflection": (
                f"High clarity window detected{suffix}. Protect the next 90 minutes for your single hardest decision."
                if en
                else f"Cửa sổ minh mẫn đang mở{suffix}. Khoá ngay 90 phút tới cho đúng 1 việc khó và giá trị nhất hôm nay."
            ),
            "micro_action": "Turn off notifications for 45 min and ship 1 concrete output." if en else "Tắt thông báo 45 phút và chốt dứt điểm 1 đầu việc có sản phẩm.",
        },
        "inspired": {
            "label": "Creative Surge" if en else "Hứng khởi · Ý tưởng",
            "reflection": (
                f"Creative momentum peaks fast{suffix} — capture raw ideas in 3 bullets before editing ruins the spark."
                if en
                else f"Sóng sáng tạo đang lên cao{suffix} — ghi nhanh ý tưởng thành 3 gạch đầu dòng trước khi lý trí kịp cắt gọt."
            ),
            "micro_action": "Sketch 1 rough prototype or voice memo in under 5 minutes." if en else "Phác ngay 1 bản nháp thô trong dưới 5 phút, chưa cần hoàn hảo.",
        },
        "scattered": {
            "label": "Noisy & Scattered" if en else "Phân tán · Nhiều việc",
            "reflection": (
                f"Too many open loops are taxing working memory{suffix}. Cutting 2 low-impact tasks restores immediate calm."
                if en
                else f"Quá nhiều việc mở dở đang ngốn pin não bộ{suffix}. Gạch bớt 2 việc kém quan trọng sẽ trả lại nhịp bình tĩnh ngay."
            ),
            "micro_action": "Write 3 tasks on paper, cross out 2, finish only #1." if en else "Viết 3 việc ra giấy, gạch thẳng 2 việc và chỉ làm xong đúng việc #1.",
        },
        "drained": {
            "label": "Low Battery" if en else "Hơi cạn năng lượng",
            "reflection": (
                f"Decision fatigue is active{suffix}. Postpone major money or relationship calls until tomorrow morning."
                if en
                else f"Não bộ đang có dấu hiệu mỏi quyết định{suffix}. Tạm hoãn các chốt lớn về tiền bạc hoặc tình cảm sang sáng mai."
            ),
            "micro_action": "Step away from screens for 10 quiet minutes + hydrate." if en else "Rời màn hình 10 phút yên tĩnh, uống nước và không trả lời tin nhắn gấp.",
        },
    }
    item = catalog.get(mood_key, catalog["focused"])
    return {
        "mood_key": mood_key if mood_key in catalog else "focused",
        "label": item["label"],
        "reflection": item["reflection"],
        "micro_action": item["micro_action"],
        "personalized": has_profile,
    }
