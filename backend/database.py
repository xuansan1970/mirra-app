from __future__ import annotations
import json
import secrets
import sqlite3
from datetime import datetime
from typing import Any
from .config import DB_PATH, VN_TZ, FREE_QUOTA


def now_vn() -> str:
    return datetime.now(VN_TZ).strftime("%Y-%m-%d %H:%M:%S+07:00")


def today_vn() -> str:
    return datetime.now(VN_TZ).strftime("%Y-%m-%d")


def _gen_recovery_key() -> str:
    alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    p1 = "".join(secrets.choice(alphabet) for _ in range(4))
    p2 = "".join(secrets.choice(alphabet) for _ in range(4))
    return f"MR-{p1}-{p2}"


def get_conn() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(DB_PATH), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA foreign_keys=ON;")
    return conn


def _ensure_column(conn: sqlite3.Connection, table: str, column: str, col_def: str) -> None:
    cols = {r["name"] for r in conn.execute(f"PRAGMA table_info({table})").fetchall()}
    if column not in cols:
        conn.execute(f"ALTER TABLE {table} ADD COLUMN {column} {col_def}")


def init_db() -> None:
    with get_conn() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                device_token TEXT UNIQUE NOT NULL,
                email TEXT,
                display_name TEXT,
                lang TEXT DEFAULT 'vi',
                recovery_key TEXT,
                free_quota INTEGER DEFAULT 2,
                used_runs INTEGER DEFAULT 0,
                pro_unlimited INTEGER DEFAULT 0,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS assessments (
                id TEXT PRIMARY KEY,
                share_slug TEXT UNIQUE NOT NULL,
                user_id TEXT NOT NULL,
                app_key TEXT NOT NULL,
                lang TEXT NOT NULL,
                answers_json TEXT NOT NULL,
                result_json TEXT NOT NULL,
                ai_source TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (user_id) REFERENCES users(id)
            );

            CREATE TABLE IF NOT EXISTS entitlements (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT NOT NULL,
                scope_key TEXT NOT NULL,
                order_id TEXT,
                granted_at TEXT NOT NULL,
                UNIQUE(user_id, scope_key),
                FOREIGN KEY (user_id) REFERENCES users(id)
            );

            CREATE TABLE IF NOT EXISTS orders (
                id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                product_key TEXT NOT NULL,
                scope_key TEXT NOT NULL,
                gateway TEXT NOT NULL,
                mode TEXT NOT NULL DEFAULT 'sandbox',
                currency TEXT NOT NULL,
                amount_int INTEGER NOT NULL,
                status TEXT NOT NULL,
                checkout_url TEXT,
                qr_payload TEXT,
                external_ref TEXT,
                created_at TEXT NOT NULL,
                paid_at TEXT,
                FOREIGN KEY (user_id) REFERENCES users(id)
            );

            CREATE TABLE IF NOT EXISTS pair_invites (
                code TEXT PRIMARY KEY,
                host_user_id TEXT NOT NULL,
                host_assessment_id TEXT NOT NULL,
                host_name TEXT NOT NULL,
                app_key TEXT NOT NULL,
                guest_user_id TEXT,
                guest_assessment_id TEXT,
                guest_name TEXT,
                match_json TEXT,
                created_at TEXT NOT NULL,
                matched_at TEXT
            );

            CREATE TABLE IF NOT EXISTS pair_matches (
                id TEXT PRIMARY KEY,
                invite_code TEXT NOT NULL,
                host_user_id TEXT NOT NULL,
                guest_user_id TEXT NOT NULL,
                guest_assessment_id TEXT,
                host_name TEXT NOT NULL,
                guest_name TEXT NOT NULL,
                app_key TEXT NOT NULL,
                is_sample INTEGER DEFAULT 0,
                match_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS daily_checkins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT NOT NULL,
                checkin_date TEXT NOT NULL,
                mood_key TEXT NOT NULL,
                insight_json TEXT NOT NULL,
                created_at TEXT NOT NULL,
                UNIQUE(user_id, checkin_date),
                FOREIGN KEY (user_id) REFERENCES users(id)
            );

            CREATE INDEX IF NOT EXISTS idx_assessments_user_created ON assessments(user_id, created_at DESC);
            CREATE INDEX IF NOT EXISTS idx_orders_user_created ON orders(user_id, created_at DESC);
            CREATE INDEX IF NOT EXISTS idx_pair_matches_code ON pair_matches(invite_code, created_at DESC);
            CREATE INDEX IF NOT EXISTS idx_pair_matches_users ON pair_matches(host_user_id, guest_user_id);
            """
        )
        # Safe forward migrations for existing databases
        _ensure_column(conn, "users", "recovery_key", "TEXT")
        _ensure_column(conn, "orders", "mode", "TEXT DEFAULT 'sandbox'")

        # Backfill recovery_key for pre-v2 users
        missing_keys = conn.execute("SELECT id FROM users WHERE recovery_key IS NULL OR recovery_key = ''").fetchall()
        for r in missing_keys:
            conn.execute("UPDATE users SET recovery_key = ? WHERE id = ?", (_gen_recovery_key(), r["id"]))

        # Backfill legacy pair_invites with match_json into pair_matches if empty
        existing_pm = conn.execute("SELECT COUNT(*) AS c FROM pair_matches").fetchone()["c"]
        if existing_pm == 0:
            legacy = conn.execute("SELECT * FROM pair_invites WHERE match_json IS NOT NULL").fetchall()
            for inv in legacy:
                pid = f"pm_{secrets.token_hex(6)}"
                conn.execute(
                    """
                    INSERT INTO pair_matches (id, invite_code, host_user_id, guest_user_id, guest_assessment_id, host_name, guest_name, app_key, is_sample, match_json, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        pid,
                        inv["code"],
                        inv["host_user_id"],
                        inv["guest_user_id"] or inv["host_user_id"],
                        inv["guest_assessment_id"],
                        inv["host_name"],
                        inv["guest_name"] or "Người ấy",
                        inv["app_key"],
                        1 if inv["guest_assessment_id"] == "sample" else 0,
                        inv["match_json"],
                        inv["matched_at"] or inv["created_at"],
                    ),
                )


