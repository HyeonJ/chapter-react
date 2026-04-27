/**
 * MobileStore — Mobile 서점 페이지
 *
 * 구조: Header (h1) → 검색바 → 카테고리 칩 → 베스트셀러 가로스크롤 → 전체 책 그리드
 *
 * Brand guardrails:
 *   - Stamp 1개 max (첫 번째 베스트셀러 카드만)
 *   - 가격: var(--font-mono)
 *   - 할인율 Pill: terra-soft
 *   - BookCover publisher color 다양하게
 *   - MobileLayout 안 동작 (TabBar 직접 import 없음)
 *   - <main> + <h1>/<h2> 시맨틱
 */

import { useState } from 'react';
import BookCover, { BookCoverColor } from '@/components/domain/BookCover';
import Input from '@/components/ui/Input';
import Pill from '@/components/ui/Pill';
import Stamp from '@/components/ui/Stamp';

// ── 데이터 ────────────────────────────────────────────────────────────────────

interface StoreBook {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly publisher: string;
  readonly color: BookCoverColor;
  /** 할인 후 실제 가격 */
  readonly price: number;
  /** 정가 (있으면 취소선) */
  readonly originalPrice?: number;
  /** 할인율 % (있으면 Pill 표시) */
  readonly discountPct?: number;
  readonly category: 'all' | 'toeic' | 'toefl' | 'jlpt' | 'hsk' | 'cert' | 'lang';
}

const STORE_BOOKS: readonly StoreBook[] = [
  {
    id: 'rc1200',
    title: '해커스 토익 RC 1200제',
    author: '해커스 어학연구소',
    publisher: '해커스',
    color: 'terra',
    price: 17820,
    originalPrice: 19800,
    discountPct: 10,
    category: 'toeic',
  },
  {
    id: 'ybm-gichul',
    title: 'YBM 토익 정기시험 기출문제집',
    author: 'YBM 편집부',
    publisher: 'YBM',
    color: 'deepRed',
    price: 18500,
    category: 'toeic',
  },
  {
    id: 'voca22',
    title: '시나공 토익 VOCA 22000',
    author: '정희자',
    publisher: '길벗',
    color: 'sage',
    price: 13515,
    originalPrice: 15900,
    discountPct: 15,
    category: 'toeic',
  },
  {
    id: 'ets-v1',
    title: 'ETS TOEIC 공식 문제집 Vol.1',
    author: 'ETS',
    publisher: 'ETS',
    color: 'ink',
    price: 22000,
    category: 'toeic',
  },
  {
    id: 'lc1000',
    title: '해커스 토익 실전 1000제 LC',
    author: '해커스 어학연구소',
    publisher: '해커스',
    color: 'terra',
    price: 16200,
    originalPrice: 18000,
    discountPct: 10,
    category: 'toeic',
  },
  {
    id: 'basic-toeic',
    title: '김대균 토익 BASIC',
    author: '김대균',
    publisher: '길벗이지톡',
    color: 'olive',
    price: 16500,
    category: 'toeic',
  },
  {
    id: 'toefl-ibt',
    title: 'TOEFL iBT 실전 모의고사',
    author: '해커스 어학연구소',
    publisher: '해커스',
    color: 'slate',
    price: 24000,
    originalPrice: 28000,
    discountPct: 14,
    category: 'toefl',
  },
  {
    id: 'jlpt-n2',
    title: 'JLPT N2 한권으로 합격',
    author: '길벗이지톡 편집부',
    publisher: '길벗이지톡',
    color: 'olive',
    price: 16800,
    category: 'jlpt',
  },
  {
    id: 'hsk5',
    title: 'HSK 5급 실전문제집',
    author: '시나공 편집팀',
    publisher: '길벗',
    color: 'sage',
    price: 17500,
    category: 'hsk',
  },
  {
    id: 'toeic-speaking',
    title: '파고다 토익스피킹 Lv.6',
    author: '파고다 편집부',
    publisher: '파고다',
    color: 'slate',
    price: 14900,
    originalPrice: 17900,
    discountPct: 17,
    category: 'lang',
  },
];

// 베스트셀러: 처음 4권
const BESTSELLERS = STORE_BOOKS.slice(0, 4);

// ── 카테고리 칩 ────────────────────────────────────────────────────────────────

interface ChipDef {
  readonly key: StoreBook['category'] | 'all';
  readonly label: string;
}

const CHIPS: readonly ChipDef[] = [
  { key: 'all',  label: '전체' },
  { key: 'toeic', label: '토익' },
  { key: 'toefl', label: '토플' },
  { key: 'jlpt',  label: 'JLPT' },
  { key: 'hsk',   label: 'HSK' },
  { key: 'cert',  label: '자격증' },
  { key: 'lang',  label: '어학' },
];

// ── 가격 포맷 ──────────────────────────────────────────────────────────────────

function formatKRW(n: number): string {
  return `₩${n.toLocaleString('ko-KR')}`;
}

// ── 베스트셀러 가로 스크롤 카드 ────────────────────────────────────────────────

interface BestsellerCardProps {
  readonly book: StoreBook;
  /** 첫 번째 카드만 true — Stamp '1' 표시 (1 max per screen) */
  readonly showStamp?: boolean;
}

function BestsellerCard({ book, showStamp = false }: BestsellerCardProps) {
  return (
    <article
      style={{
        flexShrink: 0,
        width: 120,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        position: 'relative',
      }}
    >
      {/* Stamp: 1개 max — 첫 카드만 */}
      {showStamp && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -6,
            right: -6,
            zIndex: 2,
          }}
        >
          <Stamp rotation={4} variant="terracotta" animateOnMount>
            BESTSELLER · 1위
          </Stamp>
        </div>
      )}
      <BookCover color={book.color} title={book.title} size="md" />
      {/* 제목 — mono caption */}
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-caption)',
          color: 'var(--ink)',
          lineHeight: 1.35,
          margin: 0,
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {book.title}
      </p>
      {/* 가격 — mono */}
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          fontWeight: 600,
          color: 'var(--terra)',
          letterSpacing: 'var(--ls-data)',
          margin: 0,
        }}
      >
        {formatKRW(book.price)}
      </p>
    </article>
  );
}

