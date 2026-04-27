/**
 * TabBarPreview — /__preview/TabBar
 *
 * 5개 active 변형 + onChange 동작 시연.
 * Interactive instance는 페이지 하단 fixed TabBar로 동작.
 * Static variants는 인라인 컨테이너 내에서 mock-up으로 시연.
 */

import { useState } from 'react';
import TabBar, { TabKey } from '@/components/web/TabBar';
import Icon from '@/components/ui/Icon';

const TAB_KEYS: readonly TabKey[] = ['library', 'store', 'notes', 'exam', 'profile'];

const LABEL_MAP: Record<TabKey, string> = {
  library: '서재',
  store: '서점',
  notes: '노트',
  exam: '시험',
  profile: '프로필',
};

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

export default function TabBarPreview() {
  const [interactive, setInteractive] = useState<TabKey>('library');

  return (
    <>
      <main
        style={{
          minHeight: '100vh',
          background: 'var(--bg)',
          fontFamily: 'var(--font-body)',
          color: 'var(--ink)',
          padding: '40px 24px 100px',
        }}
      >
        {/* Page header */}
        <header style={{ marginBottom: 40 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
            }}
          >
            TabBar
          </h1>
          <p
            style={{
              margin: '8px 0 0',
              fontSize: 13,
              color: 'var(--muted)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            spec §4.3 — Mobile Bottom Navigation (web variant)
          </p>
        </header>

        {/* Section 1: Interactive */}
        <section style={{ marginBottom: 56 }}>
          <h2
            style={{
              margin: '0 0 8px',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--muted)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Interactive
          </h2>
          <p
            style={{
              margin: '0 0 4px',
              fontSize: 12,
              color: 'var(--ink)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            active: <strong>{interactive}</strong> ({LABEL_MAP[interactive]})
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 12,
              color: 'var(--muted)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            페이지 하단 fixed TabBar를 클릭해 active 항목을 변경하세요.
          </p>
        </section>

        {/* Section 2: All 5 active variants */}
        <section>
          <h2
            style={{
              margin: '0 0 20px',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--muted)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            5 Active Variants (static mock-up)
          </h2>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {TAB_KEYS.map((key) => (
              <div key={key}>
                <p
                  style={{
                    margin: '0 0 8px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--muted)',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  active=&quot;{key}&quot; ({LABEL_MAP[key]})
                </p>
                <MockTabBar active={key} />
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Live interactive fixed TabBar */}
      <TabBar active={interactive} onChange={setInteractive} />
    </>
  );
}

/**
 * Mock variant — renders the tab bar visuals within a bounded phone-width
 * container for the static showcase section.
 */
function MockTabBar({ active }: { readonly active: TabKey }) {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 393,
        height: 76,
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid var(--line)',
        position: 'relative',
      }}
    >
      <nav
        role="navigation"
        aria-label={`tab preview — active ${LABEL_MAP[active]}`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'var(--bg-soft)',
          borderTop: '1px solid var(--line)',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'stretch',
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
              disabled
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                background: 'transparent',
                border: 'none',
                cursor: 'default',
                color: isActive ? 'var(--terra)' : 'var(--muted)',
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
    </div>
  );
}
