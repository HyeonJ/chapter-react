/**
 * StoreCart — /store/cart
 *
 * Layout: lg:grid [1fr 360px] (desktop side-by-side) → mobile single column
 * Left: cart item list + coupon input
 * Right: order summary Card (sticky)
 *
 * Required imports: BookCover, Button, Card, Icon, Input
 * Brand guardrails: no Stamp, mono prices, terra for CTA/discount, Card for summary
 */

import React, { useState } from 'react';
import BookCover, { type BookCoverColor } from '@/components/domain/BookCover';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';

/* ── Dummy cart data ─────────────────────────────────────── */

interface CartItem {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly coverColor: BookCoverColor;
  readonly unitPrice: number;
  readonly qty: number;
}

const INITIAL_ITEMS: readonly CartItem[] = [
  { id: 'b1', title: '해커스 토익 RC 1200제', author: '해커스어학연구소', coverColor: 'terra',   unitPrice: 19800, qty: 1 },
  { id: 'b2', title: 'YBM 토익 정기시험 기출', author: 'YBM',             coverColor: 'deepRed', unitPrice: 18500, qty: 1 },
  { id: 'b3', title: '시나공 토익 VOCA 22000', author: '길벗',             coverColor: 'sage',    unitPrice: 15900, qty: 1 },
  { id: 'b4', title: 'ETS 공식 문제집 Vol.1',  author: 'ETS',             coverColor: 'ink',     unitPrice: 22000, qty: 1 },
];

const COUPON_DISCOUNT = 500;

/* ── Price formatter ─────────────────────────────────────── */
function fmtPrice(n: number): string {
  return `₩${n.toLocaleString('ko-KR')}`;
}

/* ── Quantity control component ──────────────────────────── */
interface QtyControlProps {
  readonly value: number;
  readonly onDecrease: () => void;
  readonly onIncrease: () => void;
}

function QtyControl({ value, onDecrease, onIncrease }: QtyControlProps) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0,
        border: '1px solid var(--line-strong)',
        borderRadius: 'var(--radius-pill)',
        padding: 2,
        height: 34,
      }}
      role="group"
      aria-label="수량 조절"
    >
      <button
        type="button"
        aria-label="수량 줄이기"
        onClick={onDecrease}
        disabled={value <= 1}
        style={{
          width: 28,
          height: 28,
          borderRadius: 'var(--radius-pill)',
          background: 'transparent',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: value <= 1 ? 'not-allowed' : 'pointer',
          color: value <= 1 ? 'var(--muted)' : 'var(--ink)',
          flexShrink: 0,
        }}
      >
        {/* minus: inline SVG path — not in Icon catalog */}
        <svg
          viewBox="0 0 24 24"
          width={14}
          height={14}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
        </svg>
      </button>
      <span
        style={{
          width: 28,
          textAlign: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-caption)',
          fontWeight: 600,
          color: 'var(--ink)',
          letterSpacing: 'var(--ls-data)',
          userSelect: 'none',
        }}
        aria-live="polite"
        aria-atomic="true"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="수량 늘리기"
        onClick={onIncrease}
        style={{
          width: 28,
          height: 28,
          borderRadius: 'var(--radius-pill)',
          background: 'transparent',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--ink)',
          flexShrink: 0,
        }}
      >
        <Icon name="plus" size={14} aria-label={undefined} />
      </button>
    </div>
  );
}

/* ── Main page component ──────────────────────────────────── */

