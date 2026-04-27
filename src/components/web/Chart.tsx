/**
 * Chart — spec §5.5 (Admin · simple line chart)
 *
 * Inline SVG line chart. No external chart libraries.
 * 2-color only: var(--terra) primary, var(--butter) secondary.
 * Grid lines: dotted 1px var(--line).
 * Axis labels: var(--font-mono), 11px, var(--muted).
 * stroke-width 1.75, stroke-linecap/linejoin round.
 * No 3D, no gradient, no area fills, no drop shadow.
 */

import React, { useMemo } from 'react';

/* ─── Types ─────────────────────────────────────────────────────────────── */

export interface ChartDataPoint {
  readonly x: string;
  readonly primary: number;
  readonly secondary?: number;
}

export interface ChartProps {
  readonly data: ReadonlyArray<ChartDataPoint>;
  /** viewBox width in px — SVG scales to container 100% width */
  readonly width?: number;
  /** viewBox height in px */
  readonly height?: number;
  readonly primaryLabel?: string;
  readonly secondaryLabel?: string;
  /** Override minimum Y value (default: auto from data) */
  readonly yMin?: number;
  /** Override maximum Y value (default: auto from data) */
  readonly yMax?: number;
  readonly showGrid?: boolean;
  readonly showLegend?: boolean;
  readonly className?: string;
  readonly ariaLabel?: string;
}

/* ─── Layout constants ───────────────────────────────────────────────────── */

const PAD_LEFT   = 44;  // y-axis labels
const PAD_RIGHT  = 16;
const PAD_TOP    = 16;
const PAD_BOTTOM = 32;  // x-axis labels

const TICK_COUNT = 5;  // Y-axis ticks (4-5 as per spec)

/* ─── Utility helpers ────────────────────────────────────────────────────── */

