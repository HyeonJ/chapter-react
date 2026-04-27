'use client';

/**
 * Sidebar — spec §5.1 Admin Left Nav
 *
 * Linear-inspired left navigation for the admin space.
 * Width 240px fixed. 8 nav items with icon + label + keyboard shortcut.
 * Active state: 3px terra left indicator bar + terra icon/text.
 * Hover: var(--bg-sunken) subtle bg.
 * Bottom: user area with avatar circle + name + email + dropdown indicator.
 *
 * Brand guardrails:
 * - Lockup + Icon components imported (no inline reimplementation)
 * - No Stamp (Admin = Joyful Lite, Stamp forbidden)
 * - terra only for active indicator + active icon/text
 * - No drop shadow, no gradient
 */

import type { CSSProperties } from 'react';
import Lockup from '../brand/Lockup';
import Icon from '../primitive/Icon';

/* ── Nav item definitions (spec §5.1) ─────────────────────── */

interface NavItem {
  readonly key: string;
  readonly icon: string;
  readonly label: string;
  readonly shortcut: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { key: 'dashboard',    icon: 'dashboard', label: '대시보드',   shortcut: 'G D' },
  { key: 'users',        icon: 'users',     label: '사용자',     shortcut: 'G U' },
  { key: 'books',        icon: 'book',      label: '도서',       shortcut: 'G B' },
  { key: 'orders',       icon: 'order',     label: '주문',       shortcut: 'G O' },
  { key: 'stats',        icon: 'stats',     label: '통계',       shortcut: 'G S' },
  { key: 'storeSettings',icon: 'globe',     label: '서점 설정',  shortcut: 'G W' },
  { key: 'community',    icon: 'chat',      label: '커뮤니티',   shortcut: 'G C' },
  { key: 'monitoring',   icon: 'activity',  label: '모니터링',   shortcut: 'G M' },
] as const;

/* ── Props ─────────────────────────────────────────────────── */

export interface SidebarProps {
  /** Current view key (e.g. 'dashboard') */
  readonly active: string;
  /** Navigation callback */
  readonly onChange: (key: string) => void;
  /** Optional user info for bottom user area */
  readonly user?: {
    readonly name: string;
    readonly email: string;
    readonly avatar?: string;
  };
  readonly className?: string;
}

/* ── Styles ─────────────────────────────────────────────────── */

const rootStyle: CSSProperties = {
  width: 240,
  flexShrink: 0,
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--bg-soft)',
  borderRight: '1px solid var(--line)',
  position: 'sticky',
  top: 0,
  overflowY: 'auto',
};

const brandAreaStyle: CSSProperties = {
  padding: '20px 20px 18px',
  borderBottom: '1px solid var(--line)',
  flexShrink: 0,
};

const navStyle: CSSProperties = {
  flex: 1,
  overflowY: 'auto',
  padding: '8px',
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
};

const ulStyle: CSSProperties = {
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
};

/* per item — base */
const itemBaseStyle: CSSProperties = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  width: '100%',
  height: 40,
  padding: '0 12px 0 16px',
  border: 'none',
  borderRadius: 8,
  background: 'transparent',
  cursor: 'pointer',
  textAlign: 'left',
  transition: `background var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth)`,
  outline: 'none',
};

/* 3px left indicator bar (absolute, active only) */
const indicatorStyle: CSSProperties = {
  position: 'absolute',
  left: 0,
  top: 8,
  bottom: 8,
  width: 3,
  borderRadius: 999,
  background: 'var(--terra)',
};

/* shortcut badge */
const shortcutStyle: CSSProperties = {
  marginLeft: 'auto',
  fontFamily: 'var(--font-mono)',
  fontSize: 11,
  fontWeight: 500,
  color: 'var(--muted)',
  letterSpacing: '0.08em',
  padding: '2px 5px',
  background: 'var(--bg-sunken)',
  borderRadius: 4,
  border: '1px solid var(--line)',
  flexShrink: 0,
};

const userAreaStyle: CSSProperties = {
  padding: '14px 16px',
  borderTop: '1px solid var(--line)',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  flexShrink: 0,
};

const avatarBaseStyle: CSSProperties = {
  width: 32,
  height: 32,
  borderRadius: 999,
  background: 'var(--terra)',
  color: 'var(--bg)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'var(--font-display)',
  fontWeight: 700,
  fontSize: 12,
  flexShrink: 0,
  lineHeight: 1,
};

/* ── Helper: initials from name ────────────────────────────── */

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/* ── Component ──────────────────────────────────────────────── */

export default function Sidebar({ active, onChange, user, className }: SidebarProps) {
  return (
    <aside
      style={rootStyle}
      className={className}
      aria-label="관리자 네비게이션"
    >
      {/* ─ Brand area ─ */}
      <header style={brandAreaStyle}>
        <Lockup size="sm" pill="ADMIN" />
      </header>

      {/* ─ Nav items ─ */}
      <nav style={navStyle} aria-label="주요 메뉴">
        <ul style={ulStyle}>
          {NAV_ITEMS.map((item) => {
            const isActive = item.key === active;

            const buttonStyle: CSSProperties = {
              ...itemBaseStyle,
              ...(isActive
                ? {
                    background: 'var(--bg-sunken)',
                    color: 'var(--terra)',
                  }
                : {
                    color: 'var(--ink)',
                  }),
            };

            const labelStyle: CSSProperties = {
              flex: 1,
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              fontWeight: 500,
              color: isActive ? 'var(--terra)' : 'var(--ink)',
              letterSpacing: 0,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            };

            return (
              <li key={item.key}>
                <button
                  type="button"
                  style={buttonStyle}
                  onClick={() => onChange(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`${item.label} (${item.shortcut})`}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-sunken)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    }
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.outline = '2px solid var(--line-strong)';
                    e.currentTarget.style.outlineOffset = '2px';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.outline = 'none';
                    e.currentTarget.style.outlineOffset = '0';
                  }}
                >
                  {/* Active left indicator bar */}
                  {isActive && <span style={indicatorStyle} aria-hidden="true" />}

                  {/* Icon */}
                  <Icon
                    name={item.icon}
                    size={18}
                    color={isActive ? 'var(--terra)' : 'var(--muted)'}
                  />

                  {/* Label */}
                  <span style={labelStyle}>{item.label}</span>

                  {/* Keyboard shortcut */}
                  <span style={shortcutStyle} aria-hidden="true">
                    {item.shortcut}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ─ User area ─ */}
      {user && (
        <footer style={userAreaStyle}>
          <div style={avatarBaseStyle} aria-hidden="true">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt=""
                style={{ width: 32, height: 32, borderRadius: 999, objectFit: 'cover' }}
              />
            ) : (
              getInitials(user.name)
            )}
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--ink)',
                lineHeight: 1.3,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {user.name}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--muted)',
                lineHeight: 1.3,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {user.email}
            </div>
          </div>
          <Icon name="chevron-right" size={14} color="var(--muted)" />
        </footer>
      )}
    </aside>
  );
}
