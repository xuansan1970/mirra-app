from __future__ import annotations
from contextlib import contextmanager
import json
import secrets
import sqlite3
from datetime import date, datetime, timedelta
from typing import Any, Iterator
from .config import DB_PATH, FREE_QUOTA, PRICING, VN_TZ


def now_vn() -> str:
    return datetime.now(VN_TZ).strftime("%Y-%m-%d %H:%M:%S.%f")[:-3] + "+07:00"


def today_vn() -> str:
    return datetime.now(VN_TZ).strftime("%Y-%m-%d")


_SLUG_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"


def _gen_recovery_key() -> str:
    p1 = "".join(secrets.choice(_SLUG_ALPHABET) for _ in range(4))
    p2 = "".join(secrets.choice(_SLUG_ALPHABET) for _ in range(4))
    return f"MR-{p1}-{p2}"


def _gen_unique_recovery_key(conn: sqlite3.Connection) -> str:
    for _ in range(10):
        key = _gen_recovery_key()
        if not conn.execute("SELECT 1 FROM users WHERE recovery_key = ?", (key,)).fetchone():
            return key
    return f"MR-{secrets.token_hex(2).upper()}-{secrets.token_hex(2).upper()}"


def _gen_unique_slug(conn: sqlite3.Connection) -> str:
    for _ in range(10):
        slug = "".join(secrets.choice(_SLUG_ALPHABET) for _ in range(8))
        if not conn.execute("SELECT 1 FROM assessments WHERE share_slug = ?", (slug,)).fetchone():
            return slug
    return secrets.token_hex(4).upper()


