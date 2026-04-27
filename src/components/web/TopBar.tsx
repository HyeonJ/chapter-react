/**
 * TopBar — spec §5.2 (Web shared)
 *
 * Two variants in a single component:
 *   admin  — breadcrumb · global search · notification bell · space switcher
 *   store  — Lockup · horizontal nav menu · search toggle · cart · login · admin link
 *
 * Height: 64px fixed. Sticky top. bg: var(--bg-soft). border-bottom: 1px var(--line).
 * Cmd+K / Ctrl+K shortcut focuses the search input (both variants).
 *
 * Imports: Lockup, Icon, Input — never inlined.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lockup from '@/components/brand/Lockup';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';

// ─────────────────────────────────────────────
// Props
// ─────────────────────────────────────────────

export interface TopBarProps {
  /** Switch between admin and store layout */
  readonly variant?: 'admin' | 'store';

  // ── Admin-specific ──────────────────────────
  /** Breadcrumb segments, e.g. ['Admin', 'Dashboard'] — joined with ' / ' */
  readonly breadcrumb?: string[];

  // ── Store-specific ──────────────────────────
  /** Cart item count; renders a badge when > 0 */
  readonly cartCount?: number;
  /** Called when the login button is clicked */
  readonly onLogin?: () => void;
  /** Horizontal menu labels; defaults to 5 standard items */
  readonly menuItems?: string[];

  // ── Common ───────────────────────────────────
  /** Called with the search query string on change */
  readonly onSearch?: (q: string) => void;
  /** Controlled search input value */
  readonly searchValue?: string;

  readonly className?: string;
}

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────

const DEFAULT_MENU_ITEMS = ['토익', '토플', 'JLPT', '자격증', '어학'];

// ─────────────────────────────────────────────
// Shared inline style helpers (token-only)
// ─────────────────────────────────────────────

const ROOT_STYLE: React.CSSProperties = {
  width: '100%',
  height: 64,
  padding: '0 24px',
  display: 'flex',
  alignItems: 'center',
  position: 'sticky',
  top: 0,
  zIndex: 50,
  backgroundColor: 'var(--bg-soft)',
  borderBottom: '1px solid var(--line)',
  boxSizing: 'border-box',
  flexShrink: 0,
};

// ─────────────────────────────────────────────
// Admin Breadcrumb sub-component
// ─────────────────────────────────────────────

interface BreadcrumbProps {
  readonly segments: string[];
}

