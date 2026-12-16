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
import { sweepFrom, sweepPage } from "./liquid-glass/glass-sweep";
import { RangeSlider as OfficialRangeSlider } from "./liquid-glass/controls/RangeSlider";
import { Switch as OfficialSwitch } from "./liquid-glass/controls/Switch";
import { triggerOpticalSweep } from "../lib/liquidGlass";

export { GlassStyles };
export { OfficialGlassButton as GlassButton };
export { OfficialGlassCard as GlassCard };
export { OfficialGlassBadge as GlassBadge };
export { OfficialGlassCounter as GlassCounter };
export { OfficialGlassSlideToConfirm as GlassSlideToConfirm };
export { OfficialGlassSwap as GlassSwap };
export { OfficialGlassButtonGroup as GlassButtonGroup };
export { OfficialGlassButtonGroupItem as GlassButtonGroupItem };
export { OfficialGlassButtonGroupSeparator as GlassButtonGroupSeparator };

/**
 * Triggers the real official WebGL2 Distortion Wave (`sweepPage`) when toggling Light/Dark theme,
 * falling back cleanly to the CSS optical sweep if View Transitions or WebGL2 are unavailable.
 */
export function runThemeSweep(anchorEl, nextDark, applyState) {
  const change = () => {
    flushSync(() => {
      applyState(nextDark);
    });
  };
  try {
    const origin = anchorEl ? sweepFrom(anchorEl) : {};
    const played = sweepPage({
      ...origin,
      work: () => {},
      change,
      colors: ["#18c8ff", "#3291ff", "#1b5bcc", "#38bdf8"]
    });
    if (!played) {
      triggerOpticalSweep(nextDark);
      applyState(nextDark);
    }
  } catch {
    triggerOpticalSweep(nextDark);
    applyState(nextDark);
  }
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
  pendingLabel,
  successLabel,
  resetAfter = 320
}) {
  const toneBg = {
    cobalt: "bg-[#3291ff] text-white",
    emerald: "bg-[#16a34a] text-white",
    amber: "bg-[#ff9500] text-white",
    navy: "bg-[#1b5bcc] text-white"
  }[tone] || "bg-[#3291ff] text-white";

  return (
    <OfficialGlassActionButton
      material="tinted"
      size="lg"
      disabled={disabled}
      icon={icon}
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
    <div className="lg-control-switch">
      <OfficialSwitch
        checked={checked}
        onChange={() => onChange?.()}
        label=""
        size="md"
        color="#34c759"
        theme={dark ? "dark" : "light"}
        aria-label={ariaLabel}
      />
    </div>
  );
}