@contextmanager
def get_conn() -> Iterator[sqlite3.Connection]:
    """Context-managed SQLite connection that commits/rolls back AND always closes cleanly."""
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(DB_PATH), check_same_thread=False, timeout=15.0)
    conn.row_factory = sqlite3.Row
    try:
        conn.execute("PRAGMA journal_mode=WAL;")
        conn.execute("PRAGMA foreign_keys=ON;")
        conn.execute("PRAGMA busy_timeout=5000;")
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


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
                note TEXT DEFAULT '',
                custom_qa_json TEXT DEFAULT '[]',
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
            CREATE INDEX IF NOT EXISTS idx_daily_user_date ON daily_checkins(user_id, checkin_date DESC);
            """
        )
        # Safe forward migrations for existing databases
        _ensure_column(conn, "users", "recovery_key", "TEXT")
        _ensure_column(conn, "orders", "mode", "TEXT DEFAULT 'sandbox'")
        _ensure_column(conn, "assessments", "note", "TEXT DEFAULT ''")
        _ensure_column(conn, "assessments", "custom_qa_json", "TEXT DEFAULT '[]'")

        # Backfill recovery_key for pre-v2 users & deduplicate collisions before unique index
        missing_keys = conn.execute("SELECT id FROM users WHERE recovery_key IS NULL OR recovery_key = ''").fetchall()
        for r in missing_keys:
            conn.execute("UPDATE users SET recovery_key = ? WHERE id = ?", (_gen_unique_recovery_key(conn), r["id"]))

        seen_keys: set[str] = set()
        all_keys = conn.execute("SELECT id, recovery_key FROM users WHERE recovery_key IS NOT NULL ORDER BY created_at ASC").fetchall()
        for r in all_keys:
            rk = str(r["recovery_key"]).upper()
            if rk in seen_keys:
                conn.execute("UPDATE users SET recovery_key = ? WHERE id = ?", (_gen_unique_recovery_key(conn), r["id"]))
            else:
                seen_keys.add(rk)
        conn.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_recovery_key ON users(recovery_key) WHERE recovery_key IS NOT NULL;")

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


def _safe_json_loads(raw: str | None, fallback: Any) -> Any:
    if not raw:
        return fallback
    try:
        return json.loads(raw)
    except Exception:
        return fallback


def get_or_create_user(device_token: str | None) -> dict[str, Any]:
    raw_token = (device_token or "").strip()[:120]
    token = raw_token if len(raw_token) >= 12 else f"dev_{secrets.token_urlsafe(18)}"
    ts = now_vn()
    with get_conn() as conn:
        row = conn.execute("SELECT * FROM users WHERE device_token = ?", (token,)).fetchone()
        if not row:
            uid = f"usr_{secrets.token_hex(8)}"
            rkey = _gen_unique_recovery_key(conn)
            conn.execute(
                """
                INSERT INTO users (id, device_token, recovery_key, free_quota, used_runs, pro_unlimited, created_at, updated_at)
                VALUES (?, ?, ?, ?, 0, 0, ?, ?)
                """,
                (uid, token, rkey, FREE_QUOTA, ts, ts),
            )
            row = conn.execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()
        elif not row["recovery_key"]:
            rkey = _gen_unique_recovery_key(conn)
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
    """Securely syncs entitlements, Pro status, saved assessments, and daily check-ins from source account."""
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

        synced_runs = max(int(cur["used_runs"] or 0), int(src["used_runs"] or 0))
        if synced_runs != int(cur["used_runs"] or 0):
            conn.execute("UPDATE users SET used_runs = ?, updated_at = ? WHERE id = ?", (synced_runs, ts, current_user_id))

        src_ents = conn.execute("SELECT scope_key, order_id FROM entitlements WHERE user_id = ?", (src["id"],)).fetchall()
        for pe in src_ents:
            sk = pe["scope_key"]
            # Skip raw assessment-scoped keys here; they are remapped to the cloned assessment IDs below
            if sk.startswith("asm:"):
                continue
            res = conn.execute(
                "INSERT OR IGNORE INTO entitlements (user_id, scope_key, order_id, granted_at) VALUES (?, ?, ?, ?)",
                (current_user_id, sk, pe["order_id"], ts),
            )
            if res.rowcount > 0:
                restored_count += 1

        # Clone saved assessments from source account that aren't already cloned (matched by app_key + created_at)
        existing_sigs = {
            (r["app_key"], r["created_at"])
            for r in conn.execute("SELECT app_key, created_at FROM assessments WHERE user_id = ?", (current_user_id,)).fetchall()
        }
        src_asms = conn.execute("SELECT * FROM assessments WHERE user_id = ? ORDER BY created_at DESC LIMIT 30", (src["id"],)).fetchall()
        for sa in src_asms:
            sig = (sa["app_key"], sa["created_at"])
            if sig in existing_sigs:
                continue
            new_aid = f"asm_{secrets.token_hex(8)}"
            new_slug = _gen_unique_slug(conn)
            conn.execute(
                """
                INSERT INTO assessments (id, share_slug, user_id, app_key, lang, answers_json, result_json, ai_source, note, custom_qa_json, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    new_aid,
                    new_slug,
                    current_user_id,
                    sa["app_key"],
                    sa["lang"],
                    sa["answers_json"],
                    sa["result_json"],
                    sa["ai_source"],
                    sa["note"] or "",
                    sa["custom_qa_json"] or "[]",
                    sa["created_at"],
                ),
            )
            # Carry over assessment-scoped entitlements to the cloned assessment id
            for pe in src_ents:
                sk = pe["scope_key"]
                if sk == f"asm:{sa['id']}":
                    conn.execute(
                        "INSERT OR IGNORE INTO entitlements (user_id, scope_key, order_id, granted_at) VALUES (?, ?, ?, ?)",
                        (current_user_id, f"asm:{new_aid}", pe["order_id"], ts),
                    )
                elif sk.startswith(f"asm:{sa['id']}:addon:"):
                    suffix = sk.split(":addon:", 1)[1]
                    conn.execute(
                        "INSERT OR IGNORE INTO entitlements (user_id, scope_key, order_id, granted_at) VALUES (?, ?, ?, ?)",
                        (current_user_id, f"asm:{new_aid}:addon:{suffix}", pe["order_id"], ts),
                    )
            restored_count += 1

        # Transfer paid orders non-destructively (matched by created_at + product_key + amount_int)
        existing_orders = {
            (r["created_at"], r["product_key"], r["amount_int"])
            for r in conn.execute("SELECT created_at, product_key, amount_int FROM orders WHERE user_id = ?", (current_user_id,)).fetchall()
        }
        src_orders = conn.execute(
            "SELECT * FROM orders WHERE user_id = ? AND status = 'paid' ORDER BY created_at DESC LIMIT 30",
            (src["id"],),
        ).fetchall()
        for so in src_orders:
            osig = (so["created_at"], so["product_key"], so["amount_int"])
            if osig in existing_orders:
                continue
            new_oid = f"ord_{secrets.token_hex(8)}"
            conn.execute(
                """
                INSERT INTO orders (id, user_id, product_key, scope_key, gateway, mode, currency, amount_int, status, checkout_url, qr_payload, external_ref, created_at, paid_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'paid', ?, ?, ?, ?, ?)
                """,
                (
                    new_oid,
                    current_user_id,
                    so["product_key"],
                    so["scope_key"],
                    so["gateway"],
                    so["mode"] or "sandbox",
                    so["currency"],
                    so["amount_int"],
                    so["checkout_url"],
                    so["qr_payload"],
                    so["external_ref"],
                    so["created_at"],
                    so["paid_at"],
                ),
            )

        # Clone pair matches non-destructively so compatibility history transfers too
        existing_pairs = {
            (r["invite_code"], r["created_at"], r["guest_name"])
            for r in conn.execute(
                "SELECT invite_code, created_at, guest_name FROM pair_matches WHERE host_user_id = ? OR guest_user_id = ?",
                (current_user_id, current_user_id),
            ).fetchall()
        }
        src_pairs = conn.execute(
            "SELECT * FROM pair_matches WHERE host_user_id = ? OR guest_user_id = ? ORDER BY created_at DESC LIMIT 20",
            (src["id"], src["id"]),
        ).fetchall()
        for pm in src_pairs:
            psig = (pm["invite_code"], pm["created_at"], pm["guest_name"])
            if psig in existing_pairs:
                continue
            new_pid = f"pm_{secrets.token_hex(6)}"
            new_host = current_user_id if pm["host_user_id"] == src["id"] else pm["host_user_id"]
            new_guest = current_user_id if pm["guest_user_id"] == src["id"] else pm["guest_user_id"]
            conn.execute(
                """
                INSERT INTO pair_matches (id, invite_code, host_user_id, guest_user_id, guest_assessment_id, host_name, guest_name, app_key, is_sample, match_json, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    new_pid,
                    pm["invite_code"],
                    new_host,
                    new_guest,
                    pm["guest_assessment_id"],
                    pm["host_name"],
                    pm["guest_name"],
                    pm["app_key"],
                    pm["is_sample"],
                    pm["match_json"],
                    pm["created_at"],
                ),
            )

        # Merge daily check-ins non-destructively
        src_daily = conn.execute("SELECT checkin_date, mood_key, insight_json, created_at FROM daily_checkins WHERE user_id = ?", (src["id"],)).fetchall()
        for dc in src_daily:
            conn.execute(
                """
                INSERT OR IGNORE INTO daily_checkins (user_id, checkin_date, mood_key, insight_json, created_at)
                VALUES (?, ?, ?, ?, ?)
                """,
                (current_user_id, dc["checkin_date"], dc["mood_key"], dc["insight_json"], dc["created_at"]),
            )

        if src["display_name"] and not cur["display_name"]:
            conn.execute("UPDATE users SET display_name = ?, updated_at = ? WHERE id = ?", (src["display_name"], ts, current_user_id))
        if src["email"] and not cur["email"]:
            conn.execute("UPDATE users SET email = ?, updated_at = ? WHERE id = ?", (src["email"], ts, current_user_id))

        tok = cur["device_token"]
    return True, restored_count, get_or_create_user(tok)


def save_assessment(user_id: str, app_key: str, lang: str, answers: dict, result: dict, ai_source: str) -> dict[str, Any]:
    aid = f"asm_{secrets.token_hex(8)}"
    ts = now_vn()
    with get_conn() as conn:
        slug = _gen_unique_slug(conn)
        conn.execute(
            """
            INSERT INTO assessments (id, share_slug, user_id, app_key, lang, answers_json, result_json, ai_source, note, custom_qa_json, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, '', '[]', ?)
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
        "note": "",
        "custom_qa": [],
        "created_at": ts,
    }


