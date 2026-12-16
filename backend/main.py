from __future__ import annotations
import json
import secrets
from pathlib import Path
from typing import Any
from fastapi import FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from .config import PRICING, ROOT_DIR, capabilities
from .database import (
    delete_assessment,
    get_assessment,
    get_conn,
    get_or_create_user,
    increment_used_runs,
    init_db,
    list_assessments,
    now_vn,
    save_assessment,
    update_user_profile,
    user_has_scope,
)
from .services.ai_engine import enrich_with_gemini
from .services.payments import complete_order, create_order, verify_payos_webhook, verify_stripe_sig
from .services.psychology import compute_base_profile, compute_pair_match, mask_result_for_user

app = FastAPI(title="MIRRA API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    init_db()


def _user_from_header(x_device_token: str | None) -> dict[str, Any]:
    return get_or_create_user(x_device_token)


def _decorate_assessment(user: dict[str, Any], rec: dict[str, Any]) -> dict[str, Any]:
    app_key = rec["app_key"]
    has_main = user_has_scope(user, f"{app_key}_main") or user_has_scope(user, f"asm:{rec['id']}")
    unlocked_addons: set[int] = set()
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
        "created_at": rec["created_at"],
        "result": masked,
    }


class ProfilePatch(BaseModel):
    email: str | None = None
    display_name: str | None = None
    lang: str | None = None


class AssessRequest(BaseModel):
    app_key: str
    lang: str = "vi"
    answers: list[dict[str, Any]] = []
    avg_ms: float | None = None
    real_age: int | None = None
    photo_metrics: dict[str, Any] | None = None
    photo_base64: str | None = None


class CheckoutRequest(BaseModel):
    product_key: str
    scope_key: str
    gateway: str = "payos"
    lang: str = "vi"


class PairCreateRequest(BaseModel):
    assessment_id: str
    host_name: str = "Bạn"


class PairJoinRequest(BaseModel):
    assessment_id: str | None = None
    guest_name: str = "Người ấy"
    use_sample: bool = False
    lang: str = "vi"


@app.get("/api/health")
def health() -> dict[str, Any]:
    return {"ok": True, "service": "mirra", "capabilities": capabilities()}


