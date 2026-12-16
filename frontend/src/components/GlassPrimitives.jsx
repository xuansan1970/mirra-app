import React from "react";
import { flushSync } from "react-dom";
import {
  GlassActionButton as OfficialGlassActionButton,
  GlassBadge as OfficialGlassBadge,
  GlassButton as OfficialGlassButton,
  GlassButtonGroup as OfficialGlassButtonGroup,
  GlassButtonGroupItem as OfficialGlassButtonGroupItem,
  GlassButtonGroupSeparator as OfficialGlassButtonGroupSeparator,
  GlassCard as OfficialGlassCard,
  GlassCounter as OfficialGlassCounter,
  GlassSlideToConfirm as OfficialGlassSlideToConfirm,
  GlassStyles,
  GlassSwap as OfficialGlassSwap,
  GlassTabs as OfficialGlassTabs
} from "./liquid-glass";
import { RangeSlider as OfficialRangeSlider } from "./liquid-glass/controls/RangeSlider";
import { Switch as OfficialSwitch } from "./liquid-glass/controls/Switch";
import { triggerOpticalSweep } from "../lib/liquidGlass";

export { GlassStyles };
export { OfficialGlassCard as GlassCard };
export { OfficialGlassBadge as GlassBadge };
export { OfficialGlassCounter as GlassCounter };
export { OfficialGlassSlideToConfirm as GlassSlideToConfirm };
export { OfficialGlassSwap as GlassSwap };
export { OfficialGlassButtonGroup as GlassButtonGroup };
export { OfficialGlassButtonGroupItem as GlassButtonGroupItem };
export { OfficialGlassButtonGroupSeparator as GlassButtonGroupSeparator };
/**
 * Triggers the crisp non-blocking CSS optical sweep and updates dark mode synchronously
 * so controls never lock out or ghost during Light <-> Dark theme changes.
 */
export function runThemeSweep(_anchorEl, nextDark, applyState) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", nextDark);
  }
  try {
    localStorage.setItem("mirra_dark", nextDark ? "1" : "0");
  } catch {
    // ignore storage quota
  }
  triggerOpticalSweep(nextDark);
  flushSync(() => {
    applyState(nextDark);
  });
}

function deriveAriaLabel(children, explicitLabel) {
  if (explicitLabel) return explicitLabel;
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    const joined = children.filter((c) => typeof c === "string" || typeof c === "number").join("").trim();
    if (joined) return joined;
  }
  return undefined;
}

/** Accessible wrapper around official WebGL2 GlassButton (auto-supplies aria-label over GlassSwap aria-hidden spans) */
export function GlassButton({ children, ...rest }) {
  const ariaLabel = deriveAriaLabel(children, rest["aria-label"]);
  return (
    <OfficialGlassButton {...rest} aria-label={ariaLabel}>
      {children}
    </OfficialGlassButton>
  );
}

/** Official WebGL2 GlassActionButton (primary tinted pill + separated gooey liquid droplet) */
export function GlassActionButton({
  children,
  onClick,
  onAction,
  disabled = false,
  icon,
  className = "",
  tone = "cobalt",
  size = "lg",
  material = "tinted",
  pendingLabel,
  successLabel,
  resetAfter = 320,
  "aria-label": ariaLabelProp
}) {
  const toneBg = {
    cobalt: "bg-[#3291ff] text-white",
    emerald: "bg-[#16a34a] text-white",
    amber: "bg-[#ff9500] text-white",
    navy: "bg-[#1b5bcc] text-white"
  }[tone] || "bg-[#3291ff] text-white";

  const ariaLabel = deriveAriaLabel(children, ariaLabelProp);

  return (
    <OfficialGlassActionButton
      material={material}
      size={size}
      disabled={disabled}
      icon={icon}
      aria-label={ariaLabel}
      pendingLabel={pendingLabel}
      successLabel={successLabel}
      resetAfter={resetAfter}
      className={`${toneBg} ${className}`}
      onAction={() => (onAction ? onAction() : onClick?.())}
    >
      {children}
    </OfficialGlassActionButton>
  );
}

/** Official WebGL2 GlassTabs (travelling magnifying lens segmented control) */
export function GlassTabs({
  options = [],
  value,
  onChange,
  fullWidth = false,
  size = "md",
  ariaLabel = "Tabs",
  className = ""
}) {
  const mapped = options.map((opt) => ({
    value: opt.value,
    label:
      opt.badge !== undefined && opt.badge !== null ? (
        <span className="inline-flex items-center">
          <span>{opt.label}</span>
          <span className="nav-count num">{opt.badge}</span>
        </span>
      ) : (
        opt.label
      )
  }));
  return (
    <OfficialGlassTabs
      aria-label={ariaLabel}
      value={value}
      onValueChange={onChange}
      size={size}
      options={mapped}
      className={`${fullWidth ? "w-full [&>button]:flex-1" : ""} ${className}`}
    />
  );
}

/** Official WebGL2 RangeSlider (expanding clear refractive lens thumb + rolling drum counter) */
export function GlassSlider({
  label,
  min = 0,
  max = 100,
  value = 0,
  onChange,
  dark = false,
  color = "#3291ff"
}) {
  return (
    <div className="lg-control-slider">
      <OfficialRangeSlider
        label={label}
        min={min}
        max={max}
        value={value}
        onChange={onChange}
        size="md"
        color={color}
        theme={dark ? "dark" : "light"}
        showValue
      />
    </div>
  );
}

/** Official WebGL2 Switch (vivid #34c759 track + magnifying glass circular knob) */
export function GlassSwitch({ checked, onChange, ariaLabel, dark = false }) {
  return (
    <div className="lg-control-switch" aria-label={ariaLabel}>
      <OfficialSwitch
        checked={checked}
        onChange={() => onChange?.()}
        label=""
        size="md"
        color="#34c759"
        theme={dark ? "dark" : "light"}
      />
    </div>
  );
}