def list_assessments(user_id: str, limit: int = 50) -> list[dict[str, Any]]:
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT id, share_slug, user_id, app_key, lang, result_json, ai_source, note, custom_qa_json, created_at
            FROM assessments WHERE user_id = ? ORDER BY created_at DESC LIMIT ?
            """,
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
            "result": _safe_json_loads(r["result_json"], {}),
            "ai_source": r["ai_source"],
            "note": r["note"] or "",
            "custom_qa": _safe_json_loads(r["custom_qa_json"], []),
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
        "answers": _safe_json_loads(r["answers_json"], {}),
        "result": _safe_json_loads(r["result_json"], {}),
        "ai_source": r["ai_source"],
        "note": r["note"] or "",
        "custom_qa": _safe_json_loads(r["custom_qa_json"], []),
        "created_at": r["created_at"],
    }


def update_assessment_note(user_id: str, assessment_id: str, note: str) -> bool:
    clean_note = (note or "").strip()[:500]
    with get_conn() as conn:
        cur = conn.execute(
            "UPDATE assessments SET note = ? WHERE id = ? AND user_id = ?",
            (clean_note, assessment_id, user_id),
        )
        return cur.rowcount > 0


def append_assessment_qa(
    user_id: str,
    assessment_id: str,
    question: str,
    answer: str,
    source: str,
) -> list[dict[str, Any]] | None:
    ts = now_vn()
    with get_conn() as conn:
        row = conn.execute(
            "SELECT custom_qa_json FROM assessments WHERE id = ? AND user_id = ?",
            (assessment_id, user_id),
        ).fetchone()
        if not row:
            return None
        items = _safe_json_loads(row["custom_qa_json"], [])
        if not isinstance(items, list):
            items = []
        items.append({"q": question.strip()[:220], "a": answer.strip()[:900], "source": source, "created_at": ts})
        items = items[-10:]
        conn.execute(
            "UPDATE assessments SET custom_qa_json = ? WHERE id = ? AND user_id = ?",
            (json.dumps(items, ensure_ascii=False), assessment_id, user_id),
        )
    return items


def delete_assessment(user_id: str, assessment_id: str) -> bool:
    with get_conn() as conn:
        cur = conn.execute("DELETE FROM assessments WHERE id = ? AND user_id = ?", (assessment_id, user_id))
        if cur.rowcount > 0:
            conn.execute(
                "DELETE FROM entitlements WHERE user_id = ? AND (scope_key = ? OR scope_key LIKE ?)",
                (user_id, f"asm:{assessment_id}", f"asm:{assessment_id}:addon:%"),
            )
            conn.execute(
                "DELETE FROM pair_invites WHERE host_user_id = ? AND host_assessment_id = ?",
                (user_id, assessment_id),
            )
            return True
        return False


def list_orders(user_id: str, limit: int = 30) -> list[dict[str, Any]]:
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT id, product_key, scope_key, gateway, mode, currency, amount_int, status, created_at, paid_at
            FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT ?
            """,
            (user_id, limit),
        ).fetchall()
    out = []
    for r in rows:
        item = dict(r)
        spec = PRICING.get(item["product_key"], {})
        item["label_vi"] = spec.get("label_vi", item["product_key"])
        item["label_en"] = spec.get("label_en", item["product_key"])
        out.append(item)
    return out


