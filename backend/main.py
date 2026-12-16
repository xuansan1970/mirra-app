from __future__ import annotations
import asyncio
import json
import logging
import secrets
import time
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from typing import Any
from fastapi import FastAPI, Header, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from .config import ALLOW_SANDBOX_CONFIRM, CORS_ORIGINS, PRICING, ROOT_DIR, VALID_APPS, capabilities
from .database import (
    append_assessment_qa,
    delete_assessment,
    get_assessment,
    get_conn,
    get_daily_state,
    get_latest_assessments_by_app,
    get_or_create_user,
    get_order,
    increment_used_runs,
    init_db,
    list_assessments,
    list_orders,
    list_user_pairs,
    now_vn,
    restore_account_by_recovery_key,
    save_assessment,
    save_daily_checkin,
    save_pair_match,
    update_assessment_note,
    update_user_profile,
    user_has_scope,
)
from .services.ai_engine import ask_gemini_followup, enrich_with_gemini
from .services.payments import complete_order, create_order, verify_payos_webhook, verify_stripe_sig
from .services.psychology import (
    answer_custom_question_fallback,
    build_sample_guest_profile,
    compute_assessment_diff,
    compute_base_profile,
    compute_daily_insight,
    compute_pair_match,
    compute_synthesis_blueprint,
    mask_result_for_user,
)


logger = logging.getLogger("mirra.api")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    yield


app = FastAPI(title="MIRRA API", version="3.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "X-Device-Token", "stripe-signature"],
)


def _client_ip(request: Request) -> str:
    xff = request.headers.get("x-forwarded-for", "").strip()
    if xff:
        return xff.split(",")[0].strip() or "unknown"
    return request.client.host if request.client else "unknown"

# Sliding-window rate limiter with bounded memory pruning
_RATE_BUCKETS: dict[str, deque[float]] = defaultdict(deque)
_RATE_LAST_PRUNE = 0.0
_USER_ASSESS_LOCKS: dict[str, asyncio.Lock] = {}


def _get_user_lock(user_id: str) -> asyncio.Lock:
    if len(_USER_ASSESS_LOCKS) > 2000:
        # Prune unlocked entries
        for k in [uid for uid, lk in list(_USER_ASSESS_LOCKS.items()) if not lk.locked()][:1000]:
            _USER_ASSESS_LOCKS.pop(k, None)
    lock = _USER_ASSESS_LOCKS.get(user_id)
    if lock is None:
        lock = asyncio.Lock()
        _USER_ASSESS_LOCKS[user_id] = lock
    return lock


def _check_rate_limit(key: str, max_req: int = 60, window_s: float = 60.0) -> None:
    global _RATE_LAST_PRUNE
    now = time.monotonic()
    if now - _RATE_LAST_PRUNE > 120.0 and len(_RATE_BUCKETS) > 500:
        _RATE_LAST_PRUNE = now
        stale = [k for k, dq in list(_RATE_BUCKETS.items()) if not dq or now - dq[-1] > 300.0]
        for k in stale:
            _RATE_BUCKETS.pop(k, None)
    q = _RATE_BUCKETS[key]
    while q and now - q[0] > window_s:
        q.popleft()
    if len(q) >= max_req:
        raise HTTPException(status_code=429, detail="Quá nhiều yêu cầu trong 1 phút. Vui lòng thử lại sau giây lát.")
    q.append(now)