@app.get("/api/session")
def get_session(x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    return {
        "user": user,
        "pricing": PRICING,
        "capabilities": capabilities(),
        "history": [_decorate_assessment(user, r) for r in list_assessments(user["id"])],
    }


@app.patch("/api/profile")
def patch_profile(body: ProfilePatch, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    updated = update_user_profile(user["id"], email=body.email, display_name=body.display_name, lang=body.lang)
    return {"user": updated}


@app.post("/api/assess")
async def run_assessment(body: AssessRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    if body.app_key not in ("polarity", "mindmirror", "firstglance", "mindage"):
        raise HTTPException(status_code=400, detail="Ứng dụng không hợp lệ.")
    user = _user_from_header(x_device_token)

    # Server-enforced Mechanism 1: Free usage quota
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
    base = compute_base_profile(body.app_key, payload, lang=body.lang)
    enriched, ai_source = await enrich_with_gemini(body.app_key, base, payload, lang=body.lang)

    # Store without raw photo_base64 so user photos are never persisted to disk
    safe_answers = {k: v for k, v in payload.items() if k != "photo_base64"}
    rec = save_assessment(user["id"], body.app_key, body.lang, safe_answers, enriched, ai_source)
    increment_used_runs(user["id"])
    fresh_user = get_or_create_user(user["device_token"])

    return {
        "user": fresh_user,
        "assessment": _decorate_assessment(fresh_user, rec),
    }


@app.get("/api/assessments/{assessment_id}")
def fetch_assessment(assessment_id: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    rec = get_assessment(assessment_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Không tìm thấy hồ sơ.")
    return {"assessment": _decorate_assessment(user, rec)}


@app.delete("/api/assessments/{assessment_id}")
def remove_assessment(assessment_id: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    ok = delete_assessment(user["id"], assessment_id)
    return {"deleted": ok}


@app.post("/api/checkout")
async def start_checkout(body: CheckoutRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    if body.gateway not in ("stripe", "payos"):
        raise HTTPException(status_code=400, detail="Cổng thanh toán không hỗ trợ.")
    try:
        order = await create_order(user["id"], body.product_key, body.scope_key, body.gateway, body.lang)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    return {"order": order}


@app.post("/api/orders/{order_id}/confirm-sandbox")
def confirm_sandbox(order_id: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    res = complete_order(order_id, user_id=user["id"])
    if not res:
        raise HTTPException(status_code=404, detail="Không tìm thấy đơn hàng.")
    fresh_user = get_or_create_user(user["device_token"])
    return {
        "order": res,
        "user": fresh_user,
        "history": [_decorate_assessment(fresh_user, r) for r in list_assessments(fresh_user["id"])],
    }


@app.post("/api/webhooks/stripe")
async def stripe_webhook(request: Request) -> dict[str, Any]:
    raw = await request.body()
    sig = request.headers.get("stripe-signature", "")
    if not verify_stripe_sig(raw, sig):
        raise HTTPException(status_code=400, detail="Invalid Stripe signature")
    event = json.loads(raw.decode("utf-8"))
    if event.get("type") == "checkout.session.completed":
        meta = (event.get("data", {}).get("object", {}) or {}).get("metadata") or {}
        if meta.get("order_id"):
            complete_order(meta["order_id"])
    return {"received": True}


@app.post("/api/webhooks/payos")
async def payos_webhook(request: Request) -> dict[str, Any]:
    body = await request.json()
    if not verify_payos_webhook(body):
        raise HTTPException(status_code=400, detail="Invalid PayOS signature")
    data = body.get("data") or {}
    ext_ref = str(data.get("orderCode", ""))
    if ext_ref:
        with get_conn() as conn:
            row = conn.execute("SELECT id FROM orders WHERE external_ref = ?", (ext_ref,)).fetchone()
        if row:
            complete_order(row["id"])
    return {"received": True}


# --- PAIR COMPATIBILITY VIRAL LOOP ---
@app.post("/api/pairs")
def create_pair(body: PairCreateRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    asm = get_assessment(body.assessment_id)
    if not asm:
        raise HTTPException(status_code=404, detail="Không tìm thấy hồ sơ gốc.")
    code = "MR" + secrets.token_hex(2).upper()
    ts = now_vn()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO pair_invites (code, host_user_id, host_assessment_id, host_name, app_key, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (code, user["id"], asm["id"], (body.host_name or "Bạn").strip()[:28], asm["app_key"], ts),
        )
    return {"code": code, "app_key": asm["app_key"], "created_at": ts}


@app.post("/api/pairs/{code}/join")
def join_pair(code: str, body: PairJoinRequest, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    clean_code = code.strip().upper()
    with get_conn() as conn:
        inv = conn.execute("SELECT * FROM pair_invites WHERE code = ?", (clean_code,)).fetchone()
    if not inv:
        raise HTTPException(status_code=404, detail="Mã hợp đôi không tồn tại. Kiểm tra lại 6 ký tự mã mời.")
    host_asm = get_assessment(inv["host_assessment_id"])
    if not host_asm:
        raise HTTPException(status_code=404, detail="Hồ sơ chủ phòng không còn tồn tại.")

    if body.use_sample or not body.assessment_id:
        guest_res = compute_base_profile(inv["app_key"], {"answers": [{"m": 6, "f": 20, "a": 9}] * 5}, lang=body.lang)
        guest_aid = "sample"
    else:
        g_asm = get_assessment(body.assessment_id)
        if not g_asm:
            raise HTTPException(status_code=404, detail="Hãy hoàn thành bài đo trước khi ghép mã.")
        guest_res = g_asm["result"]
        guest_aid = g_asm["id"]

    match_data = compute_pair_match(host_asm["result"], guest_res, inv["host_name"], body.guest_name or "Người ấy", lang=body.lang)
    ts = now_vn()
    with get_conn() as conn:
        conn.execute(
            """
            UPDATE pair_invites SET guest_user_id = ?, guest_assessment_id = ?, guest_name = ?, match_json = ?, matched_at = ?
            WHERE code = ?
            """,
            (user["id"], guest_aid, body.guest_name or "Người ấy", json.dumps(match_data, ensure_ascii=False), ts, clean_code),
        )

    unlocked = user_has_scope(user, f"pair:{clean_code}") or user_has_scope(user, "pair_deep")
    safe_match = dict(match_data)
    safe_match["deep_unlocked"] = unlocked
    if not unlocked:
        safe_match["conflict_deep"] = None
    return {"code": clean_code, "match": safe_match}


@app.get("/api/pairs/{code}")
def get_pair(code: str, x_device_token: str | None = Header(default=None)) -> dict[str, Any]:
    user = _user_from_header(x_device_token)
    clean_code = code.strip().upper()
    with get_conn() as conn:
        inv = conn.execute("SELECT * FROM pair_invites WHERE code = ?", (clean_code,)).fetchone()
    if not inv:
        raise HTTPException(status_code=404, detail="Không tìm thấy mã hợp đôi.")
    match_data = json.loads(inv["match_json"]) if inv["match_json"] else None
    if match_data:
        unlocked = user_has_scope(user, f"pair:{clean_code}") or user_has_scope(user, "pair_deep")
        match_data["deep_unlocked"] = unlocked
        if not unlocked:
            match_data["conflict_deep"] = None
    return {"code": clean_code, "host_name": inv["host_name"], "app_key": inv["app_key"], "match": match_data}


# --- SERVE BUILT REACT PWA FROM SINGLE ORIGIN ---
DIST_DIR = ROOT_DIR / "frontend" / "dist"
if (DIST_DIR / "assets").exists():
    app.mount("/assets", StaticFiles(directory=str(DIST_DIR / "assets")), name="assets")


@app.get("/{full_path:path}")
def serve_spa(full_path: str):
    if full_path.startswith("api/"):
        raise HTTPException(status_code=404, detail="API endpoint not found")
    candidate = DIST_DIR / full_path
    if full_path and candidate.is_file():
        return FileResponse(str(candidate))
    index_file = DIST_DIR / "index.html"
    if index_file.is_file():
        return FileResponse(str(index_file))
    return JSONResponse({"status": "backend_ready", "note": "Run npm run build in frontend/ first."})
