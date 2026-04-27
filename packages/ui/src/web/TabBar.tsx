'use client';

/**
 * TabBar — spec §4.3 (web variant)
 *
 * Bottom navigation bar for the mobile/web app.
 * 5 fixed tabs: library / store / notes / exam / profile.
 *
 * Layout: fixed bottom, width 100%, height 76px.
 * Active: var(--terra). Inactive: var(--muted).
 * Background: var(--bg-soft). Border-top: 1px var(--line).
 */

import Icon from '../primitive/Icon';

export type TabKey = 'library' | 'store' | 'notes' | 'exam' | 'profile';

export interface TabBarProps {
  readonly active: TabKey;
  readonly onChange: (key: TabKey) => void;
  readonly className?: string;
}

interface TabEntry {
  readonly key: TabKey;
  readonly icon: string;
  readonly label: string;
}

const TAB_ENTRIES: readonly TabEntry[] = [
  { key: 'library', icon: 'library', label: '서재' },
  { key: 'store',   icon: 'store',   label: '서점' },
  { key: 'notes',   icon: 'note',    label: '노트' },
  { key: 'exam',    icon: 'exam',    label: '시험' },
  { key: 'profile', icon: 'profile', label: '프로필' },
];

export default function TabBar({ active, onChange, className }: TabBarProps) {
  return (
    <nav
      role="navigation"
      aria-label="main"
      className={className}
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: 76,
        background: 'var(--bg-soft)',
        borderTop: '1px solid var(--line)',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'stretch',
        zIndex: 40,
        padding: '8px 0 0',
      }}
    >
      {TAB_ENTRIES.map((entry) => {
        const isActive = entry.key === active;
        return (
          <button
            key={entry.key}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onChange(entry.key)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: isActive ? 'var(--terra)' : 'var(--muted)',
              transition: 'color 200ms var(--ease-smooth)',
              padding: '4px 0',
              minWidth: 44,
              minHeight: 44,
            }}
          >
            <Icon name={entry.icon} size={22} />
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                lineHeight: 1,
                display: 'block',
              }}
            >
              {entry.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
