/**
 * AdminOrders — /admin/orders
 *
 * spec 모드 · Admin Joyful Lite variant
 *
 * Brand guardrails enforced:
 *   ✓ No Stamp (Admin variant — Pill only)
 *   ✓ terra restricted to active filter chip + primary CTA Button only
 *   ✓ 결제상태 색상: terra-soft(완료) / butter(대기) / muted(환불/취소) — no red/green
 *   ✓ Table, Pill, Button, Input, Icon imported from spec paths
 *   ✓ No vertical grid lines, no zebra rows, no drop shadow
 *   ✓ <section> + <h2> semantic landmark
 *   ✓ <div role="search"> for action bar
 *   ✓ All colors via design tokens only — no hex literals
 */

import React, { useState } from 'react';
import Table, { Column } from '@/components/web/Table';
import Pill from '@/components/ui/Pill';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Icon from '@/components/ui/Icon';
import Card from '@/components/ui/Card';

/* ─── Types ─────────────────────────────────────────────────────────────── */

type PaymentStatus = '완료' | '대기' | '환불' | '취소';
type PaymentMethod = '카드' | '간편결제' | '계좌이체';
type PeriodFilter = '오늘' | '7일' | '30일' | '90일' | '전체';

interface OrderRow {
  readonly id: string;
  readonly userEmail: string;
  readonly userName: string;
  readonly product: string;
  readonly amount: number;
  readonly status: PaymentStatus;
  readonly method: PaymentMethod;
  readonly paidAt: string;
}

/* ─── Dummy data (12–15 rows) ────────────────────────────────────────────── */

const ORDER_ROWS: ReadonlyArray<OrderRow> = [
  { id: 'CHP-2026-0482', userEmail: 'kim.soohyun@naver.com',  userName: '김수현', product: 'Chapter Pro 연간',       amount: 119000, status: '완료', method: '간편결제', paidAt: '2026-04-27 17:42' },
  { id: 'CHP-2026-0481', userEmail: 'lee.junho@gmail.com',    userName: '이준호', product: '해커스 RC 1200제',       amount:  19800, status: '완료', method: '카드',    paidAt: '2026-04-27 17:28' },
  { id: 'CHP-2026-0480', userEmail: 'park.jiyeon@kakao.com',  userName: '박지연', product: 'YBM 기출 실전서',        amount:  18500, status: '환불', method: '간편결제', paidAt: '2026-04-27 16:12' },
  { id: 'CHP-2026-0479', userEmail: 'choi.minser@naver.com',  userName: '최민서', product: 'Chapter Pro 월간',       amount:  14900, status: '완료', method: '카드',    paidAt: '2026-04-27 15:47' },
  { id: 'CHP-2026-0478', userEmail: 'jung.haeun@gmail.com',   userName: '정하은', product: '시나공 VOCA 22000',      amount:  15900, status: '완료', method: '간편결제', paidAt: '2026-04-27 14:23' },
  { id: 'CHP-2026-0477', userEmail: 'kang.doyoon@naver.com',  userName: '강도윤', product: 'ETS 공식 Vol.1',         amount:  22000, status: '취소', method: '카드',    paidAt: '2026-04-27 13:55' },
  { id: 'CHP-2026-0476', userEmail: 'yoon.soyoung@kakao.com', userName: '윤서영', product: 'Chapter Pro 연간',       amount: 119000, status: '완료', method: '간편결제', paidAt: '2026-04-27 12:18' },
  { id: 'CHP-2026-0475', userEmail: 'lim.jaehyun@gmail.com',  userName: '임재현', product: '시원스쿨 토익 750+',     amount:  17500, status: '환불', method: '카드',    paidAt: '2026-04-27 10:32' },
  { id: 'CHP-2026-0474', userEmail: 'han.sooeun@naver.com',   userName: '한소은', product: '파고다 VOCA',            amount:  14800, status: '완료', method: '간편결제', paidAt: '2026-04-27 09:14' },
  { id: 'CHP-2026-0473', userEmail: 'song.minjun@kakao.com',  userName: '송민준', product: 'Chapter Pro 연간',       amount: 119000, status: '완료', method: '계좌이체', paidAt: '2026-04-27 08:45' },
  { id: 'CHP-2026-0472', userEmail: 'oh.daehee@gmail.com',    userName: '오대희', product: '길벗이지톡 토익 900+',   amount:  16200, status: '대기', method: '계좌이체', paidAt: '2026-04-26 23:11' },
  { id: 'CHP-2026-0471', userEmail: 'shin.yoonji@naver.com',  userName: '신윤지', product: 'YBM 실전 600점',         amount:  18000, status: '완료', method: '카드',    paidAt: '2026-04-26 21:44' },
  { id: 'CHP-2026-0470', userEmail: 'bae.jongwoo@kakao.com',  userName: '배종우', product: 'ETS 공식 연습 Vol.2',    amount:  24000, status: '완료', method: '간편결제', paidAt: '2026-04-26 20:17' },
  { id: 'CHP-2026-0469', userEmail: 'jang.minji@gmail.com',   userName: '장민지', product: '해커스 토익 스피킹',     amount:  21000, status: '취소', method: '카드',    paidAt: '2026-04-26 18:30' },
  { id: 'CHP-2026-0468', userEmail: 'kwon.taehyun@naver.com', userName: '권태현', product: 'Chapter Pro 연간',       amount: 119000, status: '완료', method: '간편결제', paidAt: '2026-04-26 16:05' },
];

