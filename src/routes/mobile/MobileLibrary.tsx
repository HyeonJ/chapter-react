/**
 * MobileLibrary — /mobile/library
 *
 * Mobile Library screen (393px design base).
 * Renders inside MobileLayout (provides max-width 480px container + TabBar).
 *
 * Sections (top → bottom):
 *   1. Header greeting — h2 + mono date caption
 *   2. Hero — fluid "Chapter 7" + sub
 *   3. Stats grid — 2-col: TODAY / STREAK
 *   4. Today's mission card — with Stamp '2/3'
 *   5. My Library — book list with BookCover + Progressbar
 *
 * brand guardrails:
 *   ✓ Stamp screen-max 1 (mission card only)
 *   ✓ Hero: Pretendard 800, fluid clamp(56px, 21vw, 82px)
 *   ✓ No gradient, no drop-shadow > --shadow-1
 *   ✓ No emoji as icon
 *   ✓ No left colored border card
 *   ✓ Token-only colors
 */

import React from 'react';
import BookCover from '@/components/domain/BookCover';
import Progressbar from '@/components/domain/Progressbar';
import Stamp from '@/components/ui/Stamp';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';

/* ─────────────── dummy data ─────────────── */

interface BookEntry {
  readonly id: number;
  readonly title: string;
  readonly publisher: string;
  readonly color: 'terra' | 'deepRed' | 'sage' | 'ink' | 'olive' | 'slate';
  readonly currentPage: number;
  readonly totalPages: number;
  readonly pct: number;
}

const BOOKS: readonly BookEntry[] = [
  {
    id: 1,
    title: '해커스 토익 RC 1200제',
    publisher: '해커스어학원',
    color: 'terra',
    currentPage: 142,
    totalPages: 310,
    pct: 46,
  },
  {
    id: 2,
    title: 'ETS TOEIC 정기시험 기출문제집',
    publisher: 'ETS코리아',
    color: 'ink',
    currentPage: 28,
    totalPages: 240,
    pct: 12,
  },
  {
    id: 3,
    title: '시나공 토익 VOCA 22000',
    publisher: '길벗',
    color: 'sage',
    currentPage: 156,
    totalPages: 200,
    pct: 78,
  },
  {
    id: 4,
    title: 'YBM 토익 750+',
    publisher: 'YBM',
    color: 'deepRed',
    currentPage: 45,
    totalPages: 280,
    pct: 16,
  },
];

/* ─────────────── sub-components ─────────────── */

