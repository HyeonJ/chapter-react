/**
 * Progressbar — Book reading progress visualized.
 *
 * spec §4.5:
 *  - Track:  var(--bg-sunken), border-radius var(--radius-pill), overflow hidden
 *  - Fill:   var(--terra) solid, width ${value}%, transition width
 *  - Label:  "PAGE n/total · pct%" or "pct%", font-mono, letter-spacing var(--ls-data)
 *
 * Brand guardrails:
 *  - Track/fill: flat, NO gradient, NO shadow
 *  - Fill color: var(--terra) only (single color)
 *  - border-radius: var(--radius-pill) 999px on both track and fill
 *  - Label: font-family var(--font-mono), letter-spacing var(--ls-data) 0.08em, mono form
 *  - value clamped to 0-100 (Math.max/min)
 *  - No spinner/circular variants (linear bar only)
 *
 * A11y:
 *  - role="progressbar" + aria-valuenow + aria-valuemin/max + aria-label
 */

export interface ProgressbarProps {
  readonly value: number;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly showLabel?: boolean;
  readonly currentPage?: number;
  readonly totalPages?: number;
  readonly ariaLabel?: string;
  readonly className?: string;
}

const SIZE_HEIGHT: Record<'sm' | 'md' | 'lg', string> = {
  sm: '4px',
  md: '6px',
  lg: '10px',
};

/** Build label string per spec: "PAGE n/total · pct%" or "pct%" */
function buildLabel(clampedValue: number, currentPage?: number, totalPages?: number): string {
  const pct = `${Math.round(clampedValue)}%`;
  if (currentPage !== undefined && totalPages !== undefined) {
    return `PAGE ${currentPage}/${totalPages} · ${pct}`;
  }
  return pct;
}

export default function Progressbar({
  value,
  size = 'md',
  showLabel = false,
  currentPage,
  totalPages,
  ariaLabel = '진도',
  className,
}: ProgressbarProps) {
  const clampedValue = Math.max(0, Math.min(100, value));
  const trackHeight = SIZE_HEIGHT[size];
  const labelText = buildLabel(clampedValue, currentPage, totalPages);

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: showLabel ? '6px' : undefined,
        width: '100%',
      }}
    >
      {showLabel && (
        <span
          aria-hidden="true"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',   /* 11px */
            fontWeight: 500,
            letterSpacing: 'var(--ls-data)', /* 0.08em */
            color: 'var(--muted)',
            textTransform: 'uppercase',
            lineHeight: 1.2,
            userSelect: 'none',
          }}
        >
          {labelText}
        </span>
      )}

      {/* Track — role="progressbar" lives on the track for clean a11y */}
      <div
        role="progressbar"
        aria-valuenow={Math.round(clampedValue)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel}
        style={{
          width: '100%',
          height: trackHeight,
          background: 'var(--bg-sunken)',
          borderRadius: 'var(--radius-pill)',
          overflow: 'hidden',
          /* flat — no shadow, no gradient */
        }}
      >
        {/* Fill */}
        <div
          style={{
            height: '100%',
            width: `${clampedValue}%`,
            background: 'var(--terra)',   /* single color, no gradient */
            borderRadius: 'var(--radius-pill)',
            /* Smooth fill transition */
            transition: `width var(--dur-medium) var(--ease-smooth)`,
          }}
        />
      </div>
    </div>
  );
}