/* ─── Status config ──────────────────────────────────────────────────────── */

const STATUS_CONFIG: Record<
  PaymentStatus,
  { variant: 'terra-soft' | 'butter' | 'muted'; label: string }
> = {
  완료: { variant: 'terra-soft', label: '완료' },
  대기: { variant: 'butter',     label: '대기' },
  환불: { variant: 'muted',      label: '환불' },
  취소: { variant: 'muted',      label: '취소' },
};

/* ─── Period filter labels ───────────────────────────────────────────────── */

const PERIOD_FILTERS: ReadonlyArray<PeriodFilter> = ['오늘', '7일', '30일', '90일', '전체'];
const STATUS_FILTERS: ReadonlyArray<'전체' | PaymentStatus> = ['전체', '완료', '대기', '환불', '취소'];

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function StatusPill({ status }: { readonly status: PaymentStatus }) {
  const cfg = STATUS_CONFIG[status];
  return <Pill variant={cfg.variant} size="sm">{cfg.label}</Pill>;
}

/** Pill that acts as an interactive filter chip */
function FilterChip({
  label,
  active,
  onClick,
}: {
  readonly label: string;
  readonly active: boolean;
  readonly onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        borderRadius: 'var(--radius-pill)',
        padding: '5px 12px',
        fontSize: 'var(--text-caption)',
        fontFamily: 'var(--font-body)',
        fontWeight: 500,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        border: active ? '1.5px solid var(--terra)' : '1px solid var(--line)',
        background: active ? 'var(--terra)' : 'transparent',
        color: active ? 'var(--bg)' : 'var(--ink-soft)',
        transition: 'background-color var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth)',
        outline: 'none',
      }}
      onFocus={(e) => {
        e.currentTarget.style.outline = '2px solid var(--line-strong)';
        e.currentTarget.style.outlineOffset = '2px';
      }}
      onBlur={(e) => {
        e.currentTarget.style.outline = 'none';
      }}
    >
      {label}
    </button>
  );
}

/* ─── User cell (email + name) ───────────────────────────────────────────── */

function UserCell({
  email,
  name,
}: {
  readonly email: string;
  readonly name: string;
}) {
  return (
    <span
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {email}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--ink)',
        }}
      >
        {name}
      </span>
    </span>
  );
}

/* ─── Table columns ──────────────────────────────────────────────────────── */

const ORDER_COLUMNS: readonly Column<OrderRow>[] = [
  {
    key: 'id',
    label: '주문번호',
    mono: true,
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {row.id}
      </span>
    ),
  },
  {
    key: 'userEmail',
    label: '사용자',
    render: (row) => <UserCell email={row.userEmail} name={row.userName} />,
  },
  {
    key: 'product',
    label: '상품',
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--ink)',
          maxWidth: 180,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          display: 'block',
        }}
        title={row.product}
      >
        {row.product}
      </span>
    ),
  },
  {
    key: 'amount',
    label: '금액',
    align: 'right',
    mono: true,
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--ink)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        ₩{row.amount.toLocaleString()}
      </span>
    ),
  },
  {
    key: 'status',
    label: '결제상태',
    render: (row) => <StatusPill status={row.status} />,
  },
  {
    key: 'method',
    label: '결제수단',
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--ink-soft)',
        }}
      >
        {row.method}
      </span>
    ),
  },
  {
    key: 'paidAt',
    label: '일시',
    mono: true,
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-data)',
          whiteSpace: 'nowrap',
        }}
      >
        {row.paidAt}
      </span>
    ),
  },
];

/* ─── Style constants ────────────────────────────────────────────────────── */

const PAGE_HEADER_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-h1)',
  fontWeight: 700,
  color: 'var(--ink)',
  letterSpacing: 'var(--ls-head)',
  margin: 0,
  lineHeight: 1.2,
};

const SUBTEXT_STYLE: React.CSSProperties = {
  marginTop: 6,
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-caption)',
  color: 'var(--muted)',
  letterSpacing: '0.06em',
  textTransform: 'uppercase' as const,
};

const SECTION_DIVIDER_STYLE: React.CSSProperties = {
  margin: '0 0 4px 0',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-data)',
  color: 'var(--muted)',
  letterSpacing: '0.08em',
  textTransform: 'uppercase' as const,
};

/* ─── Pagination component ───────────────────────────────────────────────── */

const ROWS_PER_PAGE = 15;
const TOTAL_COUNT = 1832;

