/**
 * TopBarPreview — /__preview/TopBar
 *
 * Admin + Store 두 variant 토글 시연.
 * - breadcrumb 변형 (3가지)
 * - cartCount 변형 (0 / 3 / 12)
 * - Cmd+K / Ctrl+K 동작 안내 + 실 단축키 동작 (TopBar 내 useEffect)
 * - onSearch 콜백 로그 표시
 */

import { useState } from 'react';
import TopBar from '@/components/web/TopBar';

const BREADCRUMB_SAMPLES = [
  ['Admin', 'Dashboard'],
  ['Admin', 'Books'],
  ['Admin', 'Users', '김철수'],
];

export default function TopBarPreview() {
  const [variant, setVariant] = useState<'admin' | 'store'>('admin');
  const [breadcrumbIdx, setBreadcrumbIdx] = useState(0);
  const [cartCount, setCartCount] = useState(3);
  const [searchValue, setSearchValue] = useState('');
  const [lastSearch, setLastSearch] = useState('');

  return (
    <main
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        fontFamily: 'var(--font-body)',
        color: 'var(--ink)',
      }}
    >
      {/* TopBar — sticky, renders at top */}
      <TopBar
        variant={variant}
        breadcrumb={BREADCRUMB_SAMPLES[breadcrumbIdx]}
        cartCount={cartCount}
        menuItems={['토익', '토플', 'JLPT', '자격증', '어학']}
        searchValue={searchValue}
        onSearch={(q) => {
          setSearchValue(q);
          setLastSearch(q);
        }}
        onLogin={() => alert('로그인 클릭')}
      />

      {/* Controls below the sticky bar */}
      <div
        style={{
          maxWidth: 760,
          margin: '0 auto',
          padding: '40px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
        }}
      >
        {/* Title */}
        <section aria-labelledby="preview-title">
          <h1
            id="preview-title"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'var(--text-h1)',
              letterSpacing: 'var(--ls-head)',
              color: 'var(--ink)',
              margin: '0 0 8px',
            }}
          >
            TopBar
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-body)',
              color: 'var(--muted)',
              margin: 0,
            }}
          >
            spec §5.2 · Admin + Store 두 variant. height 64px 고정. sticky top. Cmd+K / Ctrl+K 단축키로 검색 포커스.
          </p>
        </section>

        {/* Variant toggle */}
        <section aria-labelledby="variant-label">
          <h2
            id="variant-label"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              color: 'var(--muted)',
              letterSpacing: 'var(--ls-label)',
              textTransform: 'uppercase',
              margin: '0 0 12px',
            }}
          >
            Variant
          </h2>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['admin', 'store'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVariant(v)}
                style={{
                  padding: '8px 20px',
                  borderRadius: 'var(--radius-pill)',
                  border: variant === v ? 'none' : '1px solid var(--line)',
                  background: variant === v ? 'var(--terra)' : 'transparent',
                  color: variant === v ? 'var(--bg-soft)' : 'var(--ink)',
                  fontSize: 'var(--text-caption)',
                  fontWeight: 600,
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer',
                  transition: 'background var(--dur-instant) var(--ease-smooth)',
                  minHeight: 44,
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </section>

        {/* Admin: breadcrumb variants */}
        {variant === 'admin' && (
          <section aria-labelledby="bc-label">
            <h2
              id="bc-label"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-data)',
                color: 'var(--muted)',
                letterSpacing: 'var(--ls-label)',
                textTransform: 'uppercase',
                margin: '0 0 12px',
              }}
            >
              Breadcrumb
            </h2>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {BREADCRUMB_SAMPLES.map((bc, i) => (
                <button
                  key={bc.join('/')}
                  type="button"
                  onClick={() => setBreadcrumbIdx(i)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-pill)',
                    border: breadcrumbIdx === i ? 'none' : '1px solid var(--line)',
                    background: breadcrumbIdx === i ? 'var(--terra-bg)' : 'transparent',
                    color: breadcrumbIdx === i ? 'var(--terra)' : 'var(--ink-soft)',
                    fontSize: 'var(--text-caption)',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    minHeight: 36,
                  }}
                >
                  {bc.join(' / ')}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Store: cartCount variants */}
        {variant === 'store' && (
          <section aria-labelledby="cart-label">
            <h2
              id="cart-label"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-data)',
                color: 'var(--muted)',
                letterSpacing: 'var(--ls-label)',
                textTransform: 'uppercase',
                margin: '0 0 12px',
              }}
            >
              Cart Count
            </h2>
            <div style={{ display: 'flex', gap: 8 }}>
              {[0, 3, 12, 100].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCartCount(c)}
                  style={{
                    padding: '6px 16px',
                    borderRadius: 'var(--radius-pill)',
                    border: cartCount === c ? 'none' : '1px solid var(--line)',
                    background: cartCount === c ? 'var(--terra-bg)' : 'transparent',
                    color: cartCount === c ? 'var(--terra)' : 'var(--ink-soft)',
                    fontSize: 'var(--text-caption)',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    minHeight: 36,
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Keyboard shortcut guide */}
        <section
          aria-labelledby="kbd-label"
          style={{
            padding: 16,
            background: 'var(--bg-sunken)',
            borderRadius: 'var(--radius-card)',
            border: '1px solid var(--line)',
          }}
        >
          <h2
            id="kbd-label"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              color: 'var(--muted)',
              letterSpacing: 'var(--ls-label)',
              textTransform: 'uppercase',
              margin: '0 0 10px',
            }}
          >
            Keyboard Shortcut
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-caption)',
              color: 'var(--ink-soft)',
              margin: '0 0 8px',
            }}
          >
            위 TopBar 의 검색 인풋으로 포커스를 이동시키려면:
          </p>
          <ul
            style={{
              margin: 0,
              padding: '0 0 0 16px',
              fontSize: 'var(--text-caption)',
              color: 'var(--ink-soft)',
              fontFamily: 'var(--font-body)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <li>
              Mac: <kbd style={{ fontFamily: 'var(--font-mono)', background: 'var(--bg-soft)', border: '1px solid var(--line)', borderRadius: 4, padding: '1px 6px' }}>⌘K</kbd>
            </li>
            <li>
              Windows / Linux: <kbd style={{ fontFamily: 'var(--font-mono)', background: 'var(--bg-soft)', border: '1px solid var(--line)', borderRadius: 4, padding: '1px 6px' }}>Ctrl+K</kbd>
            </li>
          </ul>
        </section>

        {/* Search log */}
        {lastSearch && (
          <section aria-live="polite">
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-caption)',
                color: 'var(--muted)',
              }}
            >
              마지막 검색어:{' '}
              <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>
                {lastSearch}
              </strong>
            </p>
          </section>
        )}

        {/* Spacer so page is scrollable to test sticky behavior */}
        <div
          aria-hidden="true"
          style={{ height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-caption)',
              color: 'var(--muted)',
              textAlign: 'center',
            }}
          >
            스크롤 영역 — sticky top 동작 확인용
          </p>
        </div>
      </div>
    </main>
  );
}
