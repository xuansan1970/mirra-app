import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronRightIcon } from "./Icons";

/** Architectural framed panel with 4 corner 7×7px .rivet nodes (liquidglass.onemorethink.dev) */
export function RailFrame({ children, className = "", as: Tag = "section", ...rest }) {
  return (
    <Tag className={`rail-frame ${className}`} {...rest}>
      <span className="rivet rivet-tl" aria-hidden="true" />
      <span className="rivet rivet-tr" aria-hidden="true" />
      <span className="rivet rivet-bl" aria-hidden="true" />
      <span className="rivet rivet-br" aria-hidden="true" />
      {children}
    </Tag>
  );
}

/**
 * GlassActionButton: Primary tinted Liquid Glass pill + separated circular gooey droplet.
 * Hover/press melts the droplet toward the main pill with spring feedback.
 * Limit to 1 per screen per Liquid Glass UI layout rule.
 */
export function GlassActionButton({ children, onClick, disabled = false, icon, className = "" }) {
  return (
    <button
      type="button"
      className={`lg-action-wrap ${className}`}
      onClick={onClick}
      disabled={disabled}
      data-glass="tinted"
      data-glass-pull="1"
    >
      <span className="lg-action-pill">
        <span className="lg-label-swap">{children}</span>
      </span>
      <span className="lg-action-drop" aria-hidden="true">
        {icon || <ChevronRightIcon />}
      </span>
    </button>
  );
}

/**
 * GlassTabs: Segmented control whose active pill transforms into a clear refractive
 * magnifying lens as it slides between options.
 */
export function GlassTabs({
  options = [],
  value,
  onChange,
  fullWidth = false,
  size = "md",
  ariaLabel = "Tabs",
  className = ""
}) {
  const wrapRef = useRef(null);
  const btnRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const [sliding, setSliding] = useState(false);
  const slideTimer = useRef(null);

  const measure = () => {
    const wrap = wrapRef.current;
    const btn = btnRefs.current[value];
    if (!wrap || !btn) return;
    setIndicator({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: true
    });
  };

  useLayoutEffect(() => {
    measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, options.length]);

  useEffect(() => {
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(slideTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  function handleSelect(val) {
    if (val === value) return;
    setSliding(true);
    clearTimeout(slideTimer.current);
    slideTimer.current = setTimeout(() => setSliding(false), 320);
    onChange?.(val);
  }

  return (
    <div
      ref={wrapRef}
      className={`lg-tabs lg-tabs-${size} ${fullWidth ? "lg-tabs-full" : ""} ${className}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {indicator.ready && (
        <span
          className={`lg-tabs-lens ${sliding ? "is-sliding" : ""}`}
          style={{
            transform: `translate3d(${indicator.left}px, 0, 0)`,
            width: `${indicator.width}px`
          }}
          aria-hidden="true"
        />
      )}
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[opt.value] = el;
            }}
            type="button"
            className="lg-tab-btn"
            role="tab"
            aria-selected={active}
            onClick={() => handleSelect(opt.value)}
          >
            <span>{opt.label}</span>
            {opt.badge !== undefined && opt.badge !== null && (
              <span className="nav-count num">{opt.badge}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Shared single clear-glass capsule for related secondary actions with 1px hairline dividers */
export function GlassButtonGroup({ children, className = "" }) {
  return (
    <div className={`lg-btn-group ${className}`} data-glass="clear">
      {children}
    </div>
  );
}

/**
 * GlassSlider: Glossy #3291ff filled range track with frosted pill thumb that expands
 * into a wide refractive clear glass lens when pressed/dragged.
 */
export function GlassSlider({
  id,
  label,
  valueDisplay,
  min = 0,
  max = 100,
  value = 0,
  onChange
}) {
  const [active, setActive] = useState(false);
  const pct = max > min ? Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100)) : 0;

  return (
    <div className="sl-row">
      <div className="sl-hd">
        <label htmlFor={id}>{label}</label>
        <strong className="lg-counter num">{valueDisplay ?? value}</strong>
      </div>
      <div className={`lg-slider ${active ? "is-active" : ""}`}>
        <div className="lg-slider-track">
          <div className="lg-slider-fill" style={{ width: `${pct}%` }} />
        </div>
        <div
          className="lg-slider-thumb"
          style={{ left: `${pct}%` }}
          aria-hidden="true"
        />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          value={value}
          className="lg-slider-input"
          onPointerDown={() => setActive(true)}
          onPointerUp={() => setActive(false)}
          onPointerCancel={() => setActive(false)}
          onBlur={() => setActive(false)}
          onChange={(e) => onChange?.(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

/** GlassSwitch: #34c759 track with white knob that swells into a clear glass lens while pressed */
export function GlassSwitch({ checked, onChange, ariaLabel }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      className={`lg-switch ${pressed ? "is-pressed" : ""}`}
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onClick={onChange}
    >
      <span className="lg-switch-knob" aria-hidden="true" />
    </button>
  );
}