// ── 전체 책 그리드 카드 ────────────────────────────────────────────────────────

interface BookGridCardProps {
  readonly book: StoreBook;
}

function BookGridCard({ book }: BookGridCardProps) {
  return (
    <article
      style={{
        background: 'var(--bg-soft)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--radius-card)',
        padding: '10px',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        boxShadow: 'var(--shadow-1)',
        cursor: 'pointer',
      }}
    >
      {/* BookCover sm — 전체 너비로 */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <BookCover color={book.color} title={book.title} size="sm" />
      </div>
      {/* 제목 — 2줄 max */}
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '14px',
          fontWeight: 700,
          color: 'var(--ink)',
          lineHeight: 1.35,
          margin: 0,
          letterSpacing: '-0.01em',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          minHeight: '38px',
        }}
      >
        {book.title}
      </p>
      {/* 저자 — caption mono --muted */}
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-caption)',
          color: 'var(--muted)',
          margin: 0,
          letterSpacing: 'var(--ls-data)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {book.author}
      </p>
      {/* 가격 row: 정가 취소선 + 할인가 mono + Pill terra-soft */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          flexWrap: 'wrap',
          marginTop: 'auto',
        }}
      >
        {book.originalPrice && (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              color: 'var(--muted)',
              textDecoration: 'line-through',
              letterSpacing: 'var(--ls-data)',
            }}
          >
            {formatKRW(book.originalPrice)}
          </span>
        )}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-caption)',
            fontWeight: 600,
            color: 'var(--terra)',
            letterSpacing: 'var(--ls-data)',
          }}
        >
          {formatKRW(book.price)}
        </span>
        {book.discountPct && (
          <Pill variant="terra-soft" size="sm">
            {book.discountPct}% OFF
          </Pill>
        )}
      </div>
    </article>
  );
}

// ── MobileStore 페이지 ─────────────────────────────────────────────────────────

export default function MobileStore() {
  const [activeCategory, setActiveCategory] = useState<StoreBook['category'] | 'all'>('all');
  const [searchValue, setSearchValue] = useState('');

  const filteredBooks =
    activeCategory === 'all'
      ? STORE_BOOKS
      : STORE_BOOKS.filter((b) => b.category === activeCategory);

  return (
    <main
      style={{
        width: '100%',
        minHeight: '100%',
        background: 'var(--bg)',
        paddingBottom: 24,
        fontFamily: 'var(--font-body)',
        color: 'var(--ink)',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* ── Header ── */}
      <header
        style={{
          padding: '20px 20px 0',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'var(--text-h1)',
            letterSpacing: 'var(--ls-head)',
            color: 'var(--ink)',
            margin: '0 0 16px',
            lineHeight: 'var(--lh-head)',
          }}
        >
          서점
        </h1>

        {/* ── 검색바 ── */}
        <Input
          variant="search"
          size="md"
          leadingIcon="search"
          placeholder="제목·저자 검색"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          aria-label="책 검색"
        />
      </header>

      {/* ── 카테고리 칩 가로 스크롤 ── */}
      <div
        role="group"
        aria-label="카테고리 필터"
        style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          padding: '14px 20px 4px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {CHIPS.map((chip) => (
          <button
            key={chip.key}
            type="button"
            onClick={() => setActiveCategory(chip.key)}
            aria-pressed={activeCategory === chip.key}
            style={{
              flexShrink: 0,
              padding: '8px 14px',
              borderRadius: 'var(--radius-pill)',
              border: activeCategory === chip.key
                ? '1px solid var(--terra)'
                : '1px solid var(--line)',
              background: activeCategory === chip.key ? 'var(--terra)' : 'transparent',
              color: activeCategory === chip.key ? 'var(--bg)' : 'var(--ink-soft)',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-caption)',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              minHeight: 34,
              transition: 'background var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth)',
            }}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* ── 베스트셀러 섹션 ── */}
      <section
        aria-labelledby="bestsellers-heading"
        style={{ marginTop: 20, paddingLeft: 20 }}
      >
        <h2
          id="bestsellers-heading"
          style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 500,
            fontSize: 'var(--text-label)',
            letterSpacing: 'var(--ls-label)',
            color: 'var(--muted)',
            textTransform: 'uppercase',
            margin: '0 0 12px',
          }}
        >
          BESTSELLERS · 이번 주
        </h2>
        {/* 가로 스크롤 카드 로우 */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            overflowX: 'auto',
            paddingRight: 20,
            paddingBottom: 8,
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {BESTSELLERS.map((book, idx) => (
            <BestsellerCard
              key={book.id}
              book={book}
              showStamp={idx === 0}
            />
          ))}
        </div>
      </section>

      {/* ── 전체 책 그리드 ── */}
      <section
        aria-labelledby="allbooks-heading"
        style={{ marginTop: 28, padding: '0 20px' }}
      >
        <h2
          id="allbooks-heading"
          style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 500,
            fontSize: 'var(--text-label)',
            letterSpacing: 'var(--ls-label)',
            color: 'var(--muted)',
            textTransform: 'uppercase',
            margin: '0 0 12px',
          }}
        >
          ALL BOOKS
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
          }}
        >
          {filteredBooks.map((book) => (
            <BookGridCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </main>
  );
}
