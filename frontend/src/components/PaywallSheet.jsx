import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "../lib/api";
import { AlertIcon, CloseIcon, LockIcon } from "./Icons";
import { GlassButton, GlassTabs } from "./GlassPrimitives";
import { SandboxQrSvg } from "./Visuals";

export function fmtVnd(val) {
  return `${Math.round(Number(val || 0)).toLocaleString("vi-VN")} ₫`;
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
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (open) {
      setTier(productKey === "pro_unlimited" ? "pro" : "single");
      setGateway(lang === "en" ? "stripe" : "payos");
      setOrder(null);
      setErrorMsg("");
      setBusy(false);
    }
  }, [open, productKey, scopeKey, lang]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const chosenProductKey = tier === "pro" ? "pro_unlimited" : productKey;
  const chosenScopeKey = tier === "pro" ? "pro_unlimited" : scopeKey;
  const singleSpec = pricing[productKey] || {
    vnd: 49000,
    usd_cents: 199,
    label_vi: "Mở khoá bài phân tích này",
    label_en: "Unlock This Report"
  };
  const proSpec = pricing.pro_unlimited || {
    vnd: 119000,
    usd_cents: 499,
    label_vi: "MIRRA Pro không giới hạn",
    label_en: "MIRRA Pro Unlimited"
  };

  const priceOf = (spec) => (gateway === "payos" ? fmtVnd(spec.vnd) : fmtUsd(spec.usd_cents));
  const activeSpec = tier === "pro" ? proSpec : singleSpec;

  async function handleStartCheckout() {
    setBusy(true);
    setErrorMsg("");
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
    } catch (e) {
      setErrorMsg(e.message || (en ? "Could not start checkout." : "Không thể khởi tạo đơn thanh toán."));
    } finally {
      setBusy(false);
    }
  }

  async function handleConfirmSandbox() {
    if (!order) return;
    setBusy(true);
    setErrorMsg("");
    try {
      const res = await api.confirmSandboxOrder(order.order_id);
      onUnlocked(res, chosenScopeKey);
      onClose();
    } catch (e) {
      setErrorMsg(e.message || (en ? "Confirmation failed." : "Xác nhận thanh toán thất bại."));
    } finally {
      setBusy(false);
    }
  }

  function simulatePaymentError() {
    setErrorMsg(
      en
        ? "Card declined (test simulation). No charge was made — retry or switch payment method."
        : "Ngân hàng từ chối giao dịch (mô phỏng kiểm thử). Chưa trừ tiền — hãy thử lại hoặc đổi phương thức."
    );
  }

  return createPortal(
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
        <div className="sheet-scroll">
          <div className="sheet-grab" />

        <div className="sheet-hd">
          <div className="row">
            <div className="ic-box ic-box-solid">
              <LockIcon />
            </div>
            <div className="stack-xs">
              <h3 id="paywall-title" className="t-h2">
                {en ? "Unlock Full MIRRA Report" : "Mở khoá hồ sơ MIRRA"}
              </h3>
              <p className="t-xs">
                {en ? "One-time purchase · No auto-renewing subscription" : "Thanh toán 1 lần · Không tự động gia hạn"}
              </p>
            </div>
          </div>
          <button type="button" className="cbtn" aria-label={en ? "Close" : "Đóng"} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        {!order ? (
          <div className="stack-md">
            {!isProDefault ? (
              <div className="price-grid" role="radiogroup" aria-label={en ? "Unlock option" : "Chọn gói mở khoá"}>
                <button
                  type="button"
                  className="p-opt"
                  role="radio"
                  aria-checked={tier === "single"}
                  onClick={() => setTier("single")}
                >
                  <span className="t-xs ink-strong">{en ? "Single Unlock" : "Mở lẻ mục này"}</span>
                  <strong className="t-score-md num">{priceOf(singleSpec)}</strong>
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
                    <span className="t-xs ink-accent">MIRRA PRO</span>
                    <span className="badge badge-green">{en ? "Best value" : "Tiết kiệm"}</span>
                  </div>
                  <strong className="t-score-md num">{priceOf(proSpec)}</strong>
                  <span className="t-xs">
                    {en ? "Unlimited runs + all 4 apps + AI Coach + Match" : "Đo không giới hạn + 4 app + Cố vấn + Hợp đôi"}
                  </span>
                </button>
              </div>
            ) : (
              <div className="card-accent">
                <div className="row-between">
                  <strong className="t-h3">{en ? proSpec.label_en : proSpec.label_vi}</strong>
                  <strong className="t-score-md num ink-accent">{priceOf(proSpec)}</strong>
                </div>
                <ul className="clean-list">
                  <li>{en ? "Unlimited assessments across all 4 MIRRA lenses" : "Đo không giới hạn cả 4 trải nghiệm trên MIRRA"}</li>
                  <li>{en ? "100% hidden blindspots, Do / Don't & unlimited Coach Q&A" : "Mở sẵn 100% phân tích ẩn, bảng Nên/Tránh & hỏi đáp cố vấn"}</li>
                  <li>{en ? "Includes 2-Person Match Conflict Radar permanently" : "Bao gồm điểm va chạm Hợp Đôi trọn đời"}</li>
                </ul>
              </div>
            )}

            <div className="stack-xs">
              <span className="t-label">{en ? "Payment Gateway" : "Phương thức thanh toán"}</span>
              <GlassTabs
                value={gateway}
                onChange={setGateway}
                fullWidth
                size="sm"
                ariaLabel={en ? "Payment method" : "Phương thức thanh toán"}
                options={[
                  { value: "payos", label: "VietQR PayOS" },
                  { value: "stripe", label: "Card · Apple Pay" }
                ]}
              />
              <div className="row-between">
                <span className="t-xs">
                  {gateway === "payos"
                    ? capabilities.payos_live
                      ? "PayOS Live"
                      : en
                        ? "PayOS Sandbox Mode"
                        : "Chế độ PayOS Sandbox"
                    : capabilities.stripe_live
                      ? "Stripe Live"
                      : en
                        ? "Stripe Sandbox Mode"
                        : "Chế độ Stripe Sandbox"}
                </span>
                <strong className="t-sm num ink-strong">{priceOf(activeSpec)}</strong>
              </div>
            </div>

            {errorMsg && (
              <div className="error-box" role="alert">
                <AlertIcon />
                <span>{errorMsg}</span>
              </div>
            )}

            <GlassButton
              material="tinted"
              size="lg"
              pull={false}
              disabled={busy}
              className="w-full justify-center bg-[#3291ff] text-white"
              onClick={handleStartCheckout}
            >
              {busy
                ? en
                  ? "Creating order..."
                  : "Đang tạo đơn..."
                : en
                  ? `Continue · ${priceOf(activeSpec)}`
                  : `Tiếp tục · ${priceOf(activeSpec)}`}
            </GlassButton>
          </div>
        ) : (
          <div className="stack-md">
            <div className="lg-stage-well text-center">
              <div className="row-center">
                <span className="badge badge-blue">
                  <span className="dot" />
                  {order.gateway === "payos" ? "VietQR · Sandbox" : "Stripe · Sandbox"}
                </span>
              </div>
              <div className="stack-xs">
                <strong className="t-h3">{order.label}</strong>
                <strong className="t-score-lg num ink-accent">
                  {order.currency === "VND" ? fmtVnd(order.amount_int) : fmtUsd(order.amount_int)}
                </strong>
              </div>

              {order.gateway === "payos" ? (
                <SandboxQrSvg payload={order.qr_payload || order.order_id} />
              ) : (
                <p className="t-sm">
                  {en
                    ? `Order ${order.order_id} is ready. Confirm below to unlock server-side content immediately.`
                    : `Đơn ${order.order_id} đã sẵn sàng. Bấm xác nhận bên dưới để mở khoá ngay dữ liệu từ máy chủ.`}
                </p>
              )}
            </div>

            {errorMsg && (
              <div className="error-box" role="alert">
                <AlertIcon />
                <span>{errorMsg}</span>
              </div>
            )}

            <GlassButton
              material="tinted"
              size="lg"
              pull={false}
              disabled={busy}
              className="w-full justify-center bg-[#3291ff] text-white"
              onClick={handleConfirmSandbox}
            >
              {busy
                ? en
                  ? "Unlocking..."
                  : "Đang mở khoá..."
                : en
                  ? "Confirm Payment & Unlock Now"
                  : "Xác nhận & Mở khoá ngay"}
            </GlassButton>

            <div className="row-between">
              <GlassButton
                size="sm"
                onClick={() => {
                  setOrder(null);
                  setErrorMsg("");
                }}
              >
                {en ? "Change Method" : "Đổi phương thức"}
              </GlassButton>
              <GlassButton
                size="sm"
                onClick={simulatePaymentError}
              >
                {en ? "Simulate Error" : "Thử lỗi giao dịch"}
              </GlassButton>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>,
    document.body
  );
}
