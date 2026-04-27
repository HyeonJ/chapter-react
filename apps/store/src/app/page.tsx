'use client';

/**
 * StoreHome — Store Home Page (/)
 *
 * Migrated from apps/admin/src/routes/store/StoreHome.tsx (React Router → App Router).
 *
 * Layout (top→bottom):
 *   1. Hero — display copy + 3-stack BookCovers
 *   2. Category filter — Pill row (useState)
 *   3. FEATURED — weekly recommendation card grid
 *   4. BESTSELLERS — weekly bestseller grid
 *
 * SEO/metadata: layout.tsx provides root metadata. Per-page override unused
 * because StoreHome is the root /. Future Phase: split into server page.tsx
 * (metadata) + client child if heavier SEO required.
 */

import { useState } from 'react';
import {
  BookCover,
  Button,
  Pill,
  Icon,
  type BookCoverColor,
} from '@chapter/ui';

interface Book {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly publisher: string;
  readonly price: number;
  readonly color: BookCoverColor;
  readonly subject: string;
  readonly isBestseller?: boolean;
}

const BOOKS: readonly Book[] = [
  { id: 'b01', title: 'ETS TOEIC RC 1000',     author: 'ETS',           publisher: 'ETS',         price: 18000, color: 'ink',     subject: 'TOEIC', isBestseller: true },
  { id: 'b02', title: 'YBM TOEIC 750+',        author: 'YBM 편집부',    publisher: 'YBM',         price: 16500, color: 'deepRed', subject: 'TOEIC', isBestseller: true },
  { id: 'b03', title: '해커스 TOEIC RC',       author: '해커스 연구소', publisher: '해커스',      price: 17000, color: 'terra',   subject: 'TOEIC' },
  { id: 'b04', title: '시나공 JLPT N2',        author: '길벗 편집팀',   publisher: '시나공',      price: 14000, color: 'sage',    subject: 'JLPT' },
  { id: 'b05', title: '길벗이지톡 HSK 4급',     author: '길벗이지톡',    publisher: '길벗이지톡',  price: 15000, color: 'olive',   subject: 'HSK' },
  { id: 'b06', title: '시원스쿨 토플 Writing', author: '시원스쿨랩',    publisher: '시원스쿨',    price: 19000, color: 'slate',   subject: 'TOEFL' },
  { id: 'b07', title: 'ETS TOEIC LC 공식서',   author: 'ETS',           publisher: 'ETS',         price: 18000, color: 'ink',     subject: 'TOEIC' },
  { id: 'b08', title: '해커스 JLPT N3',        author: '해커스 일본어', publisher: '해커스',      price: 13500, color: 'terra',   subject: 'JLPT' },
  { id: 'b09', title: 'YBM TOEFL Reading',     author: 'YBM 편집부',    publisher: 'YBM',         price: 20000, color: 'deepRed', subject: 'TOEFL' },
  { id: 'b10', title: '시나공 HSK 5급',        author: '길벗 편집팀',   publisher: '시나공',      price: 16000, color: 'sage',    subject: 'HSK' },
  { id: 'b11', title: '파고다 TOEIC VOCA',     author: '파고다 어학원', publisher: '파고다',      price: 12000, color: 'slate',   subject: 'VOCA' },
  { id: 'b12', title: '길벗이지톡 스페인어',   author: '길벗이지톡',    publisher: '길벗이지톡',  price: 14500, color: 'olive',   subject: '어학' },
  { id: 'b13', title: '해커스 TOEIC 실전 모의',author: '해커스 연구소', publisher: '해커스',      price: 17500, color: 'terra',   subject: 'TOEIC', isBestseller: true },
  { id: 'b14', title: 'YBM JLPT N1 특급',      author: 'YBM 편집부',    publisher: 'YBM',         price: 21000, color: 'deepRed', subject: 'JLPT' },
];

const CATEGORIES = ['전체', '토익', '토플', 'JLPT', 'HSK', '자격증', '어학'] as const;
type Category = (typeof CATEGORIES)[number];