def get_or_create_user(device_token: str | None) -> dict[str, Any]:
    token = (device_token or "").strip() or f"dev_{secrets.token_urlsafe(18)}"
    ts = now_vn()
    with get_conn() as conn:
        row = conn.execute("SELECT * FROM users WHERE device_token = ?", (token,)).fetchone()
        if not row:
            uid = f"usr_{secrets.token_hex(8)}"
            rkey = _gen_recovery_key()
            conn.execute(
                """
                INSERT INTO users (id, device_token, recovery_key, free_quota, used_runs, pro_unlimited, created_at, updated_at)
                VALUES (?, ?, ?, ?, 0, 0, ?, ?)
                """,
                (uid, token, rkey, FREE_QUOTA, ts, ts),
            )
            row = conn.execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()
        elif not row["recovery_key"]:
            rkey = _gen_recovery_key()
            conn.execute("UPDATE users SET recovery_key = ? WHERE id = ?", (rkey, row["id"]))
            row = conn.execute("SELECT * FROM users WHERE id = ?", (row["id"],)).fetchone()
        ent_rows = conn.execute("SELECT scope_key FROM entitlements WHERE user_id = ?", (row["id"],)).fetchall()
        entitlements = [r["scope_key"] for r in ent_rows]
    user = dict(row)
    user["pro_unlimited"] = bool(user["pro_unlimited"])
    user["entitlements"] = entitlements
    return user


def user_has_scope(user: dict[str, Any], scope_key: str) -> bool:
    return bool(user["pro_unlimited"]) or (scope_key in user.get("entitlements", []))


def grant_entitlement(user_id: str, scope_key: str, order_id: str | None = None) -> None:
    ts = now_vn()
    with get_conn() as conn:
        if scope_key == "pro_unlimited":
            conn.execute("UPDATE users SET pro_unlimited = 1, updated_at = ? WHERE id = ?", (ts, user_id))
        conn.execute(
            """
            INSERT OR IGNORE INTO entitlements (user_id, scope_key, order_id, granted_at)
            VALUES (?, ?, ?, ?)
            """,
            (user_id, scope_key, order_id, ts),
        )


def increment_used_runs(user_id: str) -> None:
    ts = now_vn()
    with get_conn() as conn:
        conn.execute("UPDATE users SET used_runs = used_runs + 1, updated_at = ? WHERE id = ?", (ts, user_id))


def update_user_profile(
    user_id: str,
    email: str | None = None,
    display_name: str | None = None,
    lang: str | None = None,
) -> dict[str, Any]:
    """Updates profile metadata ONLY. Cross-device purchase restore requires verified recovery_key."""
    ts = now_vn()
    with get_conn() as conn:
        if email is not None:
            clean_email = email.strip().lower()[:120] or None
            conn.execute("UPDATE users SET email = ?, updated_at = ? WHERE id = ?", (clean_email, ts, user_id))
        if display_name is not None:
            conn.execute(
                "UPDATE users SET display_name = ?, updated_at = ? WHERE id = ?",
                (display_name.strip()[:40] or None, ts, user_id),
            )
        if lang in ("vi", "en"):
            conn.execute("UPDATE users SET lang = ?, updated_at = ? WHERE id = ?", (lang, ts, user_id))
        row = conn.execute("SELECT device_token FROM users WHERE id = ?", (user_id,)).fetchone()
    return get_or_create_user(row["device_token"])