def get_order(order_id: str, user_id: str) -> dict[str, Any] | None:
    with get_conn() as conn:
        row = conn.execute(
            """
            SELECT id, user_id, product_key, scope_key, gateway, mode, currency, amount_int, status, created_at, paid_at
            FROM orders WHERE id = ? AND user_id = ?
            """,
            (order_id, user_id),
        ).fetchone()
    if not row:
        return None
    item = dict(row)
    spec = PRICING.get(item["product_key"], {})
    item["label_vi"] = spec.get("label_vi", item["product_key"])
    item["label_en"] = spec.get("label_en", item["product_key"])
    return item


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
                "match": _safe_json_loads(r["match_json"], {}),
                "created_at": r["created_at"],
            }
            for r in matches
        ],
    }


def _compute_calendar_streaks(dates_desc: list[str], today_str: str) -> tuple[int, int]:
    """Computes (current_streak, longest_streak) strictly on consecutive UTC+7 calendar days."""
    parsed: list[date] = []
    for ds in dates_desc:
        try:
            parsed.append(date.fromisoformat(ds))
        except ValueError:
            continue
    if not parsed:
        return 0, 0
    unique_dates = sorted(set(parsed), reverse=True)
    today_d = date.fromisoformat(today_str)

    # Current streak: active if checked in today OR yesterday
    current_streak = 0
    if unique_dates[0] in (today_d, today_d - timedelta(days=1)):
        expected = unique_dates[0]
        for d in unique_dates:
            if d == expected:
                current_streak += 1
                expected = expected - timedelta(days=1)
            else:
                break

    # Longest streak across all check-ins
    longest = 1
    run = 1
    for i in range(1, len(unique_dates)):
        if unique_dates[i - 1] - unique_dates[i] == timedelta(days=1):
            run += 1
            if run > longest:
                longest = run
        else:
            run = 1
    return current_streak, longest


def get_daily_state(user_id: str) -> dict[str, Any]:
    today = today_vn()
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT checkin_date, mood_key, insight_json, created_at FROM daily_checkins WHERE user_id = ? ORDER BY checkin_date DESC LIMIT 90",
            (user_id,),
        ).fetchall()
    items = [
        {
            "date": r["checkin_date"],
            "mood_key": r["mood_key"],
            "insight": _safe_json_loads(r["insight_json"], {}),
            "created_at": r["created_at"],
        }
        for r in rows
    ]
    dates_desc = [x["date"] for x in items]
    streak, longest_streak = _compute_calendar_streaks(dates_desc, today)
    today_item = next((x for x in items if x["date"] == today), None)
    return {
        "today": today_item,
        "streak": streak,
        "longest_streak": longest_streak,
        "total_checkins": len(items),
        "recent": items[:14],
    }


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
