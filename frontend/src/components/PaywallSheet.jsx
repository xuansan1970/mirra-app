import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "../lib/api";
import { AlertIcon, CheckIcon, CloseIcon, LockIcon } from "./Icons";
import { SandboxQrSvg } from "./Visuals";

export function fmtVnd(val) {
  return `${Number(val || 0).toLocaleString("vi-VN")} ₫`;
}
export function fmtUsd(cents) {
  return `$${(Number(cents || 0) / 100).toFixed(2)}`;
}

export function PaywallSheet({
  open,
  onClose,
  productKey,
  scopeKey,
  pricing = {},
  capabilities = {},
  lang = "vi",
  onUnlocked
}) {
  const en = lang === "en";
  const isProDefault = productKey === "pro_unlimited";
  const [tier, setTier] = useState(isProDefault ? "pro" : "single");
  const [gateway, setGateway] = useState(en ? "stripe" : "payos");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (open) {
      setTier(productKey === "pro_unlimited" ? "pro" : "single");
      setGateway(lang === "en" ? "stripe" : "payos");
      setOrder(null);
      setErrorMsg("");
      setLoading(false);
      setConfirming(false);
    }
  }, [open, productKey, scopeKey, lang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const chosenProductKey = tier === "pro" ? "pro_unlimited" : productKey;
  const chosenScopeKey = tier === "pro" ? "pro_unlimited" : scopeKey;
  const singleSpec = pricing[productKey] || {
    vnd: 49000,
    usd_cents: 199,
    label_vi: "Mở khoá mục này",
    label_en: "Unlock This Report"
  };
  const proSpec = pricing.pro_unlimited || {
    vnd: 119000,
    usd_cents: 499,
    label_vi: "MIRRA Pro · Không giới hạn",
    label_en: "MIRRA Pro · Unlimited All"
  };

  const priceOf = (spec) => (gateway === "payos" ? fmtVnd(spec.vnd) : fmtUsd(spec.usd_cents));
  const activeSpec = tier === "pro" ? proSpec : singleSpec;

  async function handleStartCheckout() {
    setErrorMsg("");
    setLoading(true);
    try {
      const res = await api.createCheckout({
        product_key: chosenProductKey,
        scope_key: chosenScopeKey,
        gateway,
        lang
      });
      const ord = res.order;
      if (ord.mode === "live" && ord.checkout_url) {
        window.location.href = ord.checkout_url;
        return;
      }
      setOrder(ord);
    } catch (err) {
      setErrorMsg(
        err.message ||
          (en ? "Could not create checkout order. Please retry." : "Không tạo được đơn thanh toán. Vui lòng thử lại.")
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmSandbox() {
    if (!order) return;
    setErrorMsg("");
    setConfirming(true);
    try {
      const res = await api.confirmSandboxOrder(order.order_id);
      onUnlocked(res, chosenScopeKey);
      onClose();
    } catch (err) {
      setErrorMsg(
        err.message || (en ? "Could not verify payment." : "Không xác nhận được thanh toán.")
      );
    } finally {
      setConfirming(false);
    }
  }

  function simulatePaymentError() {
    setErrorMsg(
      en
        ? "Card declined by bank (test simulation). No charge was made — tap Confirm again or switch to VietQR."
        : "Ngân hàng từ chối giao dịch (mô phỏng lỗi). Chưa trừ tiền — bấm thử lại hoặc đổi cổng thanh toán."
    );
  }

  const sheetNode = (
    <div
      className="sheet-bg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="paywall-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet">
        <div className="sheet-grab" />
        <div className="sheet-hd">
          <div className="row">
            <div className="lock-hook-ic accent">
              <LockIcon />
            </div>
            <div className="stack-xs">
              <h3 id="paywall-title" className="t-h3">
                {en ? "Unlock Full Access" : "Mở khoá nội dung đầy đủ"}
              </h3>
              <p className="t-xs">
                {en ? "One-time purchase · No hidden subscription" : "Trả 1 lần duy nhất · Không tự gia hạn ẩn"}
              </p>
            </div>
          </div>
          <button type="button" className="cbtn" onClick={onClose} aria-label={en ? "Close" : "Đóng"}>
            <CloseIcon />
          </button>
        </div>

        {!order ? (
          <>
            {!isProDefault ? (
              <div className="price-grid" role="radiogroup" aria-label={en ? "Choose plan" : "Chọn gói"}>
                <button
                  type="button"
                  className="p-opt"
                  role="radio"
                  aria-checked={tier === "single"}
                  onClick={() => setTier("single")}
                >
                  <span className="t-label">{en ? "Single Unlock" : "Mở lẻ mục này"}</span>
                  <strong className="num t-h2">{priceOf(singleSpec)}</strong>
                  <span className="t-xs">{en ? singleSpec.label_en : singleSpec.label_vi}</span>
                </button>

                <button
                  type="button"
                  className="p-opt"
                  role="radio"
                  aria-checked={tier === "pro"}
                  onClick={() => setTier("pro")}
                >
                  <div className="row-between">
                    <span className="t-label" style={{ color: "var(--accent)" }}>MIRRA Pro</span>
                    <span className="badge badge-green">{en ? "Best Value" : "Tiết kiệm"}</span>
                  </div>
                  <strong className="num t-h2">{priceOf(proSpec)}</strong>
                  <span className="t-xs">
                    {en ? "Unlimited runs + all 4 apps + all deep Q&A" : "Không giới hạn lượt + trọn 4 app & hỏi đáp"}
                  </span>
                </button>
              </div>
            ) : (
              <div className="card-accent">
                <div className="row-between">
                  <strong className="t-h3">{en ? proSpec.label_en : proSpec.label_vi}</strong>
                  <strong className="num t-score-md">{priceOf(proSpec)}</strong>
                </div>
                <ul className="clean-list">
                  <li>{en ? "Unlimited runs across Polarity, MindMirror, FirstGlance & MindAge" : "Đo không giới hạn cả 4 trải nghiệm trên MIRRA"}</li>
                  <li>{en ? "Unlocks 100% hidden shadow reports, Do/Don't & all follow-ups" : "Mở sẵn 100% phần ẩn, bảng Nên/Tránh & mọi câu hỏi mở rộng"}</li>
                  <li>{en ? "Includes 2-Person Match conflict radar & shared ritual" : "Bao gồm mở điểm va chạm Hợp Đôi & quy tắc hạ nhiệt"}</li>
                </ul>
              </div>
            )}

            <div className="stack-xs">
              <span className="t-label">{en ? "Payment Method" : "Chọn phương thức thanh toán"}</span>
              <div className="seg seg-full" role="tablist">
                <button
                  type="button"
                  className="seg-btn"
                  role="tab"
                  aria-selected={gateway === "payos"}
                  onClick={() => setGateway("payos")}
                >
                  VietQR · PayOS (VNĐ)
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  role="tab"
                  aria-selected={gateway === "stripe"}
                  onClick={() => setGateway("stripe")}
                >
                  Card / Apple Pay (USD)
                </button>
              </div>
              <div className="row-between">
                <span className="t-xs">
                  {gateway === "payos"
                    ? (capabilities.payos_live ? (en ? "PayOS Live Gateway" : "Cổng PayOS Live đã kết nối") : (en ? "PayOS Sandbox Mode" : "Chế độ PayOS Sandbox"))
                    : (capabilities.stripe_live ? (en ? "Stripe Live Checkout" : "Cổng Stripe Live đã kết nối") : (en ? "Stripe Sandbox Mode" : "Chế độ Stripe Sandbox"))}
                </span>
                <strong className="num t-sm">{priceOf(activeSpec)}</strong>
              </div>
            </div>

            {errorMsg && (
              <div className="error-box" role="alert">
                <AlertIcon />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="button"
              className="btn btn-lg btn-pri btn-full"
              onClick={handleStartCheckout}
              disabled={loading}
            >
              {loading
                ? (en ? "Creating secure order..." : "Đang tạo đơn thanh toán...")
                : (en ? `Continue · ${priceOf(activeSpec)}` : `Tiếp tục thanh toán · ${priceOf(activeSpec)}`)}
            </button>
          </>
        ) : (
          <div className="stack-md">
            <div className="card-soft text-center stack-sm">
              <div className="row-center">
                <span className="badge badge-blue">
                  <span className="dot" />
                  {order.gateway === "payos" ? "VietQR · Sandbox" : "Stripe Card · Sandbox"}
                </span>
              </div>
              <strong className="t-h3">{order.label}</strong>
              <strong className="num t-score-lg">
                {order.currency === "VND" ? fmtVnd(order.amount_int) : fmtUsd(order.amount_int)}
              </strong>

              {order.gateway === "payos" ? (
                <>
                  <SandboxQrSvg payload={order.qr_payload || order.order_id} />
                  <p className="t-xs">
                    {en
                      ? "Scan VietQR in live mode, or tap Confirm below to complete this sandbox order instantly."
                      : "Ở chế độ thật khách quét mã VietQR bằng app ngân hàng. Trong Sandbox, bấm nút bên dưới để hoàn tất đơn ngay."}
                  </p>
                </>
              ) : (
                <p className="t-sm">
                  {en
                    ? `Order ${order.order_id} ready. Confirm below to simulate Stripe fulfillment and unlock server-side content.`
                    : `Đơn ${order.order_id} đã tạo. Bấm xác nhận bên dưới để mô phỏng Stripe mở khoá trực tiếp từ server.`}
                </p>
              )}
            </div>

            {errorMsg && (
              <div className="error-box" role="alert">
                <AlertIcon />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="button"
              className="btn btn-lg btn-pri btn-full"
              onClick={handleConfirmSandbox}
              disabled={confirming}
            >
              <CheckIcon />
              {confirming
                ? (en ? "Verifying entitlement..." : "Đang mở khoá từ server...")
                : (en ? "Confirm Payment & Unlock Now" : "Xác nhận thanh toán & Mở khoá ngay")}
            </button>

            <div className="row-between">
              <button
                type="button"
                className="btn btn-sm btn-neu"
                onClick={() => {
                  setOrder(null);
                  setErrorMsg("");
                }}
              >
                {en ? "Change Method" : "Đổi cổng thanh toán"}
              </button>
              <button type="button" className="btn btn-sm btn-danger" onClick={simulatePaymentError}>
                {en ? "Test Failed Payment" : "Thử lỗi giao dịch"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(sheetNode, document.body);
}
