/**
 * KpiCard — spec §5.4
 * Dashboard metric card.
 *
 * Brand guardrails enforced:
 *   ✓ Card component import (no inline card re-implementation)
 *   ✓ label: --font-mono --text-data 11px --muted uppercase --ls-data
 *   ✓ value: --font-display 32px fw-800 --ink letter-spacing -0.02em
 *   ✓ trend up: --terra, down: --muted (no red/green)
 *   ✓ compare: caption mono --muted
 *   ✓ Card elevation="1" padding="lg" (--shadow-1 only)
 *   ✓ No gradient, no purple/magenta/neon
 */

import Card from '@/components/ui/Card';

interface TrendProps {
  readonly direction: 'up' | 'down';
  readonly delta: string;
}

interface KpiCardProps {
  readonly label: string;
  readonly value: string;
  readonly trend?: TrendProps;
  readonly compare?: string;
  readonly className?: string;
}

function ArrowUp() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M6 9.5V2.5M6 2.5L2.5 6M6 2.5L9.5 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M6 2.5V9.5M6 9.5L2.5 6M6 9.5L9.5 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function KpiCard({
  label,
  value,
  trend,
  compare,
  className,
}: KpiCardProps) {
  const trendColor = trend?.direction === 'up' ? 'var(--terra)' : 'var(--muted)';

  return (
    <article aria-label={label} className={className}>
      <Card elevation="1" padding="lg">
        {/* Label */}
        <h3
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',      /* 11px */
            fontWeight: 'var(--fw-medium)',    /* 500 */
            color: 'var(--muted)',
            textTransform: 'uppercase',
            letterSpacing: 'var(--ls-data)',   /* 0.08em */
            lineHeight: 1.3,
            margin: 0,
          }}
        >
          {label}
        </h3>

        {/* Value */}
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '32px',
            fontWeight: 800,                   /* --fw-black */
            color: 'var(--ink)',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginTop: 'var(--sp-2)',          /* 8px */
            marginBottom: 0,
          }}
        >
          {value}
        </p>

        {/* Trend + Compare row */}
        {(trend || compare) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--sp-2)',              /* 8px */
              marginTop: 'var(--sp-2)',        /* 8px */
              flexWrap: 'wrap',
            }}
          >
            {trend && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: trendColor,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  fontWeight: 500,
                  lineHeight: 1.3,
                }}
              >
                {trend.direction === 'up' ? <ArrowUp /> : <ArrowDown />}
                {trend.delta}
              </span>
            )}
            {compare && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-caption)',  /* 12px */
                  color: 'var(--muted)',
                  lineHeight: 1.3,
                }}
              >
                {compare}
              </span>
            )}
          </div>
        )}
      </Card>
    </article>
  );
}
