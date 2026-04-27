'use client';

/**
 * <Stamp> — Signature Achievement Badge
 *
 * Chapter's hand-crafted tilted badge. Renders as a rotated outlined label
 * with Bricolage Grotesque 800 uppercase lettering.
 *
 * BRAND GUARDRAILS (brand-spec §10):
 *   - MAX 1–2 stamps per screen. More = AI slop.
 *   - FORBIDDEN in Admin screens — use <Pill> instead.
 *   - rotation is hard-clamped to [-6, +6] deg.
 *   - No drop shadow (flat). No gradient. No arbitrary colors.
 *
 * @example
 * <Stamp>2 / 3</Stamp>
 * <Stamp rotation={-3} variant="terracotta">PASS</Stamp>
 * <Stamp variant="butter" animateOnMount>NEW</Stamp>
 */

import React, { useEffect, useRef } from "react";

export interface StampProps {
  /** Short text content: "PASS", "2 / 3", "BESTSELLER" etc. */
  readonly children: React.ReactNode;
  /**
   * Rotation in degrees.
   * Default 4. Hard-clamped to [-6, +6] per brand-spec §10.
   */
  readonly rotation?: number;
  /** Visual style variant. Default 'terracotta'. */
  readonly variant?: "terracotta" | "butter" | "muted";
  /**
   * When true, plays a scale+rotate entrance animation on mount.
   * Uses --ease-bounce + --dur-medium from tokens.
   */
  readonly animateOnMount?: boolean;
}

/** Clamp helper — enforces brand-spec rotation range */
function clampRotation(deg: number): number {
  return Math.max(-6, Math.min(6, deg));
}

const variantStyles: Record<
  NonNullable<StampProps["variant"]>,
  React.CSSProperties
> = {
  terracotta: {
    border: "2px solid var(--terra)",
    color: "var(--terra)",
  },
  butter: {
    border: "2px solid var(--butter)",
    color: "var(--ink)",
  },
  muted: {
    border: "2px solid var(--muted)",
    color: "var(--muted)",
  },
};

export default function Stamp({
  children,
  rotation = 4,
  variant = "terracotta",
  animateOnMount = false,
}: StampProps) {
  const clampedRot = clampRotation(rotation);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!animateOnMount || !ref.current) return;

    const el = ref.current;
    const finalTransform = `rotate(${clampedRot}deg) scale(1)`;

    // Start from collapsed+upright
    el.style.transform = `rotate(0deg) scale(0.8)`;
    el.style.transition = "none";

    // Force reflow so the browser registers the start state
    void el.offsetWidth;

    // Animate to final state
    el.style.transition = `transform var(--dur-medium) var(--ease-bounce)`;
    el.style.transform = finalTransform;

    return () => {
      el.style.transition = "";
      el.style.transform = "";
    };
  }, [animateOnMount, clampedRot]);

  const baseStyle: React.CSSProperties = {
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: "var(--radius-chip)",
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: "var(--text-label)",
    letterSpacing: "var(--ls-label)",
    textTransform: "uppercase",
    lineHeight: 1.1,
    background: "transparent",
    transform: animateOnMount ? undefined : `rotate(${clampedRot}deg)`,
    ...variantStyles[variant],
  };

  return (
    <span ref={ref} style={baseStyle} aria-label={typeof children === "string" ? children : undefined}>
      {children}
    </span>
  );
}
