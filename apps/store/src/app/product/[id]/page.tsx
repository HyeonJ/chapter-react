/**
 * StoreProductDetail — Store Product Detail Page
 * route: /store/product/:id
 *
 * 페이지 구조 (위→아래):
 * 1. 브레드크럼 (mono caption --muted)
 * 2. Hero 영역 (lg:grid-cols-2)
 *    - 좌: BookCover lg + 썸네일 4개 (xs)
 *    - 우: Stamp + h1 + 저자 + 평점 + 가격 + 설명 + SpecGrid + CTA
 * 3. 도서 소개 섹션 (h2 + 본문)
 * 4. 이런 책은 어때요 섹션 (h2 + 추천 4개)
 *
 * Brand Guardrails (checked):
 *   - Store Joyful Commerce 톤
 *   - Stamp 1개 max (BESTSELLER · 1위, brand-spec §11.3)
 *   - 가격 var(--font-mono), discount strikethrough
 *   - primary CTA 2개 max (장바구니 추가 / 바로 구매), no button shadow
 *   - 그라디언트 금지, purple/magenta/cold-blue/neon-lime 금지
 *   - drop shadow max --shadow-2
 *   - <article> 전체, <h1> 제목, <h2> 섹션
 *   - required_imports: BookCover/Button/Pill/Stamp/Icon 모두 import (재구현 금지)
 */

'use client';

import React, { useEffect, useState } from 'react';
import { BookCover, BookCoverColor  } from '@chapter/ui';
import { Button } from '@chapter/ui';
import { Pill } from '@chapter/ui';
import { Stamp } from '@chapter/ui';
import { Icon } from '@chapter/ui';

/* ─── Responsive CSS (injected once) ────────────────────────── */

const RESPONSIVE_CSS = `
/* StoreProductDetail responsive */
.spd-hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
}
@media (min-width: 1024px) {
  .spd-hero-grid {
    grid-template-columns: 1fr 1fr;
    gap: 56px;
  }
}
.spd-related-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
@media (min-width: 768px) {
  .spd-related-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
  white-space: nowrap;
  border-width: 0;
}
`;

function useInjectStyles(id: string, css: string) {
  useEffect(() => {
    if (document.getElementById(id)) return;
    const el = document.createElement('style');
    el.id = id;
    el.textContent = css;
    document.head.appendChild(el);
    return () => {
      document.getElementById(id)?.remove();
    };
  }, [id, css]);
}

/* ─── Types ─────────────────────────────────────────────────── */

interface ProductData {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly publisher: string;
  readonly color: BookCoverColor;
  readonly price: number;
  readonly originalPrice: number;
  readonly rating: number;
  readonly reviewCount: number;
  readonly description: string;
  readonly detailedDescription: string;
  readonly specs: ReadonlyArray<readonly [string, string]>;
}

interface RelatedBook {
  readonly id: string;
  readonly title: string;
  readonly color: BookCoverColor;
  readonly price: number;
}

/* ─── Dummy Data ─────────────────────────────────────────────── */

const PRODUCT: ProductData = {
  id: 'hackers-rc-1200',
  title: '해커스 토익 RC 1200제',
  author: '해커스어학연구소',
  publisher: '해커스어학연구소',
  color: 'terra',
  price: 14400,
  originalPrice: 18000,
  rating: 4.8,
  reviewCount: 2341,
  description:
    '최신 출제 경향을 반영한 RC 실전 문제 1200제를 한 권에 담았습니다. 파트별 난이도 분석, 오답 노트 자동 생성, 약점 단어 반복 학습 루틴이 모두 포함됩니다.',
  detailedDescription:
    'Chapter 리더에서 하이라이트·노트·메모 기능과 결합해, 한 권의 책을 내 학습 데이터로 완주할 수 있도록 설계된 공식 기출 기반 교재입니다. 파트 5·6·7을 체계적으로 분류하고, 각 유형별 핵심 풀이 전략을 상세히 안내합니다.',
  specs: [
    ['출판사', '해커스어학연구소'],
    ['페이지수', '310쪽'],
    ['발행일', '2025-11-18'],
    ['ISBN', '979-11-384-22-3'],
    ['형식', 'eBook · PDF'],
    ['DRM', '활성'],
  ],
};