def restore_account_by_recovery_key(current_user_id: str, recovery_key: str) -> tuple[bool, int, dict[str, Any] | None]:
    """Securely transfers entitlements & Pro status from an existing account using its secret recovery key."""
    clean_key = recovery_key.strip().upper()
    ts = now_vn()
    with get_conn() as conn:
        src = conn.execute("SELECT * FROM users WHERE UPPER(recovery_key) = ?", (clean_key,)).fetchone()
        if not src:
            return False, 0, None
        cur = conn.execute("SELECT * FROM users WHERE id = ?", (current_user_id,)).fetchone()
        if not cur:
            return False, 0, None
        if src["id"] == current_user_id:
            return True, 0, get_or_create_user(cur["device_token"])

        restored_count = 0
        if src["pro_unlimited"]:
            conn.execute("UPDATE users SET pro_unlimited = 1, updated_at = ? WHERE id = ?", (ts, current_user_id))
            restored_count += 1

        src_ents = conn.execute("SELECT scope_key, order_id FROM entitlements WHERE user_id = ?", (src["id"],)).fetchall()
        for pe in src_ents:
            res = conn.execute(
                "INSERT OR IGNORE INTO entitlements (user_id, scope_key, order_id, granted_at) VALUES (?, ?, ?, ?)",
                (current_user_id, pe["scope_key"], pe["order_id"], ts),
            )
            if res.rowcount > 0:
                restored_count += 1

        if src["display_name"] and not cur["display_name"]:
            conn.execute("UPDATE users SET display_name = ?, updated_at = ? WHERE id = ?", (src["display_name"], ts, current_user_id))
        if src["email"] and not cur["email"]:
            conn.execute("UPDATE users SET email = ?, updated_at = ? WHERE id = ?", (src["email"], ts, current_user_id))

        tok = cur["device_token"]
    return True, restored_count, get_or_create_user(tok)


def save_assessment(user_id: str, app_key: str, lang: str, answers: dict, result: dict, ai_source: str) -> dict[str, Any]:
    aid = f"asm_{secrets.token_hex(8)}"
    slug = secrets.token_urlsafe(6).replace("-", "").replace("_", "")[:8].upper()
    ts = now_vn()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO assessments (id, share_slug, user_id, app_key, lang, answers_json, result_json, ai_source, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (aid, slug, user_id, app_key, lang, json.dumps(answers, ensure_ascii=False), json.dumps(result, ensure_ascii=False), ai_source, ts),
        )
    return {
        "id": aid,
        "share_slug": slug,
        "user_id": user_id,
        "app_key": app_key,
        "lang": lang,
        "result": result,
        "ai_source": ai_source,
        "created_at": ts,
    }


def list_assessments(user_id: str, limit: int = 50) -> list[dict[str, Any]]:
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT id, share_slug, user_id, app_key, lang, result_json, ai_source, created_at FROM assessments WHERE user_id = ? ORDER BY created_at DESC LIMIT ?",
            (user_id, limit),
        ).fetchall()
    out = []
    for r in rows:
        out.append({
            "id": r["id"],
            "share_slug": r["share_slug"],
            "user_id": r["user_id"],
            "app_key": r["app_key"],
            "lang": r["lang"],
            "result": json.loads(r["result_json"]),
            "ai_source": r["ai_source"],
            "created_at": r["created_at"],
        })
    return out


def get_latest_assessments_by_app(user_id: str) -> dict[str, dict[str, Any]]:
    items = list_assessments(user_id, limit=60)
    latest: dict[str, dict[str, Any]] = {}
    for item in items:
        ak = item["app_key"]
        if ak not in latest:
            latest[ak] = item
    return latest


def get_assessment(assessment_id: str) -> dict[str, Any] | None:
    with get_conn() as conn:
        r = conn.execute("SELECT * FROM assessments WHERE id = ? OR share_slug = ?", (assessment_id, assessment_id)).fetchone()
    if not r:
        return None
    return {
        "id": r["id"],
        "share_slug": r["share_slug"],
        "user_id": r["user_id"],
        "app_key": r["app_key"],
        "lang": r["lang"],
        "answers": json.loads(r["answers_json"]),
        "result": json.loads(r["result_json"]),
        "ai_source": r["ai_source"],
        "created_at": r["created_at"],
    }


def delete_assessment(user_id: str, assessment_id: str) -> bool:
    with get_conn() as conn:
        cur = conn.execute("DELETE FROM assessments WHERE id = ? AND user_id = ?", (assessment_id, user_id))
        return cur.rowcount > 0