export default function StoreCart() {
  const [items, setItems] = useState<CartItem[]>([...INITIAL_ITEMS]);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const discount = couponApplied ? COUPON_DISCOUNT : 0;
  const total = subtotal - discount;

  function handleQtyChange(id: string, delta: number) {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  }

  function handleRemove(id: string) {
    setItems(prev => prev.filter(item => item.id !== id));
  }

  function handleApplyCoupon() {
    if (couponCode.trim().length > 0) {
      setCouponApplied(true);
    }
  }

  /* ── Responsive layout: desktop grid vs mobile stack ── */
  return (
    <section
      aria-labelledby="cart-heading"
      style={{ width: '100%' }}
    >
      {/* Page header */}
      <div style={{ marginBottom: 'var(--sp-6)' }}>
        <h1
          id="cart-heading"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 'var(--fw-black)' as React.CSSProperties['fontWeight'],
            fontSize: 'var(--text-h1)',
            letterSpacing: 'var(--ls-head)',
            color: 'var(--ink)',
            margin: 0,
          }}
        >
          장바구니
        </h1>
        <p
          style={{
            marginTop: 'var(--sp-1)',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-caption)',
            color: 'var(--muted)',
            letterSpacing: 'var(--ls-data)',
          }}
        >
          담은 상품 {items.length}개
        </p>
      </div>

      {/* Two-column layout */}
      <div
        className="cart-layout"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 'var(--sp-6)',
          alignItems: 'start',
        }}
      >
        {/* ── Left: items + coupon ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)' }}>

          {/* Items list */}
          <div
            style={{
              background: 'var(--bg-soft)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--radius-card)',
              overflow: 'hidden',
            }}
          >
            {items.length === 0 ? (
              <div
                style={{
                  padding: 'var(--sp-10)',
                  textAlign: 'center',
                  color: 'var(--muted)',
                  fontSize: 'var(--text-body)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                장바구니가 비어있습니다.
              </div>
            ) : (
              <ul
                style={{ listStyle: 'none', margin: 0, padding: 0 }}
                aria-label="장바구니 상품 목록"
              >
                {items.map((item, idx) => (
                  <li
                    key={item.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '48px 1fr auto auto 36px',
                      alignItems: 'center',
                      gap: 'var(--sp-4)',
                      padding: 'var(--sp-5) var(--sp-6)',
                      borderBottom: idx < items.length - 1 ? '1px solid var(--line)' : 'none',
                    }}
                  >
                    {/* Book cover */}
                    <BookCover
                      color={item.coverColor}
                      title={item.title}
                      size="sm"
                      showLines
                    />

                    {/* Book info */}
                    <div style={{ minWidth: 0 }}>
                      <h3
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontWeight: 'var(--fw-semi)' as React.CSSProperties['fontWeight'],
                          fontSize: 'var(--text-body)',
                          color: 'var(--ink)',
                          margin: 0,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{
                          marginTop: 'var(--sp-1)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: 'var(--text-data)',
                          color: 'var(--muted)',
                          letterSpacing: 'var(--ls-data)',
                        }}
                      >
                        {item.author}
                      </p>
                      <p
                        style={{
                          marginTop: 'var(--sp-1)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: 'var(--text-caption)',
                          color: 'var(--ink-soft)',
                          letterSpacing: 'var(--ls-data)',
                          fontWeight: 500,
                        }}
                      >
                        {fmtPrice(item.unitPrice)}
                      </p>
                    </div>

                    {/* Qty control */}
                    <QtyControl
                      value={item.qty}
                      onDecrease={() => handleQtyChange(item.id, -1)}
                      onIncrease={() => handleQtyChange(item.id, +1)}
                    />

                    {/* Line total */}
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-body)',
                        fontWeight: 700,
                        color: 'var(--ink)',
                        letterSpacing: 'var(--ls-data)',
                        textAlign: 'right',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {fmtPrice(item.unitPrice * item.qty)}
                    </span>

                    {/* Remove button */}
                    <button
                      type="button"
                      aria-label={`${item.title} 삭제`}
                      onClick={() => handleRemove(item.id)}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 'var(--radius-pill)',
                        background: 'transparent',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: 'var(--muted)',
                        flexShrink: 0,
                        transition: 'color var(--dur-fast) var(--ease-smooth)',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--ink)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; }}
                    >
                      <Icon name="close" size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Coupon section */}
          <div
            style={{
              background: 'var(--bg-soft)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--sp-6)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'],
                fontSize: 'var(--text-body)',
                color: 'var(--ink)',
                margin: '0 0 var(--sp-3) 0',
              }}
            >
              쿠폰 / 프로모션
            </p>
            <div
              style={{
                display: 'flex',
                gap: 'var(--sp-2)',
                alignItems: 'center',
              }}
            >
              <Input
                variant="default"
                size="md"
                placeholder="쿠폰 코드"
                value={couponCode}
                onChange={e => setCouponCode(e.target.value)}
                aria-label="쿠폰 코드 입력"
              />
              <div style={{ flexShrink: 0 }}>
                <Button
                  variant="outlined"
                  size="md"
                  onClick={handleApplyCoupon}
                  type="button"
                >
                  적용
                </Button>
              </div>
            </div>
            {couponApplied && (
              <p
                style={{
                  marginTop: 'var(--sp-2)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-data)',
                  color: 'var(--terra)',
                  letterSpacing: 'var(--ls-data)',
                }}
              >
                쿠폰 적용됨 · {fmtPrice(COUPON_DISCOUNT)} 할인
              </p>
            )}
          </div>
        </div>

        {/* ── Right: order summary (sticky on desktop) ── */}
        <div className="cart-summary-sticky">
          <Card elevation="1" padding="lg">
            <h2
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'],
                fontSize: 'var(--text-h2)',
                letterSpacing: 'var(--ls-head)',
                color: 'var(--ink)',
                margin: '0 0 var(--sp-4) 0',
              }}
            >
              주문 요약
            </h2>

            {/* Summary rows */}
            <dl style={{ margin: 0 }}>
              {/* Subtotal */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 'var(--sp-2) 0',
                  fontSize: 'var(--text-body)',
                }}
              >
                <dt style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)' }}>소계</dt>
                <dd
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    color: 'var(--ink)',
                    letterSpacing: 'var(--ls-data)',
                  }}
                >
                  {fmtPrice(subtotal)}
                </dd>
              </div>

              {/* Coupon discount */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 'var(--sp-2) 0',
                  fontSize: 'var(--text-body)',
                }}
              >
                <dt style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)' }}>쿠폰 할인</dt>
                <dd
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    color: discount > 0 ? 'var(--terra)' : 'var(--muted)',
                    letterSpacing: 'var(--ls-data)',
                  }}
                >
                  {discount > 0 ? `-${fmtPrice(discount)}` : '—'}
                </dd>
              </div>

              {/* Shipping */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 'var(--sp-2) 0',
                  fontSize: 'var(--text-body)',
                }}
              >
                <dt style={{ color: 'var(--muted)', fontFamily: 'var(--font-body)' }}>배송</dt>
                <dd
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    color: 'var(--ink)',
                    letterSpacing: 'var(--ls-data)',
                  }}
                >
                  무료
                </dd>
              </div>
            </dl>

            {/* Divider */}
            <div
              aria-hidden="true"
              style={{
                height: 1,
                background: 'var(--line)',
                margin: 'var(--sp-3) 0',
              }}
            />

            {/* Total */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 'var(--sp-5)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'],
                  fontSize: 'var(--text-body)',
                  color: 'var(--ink)',
                }}
              >
                합계
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 32,
                  letterSpacing: '-0.03em',
                  color: 'var(--terra)',
                  lineHeight: 1,
                }}
              >
                {fmtPrice(total)}
              </span>
            </div>

            {/* CTA */}
            <Button variant="primary" size="lg" fullWidth type="button">
              결제하기
            </Button>

            {/* Policy caption */}
            <p
              style={{
                marginTop: 'var(--sp-3)',
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-data)',
                color: 'var(--muted)',
                letterSpacing: 'var(--ls-data)',
                textAlign: 'center',
                lineHeight: 1.6,
              }}
            >
              주문 정보는 안전하게 처리됩니다. 환불 정책 보기
            </p>
          </Card>
        </div>
      </div>

      {/* Responsive styles injected via style tag approach */}
      <style>{`
        @media (min-width: 1024px) {
          .cart-layout {
            grid-template-columns: 1fr 360px !important;
          }
          .cart-summary-sticky {
            position: sticky;
            top: 84px;
          }
        }
        @media (max-width: 640px) {
          .cart-layout > div:first-child ul li {
            grid-template-columns: 48px 1fr 36px !important;
            grid-template-rows: auto auto;
          }
        }
      `}</style>
    </section>
  );
}
