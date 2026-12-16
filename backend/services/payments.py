from __future__ import annotations
import hashlib
import hmac
import secrets
import time
import httpx
from typing import Any
from ..config import (
    APP_BASE_URL,
    PRICING,
    STRIPE_SECRET_KEY,
    STRIPE_WEBHOOK_SECRET,
    PAYOS_CLIENT_ID,
    PAYOS_API_KEY,
    PAYOS_CHECKSUM_KEY,
)
from ..database import get_conn, grant_entitlement, now_vn


def _payos_signature(data: dict[str, Any], checksum_key: str) -> str:
    sorted_keys = sorted(data.keys())
    raw = "&".join(f"{k}={data[k]}" for k in sorted_keys)
    return hmac.new(checksum_key.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()


async def create_order(
    user_id: str,
    product_key: str,
    scope_key: str,
    gateway: str,
    lang: str = "vi",
) -> dict[str, Any]:
    if product_key not in PRICING:
        raise ValueError("Invalid product_key")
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
                        "metadata[scope_key]": scope_key,
                    },
                )
                if resp.status_code == 200:
                    j = resp.json()
                    checkout_url = j.get("url")
                    external_ref = j.get("id")
                    mode = "live"
        except Exception:
            mode = "sandbox"

    # --- LIVE PAYOS VIETQR ---
    elif gateway == "payos" and PAYOS_CLIENT_ID and PAYOS_API_KEY and PAYOS_CHECKSUM_KEY:
        try:
            order_code = int(time.time() * 1000) % 9_000_000_000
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
                if resp.status_code == 200:
                    j = resp.json()
                    d = j.get("data") or {}
                    checkout_url = d.get("checkoutUrl")
                    qr_payload = d.get("qrCode")
                    external_ref = str(order_code)
                    mode = "live"
        except Exception:
            mode = "sandbox"

    if mode == "sandbox" and gateway == "payos":
        qr_payload = f"VIETQR|MIRRA|{order_id}|{amount_int}VND"

    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO orders (id, user_id, product_key, scope_key, gateway, currency, amount_int, status, checkout_url, qr_payload, external_ref, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?)
            """,
            (order_id, user_id, product_key, scope_key, effective_gateway, currency, amount_int, checkout_url, qr_payload, external_ref, ts),
        )

    return {
        "order_id": order_id,
        "product_key": product_key,
        "scope_key": scope_key,
        "gateway": effective_gateway,
        "mode": mode,
        "currency": currency,
        "amount_int": amount_int,
        "label": spec["label_en"] if lang == "en" else spec["label_vi"],
        "checkout_url": checkout_url,
        "qr_payload": qr_payload,
        "status": "pending",
    }


def complete_order(order_id: str, user_id: str | None = None) -> dict[str, Any] | None:
    ts = now_vn()
    with get_conn() as conn:
        row = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
        if not row:
            return None
        if user_id and row["user_id"] != user_id:
            return None
        conn.execute("UPDATE orders SET status = 'paid', paid_at = ? WHERE id = ?", (ts, order_id))
    grant_entitlement(row["user_id"], row["scope_key"], order_id=order_id)
    return {"order_id": order_id, "status": "paid", "scope_key": row["scope_key"], "paid_at": ts}


def verify_stripe_sig(raw_body: bytes, sig_header: str) -> bool:
    if not STRIPE_WEBHOOK_SECRET or not sig_header:
        return False
    parts = dict(item.split("=", 1) for item in sig_header.split(",") if "=" in item)
    t, v1 = parts.get("t"), parts.get("v1")
    if not t or not v1:
        return False
    expected = hmac.new(STRIPE_WEBHOOK_SECRET.encode(), f"{t}.".encode() + raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, v1)


def verify_payos_webhook(body: dict[str, Any]) -> bool:
    if not PAYOS_CHECKSUM_KEY:
        return False
    data = body.get("data") or {}
    sig = body.get("signature") or ""
    return hmac.compare_digest(_payos_signature(data, PAYOS_CHECKSUM_KEY), sig)