function Breadcrumb({ segments }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" style={{ flexShrink: 0 }}>
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          listStyle: 'none',
          margin: 0,
          padding: 0,
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',  // 11px
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-label)',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          gap: 2,
        }}
      >
        {segments.map((seg, i) => (
          <React.Fragment key={seg}>
            {i > 0 && (
              <li
                aria-hidden="true"
                style={{
                  margin: '0 6px',
                  color: 'var(--muted)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-data)',
                }}
              >
                /
              </li>
            )}
            <li
              style={{
                color: i === segments.length - 1 ? 'var(--ink)' : 'var(--muted)',
              }}
            >
              {seg}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}

// ─────────────────────────────────────────────
// Admin variant layout
// ─────────────────────────────────────────────

interface AdminTopBarInnerProps {
  readonly breadcrumb: string[];
  readonly searchValue: string;
  readonly onSearch: (q: string) => void;
  readonly searchInputRef: React.RefObject<HTMLInputElement>;
}

function AdminTopBarInner({
  breadcrumb,
  searchValue,
  onSearch,
  searchInputRef,
}: AdminTopBarInnerProps) {
  return (
    <>
      {/* Left: breadcrumb */}
      <Breadcrumb segments={breadcrumb} />

      {/* Center: global search */}
      <div
        style={{
          flex: 1,
          maxWidth: 420,
          margin: '0 auto',
        }}
      >
        {/*
          We wrap Input with a ref-forwarding shim because Input doesn't
          expose a ref prop. We attach the ref to the underlying <div> wrapper
          and programmatically focus the child <input> via querySelector.
          The ref is stored on the wrapper div below; onFocus is triggered
          by the keyboard shortcut handler in the parent.
        */}
        <div ref={searchInputRef as unknown as React.RefObject<HTMLDivElement>}>
          <Input
            variant="search"
            size="sm"
            leadingIcon="search"
            placeholder="검색 · ⌘K"
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
            aria-label="관리자 글로벌 검색"
          />
        </div>
      </div>

      {/* Right: notification bell + space switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        {/* Notification bell */}
        <button
          type="button"
          aria-label="알림"
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-pill)',
            background: 'transparent',
            border: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <Icon name="chat" size={16} color="var(--ink)" />
          {/* Notification dot */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 7,
              right: 7,
              width: 7,
              height: 7,
              borderRadius: 'var(--radius-pill)',
              backgroundColor: 'var(--terra)',
              border: '1.5px solid var(--bg-soft)',
            }}
          />
        </button>

        {/* Space switcher: → Store */}
        <button
          type="button"
          style={{
            height: 34,
            padding: '0 14px',
            borderRadius: 'var(--radius-pill)',
            background: 'transparent',
            border: '1px solid var(--line-strong)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 'var(--text-caption)',
            fontWeight: 'var(--fw-semi)' as React.CSSProperties['fontWeight'],
            fontFamily: 'var(--font-body)',
            color: 'var(--ink)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          Store
          <Icon name="chevron-right" size={13} color="var(--ink)" />
        </button>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// Store variant layout
// ─────────────────────────────────────────────

interface StoreTopBarInnerProps {
  readonly menuItems: string[];
  readonly cartCount: number;
  readonly onLogin?: () => void;
  readonly searchValue: string;
  readonly onSearch: (q: string) => void;
  readonly searchInputRef: React.RefObject<HTMLInputElement>;
}

function StoreTopBarInner({
  menuItems,
  cartCount,
  onLogin,
  searchValue,
  onSearch,
  searchInputRef,
}: StoreTopBarInnerProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearchToggle = useCallback(() => {
    setSearchOpen((prev) => !prev);
  }, []);

  // When search opens, focus the input
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      const input = (searchInputRef.current as unknown as HTMLElement).querySelector('input');
      input?.focus();
    }
  }, [searchOpen, searchInputRef]);

  return (
    <>
      {/* Left: Lockup */}
      <div style={{ flexShrink: 0 }}>
        <Lockup size="sm" />
      </div>

      {/* Center: horizontal nav menu */}
      <nav aria-label="Main" style={{ flexShrink: 0 }}>
        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {menuItems.map((item) => (
            <li key={item}>
              <button
                type="button"
                style={{
                  padding: '6px 10px',
                  background: 'none',
                  border: 'none',
                  fontSize: 'var(--text-body)',
                  fontWeight: 'var(--fw-medium)' as React.CSSProperties['fontWeight'],
                  fontFamily: 'var(--font-body)',
                  color: 'var(--ink-soft)',
                  cursor: 'pointer',
                  borderRadius: 6,
                  transition: 'color var(--dur-instant) var(--ease-smooth)',
                  whiteSpace: 'nowrap',
                  minHeight: 44,
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--terra)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--ink-soft)';
                }}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Spacer */}
      <div style={{ flex: 1 }} aria-hidden="true" />

      {/* Right: search toggle, cart, login, Admin link */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>

        {/* Search: toggleable input */}
        {searchOpen ? (
          <div
            ref={searchInputRef as unknown as React.RefObject<HTMLDivElement>}
            style={{ width: 220 }}
          >
            <Input
              variant="search"
              size="sm"
              leadingIcon="search"
              placeholder="검색 · ⌘K"
              value={searchValue}
              onChange={(e) => onSearch(e.target.value)}
              aria-label="스토어 검색"
            />
          </div>
        ) : (
          <button
            type="button"
            aria-label="검색 열기"
            onClick={handleSearchToggle}
            style={{
              width: 36,
              height: 36,
              borderRadius: 'var(--radius-pill)',
              background: 'transparent',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <Icon name="search" size={18} color="var(--ink)" />
          </button>
        )}

        {/* Cart */}
        <button
          type="button"
          aria-label={cartCount > 0 ? `장바구니 ${cartCount}개` : '장바구니'}
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-pill)',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <Icon name="store" size={18} color="var(--ink)" />
          {cartCount > 0 && (
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 3,
                right: 3,
                minWidth: 16,
                height: 16,
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--terra)',
                color: 'var(--bg-soft)',
                fontSize: 10,
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 3px',
                lineHeight: 1,
              }}
            >
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </button>

        {/* Login */}
        <button
          type="button"
          onClick={onLogin}
          style={{
            padding: '6px 12px',
            minHeight: 36,
            background: 'transparent',
            border: 'none',
            fontSize: 'var(--text-caption)',
            fontWeight: 'var(--fw-medium)' as React.CSSProperties['fontWeight'],
            fontFamily: 'var(--font-body)',
            color: 'var(--ink)',
            cursor: 'pointer',
            borderRadius: 'var(--radius-pill)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          로그인
        </button>

        {/* Admin → link */}
        <button
          type="button"
          style={{
            height: 34,
            padding: '0 14px',
            borderRadius: 'var(--radius-pill)',
            background: 'transparent',
            border: '1px solid var(--line-strong)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 'var(--text-caption)',
            fontWeight: 'var(--fw-semi)' as React.CSSProperties['fontWeight'],
            fontFamily: 'var(--font-body)',
            color: 'var(--ink)',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          Admin
          <Icon name="chevron-right" size={13} color="var(--ink)" />
        </button>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// TopBar (main export)
// ─────────────────────────────────────────────

export default function TopBar({
  variant = 'admin',
  breadcrumb = ['Admin', 'Dashboard'],
  cartCount = 0,
  onLogin,
  menuItems = DEFAULT_MENU_ITEMS,
  onSearch,
  searchValue = '',
  className,
}: TopBarProps) {
  const searchWrapperRef = useRef<HTMLInputElement>(null);

  const handleSearch = useCallback(
    (q: string) => {
      onSearch?.(q);
    },
    [onSearch],
  );

  // Cmd+K / Ctrl+K — global shortcut to focus the search input
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (searchWrapperRef.current) {
          const el = (searchWrapperRef.current as unknown as HTMLElement).querySelector('input');
          el?.focus();
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      role="banner"
      style={{ ...ROOT_STYLE }}
      className={className}
    >
      {variant === 'admin' ? (
        <AdminTopBarInner
          breadcrumb={breadcrumb}
          searchValue={searchValue}
          onSearch={handleSearch}
          searchInputRef={searchWrapperRef}
        />
      ) : (
        <StoreTopBarInner
          menuItems={menuItems}
          cartCount={cartCount}
          onLogin={onLogin}
          searchValue={searchValue}
          onSearch={handleSearch}
          searchInputRef={searchWrapperRef}
        />
      )}
    </header>
  );
}