const HERO_BOOKS: Array<{
  color: BookCoverColor;
  title: string;
  rotate: string;
  translateX: string;
  translateY: string;
  zIndex: number;
}> = [
  { color: 'deepRed', title: 'YBM TOEIC', rotate: '-8deg', translateX: '-24px', translateY: '10px', zIndex: 1 },
  { color: 'ink',     title: 'ETS TOEIC', rotate:  '0deg', translateX:   '0px', translateY:  '0px', zIndex: 3 },
  { color: 'sage',    title: 'JLPT N2',   rotate:  '8deg', translateX:  '24px', translateY: '10px', zIndex: 2 },
];

export default function StoreHome() {
  const [activeCategory, setActiveCategory] = useState<Category>('전체');
  const featuredBooks = BOOKS.slice(0, 6);
  const bestsellerBooks = BOOKS.slice(0, 8);

  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      {/* HERO */}
      <section
        id="store-hero"
        aria-labelledby="hero-heading"
        style={{
          background: 'var(--bg-soft)',
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius-card)',
          padding: '48px 56px',
          overflow: 'hidden',
          marginBottom: 'var(--sp-8)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }} className="lg:flex-row lg:items-center">
          <div style={{ flex: '0 0 auto' }} className="lg:flex-1">
            <p
              aria-hidden="true"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-label)',
                fontWeight: 600,
                letterSpacing: 'var(--ls-label)',
                textTransform: 'uppercase',
                color: 'var(--terra)',
                margin: '0 0 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Icon name="store" size={14} color="var(--terra)" />
              THIS WEEK · 특가
            </p>
            <h1
              id="hero-heading"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 'var(--fw-black)' as React.CSSProperties['fontWeight'],
                fontSize: 'clamp(36px, 4vw, 52px)',
                letterSpacing: 'var(--ls-display)',
                lineHeight: 'var(--lh-tight)',
                color: 'var(--ink)',
                margin: '0 0 16px',
                textWrap: 'balance' as React.CSSProperties['textWrap'],
              }}
            >
              이번 챕터를<br />시작하세요
            </h1>
            <p
              style={{
                fontSize: 'var(--text-body)',
                color: 'var(--ink-soft)',
                lineHeight: 'var(--lh-body)',
                textWrap: 'pretty' as React.CSSProperties['textWrap'],
                maxWidth: 440,
                margin: '0 0 28px',
              }}
            >
              토익·토플·JLPT·HSK·자격증 — 검증된 교재를 한 곳에서.
              해커스·YBM·ETS·시나공 라인업 총망라, 매주 큐레이션됩니다.
            </p>
            <Button variant="primary" size="lg" trailingIcon="chevron-right">둘러보기</Button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 260, flex: '0 0 auto' }} className="lg:flex-1" aria-hidden="true">
            <div style={{ position: 'relative', width: 300, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {HERO_BOOKS.map((b) => (
                <div
                  key={b.color}
                  style={{
                    position: 'absolute',
                    transform: `rotate(${b.rotate}) translateX(${b.translateX}) translateY(${b.translateY})`,
                    zIndex: b.zIndex,
                    boxShadow: 'var(--shadow-2)',
                    borderRadius: 8,
                  }}
                >
                  <BookCover color={b.color} title={b.title} size="lg" showLines={false} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <nav aria-label="카테고리 필터" style={{ marginBottom: 'var(--sp-14)' }}>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)' }}>
          {CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <li key={cat}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: 40,
                    padding: '0 18px',
                    borderRadius: 'var(--radius-pill)',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 600,
                    fontSize: 'var(--text-body)',
                    lineHeight: 1,
                    cursor: 'pointer',
                    border: isActive ? 'none' : '1.5px solid var(--line-strong)',
                    background: isActive ? 'var(--terra)' : 'transparent',
                    color: isActive ? 'var(--bg)' : 'var(--ink-soft)',
                    transition: 'background var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth)',
                    boxShadow: 'none',
                  }}
                >
                  {cat}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* FEATURED */}
      <section id="featured" aria-labelledby="featured-heading" style={{ marginBottom: 'var(--sp-14)' }}>
        <header style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 'var(--sp-6)' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)', fontWeight: 600, letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--muted)', margin: '0 0 8px' }}>FEATURED</p>
            <h2 id="featured-heading" style={{ fontFamily: 'var(--font-body)', fontWeight: 'var(--fw-black)' as React.CSSProperties['fontWeight'], fontSize: 'var(--text-display)', letterSpacing: 'var(--ls-display)', lineHeight: 'var(--lh-tight)', color: 'var(--ink)', margin: 0, textWrap: 'balance' as React.CSSProperties['textWrap'] }}>이번 주 추천</h2>
          </div>
          <Button variant="text" size="sm" trailingIcon="chevron-right">전체 보기</Button>
        </header>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--sp-6)' }} className="md:grid-cols-3 lg:grid-cols-3">
          {featuredBooks.map((book) => (
            <li key={book.id}>
              <article
                style={{
                  background: 'var(--bg-soft)',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius-card)',
                  padding: 'var(--sp-4)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--sp-3)',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-1)',
                  transition: 'transform var(--dur-fast) var(--ease-smooth), box-shadow var(--dur-fast) var(--ease-smooth)',
                  height: '100%',
                  boxSizing: 'border-box',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-1)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 'var(--sp-2)', borderBottom: '1px solid var(--line)' }}>
                  <BookCover color={book.color} title={book.title} size="md" showLines={false} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'], fontSize: 'var(--text-h2)', letterSpacing: 'var(--ls-head)', lineHeight: 'var(--lh-head)', color: 'var(--ink)', margin: '0 0 4px', textWrap: 'balance' as React.CSSProperties['textWrap'] }}>{book.title}</h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-data)', letterSpacing: 'var(--ls-data)', color: 'var(--muted)', margin: '0 0 2px' }}>{book.author}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-data)', letterSpacing: 'var(--ls-data)', color: 'var(--muted)', margin: 0 }}>{book.publisher}</p>
                </div>
                <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 'var(--fw-black)' as React.CSSProperties['fontWeight'], fontSize: 'var(--text-h2)', letterSpacing: 'var(--ls-data)', color: 'var(--ink)', margin: 0, marginTop: 'auto' }}>₩{book.price.toLocaleString('ko-KR')}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* BESTSELLERS */}
      <section id="bestsellers" aria-labelledby="bestsellers-heading">
        <header style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 'var(--sp-6)' }}>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-label)', fontWeight: 600, letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--muted)', margin: '0 0 8px' }}>BESTSELLERS</p>
            <h2 id="bestsellers-heading" style={{ fontFamily: 'var(--font-body)', fontWeight: 'var(--fw-black)' as React.CSSProperties['fontWeight'], fontSize: 'var(--text-h1)', letterSpacing: 'var(--ls-head)', lineHeight: 'var(--lh-head)', color: 'var(--ink)', margin: 0, textWrap: 'balance' as React.CSSProperties['textWrap'] }}>지금 가장 많이 보는 책</h2>
          </div>
          <Button variant="text" size="sm" trailingIcon="chevron-right">전체 보기</Button>
        </header>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--sp-6)' }} className="md:grid-cols-3 lg:grid-cols-4">
          {bestsellerBooks.map((book, idx) => (
            <li key={book.id}>
              <article style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-data)', letterSpacing: 'var(--ls-data)', color: 'var(--muted)', margin: 0 }}>{String(idx + 1).padStart(2, '0')}</p>
                <BookCover color={book.color} title={book.title} size="md" showLines={false} />
                <div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'], fontSize: 'var(--text-h2)', letterSpacing: 'var(--ls-head)', lineHeight: 1.3, color: 'var(--ink)', margin: '0 0 4px', textWrap: 'pretty' as React.CSSProperties['textWrap'] }}>{book.title}</h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-data)', letterSpacing: 'var(--ls-data)', color: 'var(--muted)', margin: 0 }}>{book.author}</p>
                  {book.isBestseller && idx < 2 && (
                    <div style={{ marginTop: 'var(--sp-1)' }}>
                      <Pill variant="terra-soft" size="sm">BESTSELLER · {idx + 1}위</Pill>
                    </div>
                  )}
                  <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 'var(--fw-black)' as React.CSSProperties['fontWeight'], fontSize: 'var(--text-h2)', letterSpacing: 'var(--ls-data)', color: 'var(--ink)', margin: '8px 0 0' }}>₩{book.price.toLocaleString('ko-KR')}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
