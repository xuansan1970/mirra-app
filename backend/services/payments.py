from __future__ import annotations
import hashlib
import hmac
import json
import logging
import re
import secrets
import time
import httpx
from typing import Any
from ..config import (
    ALLOW_SANDBOX_CONFIRM,
    APP_BASE_URL,
    PAYOS_API_KEY,
    PAYOS_CHECKSUM_KEY,
    PAYOS_CLIENT_ID,
    PRICING,
    STRIPE_SECRET_KEY,
    STRIPE_WEBHOOK_SECRET,
)
from ..database import get_assessment, get_conn, now_vn

logger = logging.getLogger("mirra.payments")

_ADDON_RE = re.compile(r"^asm:([a-zA-Z0-9_]+):addon:([01])$")
_ASM_RE = re.compile(r"^asm:([a-zA-Z0-9_]+)$")
_PAIR_RE = re.compile(r"^pair:([A-Z0-9]{4,12})$")


def _payos_val(v: Any) -> str:
    if v is None or v == "null" or v == "undefined":
        return ""
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, (dict, list)):
        return json.dumps(v, separators=(",", ":"), sort_keys=True, ensure_ascii=False)
    return str(v)


def _payos_signature(data: dict[str, Any], checksum_key: str) -> str:
    sorted_keys = sorted(data.keys())
    raw = "&".join(f"{k}={_payos_val(data[k])}" for k in sorted_keys)
    return hmac.new(checksum_key.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()


def _validate_scope_for_product(user_id: str, product_key: str, scope_key: str) -> str:
    """Prevents privilege escalation (e.g., paying 25k addon price for pro_unlimited scope)."""
    if product_key not in PRICING:
        raise ValueError("Gói sản phẩm không hợp lệ.")
    clean_scope = (scope_key or "").strip()
    spec = PRICING[product_key]

    if product_key == "pro_unlimited":
        if clean_scope != "pro_unlimited":
            raise ValueError("Phạm vi mở khoá không khớp với MIRRA Pro.")
        return clean_scope

    if product_key.endswith("_main"):
        if clean_scope == product_key:
            return clean_scope
        m = _ASM_RE.match(clean_scope)
        if not m:
            raise ValueError("Phạm vi mở khoá báo cáo không hợp lệ.")
        asm = get_assessment(m.group(1))
        if not asm or asm["user_id"] != user_id or asm["app_key"] != spec["app_key"]:
            raise ValueError("Hồ sơ không thuộc về tài khoản này hoặc sai ứng dụng.")
        return clean_scope

    if product_key == "addon_question":
        m = _ADDON_RE.match(clean_scope)
        if not m:
            raise ValueError("Phạm vi câu hỏi mở rộng không hợp lệ.")
        asm = get_assessment(m.group(1))
        if not asm or asm["user_id"] != user_id:
            raise ValueError("Hồ sơ không thuộc về tài khoản này.")
        return clean_scope

    if product_key == "pair_deep":
        if clean_scope == "pair_deep":
            return clean_scope
        m = _PAIR_RE.match(clean_scope.upper())
        if not m:
            raise ValueError("Mã hợp đôi không hợp lệ.")
        code = m.group(1)
        with get_conn() as conn:
            inv = conn.execute("SELECT code FROM pair_invites WHERE code = ?", (code,)).fetchone()
        if not inv:
            raise ValueError("Không tìm thấy mã hợp đôi để mở khoá.")
        return f"pair:{code}"

    raise ValueError("Phạm vi sản phẩm không được hỗ trợ.")


async def create_order(
    user_id: str,
    product_key: str,
    scope_key: str,
    gateway: str,
    lang: str = "vi",
) -> dict[str, Any]:
    validated_scope = _validate_scope_for_product(user_id, product_key, scope_key)
    spec = PRICING[product_key]
    order_id = f"ord_{secrets.token_hex(8)}"
    ts = now_vn()

    if gateway == "payos":
        currency = "VND"
        amount_int = spec["vnd"]
    else:
        currency = "USD"
        amount_int = spec["usd_cents"]

    checkout_url: str | None = None
    qr_payload: str | None = None
    external_ref: str | None = None
    effective_gateway = gateway
    mode = "sandbox"

    # --- LIVE STRIPE CHECKOUT ---
    if gateway == "stripe" and STRIPE_SECRET_KEY:
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                resp = await client.post(
                    "https://api.stripe.com/v1/checkout/sessions",
                    auth=(STRIPE_SECRET_KEY, ""),
                    data={
                        "mode": "payment",
                        "success_url": f"{APP_BASE_URL}/?paid=1&order={order_id}",
                        "cancel_url": f"{APP_BASE_URL}/?paid=0",
                        "line_items[0][quantity]": "1",
                        "line_items[0][price_data][currency]": "usd",
                        "line_items[0][price_data][unit_amount]": str(amount_int),
                        "line_items[0][price_data][product_data][name]": spec["label_en"],
                        "metadata[order_id]": order_id,
                        "metadata[user_id]": user_id,
                        "metadata[scope_key]": validated_scope,
                    },
                )
                j = resp.json() if resp.headers.get("content-type", "").startswith("application/json") else {}
                if resp.status_code == 200 and j.get("url"):
                    checkout_url = j.get("url")
                    external_ref = j.get("id")
                    mode = "live"
                else:
                    logger.error("Stripe checkout failed status=%s order=%s", resp.status_code, order_id)
        except Exception as exc:
            logger.error("Stripe checkout exception order=%s err=%s", order_id, type(exc).__name__)
        if mode != "live" and not ALLOW_SANDBOX_CONFIRM:
            raise RuntimeError("Cổng thanh toán Stripe đang tạm bận. Vui lòng thử lại sau giây lát.")

    # --- LIVE PAYOS VIETQR ---
    elif gateway == "payos" and PAYOS_CLIENT_ID and PAYOS_API_KEY and PAYOS_CHECKSUM_KEY:
        try:
            order_code = int(time.time() * 1000) * 100 + secrets.randbelow(100)
            desc = f"MIRRA {product_key[:14]}"
            sign_data = {
                "amount": amount_int,
                "cancelUrl": f"{APP_BASE_URL}/?paid=0",
                "description": desc,
                "orderCode": order_code,
                "returnUrl": f"{APP_BASE_URL}/?paid=1&order={order_id}",
            }
            payload = {**sign_data, "signature": _payos_signature(sign_data, PAYOS_CHECKSUM_KEY)}
            async with httpx.AsyncClient(timeout=15.0) as client:
                resp = await client.post(
                    "https://api-merchant.payos.vn/v2/payment-requests",
                    headers={"x-client-id": PAYOS_CLIENT_ID, "x-api-key": PAYOS_API_KEY},
                    json=payload,
                )
                j = resp.json() if resp.headers.get("content-type", "").startswith("application/json") else {}
                d = j.get("data") or {}
                if resp.status_code == 200 and str(j.get("code")) == "00" and d.get("checkoutUrl"):
                    checkout_url = d.get("checkoutUrl")
                    qr_payload = d.get("qrCode")
                    external_ref = str(order_code)
                    mode = "live"
                else:
                    logger.error("PayOS create payment failed status=%s code=%s order=%s", resp.status_code, j.get("code"), order_id)
        except Exception as exc:
            logger.error("PayOS checkout exception order=%s err=%s", order_id, type(exc).__name__)
        if mode != "live" and not ALLOW_SANDBOX_CONFIRM:
            raise RuntimeError("Cổng VietQR PayOS đang tạm bận. Vui lòng thử lại sau giây lát.")

    if mode == "sandbox" and not ALLOW_SANDBOX_CONFIRM:
        raise RuntimeError("Cổng thanh toán chưa sẵn sàng trên môi trường production.")

    if mode == "sandbox" and gateway == "payos":
        qr_payload = f"VIETQR|MIRRA|{order_id}|{amount_int}VND"

    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO orders (id, user_id, product_key, scope_key, gateway, mode, currency, amount_int, status, checkout_url, qr_payload, external_ref, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?)
            """,
            (
                order_id,
                user_id,
                product_key,
                validated_scope,
                effective_gateway,
                mode,
                currency,
                amount_int,
                checkout_url,
                qr_payload,
                external_ref,
                ts,
            ),
        )

    return {
        "order_id": order_id,
        "product_key": product_key,
        "scope_key": validated_scope,
        "gateway": effective_gateway,
        "mode": mode,
        "currency": currency,
        "amount_int": amount_int,
        "label": spec["label_en"] if lang == "en" else spec["label_vi"],
        "label_vi": spec["label_vi"],
        "label_en": spec["label_en"],
        "checkout_url": checkout_url,
        "qr_payload": qr_payload,
        "status": "pending",
    }


def complete_order(
    order_id: str,
    user_id: str | None = None,
    require_sandbox: bool = False,
) -> dict[str, Any] | None:
    ts = now_vn()
    with get_conn() as conn:
        row = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
        if not row:
            return None
        if user_id and row["user_id"] != user_id:
            return None
        if require_sandbox:
            if not ALLOW_SANDBOX_CONFIRM or (row["mode"] or "sandbox") != "sandbox":
                raise PermissionError("Đơn hàng live chỉ được xác nhận qua webhook cổng thanh toán.")
        if row["status"] == "paid":
            return {
                "order_id": order_id,
                "status": "paid",
                "scope_key": row["scope_key"],
                "paid_at": row["paid_at"],
            }
        conn.execute("UPDATE orders SET status = 'paid', paid_at = ? WHERE id = ?", (ts, order_id))
        if row["scope_key"] == "pro_unlimited":
            conn.execute("UPDATE users SET pro_unlimited = 1, updated_at = ? WHERE id = ?", (ts, row["user_id"]))
        conn.execute(
            """
            INSERT OR IGNORE INTO entitlements (user_id, scope_key, order_id, granted_at)
            VALUES (?, ?, ?, ?)
            """,
            (row["user_id"], row["scope_key"], order_id, ts),
        )
    return {"order_id": order_id, "status": "paid", "scope_key": row["scope_key"], "paid_at": ts}


def verify_stripe_sig(raw_body: bytes, sig_header: str, tolerance_s: int = 300) -> bool:
    """Verifies Stripe webhook HMAC-SHA256 signature with timestamp replay protection & key rotation support."""
    if not STRIPE_WEBHOOK_SECRET or not sig_header:
        return False
    ts_str: str | None = None
    v1_sigs: list[str] = []
    for item in sig_header.split(","):
        if "=" not in item:
            continue
        k, v = item.strip().split("=", 1)
        if k == "t":
            ts_str = v
        elif k == "v1":
            v1_sigs.append(v)
    if not ts_str or not v1_sigs:
        return False
    try:
        ts_val = int(ts_str)
    except ValueError:
        return False
    if abs(int(time.time()) - ts_val) > tolerance_s:
        return False
    expected = hmac.new(STRIPE_WEBHOOK_SECRET.encode(), f"{ts_str}.".encode() + raw_body, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(expected, sig) for sig in v1_sigs)


def verify_payos_webhook(body: dict[str, Any]) -> bool:
    if not PAYOS_CHECKSUM_KEY or not isinstance(body, dict):
        return False
    data = body.get("data")
    sig = body.get("signature")
    if not isinstance(data, dict) or not isinstance(sig, str) or not sig:
        return False
    return hmac.compare_digest(_payos_signature(data, PAYOS_CHECKSUM_KEY), sig)
