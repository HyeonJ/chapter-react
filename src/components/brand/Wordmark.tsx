/**
 * Wordmark — "Chapter" text mark
 *
 * Spec §2.2: Bricolage Grotesque 800, letter-spacing -0.035em, line-height 1.
 * Font loaded via var(--font-display) token — never hardcode "Bricolage Grotesque".
 * Drop shadow and gradient fill are forbidden per brand-spec §9.
 */

import type { CSSProperties } from 'react';

interface WordmarkProps {
  /** Font size in px. Default 20 (matches --text-h2). */
  readonly size?: number;
  /** CSS color value. Default var(--ink). */
  readonly color?: string;
  /** Optional className for wrapper element. */
  readonly className?: string;
}

export default function Wordmark({
  size = 20,
  color = 'var(--ink)',
  className,
}: WordmarkProps) {
  const style: CSSProperties = {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: size,
    letterSpacing: '-0.035em',
    lineHeight: 1,
    color,
    display: 'inline-block',
    WebkitFontSmoothing: 'antialiased',
    textRendering: 'optimizeLegibility',
  };

  return (
    <span className={className} style={style}>
      Chapter
    </span>
  );
}