const RELATED_BOOKS: ReadonlyArray<RelatedBook> = [
  { id: 'hackers-lc-1000', title: '해커스 토익 LC 1000제', color: 'terra', price: 13500 },
  { id: 'ybm-rc-basic', title: 'YBM RC 기본서', color: 'deepRed', price: 12900 },
  { id: 'ets-official', title: 'ETS 토익 공식 실전서', color: 'ink', price: 15900 },
  { id: 'sinagong-voca', title: '시나공 토익 VOCA', color: 'sage', price: 11800 },
];

const THUMBNAIL_COLORS: ReadonlyArray<BookCoverColor> = ['terra', 'deepRed', 'sage', 'ink'];

/* ─── QuantityControl ────────────────────────────────────────── */

interface QuantityControlProps {
  readonly value: number;
  readonly onDecrement: () => void;
  readonly onIncrement: () => void;
}

function QuantityControl({ value, onDecrement, onIncrement }: QuantityControlProps) {
  const btnBase: React.CSSProperties = {
    width: 32,
    height: 32,
    borderRadius: 'var(--radius-pill)',
    background: 'transparent',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    fontWeight: 500,
    lineHeight: 1,
    transition: 'color var(--dur-fast) var(--ease-smooth)',
  };

  return (
    <div
      role="group"
      aria-label="수량 조절"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1.5px solid var(--line-strong)',
        borderRadius: 'var(--radius-pill)',
        padding: 2,
        height: 40,
      }}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={value <= 1}
        aria-label="수량 감소"
        style={{
          ...btnBase,
          color: value <= 1 ? 'var(--muted)' : 'var(--ink)',
          cursor: value <= 1 ? 'not-allowed' : 'pointer',
        }}
      >
        −
      </button>
      <span
        aria-live="polite"
        style={{
          width: 32,
          textAlign: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-body)',
          fontWeight: 600,
          color: 'var(--ink)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label="수량 증가"
        style={{ ...btnBase, color: 'var(--ink)', cursor: 'pointer' }}
      >
        +
      </button>
    </div>
  );
}

/* ─── StarRating ─────────────────────────────────────────────── */

function StarRating({ rating, count }: { readonly rating: number; readonly count: number }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 20,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-caption)',
          color: 'var(--terra)',
          letterSpacing: 2,
        }}
      >
        ★★★★★
      </span>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-caption)',
          fontWeight: 600,
          color: 'var(--ink)',
        }}
      >
        {rating}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-caption)',
          color: 'var(--muted)',
        }}
      >
        ({count.toLocaleString()} 리뷰)
      </span>
      <span className="sr-only">평점 {rating}점, {count.toLocaleString()}개 리뷰</span>
    </div>
  );
}

/* ─── PriceRow ───────────────────────────────────────────────── */

function PriceRow({ price, originalPrice }: { readonly price: number; readonly originalPrice: number }) {
  const discountPct = Math.round((1 - price / originalPrice) * 100);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 12,
        marginBottom: 20,
        flexWrap: 'wrap',
      }}
    >
      {/* 할인가 — font-mono, terra, 큰 폰트 */}
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontWeight: 800,
          fontSize: 40,
          letterSpacing: '-0.02em',
          color: 'var(--terra)',
          lineHeight: 1,
        }}
      >
        ₩{price.toLocaleString()}
      </span>
      {/* 정가 — strikethrough, muted */}
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-body)',
          color: 'var(--muted)',
          textDecoration: 'line-through',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        ₩{originalPrice.toLocaleString()}
      </span>
      {/* 할인율 Pill terra-soft */}
      <Pill variant="terra-soft">{discountPct}% OFF</Pill>
    </div>
  );
}