function Pagination({
  page,
  totalPages,
  onPrev,
  onNext,
}: {
  readonly page: number;
  readonly totalPages: number;
  readonly onPrev: () => void;
  readonly onNext: () => void;
}) {
  return (
    <nav
      aria-label="주문 목록 페이지 이동"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 16,
        borderTop: '1px solid var(--line)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {ROWS_PER_PAGE} / {TOTAL_COUNT.toLocaleString()}건 · 페이지 {page} / {totalPages}
      </span>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          onClick={onPrev}
          disabled={page <= 1}
          aria-label="이전 페이지"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            height: 32,
            padding: '0 12px',
            borderRadius: 'var(--radius-input)',
            border: '1px solid var(--line)',
            background: 'transparent',
            color: page <= 1 ? 'var(--muted)' : 'var(--ink-soft)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-caption)',
            cursor: page <= 1 ? 'not-allowed' : 'pointer',
            opacity: page <= 1 ? 0.5 : 1,
            outline: 'none',
            transition: 'background-color var(--dur-fast) var(--ease-smooth)',
          }}
        >
          <span style={{ display: 'inline-flex', transform: 'rotate(180deg)' }} aria-hidden="true">
            <Icon name="chevron-right" size={14} color="currentColor" />
          </span>
          이전
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={page >= totalPages}
          aria-label="다음 페이지"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            height: 32,
            padding: '0 12px',
            borderRadius: 'var(--radius-input)',
            border: '1px solid var(--line)',
            background: 'transparent',
            color: page >= totalPages ? 'var(--muted)' : 'var(--ink-soft)',
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-caption)',
            cursor: page >= totalPages ? 'not-allowed' : 'pointer',
            opacity: page >= totalPages ? 0.5 : 1,
            outline: 'none',
            transition: 'background-color var(--dur-fast) var(--ease-smooth)',
          }}
        >
          다음
          <Icon name="chevron-right" size={14} color="currentColor" />
        </button>
      </div>
    </nav>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('30일');
  const [statusFilter, setStatusFilter] = useState<'전체' | PaymentStatus>('전체');
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(TOTAL_COUNT / ROWS_PER_PAGE);

  // Filter rows by status (search filtering in UI — client-side demo)
  const filteredRows = ORDER_ROWS.filter((row) => {
    const matchesStatus = statusFilter === '전체' || row.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      row.id.toLowerCase().includes(q) ||
      row.userEmail.toLowerCase().includes(q) ||
      row.userName.includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <section
      aria-labelledby="orders-heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      {/* ── Page header ── */}
      <header>
        <h2 id="orders-heading" style={PAGE_HEADER_STYLE}>
          주문
        </h2>
        <p style={SUBTEXT_STYLE} aria-label="최근 30일 주문 건수">
          최근 30일 1,832건
        </p>
      </header>

      {/* ── Action bar ── */}
      <div
        role="search"
        aria-label="주문 검색 및 필터"
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        {/* Search input */}
        <div style={{ minWidth: 220, maxWidth: 280, flex: '0 0 240px' }}>
          <Input
            variant="search"
            size="sm"
            leadingIcon="search"
            placeholder="주문번호·이메일"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            aria-label="주문번호 또는 이메일로 검색"
          />
        </div>

        {/* Period filter group */}
        <div
          style={{ display: 'flex', gap: 6 }}
          role="group"
          aria-label="기간 필터"
        >
          {PERIOD_FILTERS.map((f) => (
            <FilterChip
              key={f}
              label={f}
              active={periodFilter === f}
              onClick={() => setPeriodFilter(f)}
            />
          ))}
        </div>

        {/* Divider */}
        <span
          aria-hidden="true"
          style={{
            width: 1,
            height: 20,
            background: 'var(--line)',
            flexShrink: 0,
          }}
        />

        {/* Status filter group */}
        <div
          style={{ display: 'flex', gap: 6 }}
          role="group"
          aria-label="결제 상태 필터"
        >
          {STATUS_FILTERS.map((s) => (
            <FilterChip
              key={s}
              label={s}
              active={statusFilter === s}
              onClick={() => {
                setStatusFilter(s);
                setPage(1);
              }}
            />
          ))}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Export button */}
        <Button
          variant="outlined"
          size="sm"
          trailingIcon="mail"
          onClick={() => undefined}
          aria-label="주문 데이터 내보내기"
        >
          내보내기
        </Button>
      </div>

      {/* ── Orders table ── */}
      <section aria-labelledby="orders-table-heading">
        <h3
          id="orders-table-heading"
          style={{
            ...SECTION_DIVIDER_STYLE,
            marginBottom: 12,
            fontWeight: 600,
          }}
        >
          주문 목록 — {filteredRows.length > 0 ? `${filteredRows.length}건 표시` : '결과 없음'}
        </h3>
        <Card elevation="1" padding="none">
          <div style={{ padding: '0 0 16px 0' }}>
            <Table<OrderRow>
              columns={ORDER_COLUMNS}
              rows={filteredRows}
              density="default"
              onRowClick={(row) => {
                // stub — detail view not in scope
                console.log('Order selected:', row.id);
              }}
            />
          </div>
          {/* Pagination */}
          <div style={{ padding: '0 16px 16px' }}>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPrev={() => setPage((p) => Math.max(1, p - 1))}
              onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
            />
          </div>
        </Card>
      </section>
    </section>
  );
}
