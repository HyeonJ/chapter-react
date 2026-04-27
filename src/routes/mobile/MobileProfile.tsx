/**
 * MobileProfile — /mobile/profile
 *
 * Mobile Profile screen (393px design base).
 * Renders inside MobileLayout (provides max-width 480px container + TabBar).
 *
 * Sections (top → bottom):
 *   1. Header — avatar circle + h1 이름 + email caption
 *   2. Stats 3-grid — Card × 3 (누적 학습 / 읽은 책 / 뱃지)
 *   3. Menu nav — ul/li <button> rows: Icon + label + chevron
 *   4. 로그아웃 Button (outlined, fullWidth)
 *
 * brand guardrails:
 *   ✓ Stamp 0개 (Profile 화면은 0개)
 *   ✓ No gradient, no drop-shadow > --shadow-1
 *   ✓ No emoji as icon
 *   ✓ No left colored border card
 *   ✓ Token-only colors
 *   ✓ required_imports: Card, Button, Icon all used
 *   ✓ TabBar not imported directly (MobileLayout provides it)
 *   ✓ <main> + <h1> semantic structure
 */

import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';

/* ─────────────── data ─────────────── */

interface StatEntry {
  readonly value: string;
  readonly label: string;
}

const STATS: readonly StatEntry[] = [
  { value: '128h', label: '누적 학습' },
  { value: '24권', label: '읽은 책' },
  { value: '7개', label: '뱃지' },
];

interface MenuItem {
  readonly icon: string;
  readonly label: string;
}

const MENU_ITEMS: readonly MenuItem[] = [
  { icon: 'bookmark', label: '즐겨찾기' },
  { icon: 'copy', label: '다운로드' },
  { icon: 'stats', label: '학습 통계' },
  { icon: 'mail', label: '문의·피드백' },
  { icon: 'profile', label: '계정 설정' },
  { icon: 'globe', label: '이용약관 · 개인정보' },
];

/* ─────────────── sub-components ─────────────── */

/** Avatar circle: 80×80, terra bg, initials in --bg Bricolage 800 32px */
function Avatar(): React.ReactElement {
  return (
    <div
      aria-hidden="true"
      style={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: 'var(--terra)',
        color: 'var(--bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 32,
        letterSpacing: '-0.02em',
        flexShrink: 0,
      }}
    >
      KH
    </div>
  );
}

/** Single stat card in the 3-column grid */
function StatCard({ value, label }: StatEntry): React.ReactElement {
  return (
    <Card elevation="1" padding="sm" surface="default">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: '-0.03em',
            color: 'var(--ink)',
            lineHeight: 1,
          }}
        >
          {value}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-label)',
            fontWeight: 500,
            letterSpacing: 'var(--ls-label)',
            textTransform: 'uppercase',
            color: 'var(--muted)',
          }}
        >
          {label}
        </span>
      </div>
    </Card>
  );
}

/* ─────────────── main page ─────────────── */

export default function MobileProfile(): React.ReactElement {
  return (
    <main
      style={{
        width: '100%',
        padding: '20px 20px 32px',
        fontFamily: 'var(--font-body)',
        color: 'var(--ink)',
        WebkitFontSmoothing: 'antialiased',
        textRendering: 'optimizeLegibility',
      }}
    >
      {/* ── 1. Header ── */}
      <header
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          marginBottom: 24,
          paddingTop: 8,
        }}
      >
        <Avatar />

        <h1
          style={{
            fontFamily: 'var(--font-body)', /* Korean: Pretendard 800 per spec (Bricolage lacks Hangul) */
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: 'var(--ls-head)',
            color: 'var(--ink)',
            margin: 0,
            textWrap: 'balance',
          } as React.CSSProperties}
        >
          김학습
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-caption)',
            fontWeight: 500,
            color: 'var(--muted)',
            letterSpacing: 'var(--ls-data)',
            margin: 0,
          }}
        >
          20240427@chapter.kr
        </p>
      </header>

      {/* ── 2. Stats 3-grid ── */}
      <section
        aria-label="학습 통계"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
          marginBottom: 16,
        }}
      >
        {STATS.map((stat) => (
          <StatCard key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </section>

      {/* ── 3. Menu nav ── */}
      <nav aria-label="설정 메뉴" style={{ marginBottom: 20 }}>
        <Card elevation="1" padding="none" surface="default">
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            {MENU_ITEMS.map((item, index) => {
              const isLast = index === MENU_ITEMS.length - 1;
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      width: '100%',
                      padding: '14px 16px',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: isLast ? 'none' : '1px solid var(--line)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      minHeight: 52, /* tap target ≥ 44px */
                      transition: `background-color var(--dur-fast) var(--ease-smooth)`,
                    }}
                    aria-label={item.label}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-soft)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    {/* Leading icon */}
                    <Icon
                      name={item.icon}
                      size={20}
                      color="var(--muted)"
                      aria-hidden={true}
                    />

                    {/* Label */}
                    <span
                      style={{
                        flex: 1,
                        fontFamily: 'var(--font-body)',
                        fontSize: 'var(--text-body)',
                        fontWeight: 500,
                        color: 'var(--ink)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {item.label}
                    </span>

                    {/* Trailing chevron */}
                    <Icon
                      name="chevron-right"
                      size={16}
                      color="var(--muted)"
                      aria-hidden={true}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>
      </nav>

      {/* ── 4. 로그아웃 ── */}
      <Button
        variant="outlined"
        size="md"
        fullWidth
      >
        로그아웃
      </Button>
    </main>
  );
}