/* ─── SpecGrid ───────────────────────────────────────────────── */

function SpecGrid({ specs }: { readonly specs: ReadonlyArray<readonly [string, string]> }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '8px 16px',
        background: 'var(--bg-soft)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--radius-card)',
        padding: 20,
        marginBottom: 28,
      }}
    >
      {specs.map(([label, value]) => (
        <dl key={label} style={{ display: 'flex', justifyContent: 'space-between', margin: 0, gap: 8 }}>
          <dt
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              color: 'var(--muted)',
              letterSpacing: '0.06em',
              flexShrink: 0,
            }}
          >
            {label}
          </dt>
          <dd
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-caption)',
              fontWeight: 500,
              color: 'var(--ink)',
              margin: 0,
              letterSpacing: 'var(--ls-data)',
              textAlign: 'right',
            }}
          >
            {value}
          </dd>
        </dl>
      ))}
    </div>
  );
}

/* ─── RelatedBookCard ────────────────────────────────────────── */

function RelatedBookCard({ book }: { readonly book: RelatedBook }) {
  return (
    <article style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
      <BookCover color={book.color} title={book.title} size="md" />
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-caption)',
          fontWeight: 600,
          color: 'var(--ink)',
          lineHeight: 1.4,
          margin: 0,
        }}
      >
        {book.title}
      </p>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-caption)',
          fontWeight: 600,
          color: 'var(--terra)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        ₩{book.price.toLocaleString()}
      </span>
    </article>
  );
}

/* ─── StoreProductDetail (main) ─────────────────────────────── */

interface ProductDetailPageProps {
  readonly params: { readonly id: string };
}

