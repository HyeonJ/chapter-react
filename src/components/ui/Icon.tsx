/**
 * Icon — spec §3.5 + Part 10 Icon Catalog
 *
 * Standardized SVG icon wrapper.
 * All icons: stroke-based, 24×24 viewBox, currentColor, round caps/joins.
 * stroke 1.75 standard; auto 1.5 when size < 16.
 * Fill icons only for solid shapes: close, check.
 */

export type IconName =
  // Navigation / Tab Bar
  | 'library'
  | 'store'
  | 'note'
  | 'exam'
  | 'profile'
  // Reader toolbar
  | 'textSize'
  | 'pen'
  | 'highlight'
  | 'bookmark'
  | 'notes'
  // Admin sidebar
  | 'dashboard'
  | 'users'
  | 'book'
  | 'order'
  | 'stats'
  | 'globe'
  | 'chat'
  | 'activity'
  // General actions
  | 'search'
  | 'close'
  | 'chevron-right'
  | 'check'
  | 'plus'
  | 'copy'
  | 'mail';

export interface IconProps {
  readonly name: IconName | string;
  readonly size?: number;
  readonly color?: string;
  readonly stroke?: number;
  readonly 'aria-label'?: string;
  readonly className?: string;
}

const STROKE_ROUND = {
  fill: 'none',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function renderPath(name: string, sw: number): React.ReactNode {
  const s = { ...STROKE_ROUND, strokeWidth: sw };

  switch (name) {
    // ── Navigation / Tab Bar ──────────────────────────────
    case 'library':
      return (
        <g {...s}>
          <rect x="3" y="4" width="4" height="16" rx="0.5" />
          <rect x="9" y="4" width="4" height="16" rx="0.5" />
          <path d="M16 5.5l3.5-0.7 2 15.5-3.5 0.7z" />
        </g>
      );

    case 'store':
      return (
        <g {...s}>
          <path d="M4 7h16l-1.2 12a2 2 0 01-2 1.8H7.2a2 2 0 01-2-1.8L4 7z" />
          <path d="M8.5 10V6a3.5 3.5 0 017 0v4" />
        </g>
      );

    case 'note':
      return (
        <g {...s}>
          <path d="M6 3h9l4 4v13a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" />
          <path d="M14 3v4h4" />
          <path d="M8 12h8M8 16h5" />
        </g>
      );

    case 'exam':
      return (
        <g {...s}>
          <rect x="5" y="3" width="14" height="18" rx="1" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </g>
      );

    case 'profile':
      return (
        <g {...s}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
        </g>
      );

    // ── Reader toolbar ────────────────────────────────────
    case 'textSize':
      return (
        <g {...s}>
          <path d="M3 18l5-13 5 13" />
          <path d="M5 13h6" />
          <path d="M14 18l3-8 3 8" />
          <path d="M15.5 15h3" />
        </g>
      );

    case 'pen':
      return (
        <g {...s}>
          <path d="M4 20l4.5-1L19.5 8 17 5.5 6 16.5 5 21l-1-1z" />
          <path d="M15 7.5L17.5 10" />
        </g>
      );

    case 'highlight':
      return (
        <g {...s}>
          <path d="M4 20h16" />
          <path d="M7 17l3-10 6 2-3 10-6-2z" />
          <path d="M10 7l6 2" />
        </g>
      );

    case 'bookmark':
      return (
        <g {...s}>
          <path d="M7 4h10v17l-5-3.5L7 21V4z" />
        </g>
      );

    case 'notes':
      return (
        <g {...s}>
          <path d="M4 6h16M4 10h16M4 14h10M4 18h7" />
        </g>
      );

    // ── Admin sidebar ─────────────────────────────────────
    case 'dashboard':
      return (
        <g {...s}>
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="8" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
          <rect x="13" y="13" width="8" height="8" rx="1" />
        </g>
      );

    case 'users':
      return (
        <g {...s}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20c1.2-3 3.5-4.5 6-4.5s4.8 1.5 6 4.5" />
          <path d="M16 6a3 3 0 012 2.83" strokeOpacity="0.6" />
          <path d="M21 20c-.9-2.5-2.8-4-5-4.2" strokeOpacity="0.6" />
        </g>
      );

    case 'book':
      return (
        <g {...s}>
          <path d="M4 19V5a2 2 0 012-2h13v18H6a2 2 0 01-2-2z" />
          <path d="M16 3v18" />
        </g>
      );

    case 'order':
      return (
        <g {...s}>
          <path d="M7 4h10l1 3H6L7 4z" />
          <rect x="4" y="7" width="16" height="13" rx="1" />
          <path d="M8 12h8M8 16h5" />
        </g>
      );

    case 'stats':
      return (
        <g {...s}>
          <path d="M4 20V14" />
          <path d="M8 20V10" />
          <path d="M12 20V6" />
          <path d="M16 20V12" />
          <path d="M20 20V8" />
        </g>
      );

    case 'globe':
      return (
        <g {...s}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c-2.4 3-3.6 6-3.6 9s1.2 6 3.6 9" />
          <path d="M12 3c2.4 3 3.6 6 3.6 9s-1.2 6-3.6 9" />
        </g>
      );

    case 'chat':
      return (
        <g {...s}>
          <path d="M3 6a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2H7l-4 3V6z" />
          <path d="M8 9h8M8 13h5" />
        </g>
      );

    case 'activity':
      return (
        <g {...s}>
          <polyline points="2,12 6,12 8,5 11,19 14,9 16,12 22,12" />
        </g>
      );

    // ── General actions ───────────────────────────────────
    case 'search':
      return (
        <g {...s}>
          <circle cx="11" cy="11" r="7" />
          <path d="M16.5 16.5L21 21" />
        </g>
      );

    case 'close':
      // Solid X shape — fill-based per spec (solid shape)
      return (
        <path
          d="M18 6L6 18M6 6l12 12"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      );

    case 'chevron-right':
      return (
        <path
          d="M9 6l6 6-6 6"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      );

    case 'check':
      // Clean checkmark — spec allows fill for solid shapes
      return (
        <path
          d="M4 12l5 5L20 7"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      );

    case 'plus':
      return (
        <path
          d="M12 5v14M5 12h14"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      );

    case 'copy':
      return (
        <g {...s}>
          <rect x="9" y="9" width="11" height="11" rx="1" />
          <path d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1" />
        </g>
      );

    case 'mail':
      return (
        <g {...s}>
          <rect x="3" y="6" width="18" height="13" rx="1" />
          <path d="M3 7l9 6.5L21 7" />
        </g>
      );

    default:
      if (typeof name === 'string') {
        console.warn(`[Icon] Unknown icon name: "${name}". Rendering placeholder.`);
      }
      return (
        <g>
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="2"
            fill="none"
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="4 2"
          />
          <path
            d="M9 9l6 6M15 9l-6 6"
            strokeWidth={sw}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      );
  }
}

import React from 'react';

export default function Icon({
  name,
  size = 20,
  color = 'currentColor',
  stroke,
  'aria-label': ariaLabel,
  className,
}: IconProps) {
  const effectiveStroke = stroke ?? (size < 16 ? 1.5 : 1.75);

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      color={color}
      stroke={color}
      fill="none"
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
      className={className}
      style={{ display: 'block', flexShrink: 0 }}
    >
      {renderPath(name, effectiveStroke)}
    </svg>
  );
}
