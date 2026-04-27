/**
 * Lockup — BrandMark + Wordmark horizontal brand lockup
 *
 * Spec §2.3: Standard horizontal brand presentation.
 * Always horizontal (never vertical). No drop shadow. No gradient.
 * BrandMark and Wordmark are imported — never inlined.
 */

import type { CSSProperties } from 'react';
import BrandMark from '@/components/brand/BrandMark';
import Wordmark from '@/components/brand/Wordmark';

export type LockupSize = 'sm' | 'md' | 'lg';

interface LockupProps {
  /**
   * Size preset.
   * sm → BrandMark 16px + Wordmark 18px
   * md → BrandMark 22px + Wordmark 26px (default)
   * lg → BrandMark 32px + Wordmark 38px
   */
  readonly size?: LockupSize;
  /**
   * Invert color palette for dark backgrounds.
   * Both BrandMark and Wordmark switch to var(--bg-soft).
   */
  readonly inverted?: boolean;
  /**
   * Optional adjacent pill label (e.g. "ADMIN").
   * Rendered in Bricolage 800 uppercase with terra fill and radius-chip.
   */
  readonly pill?: string;
  /** Optional className for the root element. */
  readonly className?: string;
}

/** Size → { markSize, wordSize, gap } */
const SIZE_MAP: Record<LockupSize, { markSize: number; wordSize: number; gap: number }> = {
  sm: { markSize: 16, wordSize: 18, gap: 5 },   // 18 * 0.3 ≈ 5.4 → 5px
  md: { markSize: 22, wordSize: 26, gap: 8 },   // 26 * 0.3 ≈ 7.8 → 8px
  lg: { markSize: 32, wordSize: 38, gap: 11 },  // 38 * 0.3 ≈ 11.4 → 11px
};

export default function Lockup({
  size = 'md',
  inverted = false,
  pill,
  className,
}: LockupProps) {
  const { markSize, wordSize, gap } = SIZE_MAP[size];

  // inverted: both elements use bg-soft (light on dark bg)
  // default: BrandMark = terra, Wordmark = ink
  const brandColor = inverted ? 'var(--bg-soft)' : 'var(--terra)';
  const wordColor  = inverted ? 'var(--bg-soft)' : 'var(--ink)';

  const rootStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap,
    flexShrink: 0,
  };

  const pillStyle: CSSProperties = {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 'var(--text-label)',   // 10px
    letterSpacing: 'var(--ls-label)', // 0.15em
    textTransform: 'uppercase',
    color: 'var(--bg)',
    backgroundColor: 'var(--terra)',
    borderRadius: 'var(--radius-chip)',
    padding: '4px 6px',
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    WebkitFontSmoothing: 'antialiased',
    // No drop shadow, no gradient per brand guardrails
    flexShrink: 0,
  };

  return (
    <div className={className} style={rootStyle} role="img" aria-label={pill ? `Chapter ${pill}` : 'Chapter'}>
      <BrandMark size={markSize} color={brandColor} />
      <Wordmark size={wordSize} color={wordColor} />
      {pill && (
        <span style={pillStyle}>
          {pill}
        </span>
      )}
    </div>
  );
}