export default function StoreProductDetail(_props: ProductDetailPageProps) {
  useInjectStyles('spd-styles', RESPONSIVE_CSS);

  // params.id 는 라우트 파라미터로 받지만, 본 데모는 정적 더미 데이터 사용.
  // 실제 production: const product = await fetchProduct(_props.params.id);
  const product = PRODUCT;

  const [quantity, setQuantity] = useState(1);

  return (
    <article
      style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '32px 24px 80px',
        fontFamily: 'var(--font-body)',
        WebkitFontSmoothing: 'antialiased',
        textRendering: 'optimizeLegibility',
      }}
    >

      {/* ── 1. 브레드크럼 ────────────────────────────────────── */}
      <nav aria-label="브레드크럼" style={{ marginBottom: 24 }}>
        <ol
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            color: 'var(--muted)',
            letterSpacing: '0.06em',
          }}
        >
          <li>
            <a
              href="/store"
              style={{ color: 'var(--muted)', textDecoration: 'none' }}
            >
              서점
            </a>
          </li>
          <li aria-hidden="true">
            <Icon name="chevron-right" size={12} color="var(--muted)" />
          </li>
          <li>
            <a
              href="/store?category=toeic"
              style={{ color: 'var(--muted)', textDecoration: 'none' }}
            >
              토익
            </a>
          </li>
          <li aria-hidden="true">
            <Icon name="chevron-right" size={12} color="var(--muted)" />
          </li>
          <li>
            <span style={{ color: 'var(--ink-soft)', fontWeight: 500 }} aria-current="page">
              {product.title}
            </span>
          </li>
        </ol>
      </nav>

      {/* ── 2. Hero 영역 ─────────────────────────────────────── */}
      <section aria-label="상품 상세" style={{ marginBottom: 56 }}>
        <div className="spd-hero-grid">

          {/* 좌: 커버 + 썸네일 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <BookCover color={product.color} title={product.title} size="lg" />

            {/* 썸네일 4개 — 다른 색 variant, 시리즈/면 시연 */}
            <ul
              aria-label="시리즈 썸네일"
              style={{ display: 'flex', gap: 8, listStyle: 'none', margin: 0, padding: 0 }}
            >
              {THUMBNAIL_COLORS.map((color, idx) => (
                <li key={color}>
                  <button
                    type="button"
                    aria-label={`표지 ${idx + 1} 보기`}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      borderRadius: 6,
                      outline: idx === 0 ? '2px solid var(--terra)' : '2px solid transparent',
                      outlineOffset: 2,
                      cursor: 'pointer',
                      transition: 'outline-color var(--dur-fast) var(--ease-smooth)',
                      display: 'block',
                    }}
                  >
                    <BookCover color={color} title={product.title} size="xs" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 우: 상세 정보 */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>

            {/* Stamp — 정확히 1개 (brand-spec §11.3) */}
            <div style={{ marginBottom: 12 }}>
              <Stamp variant="terracotta" rotation={4} animateOnMount>
                BESTSELLER · 1위
              </Stamp>
            </div>

            {/* h1 책 제목 */}
            <h1
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 800,
                fontSize: 'clamp(24px, 3vw, 34px)',
                letterSpacing: 'var(--ls-head)',
                color: 'var(--ink)',
                margin: '0 0 8px',
                lineHeight: 1.2,
              }}
            >
              {product.title}
            </h1>

            {/* 저자 */}
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-body)',
                color: 'var(--ink-soft)',
                margin: '0 0 16px',
              }}
            >
              {product.author} 저 · {product.publisher} 출판사
            </p>

            {/* 평점 */}
            <StarRating rating={product.rating} count={product.reviewCount} />

            {/* 가격 */}
            <PriceRow price={product.price} originalPrice={product.originalPrice} />

            {/* 설명 */}
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-body)',
                lineHeight: 1.6,
                color: 'var(--ink-soft)',
                margin: '0 0 24px',
              }}
            >
              {product.description}
            </p>

            {/* 스펙 그리드 */}
            <SpecGrid specs={product.specs} />

            {/* 수량 + CTA */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                <QuantityControl
                  value={quantity}
                  onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
                  onIncrement={() => setQuantity((q) => q + 1)}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-caption)',
                    color: 'var(--muted)',
                    letterSpacing: 'var(--ls-data)',
                  }}
                >
                  합계 ₩{(product.price * quantity).toLocaleString()}
                </span>
              </div>

              {/* primary CTA */}
              <Button
                variant="primary"
                size="lg"
                fullWidth
                trailingIcon="store"
              >
                장바구니 추가
              </Button>

              {/* secondary CTA */}
              <Button
                variant="outlined"
                size="md"
                fullWidth
              >
                바로 구매
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. 도서 소개 ─────────────────────────────────────── */}
      <section
        aria-label="도서 소개"
        style={{
          marginBottom: 56,
          paddingTop: 40,
          borderTop: '1px solid var(--line)',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: 'var(--text-h2)',
            letterSpacing: 'var(--ls-head)',
            color: 'var(--ink)',
            margin: '0 0 16px',
          }}
        >
          도서 소개
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-body)',
            lineHeight: 1.7,
            color: 'var(--ink-soft)',
            margin: '0 0 16px',
          }}
        >
          {product.description}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-body)',
            lineHeight: 1.7,
            color: 'var(--ink-soft)',
            margin: 0,
          }}
        >
          {product.detailedDescription}
        </p>
      </section>

      {/* ── 4. 이런 책은 어때요 ──────────────────────────────── */}
      <section
        aria-label="추천 도서"
        style={{
          paddingTop: 40,
          borderTop: '1px solid var(--line)',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: 'var(--text-h2)',
            letterSpacing: 'var(--ls-head)',
            color: 'var(--ink)',
            margin: '0 0 20px',
          }}
        >
          이런 책은 어때요?
        </h2>

        <ul className="spd-related-grid" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {RELATED_BOOKS.map((book) => (
            <li key={book.id}>
              <RelatedBookCard book={book} />
            </li>
          ))}
        </ul>
      </section>

    </article>
  );
}
