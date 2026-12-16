from __future__ import annotations
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEST_DB = ROOT / "tests" / ".test_audit.db"
if TEST_DB.exists():
    TEST_DB.unlink()
os.environ["DATABASE_PATH"] = str(TEST_DB)
sys.path.insert(0, str(ROOT))

from fastapi.testclient import TestClient  # noqa: E402
from backend.main import app  # noqa: E402
from backend.database import get_conn, now_vn  # noqa: E402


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
        ok("health_200", r.status_code == 200 and r.json()["capabilities"]["version"] == "2.0.0", r.text)
        ok("security_headers", r.headers.get("x-content-type-options") == "nosniff" and r.headers.get("x-frame-options") == "SAMEORIGIN")

        # 2. Session boot & recovery key
        u1 = {"X-Device-Token": "dev_audit_user_a"}
        u2 = {"X-Device-Token": "dev_audit_user_b"}
        u3 = {"X-Device-Token": "dev_audit_user_c"}

        s1 = client.get("/api/session?lang=vi", headers=u1).json()
        rec_key_a = s1["user"]["recovery_key"]
        ok("session_recovery_key", rec_key_a.startswith("MR-") and len(rec_key_a) == 12, str(rec_key_a))
        ok("session_initial_synthesis", s1["synthesis"]["completed_count"] == 0)

        # 3. Polarity assessment + server-side masking
        r_pol = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "polarity", "lang": "vi", "answers": [{"m": 22, "f": 4, "a": 20}] * 6},
        )
        ok("assess_polarity_200", r_pol.status_code == 200, r_pol.text)
        asm_pol = r_pol.json()["assessment"]
        ok("paywall_masked_main", asm_pol["result"]["main_unlocked"] is False and asm_pol["result"]["deep_text"] is None)
        ok("paywall_masked_addons", all(a["a"] is None and not a["unlocked"] for a in asm_pol["result"]["addons"]))
        ok("polarity_has_stress_note", bool(asm_pol["result"].get("stress_note")))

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

        # 8. Legitimate Single + Addon + Pro Checkout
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
        ok("orders_history_recorded", len(c_pro["orders"]) >= 3)

        # Complete FirstGlance + MindAge past free quota!
        r_fg = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "firstglance", "lang": "vi", "photo_metrics": {"light": 84, "contrast": 74, "warmth": 62, "symmetry": 88, "sharpness": 86, "source": "Test"}},
        )
        ok("assess_firstglance_pro_200", r_fg.status_code == 200 and r_fg.json()["assessment"]["result"]["main_unlocked"] is True)

        r_ma = client.post(
            "/api/assess",
            headers=u1,
            json={"app_key": "mindage", "lang": "vi", "real_age": 26, "answers": [{"d": 8, "f": 9, "soc": 8, "st": "secure"}] * 6},
        )
        ok("assess_mindage_pro_200", r_ma.status_code == 200 and "soc_age" in r_ma.json()["assessment"]["result"]["metrics"])

        # 9. Cross-App DNA Synthesis (4/4) & Daily Pulse
        syn = client.get("/api/synthesis?lang=vi", headers=u1).json()["synthesis"]
        ok("synthesis_4_of_4", syn["completed_count"] == 4 and syn["overall_index"] > 0 and all(p["done"] for p in syn["pillars"]), str(syn))

        d_res = client.post("/api/daily", headers=u1, json={"mood_key": "focused", "lang": "vi"}).json()["daily"]
        ok("daily_checkin_streak", d_res["streak"] == 1 and d_res["today"]["mood_key"] == "focused" and d_res["today"]["insight"]["personalized"] is True)

        # 10. Security Exploit #3: Email Hijack Blocked vs Recovery Key Restore Works
        client.patch("/api/profile", headers=u1, json={"email": "victim@mirra.vn", "display_name": "San"})
        att_res = client.patch("/api/profile", headers=u2, json={"email": "victim@mirra.vn"}).json()
        ok("block_email_hijack", att_res["user"]["pro_unlimited"] is False and len(att_res["user"]["entitlements"]) == 0)

        bad_rest = client.post("/api/profile/restore", headers=u3, json={"recovery_key": "MR-XXXX-9999"})
        ok("reject_invalid_recovery_key", bad_rest.status_code == 404)

        good_rest = client.post("/api/profile/restore", headers=u3, json={"recovery_key": rec_key_a})
        ok("valid_recovery_key_restores_pro", good_rest.status_code == 200 and good_rest.json()["user"]["pro_unlimited"] is True)

        # 11. Security Exploit #4: IDOR Blocked & Public Share Safe
        r_idor = client.get(f"/api/assessments/{asm_pol['id']}", headers=u2)
        ok("block_assessment_idor", r_idor.status_code == 403)

        r_pair_idor = client.post("/api/pairs", headers=u2, json={"assessment_id": asm_pol["id"], "host_name": "Attacker"})
        ok("block_pair_create_idor", r_pair_idor.status_code == 403)

        r_share = client.get(f"/api/share/{asm_pol['share_slug']}")
        ok("public_share_safe", r_share.status_code == 200 and "deep_text" not in r_share.json()["share"]["result"] and "answers" not in r_share.json()["share"])

        # 12. Multi-Friend Pair Match + Persistence
        inv = client.post("/api/pairs", headers=u1, json={"assessment_id": asm_pol["id"], "host_name": "San"}).json()
        code = inv["code"]
        m1 = client.post(f"/api/pairs/{code}/join", headers=u2, json={"use_sample": True, "sample_persona": "resonator", "guest_name": "Minh", "lang": "vi"}).json()
        m2 = client.post(f"/api/pairs/{code}/join", headers=u2, json={"use_sample": True, "sample_persona": "architect", "guest_name": "Lan", "lang": "vi"}).json()
        ok("pair_match_dimensions", len(m1["match"]["dimensions"]) == 3 and m1["match"]["deep_unlocked"] is False and m1["match"]["conflict_deep"] is None)
        ok("pair_match_second_guest", m2["match"]["guest_name"] == "Lan")

        pair_detail = client.get(f"/api/pairs/{code}", headers=u1).json()
        ok("pair_keeps_multiple_guests", len(pair_detail["matches"]) == 2 and pair_detail["matches"][0]["match"]["deep_unlocked"] is True)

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
