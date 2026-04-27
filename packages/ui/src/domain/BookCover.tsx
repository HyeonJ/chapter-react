/**
 * BookCover — Solid color book cover with title overlay.
 * No photographic covers — brand-spec §9 / direction-A final decision.
 *
 * Publisher color mapping:
 *   terra    → 해커스          (var(--terra))
 *   deepRed  → YBM            (oklch(0.42 0.16 25) — burgundy red, darker than terra)
 *   sage     → 시나공/길벗     (oklch(0.58 0.06 130) — warm muted sage green)
 *   ink      → ETS            (var(--ink))
 *   olive    → 길벗이지톡      (oklch(0.55 0.08 95) — muted olive)
 *   slate    → 시원스쿨/파고다  (oklch(0.45 0.02 250) — warm slate)
 */

export type BookCoverColor = 'terra' | 'deepRed' | 'sage' | 'ink' | 'olive' | 'slate';
export type BookCoverSize = 'xs' | 'sm' | 'md' | 'lg';

export interface BookCoverProps {
  readonly color?: BookCoverColor;
  readonly title: string;
  readonly size?: BookCoverSize;
  readonly showLines?: boolean;
  readonly className?: string;
}

/** Pixel dimensions + radius per size spec */
const SIZE_MAP: Record<BookCoverSize, {
  width: number;
  height: number;
  radius: number;
  paddingX: number;
  paddingY: number;
}> = {
  xs: { width: 32,  height: 42,  radius: 4, paddingX: 4, paddingY: 4 },
  sm: { width: 48,  height: 64,  radius: 4, paddingX: 5, paddingY: 5 },
  md: { width: 80,  height: 106, radius: 6, paddingX: 8, paddingY: 8 },
  lg: { width: 240, height: 320, radius: 8, paddingX: 20, paddingY: 22 },
};

/**
 * Background color per publisher.
 * terra/ink use CSS tokens. deepRed/sage/olive/slate use OKLCH literals.
 * OKLCH literals are explicitly allowed by G4 (non-hex).
 */
const COLOR_BG_MAP: Record<BookCoverColor, string> = {
  terra:   'var(--terra)',           // 해커스
  deepRed: 'oklch(0.42 0.16 25)',   // YBM
  sage:    'oklch(0.58 0.06 130)',  // 시나공/길벗
  ink:     'var(--ink)',             // ETS
  olive:   'oklch(0.55 0.08 95)',   // 길벗이지톡
  slate:   'oklch(0.45 0.02 250)',  // 시원스쿨/파고다
};

/**
 * Produce a short abbreviation for xs/sm sizes.
 * Pulls uppercase alphanumeric chars first; falls back to initial chars.
 */
function abbreviate(title: string, maxLen: number): string {
  // Try extracting uppercase ASCII + numbers (e.g. "RC", "LC", "YBM")
  const upper = title.replace(/[^A-Z0-9]/g, '').slice(0, maxLen);
  if (upper.length > 0) return upper;
  // Fallback: strip spaces and take first N chars uppercased
  return title.replace(/\s+/g, '').slice(0, maxLen).toUpperCase();
}

export default function BookCover({
  color = 'terra',
  title,
  size = 'sm',
  showLines,
  className,
}: BookCoverProps) {
  const dims = SIZE_MAP[size];
  const bg = COLOR_BG_MAP[color];

  // Default showLines: true for xs/sm, false for md/lg (spec §4.1)
  const linesVisible = showLines !== undefined ? showLines : (size === 'xs' || size === 'sm');

  const isSmall = size === 'xs' || size === 'sm';
  const maxAbbrevLen = size === 'xs' ? 2 : 3;

  // Font sizes for title overlay (md: 13-14px, lg: 24-28px per spec)
  const titleFontSizeLg = 26;  // within 24-28px range
  const titleFontSizeMd = 13;

  return (
    <div
      role="img"
      aria-label={title}
      className={className}
      style={{
        width: dims.width,
        height: dims.height,
        borderRadius: dims.radius,
        background: bg,
        /* White/bg text works on all 6 dark cover colors */
        color: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
        /* NO box-shadow — flat per brand-spec §9 */
        /* NO gradient fill — direction-A final decision */
        display: 'flex',
        flexDirection: 'column',
        justifyContent: isSmall ? 'flex-end' : 'space-between',
        padding: `${dims.paddingY}px ${dims.paddingX}px`,
        boxSizing: 'border-box',
      }}
    >
      {/* ── Spine decoration ── left dark strip + light highlight ── */}
      {/* color-mix: black/white at given opacity — G4-safe (no rgba literal) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: Math.max(2, Math.round(dims.width * 0.06)),
          width: 2,
          background: 'color-mix(in srgb, #000 18%, transparent)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: Math.max(4, Math.round(dims.width * 0.12)),
          width: 1,
          background: 'color-mix(in srgb, #fff 12%, transparent)',
          pointerEvents: 'none',
        }}
      />

      {/* ── showLines: 2 white horizontal stripes at 5% / 15% from top ── */}
      {linesVisible && (
        <>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '5%',
              left: '20%',
              right: '10%',
              height: 1,
              background: 'color-mix(in srgb, #fff 40%, transparent)',
              pointerEvents: 'none',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '15%',
              left: '20%',
              right: '10%',
              height: 1,
              background: 'color-mix(in srgb, #fff 40%, transparent)',
              pointerEvents: 'none',
            }}
          />
        </>
      )}

      {/* ── Title content ── */}
      {isSmall ? (
        /*
         * xs / sm: abbreviation label only (spec §4.1)
         * xs → 1-2 chars (or hidden if title empty)
         * sm → up to 3 chars
         */
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: size === 'sm' ? 9 : 7,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            lineHeight: 1,
            display: 'block',
            userSelect: 'none',
          }}
        >
          {abbreviate(title, maxAbbrevLen)}
        </span>
      ) : (
        /*
         * md / lg: full title overlay — Bricolage Grotesque 800
         * Top: small uppercase label at ~first word / category hint
         * Bottom: main title text
         */
        <>
          {/* Category / publisher hint at top — derived from first word of title */}
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: size === 'lg' ? 13 : 8,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              lineHeight: 1,
              opacity: 0.7,
              display: 'block',
              userSelect: 'none',
            }}
          >
            {title.split(/\s+/)[0].toUpperCase()}
          </span>
          {/* Main title bottom */}
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: size === 'lg' ? titleFontSizeLg : titleFontSizeMd,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              wordBreak: 'break-word',
              display: 'block',
              userSelect: 'none',
            }}
          >
            {title}
          </span>
        </>
      )}
    </div>
  );
}
