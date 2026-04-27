/**
 * StoreCheckout — /store/checkout
 *
 * Layout: lg:grid [1fr 360px] → mobile single column
 * Left:  구매자 정보 Card + 결제 수단 Card + 약관 동의 Card
 * Right: 주문 내역 Card (sticky)
 *
 * Required imports: BookCover, Button, Card, Input, Pill, Icon
 * Brand guardrails:
 *   - Joyful Commerce 톤
 *   - Stamp 미사용 (결제 폼)
 *   - <form> + <fieldset> + <legend> 시맨틱
 *   - Input 컴포넌트 통일 (terra border 없음)
 *   - 결제 수단: button 그룹 (aria-pressed)
 *   - 금지색 없음, drop shadow 진하게 금지
 */

import React, { useState } from 'react';
import BookCover, { type BookCoverColor } from '@/components/domain/BookCover';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Pill from '@/components/ui/Pill';
import Icon from '@/components/ui/Icon';

/* ── Types ─────────────────────────────────────────────────── */

interface OrderItem {
  readonly id: string;
  readonly title: string;
  readonly coverColor: BookCoverColor;
  readonly price: number;
}

type PayMethod = 'card' | 'kakao' | 'naver' | 'bank';

interface TermsState {
  readonly all: boolean;
  readonly terms: boolean;
  readonly privacy: boolean;
}

/* ── Dummy order data ───────────────────────────────────────── */

const ORDER_ITEMS: readonly OrderItem[] = [
  { id: 'b1', title: '해커스 토익 RC 1200제', coverColor: 'terra',   price: 19800 },
  { id: 'b2', title: 'YBM 토익 기출',         coverColor: 'deepRed', price: 18500 },
  { id: 'b3', title: '시나공 VOCA 22000',      coverColor: 'sage',    price: 15900 },
];

const COUPON_DISCOUNT = 500;
const DELIVERY_FEE    = 0; // eBook — 무료

/* ── Payment method options ─────────────────────────────────── */

interface PayOption {
  readonly key: PayMethod;
  readonly label: string;
  readonly icon: string; // Icon name
}

const PAY_OPTIONS: readonly PayOption[] = [
  { key: 'card',  label: '신용카드',    icon: 'order'   },
  { key: 'kakao', label: '카카오페이',  icon: 'chat'    },
  { key: 'naver', label: '네이버페이',  icon: 'globe'   },
  { key: 'bank',  label: '계좌이체',    icon: 'copy'    },
];

/* ── Helpers ─────────────────────────────────────────────────── */

function fmtPrice(n: number): string {
  return `₩${n.toLocaleString('ko-KR')}`;
}

/* ── PayButton (single payment method selector) ─────────────── */

interface PayButtonProps {
  readonly option: PayOption;
  readonly selected: boolean;
  readonly onSelect: (key: PayMethod) => void;
}