@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    if request.headers.get("x-forwarded-proto", "").lower() == "https":
        response.headers.setdefault("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
    return response


def _user_from_header(x_device_token: str | None) -> dict[str, Any]:
    return get_or_create_user(x_device_token)


def _decorate_assessment(user: dict[str, Any], rec: dict[str, Any]) -> dict[str, Any]:
    app_key = rec["app_key"]
    is_owner = rec.get("user_id") == user["id"]
    has_main = is_owner and (
        user_has_scope(user, f"{app_key}_main") or user_has_scope(user, f"asm:{rec['id']}")
    )
    unlocked_addons: set[int] = set()
    if is_owner:
        for idx in (0, 1):
            if user_has_scope(user, f"{app_key}_addon_{idx}") or user_has_scope(user, f"asm:{rec['id']}:addon:{idx}"):
                unlocked_addons.add(idx)
    masked = mask_result_for_user(rec["result"], has_main, unlocked_addons)
    return {
        "id": rec["id"],
        "share_slug": rec["share_slug"],
        "app_key": app_key,
        "lang": rec["lang"],
        "ai_source": rec["ai_source"],
        "note": rec.get("note", "") if is_owner else "",
        "custom_qa": rec.get("custom_qa", []) if is_owner else [],
        "created_at": rec["created_at"],
        "result": masked,
    }


def _decorate_pair_match(
    user: dict[str, Any],
    code: str,
    match_data: dict[str, Any],
    is_participant: bool = True,
) -> dict[str, Any]:
    unlocked = is_participant and (user_has_scope(user, f"pair:{code}") or user_has_scope(user, "pair_deep"))
    safe_match = dict(match_data)
    safe_match["deep_unlocked"] = unlocked
    if not unlocked:
        safe_match["conflict_deep"] = None
        safe_match["ritual"] = None
    return safe_match


class ProfilePatch(BaseModel):
    email: str | None = Field(default=None, max_length=120)
    display_name: str | None = Field(default=None, max_length=40)
    lang: str | None = None


class RestoreRequest(BaseModel):
    recovery_key: str = Field(min_length=6, max_length=32)


class AssessRequest(BaseModel):
    app_key: str
    lang: str = "vi"
    answers: list[dict[str, Any]] = Field(default_factory=list, max_length=20)
    avg_ms: float | None = Field(default=None, ge=0, le=600_000)
    real_age: int | None = Field(default=None, ge=10, le=100)
    photo_metrics: dict[str, Any] | None = None
    photo_base64: str | None = Field(default=None, max_length=1_600_000)


class NotePatchRequest(BaseModel):
    note: str = Field(default="", max_length=500)


class AskFollowupRequest(BaseModel):
    question: str = Field(min_length=3, max_length=220)
    lang: str = "vi"


class CheckoutRequest(BaseModel):
    product_key: str
    scope_key: str
    gateway: str = "payos"
    lang: str = "vi"


class PairCreateRequest(BaseModel):
    assessment_id: str
    host_name: str = Field(default="Bạn", max_length=28)


class PairJoinRequest(BaseModel):
    assessment_id: str | None = None
    guest_name: str = Field(default="Người ấy", max_length=28)
    use_sample: bool = False
    sample_persona: str = "resonator"
    lang: str = "vi"


class DailyCheckinRequest(BaseModel):
    mood_key: str
    lang: str = "vi"


@app.api_route("/api/health", methods=["GET", "HEAD"])
def health() -> dict[str, Any]:
    return {"ok": True, "service": "mirra", "capabilities": capabilities()}


@app.get("/api/session")
def get_session(
    lang: str | None = Query(default=None),
    x_device_token: str | None = Header(default=None),
) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    eff_lang = lang if lang in ("vi", "en") else (user.get("lang") or "vi")
    history = [_decorate_assessment(user, r) for r in list_assessments(user["id"])]
    latest_by_app = get_latest_assessments_by_app(user["id"])
    synthesis = compute_synthesis_blueprint(latest_by_app, lang=eff_lang)
    pairs_raw = list_user_pairs(user["id"])
    decorated_matches = [
        {**m, "match": _decorate_pair_match(user, m["invite_code"], m["match"])}
        for m in pairs_raw["matches"]
    ]
    return {
        "user": user,
        "pricing": PRICING,
        "capabilities": capabilities(),
        "history": history,
        "orders": list_orders(user["id"]),
        "synthesis": synthesis,
        "daily": get_daily_state(user["id"]),
        "pairs": {"invites": pairs_raw["invites"], "matches": decorated_matches},
    }


@app.patch("/api/profile")
def patch_profile(body: ProfilePatch, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    updated = update_user_profile(user["id"], email=body.email, display_name=body.display_name, lang=body.lang)
    return {"user": updated}


@app.post("/api/profile/restore")
def restore_profile(request: Request, body: RestoreRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    _check_rate_limit(f"restore:ip:{_client_ip(request)}", max_req=20, window_s=60.0)
    _check_rate_limit(f"restore:{user['id']}", max_req=15, window_s=60.0)
    ok, restored_count, fresh_user = restore_account_by_recovery_key(user["id"], body.recovery_key)
    if not ok or not fresh_user:
        raise HTTPException(status_code=404, detail="Mã khôi phục không hợp lệ. Vui lòng kiểm tra lại định dạng MR-XXXX-XXXX.")
    eff_lang = fresh_user.get("lang") or "vi"
    latest_by_app = get_latest_assessments_by_app(fresh_user["id"])
    pairs_raw = list_user_pairs(fresh_user["id"])
    decorated_matches = [
        {**m, "match": _decorate_pair_match(fresh_user, m["invite_code"], m["match"])}
        for m in pairs_raw["matches"]
    ]
    return {
        "restored": True,
        "restored_count": restored_count,
        "user": fresh_user,
        "history": [_decorate_assessment(fresh_user, r) for r in list_assessments(fresh_user["id"])],
        "orders": list_orders(fresh_user["id"]),
        "synthesis": compute_synthesis_blueprint(latest_by_app, lang=eff_lang),
        "daily": get_daily_state(fresh_user["id"]),
        "pairs": {"invites": pairs_raw["invites"], "matches": decorated_matches},
    }


@app.get("/api/export")
def export_user_data(
    lang: str = Query(default="vi"),
    x_device_token: str | None = Header(default=None),
) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    eff_lang = "en" if lang == "en" else "vi"
    safe_user = {k: v for k, v in user.items() if k != "device_token"}
    history = [_decorate_assessment(user, r) for r in list_assessments(user["id"], limit=100)]
    latest_by_app = get_latest_assessments_by_app(user["id"])
    return {
        "exported_at": now_vn(),
        "version": "3.0.0",
        "profile": safe_user,
        "synthesis": compute_synthesis_blueprint(latest_by_app, lang=eff_lang),
        "daily": get_daily_state(user["id"]),
        "assessments": history,
        "orders": list_orders(user["id"], limit=100),
    }


@app.get("/api/synthesis")
def get_synthesis(
    lang: str = Query(default="vi"),
    x_device_token: str | None = Header(default=None),
) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    eff_lang = "en" if lang == "en" else "vi"
    latest_by_app = get_latest_assessments_by_app(user["id"])
    return {"synthesis": compute_synthesis_blueprint(latest_by_app, lang=eff_lang)}


@app.get("/api/daily")
def get_daily(x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    return {"daily": get_daily_state(user["id"])}


@app.post("/api/daily")
def post_daily(body: DailyCheckinRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    if body.mood_key not in ("focused", "inspired", "scattered", "drained"):
        raise HTTPException(status_code=400, detail="Trạng thái năng lượng không hợp lệ.")
    latest_by_app = get_latest_assessments_by_app(user["id"])
    eff_lang = "en" if body.lang == "en" else "vi"
    insight = compute_daily_insight(body.mood_key, latest_by_app, lang=eff_lang)
    state = save_daily_checkin(user["id"], body.mood_key, insight)
    return {"daily": state}


@app.post("/api/assess")
async def run_assessment(request: Request, body: AssessRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    if body.app_key not in VALID_APPS:
        raise HTTPException(status_code=400, detail="Ứng dụng không hợp lệ.")
    eff_lang = "en" if body.lang == "en" else "vi"
    _check_rate_limit(f"assess:ip:{_client_ip(request)}", max_req=80, window_s=60.0)
    user = _user_from_header(x_device_token)
    _check_rate_limit(f"assess:{user['id']}", max_req=40, window_s=60.0)

    async with _get_user_lock(user["id"]):
        # Re-read inside per-user lock to prevent concurrent quota bypass
        user = get_or_create_user(user["device_token"])
        if not user["pro_unlimited"] and user["used_runs"] >= user["free_quota"]:
            return JSONResponse(
                status_code=402,
                content={
                    "error": "quota_exceeded",
                    "message": "Bạn đã dùng hết lượt miễn phí. Nâng cấp MIRRA Pro để đo không giới hạn.",
                    "used_runs": user["used_runs"],
                    "free_quota": user["free_quota"],
                },
            )

        payload = body.model_dump()
        base = compute_base_profile(body.app_key, payload, lang=eff_lang)
        enriched, ai_source = await enrich_with_gemini(body.app_key, base, payload, lang=eff_lang)

        # Store without raw photo_base64 so user photos are never persisted to disk
        safe_answers = {k: v for k, v in payload.items() if k != "photo_base64"}
        rec = save_assessment(user["id"], body.app_key, eff_lang, safe_answers, enriched, ai_source)
        increment_used_runs(user["id"])
        fresh_user = get_or_create_user(user["device_token"])
        latest_by_app = get_latest_assessments_by_app(fresh_user["id"])

        return {
            "user": fresh_user,
            "assessment": _decorate_assessment(fresh_user, rec),
            "synthesis": compute_synthesis_blueprint(latest_by_app, lang=eff_lang),
        }


@app.get("/api/assessments/compare")
def compare_assessments(
    a: str = Query(...),
    b: str = Query(...),
    lang: str = Query(default="vi"),
    x_device_token: str | None = Header(default=None),
) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    rec_a = get_assessment(a)
    rec_b = get_assessment(b)
    if not rec_a or not rec_b:
        raise HTTPException(status_code=404, detail="Không tìm thấy hồ sơ để so sánh.")
    if rec_a["user_id"] != user["id"] or rec_b["user_id"] != user["id"]:
        raise HTTPException(status_code=403, detail="Bạn chỉ có thể so sánh hồ sơ thuộc tài khoản của mình.")
    if rec_a["app_key"] != rec_b["app_key"]:
        raise HTTPException(status_code=400, detail="Chỉ có thể so sánh 2 lần đo thuộc cùng một ứng dụng.")
    # Order chronologically: older -> newer
    older, newer = (rec_a, rec_b) if rec_a["created_at"] <= rec_b["created_at"] else (rec_b, rec_a)
    eff_lang = "en" if lang == "en" else "vi"
    return {"comparison": compute_assessment_diff(older, newer, lang=eff_lang)}


@app.get("/api/assessments/{assessment_id}")
def fetch_assessment(assessment_id: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    rec = get_assessment(assessment_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Không tìm thấy hồ sơ.")
    if rec["user_id"] != user["id"]:
        raise HTTPException(status_code=403, detail="Bạn không có quyền truy cập hồ sơ riêng tư này.")
    return {"assessment": _decorate_assessment(user, rec)}


@app.patch("/api/assessments/{assessment_id}/note")
def save_note(assessment_id: str, body: NotePatchRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    rec = get_assessment(assessment_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Không tìm thấy hồ sơ.")
    if rec["user_id"] != user["id"]:
        raise HTTPException(status_code=403, detail="Bạn không có quyền chỉnh sửa hồ sơ này.")
    update_assessment_note(user["id"], rec["id"], body.note)
    fresh = get_assessment(rec["id"])
    return {"assessment": _decorate_assessment(user, fresh)}


@app.post("/api/assessments/{assessment_id}/ask")
async def ask_followup(request: Request, assessment_id: str, body: AskFollowupRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    _check_rate_limit(f"ask:ip:{_client_ip(request)}", max_req=45, window_s=60.0)
    user = _user_from_header(x_device_token)
    _check_rate_limit(f"ask:{user['id']}", max_req=25, window_s=60.0)

    async with _get_user_lock(user["id"]):
        user = get_or_create_user(user["device_token"])
        rec = get_assessment(assessment_id)
        if not rec:
            raise HTTPException(status_code=404, detail="Không tìm thấy hồ sơ.")
        if rec["user_id"] != user["id"]:
            raise HTTPException(status_code=403, detail="Bạn không có quyền truy cập hồ sơ này.")

        has_main = user_has_scope(user, f"{rec['app_key']}_main") or user_has_scope(user, f"asm:{rec['id']}")
        existing_qa = rec.get("custom_qa") or []
        # Generous free experience: 1 free custom coaching question per assessment; unlimited when Pro/unlocked
        if not has_main and len(existing_qa) >= 1:
            return JSONResponse(
                status_code=402,
                content={
                    "error": "coach_quota_exceeded",
                    "message": "Bạn đã dùng câu hỏi tư vấn miễn phí cho hồ sơ này. Mở khoá báo cáo hoặc MIRRA Pro để hỏi không giới hạn.",
                },
            )

        eff_lang = "en" if body.lang == "en" else "vi"
        ai_answer, ai_src = await ask_gemini_followup(rec["app_key"], rec["result"], body.question, lang=eff_lang)
        if not ai_answer:
            ai_answer = answer_custom_question_fallback(rec["app_key"], rec["result"], body.question, lang=eff_lang)
            ai_src = "mirra_coach"

        updated_qa = append_assessment_qa(user["id"], rec["id"], body.question, ai_answer, ai_src)
        fresh = get_assessment(rec["id"])
        return {"custom_qa": updated_qa, "assessment": _decorate_assessment(user, fresh)}


@app.get("/api/share/{share_slug}")
def fetch_public_share(share_slug: str) -> dict[str, Any]:
    """Read-only public share preview — ALWAYS stripped of paid deep insights, notes, Q&A, & raw answers."""
    rec = get_assessment(share_slug.strip().upper())
    if not rec:
        raise HTTPException(status_code=404, detail="Link chia sẻ không tồn tại hoặc đã bị xoá.")
    public_result = mask_result_for_user(rec["result"], has_main=False, unlocked_addons=set())
    return {
        "share": {
            "share_slug": rec["share_slug"],
            "app_key": rec["app_key"],
            "lang": rec["lang"],
            "created_at": rec["created_at"],
            "result": {
                "app_key": public_result["app_key"],
                "hero_num": public_result["hero_num"],
                "hero_sub": public_result["hero_sub"],
                "title": public_result["title"],
                "half_free": public_result["half_free"],
                "cliffhanger": public_result["cliffhanger"],
                "bento": public_result.get("bento", []),
            },
        }
    }


@app.delete("/api/assessments/{assessment_id}")
def remove_assessment(assessment_id: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    ok = delete_assessment(user["id"], assessment_id)
    eff_lang = "en" if user.get("lang") == "en" else "vi"
    latest_by_app = get_latest_assessments_by_app(user["id"])
    return {"deleted": ok, "synthesis": compute_synthesis_blueprint(latest_by_app, lang=eff_lang)}


@app.get("/api/orders")
def fetch_orders(x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    return {"orders": list_orders(user["id"])}


@app.get("/api/orders/{order_id}")
def fetch_order(order_id: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    order = get_order(order_id, user["id"])
    if not order:
        raise HTTPException(status_code=404, detail="Không tìm thấy đơn hàng.")
    return {"order": order}


@app.post("/api/checkout")
async def start_checkout(request: Request, body: CheckoutRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    _check_rate_limit(f"checkout:ip:{_client_ip(request)}", max_req=45, window_s=60.0)
    user = _user_from_header(x_device_token)
    _check_rate_limit(f"checkout:{user['id']}", max_req=30, window_s=60.0)
    if body.gateway not in ("stripe", "payos"):
        raise HTTPException(status_code=400, detail="Cổng thanh toán không hỗ trợ.")
    try:
        order = await create_order(user["id"], body.product_key, body.scope_key, body.gateway, body.lang)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except RuntimeError as e:
        raise HTTPException(status_code=502, detail=str(e))
    return {"order": order}


@app.post("/api/orders/{order_id}/confirm-sandbox")
def confirm_sandbox(order_id: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    if not ALLOW_SANDBOX_CONFIRM:
        raise HTTPException(status_code=403, detail="Sandbox confirmation disabled in production.")
    user = _user_from_header(x_device_token)
    try:
        res = complete_order(order_id, user_id=user["id"], require_sandbox=True)
    except PermissionError as e:
        raise HTTPException(status_code=403, detail=str(e))
    if not res:
        raise HTTPException(status_code=404, detail="Không tìm thấy đơn hàng.")
    fresh_user = get_or_create_user(user["device_token"])
    return {
        "order": res,
        "user": fresh_user,
        "orders": list_orders(fresh_user["id"]),
        "history": [_decorate_assessment(fresh_user, r) for r in list_assessments(fresh_user["id"])],
    }


@app.post("/api/webhooks/stripe")
async def stripe_webhook(request: Request) -> dict[str, Any]:
    raw = await request.body()
    sig = request.headers.get("stripe-signature", "")
    if not verify_stripe_sig(raw, sig):
        logger.warning("Invalid Stripe webhook signature ip=%s", _client_ip(request))
        raise HTTPException(status_code=400, detail="Invalid Stripe signature")
    event = json.loads(raw.decode("utf-8"))
    if event.get("type") == "checkout.session.completed":
        obj = event.get("data", {}).get("object", {}) or {}
        meta = obj.get("metadata") or {}
        if obj.get("payment_status") in (None, "paid") and meta.get("order_id"):
            complete_order(meta["order_id"], require_sandbox=False)
    return {"received": True}


@app.post("/api/webhooks/payos")
async def payos_webhook(request: Request) -> dict[str, Any]:
    body = await request.json()
    if not verify_payos_webhook(body):
        logger.warning("Invalid PayOS webhook signature ip=%s", _client_ip(request))
        raise HTTPException(status_code=400, detail="Invalid PayOS signature")
    data = body.get("data") or {}
    if str(body.get("code", "")) != "00" or body.get("success", True) is False or str(data.get("code", "00")) != "00":
        return {"received": True, "ignored": True}
    ext_ref = str(data.get("orderCode", ""))
    if ext_ref:
        with get_conn() as conn:
            row = conn.execute("SELECT id, amount_int FROM orders WHERE external_ref = ?", (ext_ref,)).fetchone()
        if row:
            try:
                paid_amount = int(data.get("amount", 0))
            except (TypeError, ValueError):
                paid_amount = 0
            if paid_amount < int(row["amount_int"]):
                logger.warning("PayOS underpaid webhook order=%s got=%s expected=%s", row["id"], paid_amount, row["amount_int"])
                return {"received": True, "ignored": True}
            complete_order(row["id"], require_sandbox=False)
    return {"received": True}


# --- PAIR COMPATIBILITY VIRAL LOOP ---
@app.get("/api/pairs")
def get_my_pairs(x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    raw = list_user_pairs(user["id"])
    decorated = [
        {**m, "match": _decorate_pair_match(user, m["invite_code"], m["match"])}
        for m in raw["matches"]
    ]
    return {"invites": raw["invites"], "matches": decorated}


@app.post("/api/pairs")
def create_pair(request: Request, body: PairCreateRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    _check_rate_limit(f"pairs_create:ip:{_client_ip(request)}", max_req=30, window_s=60.0)
    user = _user_from_header(x_device_token)
    _check_rate_limit(f"pairs_create:{user['id']}", max_req=20, window_s=60.0)
    asm = get_assessment(body.assessment_id)
    if not asm:
        raise HTTPException(status_code=404, detail="Không tìm thấy hồ sơ gốc.")
    if asm["user_id"] != user["id"]:
        raise HTTPException(status_code=403, detail="Chỉ chủ sở hữu hồ sơ mới có thể tạo mã mời.")
    ts = now_vn()
    code = ""
    with get_conn() as conn:
        for _ in range(12):
            cand = "MR" + secrets.token_hex(2).upper()
            if not conn.execute("SELECT 1 FROM pair_invites WHERE code = ?", (cand,)).fetchone():
                code = cand
                break
        if not code:
            code = "MR" + secrets.token_hex(3).upper()
        conn.execute(
            """
            INSERT INTO pair_invites (code, host_user_id, host_assessment_id, host_name, app_key, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (code, user["id"], asm["id"], (body.host_name or "Bạn").strip()[:28], asm["app_key"], ts),
        )
    return {"code": code, "app_key": asm["app_key"], "created_at": ts}


@app.post("/api/pairs/{code}/join")
def join_pair(request: Request, code: str, body: PairJoinRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    _check_rate_limit(f"pairs_join:ip:{_client_ip(request)}", max_req=40, window_s=60.0)
    user = _user_from_header(x_device_token)
    _check_rate_limit(f"pairs_join:{user['id']}", max_req=25, window_s=60.0)
    clean_code = code.strip().upper()
    with get_conn() as conn:
        inv = conn.execute("SELECT * FROM pair_invites WHERE code = ?", (clean_code,)).fetchone()
    if not inv:
        raise HTTPException(status_code=404, detail="Mã hợp đôi không tồn tại. Kiểm tra lại 6 ký tự mã mời.")
    host_asm = get_assessment(inv["host_assessment_id"])
    if not host_asm:
        raise HTTPException(status_code=404, detail="Hồ sơ chủ phòng không còn tồn tại.")

    eff_lang = "en" if body.lang == "en" else "vi"
    is_sample = bool(body.use_sample or not body.assessment_id)
    if is_sample:
        guest_res, default_persona_name = build_sample_guest_profile(inv["app_key"], body.sample_persona, lang=eff_lang)
        guest_aid = f"sample:{body.sample_persona}"
        eff_guest_name = (body.guest_name or "").strip()[:28] or default_persona_name
    else:
        g_asm = get_assessment(body.assessment_id)
        if not g_asm or g_asm["user_id"] != user["id"]:
            raise HTTPException(status_code=404, detail="Hãy hoàn thành bài đo của bạn trước khi ghép mã.")
        if g_asm["app_key"] != inv["app_key"]:
            raise HTTPException(status_code=400, detail="Hồ sơ ghép cần thuộc cùng ứng dụng với mã mời.")
        guest_res = g_asm["result"]
        guest_aid = g_asm["id"]
        eff_guest_name = (body.guest_name or "").strip()[:28] or ("Partner" if eff_lang == "en" else "Người ấy")

    match_data = compute_pair_match(host_asm["result"], guest_res, inv["host_name"], eff_guest_name, lang=eff_lang)
    saved = save_pair_match(
        invite_code=clean_code,
        host_user_id=inv["host_user_id"],
        guest_user_id=user["id"],
        guest_assessment_id=guest_aid,
        host_name=inv["host_name"],
        guest_name=eff_guest_name,
        app_key=inv["app_key"],
        is_sample=is_sample,
        match_data=match_data,
    )

    return {
        "code": clean_code,
        "match_id": saved["id"],
        "app_key": inv["app_key"],
        "match": _decorate_pair_match(user, clean_code, match_data, is_participant=True),
    }


@app.get("/api/pairs/{code}")
def get_pair(request: Request, code: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    _check_rate_limit(f"pairs_get:ip:{_client_ip(request)}", max_req=45, window_s=60.0)
    user = _user_from_header(x_device_token)
    _check_rate_limit(f"pairs_get:{user['id']}", max_req=30, window_s=60.0)
    clean_code = code.strip().upper()
    with get_conn() as conn:
        inv = conn.execute("SELECT * FROM pair_invites WHERE code = ?", (clean_code,)).fetchone()
        if not inv:
            raise HTTPException(status_code=404, detail="Không tìm thấy mã hợp đôi.")
        is_host = inv["host_user_id"] == user["id"]
        if is_host:
            rows = conn.execute(
                "SELECT id, host_user_id, guest_user_id, host_name, guest_name, is_sample, match_json, created_at FROM pair_matches WHERE invite_code = ? ORDER BY created_at DESC LIMIT 10",
                (clean_code,),
            ).fetchall()
        else:
            rows = conn.execute(
                "SELECT id, host_user_id, guest_user_id, host_name, guest_name, is_sample, match_json, created_at FROM pair_matches WHERE invite_code = ? AND guest_user_id = ? ORDER BY created_at DESC LIMIT 10",
                (clean_code, user["id"]),
            ).fetchall()
    matches = [
        {
            "id": r["id"],
            "host_name": r["host_name"],
            "guest_name": r["guest_name"],
            "is_sample": bool(r["is_sample"]),
            "created_at": r["created_at"],
            "match": _decorate_pair_match(
                user,
                clean_code,
                json.loads(r["match_json"]),
                is_participant=(r["host_user_id"] == user["id"] or r["guest_user_id"] == user["id"]),
            ),
        }
        for r in rows
    ]
    latest_match = matches[0]["match"] if matches else None
    return {
        "code": clean_code,
        "host_name": inv["host_name"],
        "app_key": inv["app_key"],
        "match": latest_match,
        "matches": matches,
    }


# --- SERVE BUILT REACT PWA FROM SINGLE ORIGIN ---
DIST_DIR = (ROOT_DIR / "frontend" / "dist").resolve()
if (DIST_DIR / "assets").exists():
    app.mount("/assets", StaticFiles(directory=str(DIST_DIR / "assets")), name="assets")
if (DIST_DIR / "art").exists():
    app.mount("/art", StaticFiles(directory=str(DIST_DIR / "art")), name="art")


@app.api_route("/{full_path:path}", methods=["GET", "HEAD"])
def serve_spa(full_path: str):
    if full_path.startswith("api/"):
        raise HTTPException(status_code=404, detail="API endpoint not found")
    if full_path:
        candidate = (DIST_DIR / full_path).resolve()
        if candidate.is_relative_to(DIST_DIR) and candidate.is_file():
            return FileResponse(str(candidate))
    index_file = DIST_DIR / "index.html"
    if index_file.is_file():
        return FileResponse(str(index_file))
    return JSONResponse({"status": "backend_ready", "note": "Run npm run build in frontend/ first."})