/** Build a smooth polyline "M x,y L x,y ..." path string */
function buildLinePath(
  points: ReadonlyArray<{ cx: number; cy: number }>,
): string {
  if (points.length === 0) return '';
  return points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.cx.toFixed(2)},${p.cy.toFixed(2)}`)
    .join(' ');
}

/** Compute nice round tick values covering [rawMin, rawMax] */
function computeTicks(rawMin: number, rawMax: number, count: number): number[] {
  if (rawMin === rawMax) {
    // Degenerate: single flat line
    const base = rawMin === 0 ? 1 : rawMin;
    return Array.from({ length: count }, (_, i) =>
      Number((base - base * 0.5 + (i / (count - 1)) * base).toFixed(2)),
    );
  }
  const range = rawMax - rawMin;
  const step = range / (count - 1);
  return Array.from({ length: count }, (_, i) =>
    Number((rawMin + i * step).toFixed(2)),
  );
}

/* ─── Component ──────────────────────────────────────────────────────────── */

export default function Chart({
  data,
  width = 600,
  height = 240,
  primaryLabel = 'Primary',
  secondaryLabel = 'Secondary',
  yMin: yMinProp,
  yMax: yMaxProp,
  showGrid = true,
  showLegend = true,
  className,
  ariaLabel = 'chart',
}: ChartProps): React.ReactElement {
  /* ── Derived layout ── */
  const innerW = width  - PAD_LEFT - PAD_RIGHT;
  const innerH = height - PAD_TOP  - PAD_BOTTOM;

  /* ── Y-axis domain ── */
  const { yMin, yMax, ticks } = useMemo(() => {
    const allValues: number[] = [
      ...data.map((d) => d.primary),
      ...data.flatMap((d) => (d.secondary !== undefined ? [d.secondary] : [])),
    ];
    if (allValues.length === 0) {
      return { yMin: 0, yMax: 1, ticks: [0, 0.25, 0.5, 0.75, 1] };
    }
    const rawMin = yMinProp ?? Math.min(...allValues);
    const rawMax = yMaxProp ?? Math.max(...allValues);
    const tickValues = computeTicks(rawMin, rawMax, TICK_COUNT);
    return { yMin: tickValues[0], yMax: tickValues[TICK_COUNT - 1], ticks: tickValues };
  }, [data, yMinProp, yMaxProp]);

  /* ── Coordinate mappers ── */
  const toX = (i: number): number => {
    if (data.length <= 1) return PAD_LEFT + innerW / 2;
    return PAD_LEFT + (i / (data.length - 1)) * innerW;
  };

  const toY = (v: number): number => {
    const range = yMax - yMin;
    if (range === 0) return PAD_TOP + innerH / 2;
    return PAD_TOP + (1 - (v - yMin) / range) * innerH;
  };

  /* ── Point sets ── */
  const primaryPts = data.map((d, i) => ({ cx: toX(i), cy: toY(d.primary) }));

  const hasSecondary = data.some((d) => d.secondary !== undefined);
  const secondaryPts = hasSecondary
    ? data.map((d, i) => ({
        cx: toX(i),
        cy: toY(d.secondary ?? yMin),
      }))
    : [];

  /* ── Y-axis label formatter ── */
  const formatTick = (v: number): string => {
    if (Math.abs(v) >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
    if (Math.abs(v) >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
    if (!Number.isInteger(v)) return v.toFixed(1);
    return String(v);
  };

  /* ── Axis label Y — bottom grid line position ── */
  const xAxisY = PAD_TOP + innerH + 18; // 18px below chart inner bottom

  return (
    <figure
      role="img"
      aria-label={ariaLabel}
      className={className}
      style={{ margin: 0 }}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        style={{ display: 'block', overflow: 'visible' }}
        aria-hidden="true"
      >
        {/* ── Grid lines (horizontal, Y-tick aligned) ── */}
        {showGrid &&
          ticks.map((tick, i) => {
            const y = toY(tick);
            return (
              <line
                key={`grid-${i}`}
                x1={PAD_LEFT}
                y1={y}
                x2={width - PAD_RIGHT}
                y2={y}
                stroke="var(--line)"
                strokeWidth="1"
                strokeDasharray="2,4"
              />
            );
          })}

        {/* ── Y-axis labels ── */}
        {ticks.map((tick, i) => {
          const y = toY(tick);
          return (
            <text
              key={`ytick-${i}`}
              x={PAD_LEFT - 8}
              y={y}
              dominantBaseline="middle"
              textAnchor="end"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-data)',
                fill: 'var(--muted)',
                letterSpacing: 'var(--ls-data)',
              }}
            >
              {formatTick(tick)}
            </text>
          );
        })}

        {/* ── X-axis labels ── */}
        {data.map((d, i) => (
          <text
            key={`xlbl-${i}`}
            x={toX(i)}
            y={xAxisY}
            dominantBaseline="auto"
            textAnchor="middle"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              fill: 'var(--muted)',
              letterSpacing: 'var(--ls-data)',
            }}
          >
            {d.x}
          </text>
        ))}

        {/* ── Secondary line ── */}
        {hasSecondary && secondaryPts.length > 0 && (
          <path
            d={buildLinePath(secondaryPts)}
            fill="none"
            stroke="var(--butter)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* ── Primary line ── */}
        <path
          d={buildLinePath(primaryPts)}
          fill="none"
          stroke="var(--terra)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* ── Secondary dots ── */}
        {hasSecondary &&
          secondaryPts.map((p, i) => (
            <circle
              key={`sdot-${i}`}
              cx={p.cx}
              cy={p.cy}
              r="3"
              fill="var(--butter)"
            />
          ))}

        {/* ── Primary dots ── */}
        {primaryPts.map((p, i) => (
          <circle
            key={`pdot-${i}`}
            cx={p.cx}
            cy={p.cy}
            r="3"
            fill="var(--terra)"
          />
        ))}
      </svg>

      {/* ── Legend ── */}
      {showLegend && (
        <div
          role="presentation"
          style={{
            display: 'flex',
            gap: 16,
            marginTop: 8,
            paddingLeft: PAD_LEFT,
          }}
        >
          {/* Primary */}
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              color: 'var(--muted)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                display: 'inline-block',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--terra)',
                flexShrink: 0,
              }}
            />
            {primaryLabel}
          </span>

          {/* Secondary — only when data has secondary values */}
          {hasSecondary && (
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                color: 'var(--muted)',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--butter)',
                  flexShrink: 0,
                }}
              />
              {secondaryLabel}
            </span>
          )}
        </div>
      )}
    </figure>
  );
}
