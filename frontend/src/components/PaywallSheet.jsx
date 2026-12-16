import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "../lib/api";
import { GlassActionButton, GlassButton, GlassTabs } from "@/components/liquid-glass";
import { AlertIcon, CloseIcon, LockIcon } from "./Icons";
import { SandboxQrSvg } from "./Visuals";
import { LiquidPillBackdrop } from "./LiquidBackdrop";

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
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (open) {
      setTier(productKey === "pro_unlimited" ? "pro" : "single");
      setGateway(lang === "en" ? "stripe" : "payos");
      setOrder(null);
      setErrorMsg("");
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
  const singleSpec = pricing[productKey] || { vnd: 49000, usd_cents: 199, label_vi: "Mở khoá bài này", label_en: "Unlock This Report" };
  const proSpec = pricing.pro_unlimited || { vnd: 119000, usd_cents: 499, label_vi: "MIRRA Pro · Không giới hạn", label_en: "MIRRA Pro · Unlimited All" };

  const priceOf = (spec) => (gateway === "payos" ? fmtVnd(spec.vnd) : fmtUsd(spec.usd_cents));
  const activeSpec = tier === "pro" ? proSpec : singleSpec;

  async function handleStartCheckout() {
    setErrorMsg("");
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
  }

  async function handleConfirmSandbox() {
    if (!order) return;
    setErrorMsg("");
    const res = await api.confirmSandboxOrder(order.order_id);
    await new Promise((r) => setTimeout(r, 420));
    onUnlocked(res, chosenScopeKey);
    onClose();
  }

  function simulatePaymentError() {
    setErrorMsg(
      en
        ? "Card declined (test simulation). No charge was made — tap Confirm again or switch gateway."
        : "Ngân hàng từ chối giao dịch (mô phỏng lỗi). Chưa trừ tiền — bấm xác nhận lại hoặc đổi cổng."
    );
  }

  const sheetNode = (
    <div
      className="sheet-bg"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet">
        <div className="sheet-grab" />
        <div className="sheet-hd">
          <div className="flex items-center gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#0088FF] text-white [&_svg]:size-5">
              <LockIcon />
            </div>
            <div>
              <h3 className="text-[18px] leading-tight font-bold tracking-tight">
                {en ? "Break the Seal" : "Phá niêm phong hồ sơ"}
              </h3>
              <p className="text-xs text-[var(--i-label2)]">
                {en ? "One-time unlock · Zero recurring subscription" : "Trả 1 lần duy nhất · Không tự gia hạn ẩn"}
              </p>
            </div>
          </div>
          <GlassButton size="md" className="w-10 !px-0" aria-label={en ? "Close" : "Đóng"} onClick={onClose} icon={<CloseIcon />} />
        </div>

        {!order ? (
          <>
            {!isProDefault ? (
              <div className="price-grid">
                <button
                  type="button"
                  className="p-opt"
                  role="radio"
                  aria-checked={tier === "single"}
                  onClick={() => setTier("single")}
                >
                  <span className="text-xs font-semibold text-[var(--i-label2)]">
                    {en ? "Single Unlock" : "Mở lẻ mục này"}
                  </span>
                  <strong className="num text-[22px] font-bold">{priceOf(singleSpec)}</strong>
                  <span className="text-xs leading-snug text-[var(--i-label2)]">
                    {en ? singleSpec.label_en : singleSpec.label_vi}
                  </span>
                </button>

                <button
                  type="button"
                  className="p-opt"
                  role="radio"
                  aria-checked={tier === "pro"}
                  onClick={() => setTier("pro")}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold text-[#0088FF]">MIRRA PRO</span>
                    <span className="badge badge-green !text-[11px]">{en ? "Best Value" : "Tiết kiệm"}</span>
                  </div>
                  <strong className="num text-[22px] font-bold">{priceOf(proSpec)}</strong>
                  <span className="text-xs leading-snug text-[var(--i-label2)]">
                    {en ? "Unlimited runs + all 4 apps + all Q&A" : "Không giới hạn lượt + mở trọn 4 app"}
                  </span>
                </button>
              </div>
            ) : (
              <div className="plain-sub border-[#0088FF]/40">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[15px]">{en ? proSpec.label_en : proSpec.label_vi}</strong>
                  <strong className="num text-[22px] font-bold text-[#0088FF]">{priceOf(proSpec)}</strong>
                </div>
                <ul className="grid gap-1 pl-4 text-xs text-[var(--i-label2)] list-disc">
                  <li>{en ? "Unlimited runs across all 4 MIRRA experiences" : "Đo không giới hạn cả 4 trải nghiệm trên MIRRA"}</li>
                  <li>{en ? "100% hidden blindspots, Do/Don't & all follow-up answers" : "Mở sẵn 100% báo cáo 50% ẩn, bảng Nên/Tránh & hỏi đáp"}</li>
                  <li>{en ? "Includes 2-Person Match conflict radar forever" : "Bao gồm mở điểm va chạm Hợp Đôi trọn đời"}</li>
                </ul>
              </div>
            )}

            <div className="grid gap-2">
              <span className="text-xs font-semibold text-[var(--i-label2)]">
                {en ? "Payment Gateway" : "Phương thức thanh toán"}
              </span>
              <GlassTabs
                aria-label="Payment method"
                size="md"
                value={gateway}
                onValueChange={setGateway}
                options={[
                  { value: "payos", label: "VietQR · VNĐ" },
                  { value: "stripe", label: "Card / Apple Pay" }
                ]}
              />
              <div className="flex items-center justify-between text-xs text-[var(--i-label2)] pt-1">
                <span>
                  {gateway === "payos"
                    ? (capabilities.payos_live ? "PayOS Live" : (en ? "PayOS Sandbox Mode" : "Chế độ PayOS Sandbox"))
                    : (capabilities.stripe_live ? "Stripe Live" : (en ? "Stripe Sandbox Mode" : "Chế độ Stripe Sandbox"))}
                </span>
                <strong className="num text-[var(--i-label)]">{priceOf(activeSpec)}</strong>
              </div>
            </div>

            {errorMsg && (
              <div className="error-box">
                <AlertIcon />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex justify-center pt-1">
              <GlassActionButton
                size="lg"
                material="tinted"
                className="w-full justify-center bg-[#0088FF] text-white"
                pendingLabel={en ? "Creating order..." : "Đang tạo đơn..."}
                successLabel={en ? "Order ready" : "Đã tạo đơn"}
                resetAfter={1200}
                onAction={handleStartCheckout}
                onActionError={(e) => setErrorMsg(e?.message || "Checkout failed")}
              >
                {en ? `Continue · ${priceOf(activeSpec)}` : `Tiếp tục thanh toán · ${priceOf(activeSpec)}`}
              </GlassActionButton>
            </div>
          </>
        ) : (
          <div className="grid gap-4">
            <div className="lg-well">
              <div className="lg-well-stage !min-h-[220px] !p-4">
                <LiquidPillBackdrop variant="polarity" compact />
                <div className="relative z-10 w-full max-w-[300px] rounded-[24px] bg-white/90 dark:bg-[#141c2f]/90 backdrop-blur-md p-4 text-center shadow-lg border border-black/10 dark:border-white/15 grid gap-2 justify-items-center">
                  <span className="badge badge-blue">
                    <span className="dot" />
                    {order.gateway === "payos" ? "VietQR · Sandbox" : "Stripe · Sandbox"}
                  </span>
                  <strong className="text-sm">{order.label}</strong>
                  <strong className="num text-[26px] font-bold text-[#0088FF]">
                    {order.currency === "VND" ? fmtVnd(order.amount_int) : fmtUsd(order.amount_int)}
                  </strong>
                  {order.gateway === "payos" ? (
                    <SandboxQrSvg payload={order.qr_payload || order.order_id} />
                  ) : (
                    <p className="text-xs text-[var(--i-label2)]">
                      {en
                        ? `Order ${order.order_id} ready. Confirm below to unlock server-side content.`
                        : `Đơn ${order.order_id} đã sẵn sàng. Bấm xác nhận bên dưới để mở khóa ngay.`}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {errorMsg && (
              <div className="error-box">
                <AlertIcon />
                <span>{errorMsg}</span>
              </div>
            )}

            <GlassActionButton
              size="lg"
              material="tinted"
              className="w-full justify-center bg-[#0088FF] text-white"
              pendingLabel={en ? "Unlocking..." : "Đang mở khoá..."}
              successLabel={en ? "Unlocked!" : "Đã mở khoá!"}
              onAction={handleConfirmSandbox}
              onActionError={(e) => setErrorMsg(e?.message || "Payment error")}
            >
              {en ? "Confirm Payment & Unlock Now" : "Xác nhận thanh toán & Mở khoá ngay"}
            </GlassActionButton>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <GlassButton size="sm" onClick={() => { setOrder(null); setErrorMsg(""); }}>
                {en ? "Change Method" : "Đổi cổng"}
              </GlassButton>
              <GlassButton size="sm" material="tinted" className="bg-[#FF383C]/12 text-[#FF383C]" onClick={simulatePaymentError}>
                {en ? "Test Error" : "Thử lỗi giao dịch"}
              </GlassButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(sheetNode, document.body);
}