def list_orders(user_id: str, limit: int = 30) -> list[dict[str, Any]]:
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT id, product_key, scope_key, gateway, mode, currency, amount_int, status, created_at, paid_at
            FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT ?
            """,
            (user_id, limit),
        ).fetchall()
    return [dict(r) for r in rows]


def get_order(order_id: str, user_id: str) -> dict[str, Any] | None:
    with get_conn() as conn:
        row = conn.execute(
            """
            SELECT id, user_id, product_key, scope_key, gateway, mode, currency, amount_int, status, created_at, paid_at
            FROM orders WHERE id = ? AND user_id = ?
            """,
            (order_id, user_id),
        ).fetchone()
    return dict(row) if row else None


def save_pair_match(
    invite_code: str,
    host_user_id: str,
    guest_user_id: str,
    guest_assessment_id: str | None,
    host_name: str,
    guest_name: str,
    app_key: str,
    is_sample: bool,
    match_data: dict[str, Any],
) -> dict[str, Any]:
    pid = f"pm_{secrets.token_hex(6)}"
    ts = now_vn()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO pair_matches (id, invite_code, host_user_id, guest_user_id, guest_assessment_id, host_name, guest_name, app_key, is_sample, match_json, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                pid,
                invite_code,
                host_user_id,
                guest_user_id,
                guest_assessment_id,
                host_name,
                guest_name,
                app_key,
                1 if is_sample else 0,
                json.dumps(match_data, ensure_ascii=False),
                ts,
            ),
        )
        # Keep pair_invites latest preview synced for direct code lookups
        conn.execute(
            """
            UPDATE pair_invites
            SET guest_user_id = ?, guest_assessment_id = ?, guest_name = ?, match_json = ?, matched_at = ?
            WHERE code = ?
            """,
            (guest_user_id, guest_assessment_id, guest_name, json.dumps(match_data, ensure_ascii=False), ts, invite_code),
        )
    return {
        "id": pid,
        "invite_code": invite_code,
        "app_key": app_key,
        "is_sample": is_sample,
        "match": match_data,
        "created_at": ts,
    }


def list_user_pairs(user_id: str, limit: int = 20) -> dict[str, Any]:
    with get_conn() as conn:
        invites = conn.execute(
            """
            SELECT code, host_name, app_key, created_at,
                   (SELECT COUNT(*) FROM pair_matches pm WHERE pm.invite_code = pair_invites.code) AS match_count
            FROM pair_invites WHERE host_user_id = ? ORDER BY created_at DESC LIMIT ?
            """,
            (user_id, limit),
        ).fetchall()
        matches = conn.execute(
            """
            SELECT id, invite_code, host_name, guest_name, app_key, is_sample, match_json, created_at
            FROM pair_matches
            WHERE host_user_id = ? OR guest_user_id = ?
            ORDER BY created_at DESC LIMIT ?
            """,
            (user_id, user_id, limit),
        ).fetchall()
    return {
        "invites": [dict(r) for r in invites],
        "matches": [
            {
                "id": r["id"],
                "invite_code": r["invite_code"],
                "host_name": r["host_name"],
                "guest_name": r["guest_name"],
                "app_key": r["app_key"],
                "is_sample": bool(r["is_sample"]),
                "match": json.loads(r["match_json"]),
                "created_at": r["created_at"],
            }
            for r in matches
        ],
    }


def get_daily_state(user_id: str) -> dict[str, Any]:
    today = today_vn()
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT checkin_date, mood_key, insight_json, created_at FROM daily_checkins WHERE user_id = ? ORDER BY checkin_date DESC LIMIT 14",
            (user_id,),
        ).fetchall()
    items = [
        {
            "date": r["checkin_date"],
            "mood_key": r["mood_key"],
            "insight": json.loads(r["insight_json"]),
            "created_at": r["created_at"],
        }
        for r in rows
    ]
    today_item = next((x for x in items if x["date"] == today), None)
    return {"today": today_item, "streak": len(items), "recent": items[:7]}


def save_daily_checkin(user_id: str, mood_key: str, insight: dict[str, Any]) -> dict[str, Any]:
    today = today_vn()
    ts = now_vn()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO daily_checkins (user_id, checkin_date, mood_key, insight_json, created_at)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(user_id, checkin_date) DO UPDATE SET
                mood_key = excluded.mood_key,
                insight_json = excluded.insight_json,
                created_at = excluded.created_at
            """,
            (user_id, today, mood_key, json.dumps(insight, ensure_ascii=False), ts),
        )
    return get_daily_state(user_id)