/** Hand-drawn tilted check mark — spec §9 "Check mark appearance" */
function HandCheck(): React.ReactElement {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 32 32"
      aria-hidden="true"
      style={{
        display: 'block',
        flexShrink: 0,
        transform: 'rotate(-8deg)', /* --rot-check */
        color: 'var(--terra)',
      }}
    >
      <path
        d="M5 17 Q 8 20 12 24 Q 18 14 28 6"
        stroke="var(--terra)"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─────────────── main page ─────────────── */

export default function MobileLibrary(): React.ReactElement {
  return (
    <main
      style={{
        width: '100%',
        padding: '16px 20px 24px',
        fontFamily: 'var(--font-body)',
        color: 'var(--ink)',
        WebkitFontSmoothing: 'antialiased',
        textRendering: 'optimizeLegibility',
      }}
    >
      {/* ── 1. Header greeting ── */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 8,
          marginBottom: 16,
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 'var(--fw-medium)' as React.CSSProperties['fontWeight'],
            fontSize: 'var(--text-body)',
            color: 'var(--muted)',
            letterSpacing: '-0.01em',
            margin: 0,
          }}
        >
          안녕하세요, 김학습님
        </h2>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            fontWeight: 500,
            color: 'var(--muted)',
            letterSpacing: 'var(--ls-data)',
            textTransform: 'uppercase',
          }}
        >
          2026.04.27 화
        </span>
      </header>

      {/* ── 2. Hero ── */}
      <section aria-label="현재 읽는 챕터">
        {/* kicker */}
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-label)',
            fontWeight: 500,
            letterSpacing: 'var(--ls-label)',
            color: 'var(--muted)',
            textTransform: 'uppercase',
            margin: '0 0 6px 0',
          }}
        >
          지금 읽는 챕터
        </p>
        {/* Hero number — Korean display: Pretendard 800, fluid clamp */}
        <p
          style={{
            fontFamily: 'var(--font-body)', /* Pretendard — Hangul display per spec */
            fontWeight: 800,
            /* fluid clamp(56px, 21vw, 82px) — spec safe-max 82px on 393px */
            fontSize: 'clamp(56px, 21vw, 82px)',
            lineHeight: 0.9,
            letterSpacing: '-0.04em',
            margin: '0 0 8px 0',
            textWrap: 'balance',
          } as React.CSSProperties}
        >
          Chapter{' '}
          <span style={{ color: 'var(--terra)' }}>7</span>
        </p>
        {/* sub copy */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-caption)',
            fontWeight: 500,
            color: 'var(--muted)',
            letterSpacing: '-0.01em',
            margin: 0,
          }}
        >
          해커스 토익 RC · Part 7
        </p>
      </section>

      {/* ── 3. Stats grid ── */}
      <section
        aria-label="학습 통계"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          marginTop: 20,
          marginBottom: 16,
        }}
      >
        {/* TODAY card — terra bg */}
        <div
          style={{
            background: 'var(--terra)',
            color: 'var(--bg)',
            borderRadius: 'var(--radius-card)',
            padding: '14px 14px 12px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: 96,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-label)',
              fontWeight: 600,
              letterSpacing: 'var(--ls-label)',
              textTransform: 'uppercase',
              opacity: 0.92,
              display: 'block',
            }}
          >
            TODAY
          </span>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 800,
                fontSize: 28,
                lineHeight: 1,
                letterSpacing: '-0.035em',
                display: 'flex',
                alignItems: 'baseline',
                gap: 2,
              }}
            >
              <span>23</span>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                }}
              >
                분
              </span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-data)',
                letterSpacing: 'var(--ls-data)',
                textTransform: 'uppercase',
                opacity: 0.75,
                display: 'block',
                marginTop: 2,
              }}
            >
              오늘 학습
            </span>
          </div>
        </div>

        {/* STREAK card — butter bg */}
        <div
          style={{
            background: 'var(--butter)',
            color: 'var(--ink)',
            borderRadius: 'var(--radius-card)',
            padding: '14px 14px 12px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: 96,
            position: 'relative',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-label)',
              fontWeight: 600,
              letterSpacing: 'var(--ls-label)',
              textTransform: 'uppercase',
              opacity: 0.75,
              display: 'block',
            }}
          >
            STREAK
          </span>
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 800,
                  fontSize: 28,
                  lineHeight: 1,
                  letterSpacing: '-0.035em',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 2,
                }}
              >
                <span>15</span>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: '-0.01em',
                    color: 'var(--muted)',
                  }}
                >
                  일
                </span>
              </div>
              {/* Hand check icon — spec §9: rotate -8deg, terra color */}
              <HandCheck />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-data)',
                letterSpacing: 'var(--ls-data)',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                display: 'block',
                marginTop: 2,
              }}
            >
              연속 학습
            </span>
          </div>
        </div>
      </section>

      {/* ── 4. Today's mission card ── */}
      <section aria-label="오늘의 미션">
        {/* Card with relative position for Stamp absolute placement */}
        <div style={{ position: 'relative' }}>
          <Card elevation="1" padding="lg">
            {/* Stamp — absolute top-right — screen max 1 (this is the only one) */}
            <div
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 10,
              }}
            >
              <Stamp rotation={4} variant="terracotta" animateOnMount>
                2 / 3
              </Stamp>
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-label)',
                fontWeight: 600,
                letterSpacing: 'var(--ls-label)',
                color: 'var(--muted)',
                textTransform: 'uppercase',
                margin: '0 0 6px 0',
              }}
            >
              오늘의 미션
            </h3>

            {/* Mission title — Pretendard 800 (Korean) */}
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 800,
                fontSize: 'var(--text-h2)',
                letterSpacing: 'var(--ls-head)',
                color: 'var(--ink)',
                lineHeight: 1.2,
                margin: '0 0 12px 0',
                /* reserve space for Stamp on the right */
                paddingRight: 60,
              }}
            >
              Chapter 7 - Reading Comprehension
            </p>

            <Progressbar
              value={66}
              size="md"
              showLabel
              currentPage={2}
              totalPages={3}
              ariaLabel="오늘의 미션 진도"
            />
          </Card>
        </div>
      </section>

      {/* ── 5. My Library ── */}
      <section
        aria-label="내 서재"
        style={{ marginTop: 24 }}
      >
        {/* section header row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-label)',
              fontWeight: 600,
              letterSpacing: 'var(--ls-label)',
              color: 'var(--muted)',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            내 서재
          </h3>
          <button
            type="button"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 0',
              color: 'var(--terra)',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              fontWeight: 600,
              letterSpacing: 'var(--ls-data)',
              textTransform: 'uppercase',
              /* min tap target 44px via padding */
              minHeight: 44,
            }}
            aria-label="전체 서재 보기"
          >
            View all
            <Icon name="chevron-right" size={14} color="var(--terra)" />
          </button>
        </div>

        {/* Book list */}
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {BOOKS.map((book) => (
            <li key={book.id}>
              <button
                type="button"
                style={{
                  display: 'flex',
                  gap: 12,
                  width: '100%',
                  background: 'var(--bg-soft)',
                  borderRadius: 'var(--radius-card)',
                  padding: 12,
                  border: '1px solid var(--line)',
                  boxShadow: 'var(--shadow-1)',
                  alignItems: 'center',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: `transform var(--dur-fast) var(--ease-smooth)`,
                  /* min tap target height */
                  minHeight: 72,
                }}
                aria-label={`${book.title} 열기`}
              >
                {/* BookCover sm */}
                <BookCover
                  color={book.color}
                  title={book.title}
                  size="sm"
                  showLines
                />

                {/* Book meta */}
                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  {/* Book title */}
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-body)',
                      fontWeight: 700,
                      letterSpacing: '-0.015em',
                      color: 'var(--ink)',
                      lineHeight: 1.3,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      display: 'block',
                    }}
                  >
                    {book.title}
                  </span>

                  {/* Publisher — mono caption */}
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-data)',
                      fontWeight: 500,
                      color: 'var(--muted)',
                      letterSpacing: 'var(--ls-data)',
                      display: 'block',
                    }}
                  >
                    {book.publisher}
                  </span>

                  {/* Progressbar sm — inline progress */}
                  <Progressbar
                    value={book.pct}
                    size="sm"
                    showLabel
                    currentPage={book.currentPage}
                    totalPages={book.totalPages}
                    ariaLabel={`${book.title} 진도`}
                  />
                </div>

                {/* Chevron */}
                <Icon
                  name="chevron-right"
                  size={16}
                  color="var(--muted)"
                />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
