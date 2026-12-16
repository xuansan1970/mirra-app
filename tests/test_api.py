from __future__ import annotations
import hashlib
import hmac
import json
import os
import sys
import time
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEST_DB = ROOT / "tests" / ".test_audit.db"
if TEST_DB.exists():
    TEST_DB.unlink()
os.environ["DATABASE_PATH"] = str(TEST_DB)
sys.path.insert(0, str(ROOT))

from fastapi.testclient import TestClient  # noqa: E402
from backend.main import app  # noqa: E402
from backend.database import get_conn, now_vn, today_vn  # noqa: E402
from backend.services import payments as payments_svc  # noqa: E402


def run_all() -> None:
    passed = 0
    checks: list[str] = []

    def ok(name: str, cond: bool, detail: str = "") -> None:
        nonlocal passed
        if not cond:
            raise AssertionError(f"FAILED [{name}]: {detail}")
        passed += 1
        checks.append(f"PASS: {name}")

    with TestClient(app) as client:
        # 1. Health & security headers
        r = client.get("/api/health")
        ok("health_200_v3", r.status_code == 200 and r.json()["capabilities"]["version"] == "3.0.0", r.text)
        ok("security_headers", r.headers.get("x-content-type-options") == "nosniff" and r.headers.get("x-frame-options") == "SAMEORIGIN")

        # Path traversal guard
        r_trav = client.get("/..%2F.env")
        ok("spa_path_traversal_blocked", "GEMINI_API_KEY" not in r_trav.text and "STRIPE_SECRET_KEY" not in r_trav.text)

        # 2. Session boot & recovery key
        u1 = {"X-Device-Token": "dev_audit_user_a"}
        u2 = {"X-Device-Token": "dev_audit_user_b"}
        u3 = {"X-Device-Token": "dev_audit_user_c"}

        s1 = client.get("/api/session?lang=vi", headers=u1).json()
        rec_key_a = s1["user"]["recovery_key"]
        ok("session_recovery_key", rec_key_a.startswith("MR-") and len(rec_key_a) == 12, str(rec_key_a))
        ok("session_initial_synthesis", s1["synthesis"]["completed_count"] == 0 and s1["synthesis"]["overall_index"] == 0)

        # 3. Polarity assessment (high intuition!) + server-side masking + unbiased synthesis math
        r_pol = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "polarity", "lang": "vi", "answers": [{"m": 4, "f": 22, "a": 8}] * 6},
        )
        ok("assess_polarity_200", r_pol.status_code == 200, r_pol.text)
        asm_pol = r_pol.json()["assessment"]
        syn_1 = r_pol.json()["synthesis"]
        pol_pillar = next(p for p in syn_1["pillars"] if p["key"] == "polarity")
        ok("paywall_masked_main", asm_pol["result"]["main_unlocked"] is False and asm_pol["result"]["deep_text"] is None)
        ok("paywall_masked_addons", all(a["a"] is None and not a["unlocked"] for a in asm_pol["result"]["addons"]))
        ok("polarity_has_stress_note", bool(asm_pol["result"].get("stress_note")))
        ok("synthesis_unbiased_intuition_score", pol_pillar["score"] >= 55 and syn_1["overall_index"] == pol_pillar["score"], str(syn_1))

        # 3b. Personal note & Custom Coach Q&A (1 free, 2nd returns 402)
        r_note = client.patch(f"/api/assessments/{asm_pol['id']}/note", headers=u1, json={"note": "Cần giữ ranh giới rõ hơn trong tuần này"})
        ok("save_personal_note", r_note.status_code == 200 and r_note.json()["assessment"]["note"].startswith("Cần giữ"))
        r_note_idor = client.patch(f"/api/assessments/{asm_pol['id']}/note", headers=u2, json={"note": "Hack"})
        ok("block_note_idor", r_note_idor.status_code == 403)

        r_ask1 = client.post(f"/api/assessments/{asm_pol['id']}/ask", headers=u1, json={"question": "Làm sao để cân bằng trong tình yêu?", "lang": "vi"})
        ok("custom_coach_1st_free", r_ask1.status_code == 200 and len(r_ask1.json()["custom_qa"]) == 1, r_ask1.text)
        r_ask2 = client.post(f"/api/assessments/{asm_pol['id']}/ask", headers=u1, json={"question": "Còn trong công việc thì sao?", "lang": "vi"})
        ok("custom_coach_2nd_gated_402", r_ask2.status_code == 402 and r_ask2.json()["error"] == "coach_quota_exceeded", r_ask2.text)
        r_ask_idor = client.post(f"/api/assessments/{asm_pol['id']}/ask", headers=u2, json={"question": "Test IDOR", "lang": "vi"})
        ok("block_ask_idor", r_ask_idor.status_code == 403)

        # 4. MindMirror Tesla reachability test
        r_mm = client.post(
            "/api/assess",
            headers=u1,
            json={
                "app_key": "mindmirror",
                "lang": "vi",
                "avg_ms": 1800,
                "answers": [{"s": {"einstein": 14, "edison": 8, "davinci": 12, "tesla": 28}}] * 6,
            },
        )
        ok("assess_mindmirror_200", r_mm.status_code == 200, r_mm.text)
        asm_mm = r_mm.json()["assessment"]
        ok("mindmirror_tesla_reachable", asm_mm["result"]["metrics"]["top_genius"] == "tesla", str(asm_mm["result"]["metrics"]))

        # 5. Quota Wall HTTP 402 on run #3
        r_q = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "firstglance", "lang": "vi", "photo_metrics": {"light": 82, "contrast": 74, "warmth": 60, "symmetry": 86, "sharpness": 84}},
        )
        ok("quota_wall_402", r_q.status_code == 402 and r_q.json()["error"] == "quota_exceeded", r_q.text)

        # 6. Security Exploit #1: Scope privilege escalation blocked
        r_esc1 = client.post(
            "/api/checkout",
            headers=u1,
            json={"product_key": "addon_question", "scope_key": "pro_unlimited", "gateway": "payos", "lang": "vi"},
        )
        ok("block_scope_escalation_pro", r_esc1.status_code == 400, r_esc1.text)

        r_esc2 = client.post(
            "/api/checkout",
            headers=u2,
            json={"product_key": "polarity_main", "scope_key": f"asm:{asm_pol['id']}", "gateway": "payos", "lang": "vi"},
        )
        ok("block_cross_user_checkout", r_esc2.status_code == 400, r_esc2.text)

        # 7. Security Exploit #2: Live order sandbox confirm bypass blocked (HTTP 403)
        with get_conn() as conn:
            conn.execute(
                """
                INSERT INTO orders (id, user_id, product_key, scope_key, gateway, mode, currency, amount_int, status, created_at)
                VALUES ('ord_live_fake', ?, 'pro_unlimited', 'pro_unlimited', 'stripe', 'live', 'USD', 499, 'pending', ?)
                """,
                (s1["user"]["id"], now_vn()),
            )
        r_live_bypass = client.post("/api/orders/ord_live_fake/confirm-sandbox", headers=u1)
        ok("block_live_sandbox_bypass", r_live_bypass.status_code == 403, r_live_bypass.text)

        # 7b. Stripe signature replay protection & multi-v1 check
        orig_secret = payments_svc.STRIPE_WEBHOOK_SECRET
        payments_svc.STRIPE_WEBHOOK_SECRET = "whsec_test_audit_key"
        try:
            payload_bytes = b'{"type":"checkout.session.completed"}'
            now_ts = int(time.time())
            good_v1 = hmac.new(b"whsec_test_audit_key", f"{now_ts}.".encode() + payload_bytes, hashlib.sha256).hexdigest()
            old_ts = now_ts - 600
            old_v1 = hmac.new(b"whsec_test_audit_key", f"{old_ts}.".encode() + payload_bytes, hashlib.sha256).hexdigest()
            ok("stripe_sig_multi_v1_valid", payments_svc.verify_stripe_sig(payload_bytes, f"t={now_ts},v1=deadbeef,v1={good_v1}"))
            ok("stripe_sig_replay_rejected", not payments_svc.verify_stripe_sig(payload_bytes, f"t={old_ts},v1={old_v1}"))
        finally:
            payments_svc.STRIPE_WEBHOOK_SECRET = orig_secret

        # 8. Legitimate Single + Addon + Pro Checkout + Localized Order Labels
        ord_single = client.post(
            "/api/checkout",
            headers=u1,
            json={"product_key": "polarity_main", "scope_key": f"asm:{asm_pol['id']}", "gateway": "payos", "lang": "vi"},
        ).json()["order"]
        c_single = client.post(f"/api/orders/{ord_single['order_id']}/confirm-sandbox", headers=u1)
        ok("confirm_single_unlock", c_single.status_code == 200)
        pol_after = client.get(f"/api/assessments/{asm_pol['id']}", headers=u1).json()["assessment"]
        ok("single_unmasked_deep", pol_after["result"]["main_unlocked"] is True and bool(pol_after["result"]["deep_text"]))
        ok("single_keeps_addons_locked", all(not a["unlocked"] for a in pol_after["result"]["addons"]))

        # Unlocked assessment allows unlimited custom coach questions
        r_ask_unlocked = client.post(f"/api/assessments/{asm_pol['id']}/ask", headers=u1, json={"question": "Còn trong công việc thì sao?", "lang": "vi"})
        ok("custom_coach_unlimited_when_unlocked", r_ask_unlocked.status_code == 200 and len(r_ask_unlocked.json()["custom_qa"]) == 2)

        ord_addon = client.post(
            "/api/checkout",
            headers=u1,
            json={"product_key": "addon_question", "scope_key": f"asm:{asm_pol['id']}:addon:0", "gateway": "stripe", "lang": "en"},
        ).json()["order"]
        client.post(f"/api/orders/{ord_addon['order_id']}/confirm-sandbox", headers=u1)
        pol_after2 = client.get(f"/api/assessments/{asm_pol['id']}", headers=u1).json()["assessment"]
        ok(
            "addon_0_only_unlocked",
            pol_after2["result"]["addons"][0]["unlocked"] is True
            and bool(pol_after2["result"]["addons"][0]["a"])
            and pol_after2["result"]["addons"][1]["unlocked"] is False,
        )

        # Upgrade to MIRRA Pro
        ord_pro = client.post(
            "/api/checkout",
            headers=u1,
            json={"product_key": "pro_unlimited", "scope_key": "pro_unlimited", "gateway": "payos", "lang": "vi"},
        ).json()["order"]
        c_pro = client.post(f"/api/orders/{ord_pro['order_id']}/confirm-sandbox", headers=u1).json()
        ok("pro_unlimited_active", c_pro["user"]["pro_unlimited"] is True)
        ok("orders_have_localized_labels", len(c_pro["orders"]) >= 3 and bool(c_pro["orders"][0].get("label_vi")))

        # Complete FirstGlance + Second FirstGlance (for comparison!) + MindAge past free quota
        r_fg1 = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "firstglance", "lang": "vi", "photo_metrics": {"light": 62, "contrast": 74, "warmth": 55, "symmetry": 80, "sharpness": 78, "source": "Photo A"}},
        )
        r_fg2 = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "firstglance", "lang": "vi", "photo_metrics": {"light": 88, "contrast": 78, "warmth": 64, "symmetry": 90, "sharpness": 88, "source": "Photo B"}},
        )
        ok("assess_firstglance_pro_200", r_fg1.status_code == 200 and r_fg2.status_code == 200)

        # Compare Photo A vs Photo B
        fg1_id = r_fg1.json()["assessment"]["id"]
        fg2_id = r_fg2.json()["assessment"]["id"]
        r_cmp = client.get(f"/api/assessments/compare?a={fg1_id}&b={fg2_id}&lang=vi", headers=u1)
        ok("compare_same_app_200", r_cmp.status_code == 200 and len(r_cmp.json()["comparison"]["deltas"]) >= 4, r_cmp.text)
        r_cmp_diff = client.get(f"/api/assessments/compare?a={fg1_id}&b={asm_pol['id']}", headers=u1)
        ok("compare_cross_app_blocked_400", r_cmp_diff.status_code == 400)
        r_cmp_idor = client.get(f"/api/assessments/compare?a={fg1_id}&b={fg2_id}", headers=u2)
        ok("compare_idor_blocked_403", r_cmp_idor.status_code == 403)

        r_ma = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "mindage", "lang": "vi", "real_age": 26, "answers": [{"d": 8, "f": 9, "soc": 8, "st": "secure"}] * 6},
        )
        ok("assess_mindage_pro_200", r_ma.status_code == 200 and "soc_age" in r_ma.json()["assessment"]["result"]["metrics"])

        # 9. Cross-App DNA Synthesis (4/4) & True Consecutive Daily Streak
        syn = client.get("/api/synthesis?lang=vi", headers=u1).json()["synthesis"]
        ok("synthesis_4_of_4", syn["completed_count"] == 4 and syn["overall_index"] > 0 and syn["next_recommended"] is None and all(p["done"] for p in syn["pillars"]), str(syn))

        # Insert a past broken streak (5 & 6 days ago) + check in today => streak MUST be 1, longest_streak MUST be 2!
        today_d = date.fromisoformat(today_vn())
        d_6 = (today_d - timedelta(days=6)).isoformat()
        d_5 = (today_d - timedelta(days=5)).isoformat()
        with get_conn() as conn:
            conn.execute(
                "INSERT INTO daily_checkins (user_id, checkin_date, mood_key, insight_json, created_at) VALUES (?, ?, 'focused', '{}', ?)",
                (s1["user"]["id"], d_6, f"{d_6} 09:00:00+07:00"),
            )
            conn.execute(
                "INSERT INTO daily_checkins (user_id, checkin_date, mood_key, insight_json, created_at) VALUES (?, ?, 'inspired', '{}', ?)",
                (s1["user"]["id"], d_5, f"{d_5} 09:00:00+07:00"),
            )
        d_res = client.post("/api/daily", headers=u1, json={"mood_key": "focused", "lang": "vi"}).json()["daily"]
        ok(
            "daily_true_calendar_streak",
            d_res["streak"] == 1 and d_res["longest_streak"] == 2 and d_res["total_checkins"] == 3 and d_res["today"]["insight"]["personalized"] is True,
            str(d_res),
        )

        # 9b. Export JSON bundle strips device_token
        exp = client.get("/api/export?lang=vi", headers=u1)
        ok("export_json_safe", exp.status_code == 200 and "device_token" not in exp.json()["profile"] and len(exp.json()["assessments"]) >= 4)

        # 10. Security Exploit #3: Email Hijack Blocked vs Full Recovery Key Restore (Pro + Assessments!)
        client.patch("/api/profile", headers=u1, json={"email": "victim@mirra.vn", "display_name": "San"})
        att_res = client.patch("/api/profile", headers=u2, json={"email": "victim@mirra.vn"}).json()
        ok("block_email_hijack", att_res["user"]["pro_unlimited"] is False and len(att_res["user"]["entitlements"]) == 0)

        bad_rest = client.post("/api/profile/restore", headers=u3, json={"recovery_key": "MR-XXXX-9999"})
        ok("reject_invalid_recovery_key", bad_rest.status_code == 404)

        good_rest = client.post("/api/profile/restore", headers=u3, json={"recovery_key": rec_key_a})
        ok(
            "valid_recovery_key_restores_pro_and_history",
            good_rest.status_code == 200
            and good_rest.json()["user"]["pro_unlimited"] is True
            and len(good_rest.json()["history"]) >= 4
            and good_rest.json()["synthesis"]["completed_count"] == 4,
            str(good_rest.json().get("synthesis")),
        )

        # 11. Security Exploit #4: IDOR Blocked & Public Share Safe
        r_idor = client.get(f"/api/assessments/{asm_pol['id']}", headers=u2)
        ok("block_assessment_idor", r_idor.status_code == 403)

        r_pair_idor = client.post("/api/pairs", headers=u2, json={"assessment_id": asm_pol["id"], "host_name": "Attacker"})
        ok("block_pair_create_idor", r_pair_idor.status_code == 403)

        r_share = client.get(f"/api/share/{asm_pol['share_slug']}")
        ok("public_share_safe", r_share.status_code == 200 and "deep_text" not in r_share.json()["share"]["result"] and "note" not in r_share.json()["share"])

        # 12. Multi-Friend Pair Match + Persistence
        inv = client.post("/api/pairs", headers=u1, json={"assessment_id": asm_pol["id"], "host_name": "San"}).json()
        code = inv["code"]
        m1 = client.post(f"/api/pairs/{code}/join", headers=u2, json={"use_sample": True, "sample_persona": "resonator", "guest_name": "Minh", "lang": "vi"}).json()
        m2 = client.post(f"/api/pairs/{code}/join", headers=u2, json={"use_sample": True, "sample_persona": "architect", "guest_name": "Lan", "lang": "vi"}).json()
        ok("pair_match_dimensions", len(m1["match"]["dimensions"]) == 3 and m1["match"]["deep_unlocked"] is False and m1["match"]["conflict_deep"] is None)
        ok("pair_match_second_guest", m2["match"]["guest_name"] == "Lan")

        pair_detail = client.get(f"/api/pairs/{code}", headers=u1).json()
        ok("pair_keeps_multiple_guests", len(pair_detail["matches"]) == 2 and pair_detail["matches"][0]["match"]["deep_unlocked"] is True)

        # 12b. Regression tests: malformed assess inputs (no 500), PayOS webhook validation, pair privacy & cross-app guard, MindAge secure vs avoidant
        r_bad_pol = client.post(
            "/api/assess",
            headers={"X-Device-Token": "dev_qc_malformed_01"},
            json={"app_key": "polarity", "lang": "vi", "answers": [{"m": "bad", "f": 10, "a": 5}]},
        )
        ok("malformed_polarity_no_500", r_bad_pol.status_code == 200, r_bad_pol.text)

        r_bad_ma = client.post(
            "/api/assess",
            headers={"X-Device-Token": "dev_qc_malformed_02"},
            json={"app_key": "mindage", "lang": "vi", "real_age": -50, "answers": [{"d": "oops"}]},
        )
        ok("malformed_mindage_clean_422", r_bad_ma.status_code == 422, r_bad_ma.text)

        r_ma_sec = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "mindage", "lang": "vi", "real_age": 26, "answers": [{"d": 8, "f": 8, "soc": 8, "st": "secure"}] * 6},
        ).json()["assessment"]
        r_ma_avo = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "mindage", "lang": "vi", "real_age": 26, "answers": [{"d": 6, "f": 6, "soc": 4, "st": "avoidant"}] * 6},
        ).json()["assessment"]
        ok(
            "mindage_secure_vs_avoidant_distinct",
            r_ma_sec["result"]["deep_text"] != r_ma_avo["result"]["deep_text"],
            f"{r_ma_sec['result']['deep_text']} vs {r_ma_avo['result']['deep_text']}",
        )

        # FirstGlance pair label is photo-specific (not cognitive sync)
        inv_fg = client.post("/api/pairs", headers=u1, json={"assessment_id": fg1_id, "host_name": "San"}).json()
        m_fg = client.post(f"/api/pairs/{inv_fg['code']}/join", headers=u2, json={"use_sample": True, "sample_persona": "resonator", "lang": "vi"}).json()
        ok("firstglance_pair_not_cognitive_label", m_fg["match"]["dynamic_label"] != "Đồng Bộ Tư Duy Tốc Độ Cao", str(m_fg))

        # Cross-app pair join blocked with HTTP 400
        r_fg_u2 = client.post(
            "/api/assess",
            headers=u2,
            json={"app_key": "mindmirror", "lang": "vi", "answers": [{"s": {"einstein": 20, "edison": 10, "davinci": 10, "tesla": 10}}] * 6},
        ).json()["assessment"]
        r_cross_join = client.post(f"/api/pairs/{code}/join", headers=u2, json={"assessment_id": r_fg_u2["id"], "lang": "vi"})
        ok("block_cross_app_pair_join_400", r_cross_join.status_code == 400, r_cross_join.text)

        # Unrelated Pro user u3 cannot read host u1's match list or unlock strangers' pairs
        pair_stranger = client.get(f"/api/pairs/{code}", headers=u3).json()
        ok("pair_privacy_non_participant", len(pair_stranger["matches"]) == 0 and pair_stranger["match"] is None, str(pair_stranger))

        # Recovery restore transfers paid orders without leaving asm:<old_id> orphan scopes
        ok("restore_transfers_orders", len(good_rest.json().get("orders", [])) >= 3, str(good_rest.json().get("orders")))

        # PayOS v2 webhook signature with None fields + code != 00 & underpayment checks
        orig_payos_key = payments_svc.PAYOS_CHECKSUM_KEY
        payments_svc.PAYOS_CHECKSUM_KEY = "payos_test_checksum_key"
        try:
            with get_conn() as conn:
                conn.execute(
                    """
                    INSERT INTO orders (id, user_id, product_key, scope_key, gateway, mode, currency, amount_int, status, external_ref, created_at)
                    VALUES ('ord_payos_test1', ?, 'polarity_main', 'polarity_main', 'payos', 'live', 'VND', 49000, 'pending', '9912345678', ?)
                    """,
                    (s1["user"]["id"], now_vn()),
                )
            payos_data_fail = {"orderCode": 9912345678, "amount": 49000, "code": "01", "counterAccountName": None}
            sig_fail = payments_svc._payos_signature(payos_data_fail, "payos_test_checksum_key")
            wh_fail = client.post("/api/webhooks/payos", json={"code": "01", "success": False, "data": payos_data_fail, "signature": sig_fail})
            with get_conn() as conn:
                st_after_fail = conn.execute("SELECT status FROM orders WHERE id = 'ord_payos_test1'").fetchone()["status"]
            ok("payos_webhook_ignores_non_00", wh_fail.status_code == 200 and st_after_fail == "pending")

            payos_data_under = {"orderCode": 9912345678, "amount": 1000, "code": "00", "counterAccountName": None}
            sig_under = payments_svc._payos_signature(payos_data_under, "payos_test_checksum_key")
            client.post("/api/webhooks/payos", json={"code": "00", "success": True, "data": payos_data_under, "signature": sig_under})
            with get_conn() as conn:
                st_after_under = conn.execute("SELECT status FROM orders WHERE id = 'ord_payos_test1'").fetchone()["status"]
            ok("payos_webhook_blocks_underpaid", st_after_under == "pending")

            payos_data_ok = {"orderCode": 9912345678, "amount": 49000, "code": "00", "counterAccountName": None}
            sig_ok = payments_svc._payos_signature(payos_data_ok, "payos_test_checksum_key")
            wh_ok = client.post("/api/webhooks/payos", json={"code": "00", "success": True, "data": payos_data_ok, "signature": sig_ok})
            with get_conn() as conn:
                st_after_ok = conn.execute("SELECT status FROM orders WHERE id = 'ord_payos_test1'").fetchone()["status"]
            ok("payos_webhook_none_field_unlocks_paid", wh_ok.status_code == 200 and st_after_ok == "paid")
        finally:
            payments_svc.PAYOS_CHECKSUM_KEY = orig_payos_key

        # 13. Delete ownership enforcement
        del_other = client.delete(f"/api/assessments/{asm_pol['id']}", headers=u2).json()
        ok("block_cross_user_delete", del_other["deleted"] is False)
        del_own = client.delete(f"/api/assessments/{asm_pol['id']}", headers=u1).json()
        ok("allow_own_delete", del_own["deleted"] is True)

    if TEST_DB.exists():
        TEST_DB.unlink()
    for extra in (Path(str(TEST_DB) + "-wal"), Path(str(TEST_DB) + "-shm")):
        if extra.exists():
            extra.unlink()

    print(f"ALL {passed}/{passed} BACKEND & SECURITY AUDIT CHECKS PASSED!")
    for c in checks:
        print("  ", c)


if __name__ == "__main__":
    run_all()