function PayButton({ option, selected, onSelect }: PayButtonProps) {
  const [hovered, setHovered] = useState(false);

  const style: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--sp-2)',
    padding: 'var(--sp-4) var(--sp-3)',
    borderRadius: 'var(--radius-input)',
    border: selected
      ? '2px solid var(--terra)'
      : hovered
        ? '1.5px solid var(--line-strong)'
        : '1.5px solid var(--line)',
    background: selected
      ? 'var(--terra-bg)'
      : hovered
        ? 'var(--bg-sunken)'
        : 'var(--bg-soft)',
    color: selected ? 'var(--terra)' : 'var(--ink-soft)',
    cursor: 'pointer',
    transition:
      'border-color var(--dur-fast) var(--ease-smooth), background-color var(--dur-fast) var(--ease-smooth)',
    boxShadow: 'none',
    minHeight: 72,
  };

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${option.label} 결제 수단 선택`}
      style={style}
      onClick={() => onSelect(option.key)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Icon
        name={option.icon}
        size={20}
        color={selected ? 'var(--terra)' : 'var(--muted)'}
      />
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          fontWeight: 600,
          letterSpacing: 'var(--ls-data)',
          lineHeight: 1.3,
          textAlign: 'center',
          color: selected ? 'var(--terra)' : 'var(--ink-soft)',
        }}
      >
        {option.label}
      </span>
    </button>
  );
}

/* ── CheckboxRow ─────────────────────────────────────────────── */

interface CheckboxRowProps {
  readonly id: string;
  readonly checked: boolean;
  readonly onChange: (checked: boolean) => void;
  readonly children: React.ReactNode;
  readonly required?: boolean;
}

function CheckboxRow({ id, checked, onChange, children, required }: CheckboxRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--sp-3)',
        padding: 'var(--sp-2) 0',
      }}
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required={required}
        style={{
          width: 18,
          height: 18,
          accentColor: 'var(--terra)',
          cursor: 'pointer',
          flexShrink: 0,
          borderRadius: 'var(--radius-chip)',
        }}
        aria-label={typeof children === 'string' ? children : undefined}
      />
      <label
        htmlFor={id}
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-body)',
          color: 'var(--ink)',
          cursor: 'pointer',
          lineHeight: 1.4,
        }}
      >
        {children}
      </label>
    </div>
  );
}

/* ── Summary row (dl entry) ──────────────────────────────────── */

interface SummaryRowProps {
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
}

function SummaryRow({ label, value, highlight = false }: SummaryRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'var(--sp-2) 0',
      }}
    >
      <dt
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-body)',
          color: 'var(--muted)',
        }}
      >
        {label}
      </dt>
      <dd
        style={{
          margin: 0,
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          fontSize: 'var(--text-body)',
          color: highlight ? 'var(--terra)' : 'var(--ink)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {value}
      </dd>
    </div>
  );
}

/* ── Main page ───────────────────────────────────────────────── */

export default function StoreCheckout() {
  /* ── Form state ── */
  const [buyerName,  setBuyerName]  = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');

  /* ── Payment method ── */
  const [payMethod, setPayMethod] = useState<PayMethod>('card');

  /* ── Terms ── */
  const [terms, setTerms] = useState<TermsState>({
    all:     false,
    terms:   false,
    privacy: false,
  });

  function handleAllTerms(checked: boolean) {
    setTerms({ all: checked, terms: checked, privacy: checked });
  }

  function handleTerm(key: keyof Omit<TermsState, 'all'>, checked: boolean) {
    const next = { ...terms, [key]: checked };
    setTerms({ ...next, all: next.terms && next.privacy });
  }

  /* ── Price calculation ── */
  const subtotal = ORDER_ITEMS.reduce((sum, item) => sum + item.price, 0);
  const total    = subtotal - COUPON_DISCOUNT + DELIVERY_FEE;

  /* ── Submit handler ── */
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: 결제 API 연동
  }

  return (
    <section aria-labelledby="checkout-heading" style={{ width: '100%' }}>
      {/* ── Page header ── */}
      <div style={{ marginBottom: 'var(--sp-8)' }}>
        <h1
          id="checkout-heading"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 'var(--fw-black)' as React.CSSProperties['fontWeight'],
            fontSize: 'var(--text-h1)',
            letterSpacing: 'var(--ls-head)',
            color: 'var(--ink)',
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          결제하기
        </h1>
        <p
          style={{
            marginTop: 'var(--sp-2)',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-caption)',
            color: 'var(--muted)',
            letterSpacing: 'var(--ls-data)',
          }}
        >
          안전한 결제를 위해 정보를 확인하세요
        </p>
      </div>

      {/* ── Two-column layout ── */}
      <div className="checkout-layout" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--sp-6)', alignItems: 'start' }}>

        {/* ══ LEFT: Form column ══ */}
        <form
          onSubmit={handleSubmit}
          noValidate
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)' }}
        >

          {/* ─ Card 1: 구매자 정보 ─ */}
          <Card elevation="1" padding="lg">
            <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
              <legend
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'],
                  fontSize: 'var(--text-h2)',
                  color: 'var(--ink)',
                  letterSpacing: 'var(--ls-head)',
                  marginBottom: 'var(--sp-5)',
                  padding: 0,
                  float: 'left',
                  width: '100%',
                }}
              >
                구매자 정보
              </legend>
              {/* Clear float from legend */}
              <div style={{ clear: 'both' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}>
                {/* 이름 */}
                <div>
                  <label
                    htmlFor="buyer-name"
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-caption)',
                      fontWeight: 600,
                      color: 'var(--ink-soft)',
                      marginBottom: 'var(--sp-2)',
                      letterSpacing: 'var(--ls-data)',
                    }}
                  >
                    이름
                  </label>
                  <Input
                    id="buyer-name"
                    name="buyerName"
                    type="text"
                    size="md"
                    placeholder="홍길동"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    aria-label="구매자 이름"
                  />
                </div>

                {/* 이메일 */}
                <div>
                  <label
                    htmlFor="buyer-email"
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-caption)',
                      fontWeight: 600,
                      color: 'var(--ink-soft)',
                      marginBottom: 'var(--sp-2)',
                      letterSpacing: 'var(--ls-data)',
                    }}
                  >
                    이메일
                    <span
                      style={{ marginLeft: 'var(--sp-2)' }}
                    >
                      <Pill variant="terra-soft" size="sm">영수증 발송</Pill>
                    </span>
                  </label>
                  <Input
                    id="buyer-email"
                    name="buyerEmail"
                    type="email"
                    size="md"
                    placeholder="example@email.com"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    leadingIcon="mail"
                    aria-label="구매자 이메일"
                  />
                </div>

                {/* 연락처 */}
                <div>
                  <label
                    htmlFor="buyer-phone"
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-caption)',
                      fontWeight: 600,
                      color: 'var(--ink-soft)',
                      marginBottom: 'var(--sp-2)',
                      letterSpacing: 'var(--ls-data)',
                    }}
                  >
                    연락처
                  </label>
                  <Input
                    id="buyer-phone"
                    name="buyerPhone"
                    type="tel"
                    size="md"
                    placeholder="010-0000-0000"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    aria-label="구매자 연락처"
                  />
                </div>
              </div>
            </fieldset>
          </Card>

          {/* ─ Card 2: 결제 수단 ─ */}
          <Card elevation="1" padding="lg">
            <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
              <legend
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'],
                  fontSize: 'var(--text-h2)',
                  color: 'var(--ink)',
                  letterSpacing: 'var(--ls-head)',
                  marginBottom: 'var(--sp-5)',
                  padding: 0,
                  float: 'left',
                  width: '100%',
                }}
              >
                결제 수단
              </legend>
              <div style={{ clear: 'both' }} />

              {/* 4-option grid */}
              <div
                role="group"
                aria-label="결제 수단 선택"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 'var(--sp-3)',
                }}
              >
                {PAY_OPTIONS.map((opt) => (
                  <PayButton
                    key={opt.key}
                    option={opt}
                    selected={payMethod === opt.key}
                    onSelect={setPayMethod}
                  />
                ))}
              </div>
            </fieldset>
          </Card>

          {/* ─ Card 3: 약관 동의 ─ */}
          <Card elevation="1" padding="lg">
            <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
              <legend
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'],
                  fontSize: 'var(--text-h2)',
                  color: 'var(--ink)',
                  letterSpacing: 'var(--ls-head)',
                  marginBottom: 'var(--sp-4)',
                  padding: 0,
                  float: 'left',
                  width: '100%',
                }}
              >
                약관
              </legend>
              <div style={{ clear: 'both' }} />

              {/* 전체 동의 */}
              <CheckboxRow
                id="terms-all"
                checked={terms.all}
                onChange={handleAllTerms}
              >
                <strong>전체 동의</strong>
              </CheckboxRow>

              {/* Divider */}
              <div
                aria-hidden="true"
                style={{
                  height: 1,
                  background: 'var(--line)',
                  margin: 'var(--sp-2) 0',
                }}
              />

              {/* 이용약관 */}
              <CheckboxRow
                id="terms-service"
                checked={terms.terms}
                onChange={(v) => handleTerm('terms', v)}
                required
              >
                (필수) 이용약관 동의
              </CheckboxRow>

              {/* 개인정보 처리방침 */}
              <CheckboxRow
                id="terms-privacy"
                checked={terms.privacy}
                onChange={(v) => handleTerm('privacy', v)}
                required
              >
                (필수) 개인정보 처리방침 동의
              </CheckboxRow>
            </fieldset>
          </Card>

        </form>

        {/* ══ RIGHT: Order summary (sticky on desktop) ══ */}
        <div className="checkout-summary-sticky">
          <Card elevation="1" padding="lg">

            {/* Summary heading */}
            <h2
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 'var(--fw-bold)' as React.CSSProperties['fontWeight'],
                fontSize: 'var(--text-h2)',
                letterSpacing: 'var(--ls-head)',
                color: 'var(--ink)',
                margin: '0 0 var(--sp-5) 0',
              }}
            >
              주문 내역
            </h2>

            {/* Product list */}
            <ul
              aria-label="주문 상품 목록"
              style={{ listStyle: 'none', margin: '0 0 var(--sp-4) 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}
            >
              {ORDER_ITEMS.map((item) => (
                <li
                  key={item.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '32px 1fr auto',
                    alignItems: 'center',
                    gap: 'var(--sp-3)',
                  }}
                >
                  <BookCover
                    color={item.coverColor}
                    title={item.title}
                    size="xs"
                    showLines
                  />
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--text-caption)',
                      color: 'var(--ink)',
                      fontWeight: 500,
                      lineHeight: 1.3,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      minWidth: 0,
                    }}
                  >
                    {item.title}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-data)',
                      fontWeight: 600,
                      color: 'var(--ink-soft)',
                      letterSpacing: 'var(--ls-data)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {fmtPrice(item.price)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div
              aria-hidden="true"
              style={{
                height: 1,
                background: 'var(--line)',
                margin: 'var(--sp-3) 0',
              }}
            />

            {/* Price breakdown */}
            <dl style={{ margin: '0 0 var(--sp-5) 0' }}>
              <SummaryRow label="소계"    value={fmtPrice(subtotal)} />
              <SummaryRow label="쿠폰"    value={`-${fmtPrice(COUPON_DISCOUNT)}`} highlight />
              <SummaryRow label="배송"    value="무료" />
            </dl>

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
                  fontSize: 28,
                  letterSpacing: '-0.03em',
                  color: 'var(--terra)',
                  lineHeight: 1,
                }}
              >
                {fmtPrice(total)}
              </span>
            </div>

            {/* CTA button — submits the form */}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              type="submit"
              onClick={() => {
                const form = document.querySelector<HTMLFormElement>('#checkout-form');
                form?.requestSubmit();
              }}
            >
              {fmtPrice(total)} 결제하기
            </Button>

            {/* SSL caption */}
            <p
              style={{
                marginTop: 'var(--sp-3)',
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-data)',
                color: 'var(--muted)',
                letterSpacing: 'var(--ls-data)',
                textAlign: 'center',
                lineHeight: 1.6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--sp-1)',
              }}
            >
              <Icon name="check" size={12} color="var(--muted)" />
              안전 결제 SSL
            </p>

          </Card>
        </div>
      </div>

      {/* ── Responsive CSS ── */}
      <style>{`
        @media (min-width: 1024px) {
          .checkout-layout {
            grid-template-columns: 1fr 360px !important;
          }
          .checkout-summary-sticky {
            position: sticky;
            top: 84px;
          }
        }
        @media (max-width: 767px) {
          .checkout-layout {
            gap: var(--sp-5) !important;
          }
        }
      `}</style>
    </section>
  );
}
