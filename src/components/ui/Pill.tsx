/**
 * <Pill> / <Badge> — Status Indicator / Filter Chip / Inline Tag
 *
 * Flat pill-shaped label for status communication.
 * Color supplements meaning — text label is always required (a11y).
 *
 * BRAND GUARDRAILS (brand-spec §9, §11):
 *   - No drop shadow (flat). No gradient. No arbitrary hex.
 *   - border-radius: var(--radius-pill) only — never chip/card radius.
 *   - Admin: use Pill instead of Stamp.
 *   - Color is secondary signal — text label is primary (WCAG).
 *
 * @example
 * <Pill variant="terra">Pro 연간</Pill>
 * <Pill variant="muted" size="sm">휴면</Pill>
 * <Pill variant="terra-soft">BESTSELLER · 1위</Pill>
 * <Badge variant="butter">예약 발행</Badge>   // Badge is an alias
 */

import React from "react";

export interface PillProps {
  /** Text label (always required for a11y — color alone never conveys meaning). */
  readonly children: React.ReactNode;
  /**
   * Visual variant.
   * - terra:      Active filter · "Pro 연간" · primary count
   * - butter:     Neutral warning · "예약 발행" · secondary
   * - muted:      Inactive · "Free" · "휴면" · "탈퇴"
   * - terra-soft: Subtle emphasis · "BESTSELLER · 1위"
   */
  readonly variant?: "terra" | "butter" | "muted" | "terra-soft";
  /**
   * Size variant.
   * - sm: padding 4px 8px, font-size 11px (--text-data)
   * - md: padding 6px 10px, font-size var(--text-caption) 12px  [default]
   */
  readonly size?: "sm" | "md";
  /** Additional class names for layout overrides (no color/shape overrides). */
  readonly className?: string;
}

const variantStyles: Record<
  NonNullable<PillProps["variant"]>,
  React.CSSProperties
> = {
  terra: {
    background: "var(--terra)",
    color: "var(--bg)",
  },
  butter: {
    background: "var(--butter)",
    color: "var(--ink)",
  },
  muted: {
    background: "var(--bg-sunken)",
    color: "var(--muted)",
  },
  "terra-soft": {
    background: "var(--terra-bg)",
    color: "var(--terra)",
  },
};

const sizeStyles: Record<NonNullable<PillProps["size"]>, React.CSSProperties> =
  {
    sm: {
      padding: "4px 8px",
      fontSize: "var(--text-data)", // 11px
    },
    md: {
      padding: "6px 10px",
      fontSize: "var(--text-caption)", // 12px
    },
  };

export default function Pill({
  children,
  variant = "terra",
  size = "md",
  className,
}: PillProps) {
  const style: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-body)",
    fontWeight: 500,
    lineHeight: 1,
    whiteSpace: "nowrap",
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <span style={style} className={className}>
      {children}
    </span>
  );
}

/**
 * Badge is a semantic alias for Pill.
 * Use Badge when the context is "status badge" rather than "filter chip".
 */
export { Pill };
export const Badge = Pill;
