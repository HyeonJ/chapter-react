/**
 * TablePreview — /__preview/Table
 *
 * Demonstrates:
 * - 사용자 테이블: ID, 이름, 이메일, 가입일, 구독 상태, 마지막 접속 (mono columns)
 * - 주문 테이블:  주문 ID, 사용자, 상품, 금액, 상태, 결제 수단, 일시 (mono + Pill)
 * - density 3종 (compact / default / comfortable)
 * - onRowClick (keyboard a11y)
 * - mono columns: id, email, timestamp
 */

import React, { useState } from 'react';
import Table from '../../components/web/Table';
import type { Column } from '../../components/web/Table';
import Pill from '../../components/ui/Pill';

/* ─── Shared layout styles ─────────────────────────────────────────────── */

const pageStyle: React.CSSProperties = {
  background: 'var(--bg)',
  minHeight: '100vh',
  padding: '48px 40px',
  fontFamily: 'var(--font-body)',
  color: 'var(--ink)',
};

const h1Style: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 800,
  fontSize: 'var(--text-h1)',
  letterSpacing: 'var(--ls-head)',
  color: 'var(--ink)',
  marginBottom: 8,
  marginTop: 0,
};

const h2Style: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 'var(--text-h2)',
  color: 'var(--ink-soft)',
  marginBottom: 12,
  marginTop: 40,
};

const metaStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-data)',
  color: 'var(--muted)',
  letterSpacing: 'var(--ls-data)',
  textTransform: 'uppercase',
  marginBottom: 32,
};

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--text-data)',
  color: 'var(--muted)',
  fontFamily: 'var(--font-mono)',
  letterSpacing: 'var(--ls-data)',
  marginBottom: 8,
};

const tableCardStyle: React.CSSProperties = {
  background: 'var(--bg-soft)',
  border: '1px solid var(--line)',
  borderRadius: 'var(--radius-card)',
  overflow: 'hidden',
  marginBottom: 8,
};

const dividerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--line)',
  margin: '48px 0',
};

const densityRowStyle: React.CSSProperties = {
  display: 'flex',
  gap: 8,
  marginBottom: 16,
};

const densityBtnBase: React.CSSProperties = {
  padding: '6px 14px',
  borderRadius: 'var(--radius-pill)',
  fontSize: 12,
  fontWeight: 500,
  fontFamily: 'var(--font-body)',
  cursor: 'pointer',
  border: '1px solid var(--line)',
  transition: 'all var(--dur-fast) var(--ease-smooth)',
};

const clickedRowStyle: React.CSSProperties = {
  marginTop: 8,
  padding: '8px 12px',
  background: 'var(--terra-bg)',
  borderRadius: 'var(--radius-input)',
  fontSize: 12,
  fontFamily: 'var(--font-mono)',
  color: 'var(--terra)',
  letterSpacing: 'var(--ls-data)',
};

/* ─── User table data ───────────────────────────────────────────────────── */

interface UserRow {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly joined: string;
  readonly plan: string;
  readonly planVariant: 'terra' | 'muted' | 'terra-soft' | 'butter';
  readonly lastSeen: string;
}

const USERS: readonly UserRow[] = [
  { id: 'u_4872', name: '김수현', email: 'soohyun@naver.com',      joined: '2026-01-14', plan: 'Pro 연간',  planVariant: 'terra',      lastSeen: '2분 전' },
  { id: 'u_4871', name: '이준호', email: 'junho.lee@gmail.com',    joined: '2026-01-14', plan: 'Free',      planVariant: 'muted',      lastSeen: '17분 전' },
  { id: 'u_4870', name: '박지연', email: 'jiyeon.park@kakao.com',  joined: '2026-01-13', plan: 'Pro 월간',  planVariant: 'terra',      lastSeen: '1시간 전' },
  { id: 'u_4869', name: '최민서', email: 'minseo.choi@naver.com',  joined: '2026-01-13', plan: 'Pro 연간',  planVariant: 'terra',      lastSeen: '3시간 전' },
  { id: 'u_4868', name: '정하은', email: 'haeun@gmail.com',        joined: '2026-01-12', plan: '휴면',      planVariant: 'muted',      lastSeen: '2일 전' },
  { id: 'u_4867', name: '강도윤', email: 'doyoon.kang@naver.com',  joined: '2026-01-12', plan: 'Pro 월간',  planVariant: 'terra',      lastSeen: '어제' },
  { id: 'u_4866', name: '윤서영', email: 'seoyoung.yun@kakao.com', joined: '2026-01-11', plan: 'Free',      planVariant: 'muted',      lastSeen: '6시간 전' },
  { id: 'u_4865', name: '임재현', email: 'jaehyun.im@gmail.com',   joined: '2026-01-11', plan: 'Pro 연간',  planVariant: 'terra',      lastSeen: '10분 전' },
  { id: 'u_4864', name: '한소은', email: 'soeun.han@naver.com',    joined: '2026-01-10', plan: '탈퇴',      planVariant: 'muted',      lastSeen: '—' },
  { id: 'u_4863', name: '송민준', email: 'minjun.song@gmail.com',  joined: '2026-01-10', plan: 'Pro 연간',  planVariant: 'terra',      lastSeen: '42분 전' },
] as const;

const USER_COLUMNS: readonly Column<UserRow>[] = [
  { key: 'id',       label: 'ID',          mono: true },
  { key: 'name',     label: '이름',         align: 'left', render: (r) => (
    <span style={{ fontWeight: 600 }}>{r.name}</span>
  )},
  { key: 'email',    label: '이메일',       mono: true },
  { key: 'joined',   label: '가입일',       mono: true },
  { key: 'plan',     label: '구독 상태',    render: (r) => (
    <Pill variant={r.planVariant} size="sm">{r.plan}</Pill>
  )},
  { key: 'lastSeen', label: '마지막 접속',  mono: true },
] as const;

/* ─── Order table data ──────────────────────────────────────────────────── */

interface OrderRow {
  readonly id: string;
  readonly user: string;
  readonly item: string;
  readonly amount: number;
  readonly status: string;
  readonly statusVariant: 'terra-soft' | 'butter' | 'muted';
  readonly payMethod: string;
  readonly at: string;
}

const ORDERS: readonly OrderRow[] = [
  { id: 'ord_20260127_00482', user: '김수현', item: 'Chapter Pro 연간',   amount: 119000, status: '결제 완료', statusVariant: 'terra-soft', payMethod: 'KAKAO_PAY',    at: '2026-04-27 17:42' },
  { id: 'ord_20260127_00481', user: '이준호', item: '해커스 RC 1200제',   amount:  19800, status: '결제 완료', statusVariant: 'terra-soft', payMethod: 'CARD_SHINHAN', at: '2026-04-27 17:28' },
  { id: 'ord_20260127_00480', user: '박지연', item: 'YBM 기출',           amount:  18500, status: '환불 요청', statusVariant: 'butter',     payMethod: 'KAKAO_PAY',    at: '2026-04-27 16:12' },
  { id: 'ord_20260127_00479', user: '최민서', item: 'Chapter Pro 월간',   amount:  14900, status: '결제 완료', statusVariant: 'terra-soft', payMethod: 'CARD_KB',      at: '2026-04-27 15:47' },
  { id: 'ord_20260127_00478', user: '정하은', item: '시나공 VOCA 22000',  amount:  15900, status: '결제 완료', statusVariant: 'terra-soft', payMethod: 'NAVER_PAY',    at: '2026-04-27 14:23' },
  { id: 'ord_20260127_00477', user: '강도윤', item: 'ETS 공식 Vol.1',     amount:  22000, status: '실패',      statusVariant: 'muted',      payMethod: 'CARD_HYUNDAI', at: '2026-04-27 13:55' },
  { id: 'ord_20260127_00476', user: '윤서영', item: 'Chapter Pro 연간',   amount: 119000, status: '결제 완료', statusVariant: 'terra-soft', payMethod: 'KAKAO_PAY',    at: '2026-04-27 12:18' },
  { id: 'ord_20260127_00475', user: '임재현', item: '시원스쿨 토익 750+', amount:  17500, status: '환불 완료', statusVariant: 'muted',      payMethod: 'CARD_SHINHAN', at: '2026-04-27 10:32' },
] as const;

const ORDER_COLUMNS: readonly Column<OrderRow>[] = [
  { key: 'id',            label: '주문 ID',      mono: true },
  { key: 'user',          label: '사용자',        render: (r) => (
    <span style={{ fontWeight: 600 }}>{r.user}</span>
  )},
  { key: 'item',          label: '상품' },
  { key: 'amount',        label: '금액',          mono: true, align: 'right', render: (r) => (
    <span style={{ fontWeight: 600 }}>₩{r.amount.toLocaleString()}</span>
  )},
  { key: 'status',        label: '상태',          render: (r) => (
    <Pill variant={r.statusVariant} size="sm">{r.status}</Pill>
  )},
  { key: 'payMethod',     label: '결제 수단',     mono: true },
  { key: 'at',            label: '일시',           mono: true },
] as const;

/* ─── Density selector ──────────────────────────────────────────────────── */

type Density = 'compact' | 'default' | 'comfortable';

const DENSITIES: readonly Density[] = ['compact', 'default', 'comfortable'];

function DensitySelector({
  value,
  onChange,
}: {
  readonly value: Density;
  readonly onChange: (d: Density) => void;
}) {
  return (
    <div style={densityRowStyle} role="group" aria-label="density 선택">
      {DENSITIES.map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => onChange(d)}
          style={{
            ...densityBtnBase,
            background: value === d ? 'var(--terra)' : 'transparent',
            color: value === d ? 'var(--bg)' : 'var(--ink)',
            borderColor: value === d ? 'var(--terra)' : 'var(--line)',
          }}
          aria-pressed={value === d}
        >
          {d}
        </button>
      ))}
    </div>
  );
}

/* ─── Preview ───────────────────────────────────────────────────────────── */

export default function TablePreview() {
  const [userDensity, setUserDensity] = useState<Density>('default');
  const [orderDensity, setOrderDensity] = useState<Density>('default');
  const [clickedUser, setClickedUser] = useState<UserRow | null>(null);
  const [clickedOrder, setClickedOrder] = useState<OrderRow | null>(null);

  return (
    <section style={pageStyle} aria-label="Table component preview">
      <h1 style={h1Style}>Table</h1>
      <p style={metaStyle}>spec §5.3 · Admin · Linear-inspired</p>

      {/* ── Section 1: 사용자 테이블 ── */}
      <h2 style={h2Style}>사용자 관리</h2>
      <p style={{ ...metaStyle, marginBottom: 12 }}>
        총 12,348명 · 이번 주 신규 324 · ID / 이메일 / 가입일 mono
      </p>

      <p style={labelStyle}>density</p>
      <DensitySelector value={userDensity} onChange={setUserDensity} />

      <div style={tableCardStyle}>
        <Table<UserRow>
          columns={USER_COLUMNS}
          rows={USERS}
          density={userDensity}
          onRowClick={setClickedUser}
        />
      </div>
      {clickedUser && (
        <p style={clickedRowStyle}>
          클릭됨: {clickedUser.id} · {clickedUser.name} · {clickedUser.email}
        </p>
      )}

      <div style={dividerStyle} />

      {/* ── Section 2: 주문 테이블 ── */}
      <h2 style={h2Style}>주문 관리</h2>
      <p style={{ ...metaStyle, marginBottom: 12 }}>
        이번 달 결제 완료 1,892건 · 환불 요청 4건 · 주문 ID / 결제 수단 / 일시 mono
      </p>

      <p style={labelStyle}>density</p>
      <DensitySelector value={orderDensity} onChange={setOrderDensity} />

      <div style={tableCardStyle}>
        <Table<OrderRow>
          columns={ORDER_COLUMNS}
          rows={ORDERS}
          density={orderDensity}
          onRowClick={setClickedOrder}
        />
      </div>
      {clickedOrder && (
        <p style={clickedRowStyle}>
          클릭됨: {clickedOrder.id} · {clickedOrder.user} · ₩{clickedOrder.amount.toLocaleString()}
        </p>
      )}

      <div style={dividerStyle} />

      {/* ── Section 3: Density 3종 비교 (read-only) ── */}
      <h2 style={h2Style}>Density 비교 (read-only)</h2>
      <p style={{ ...metaStyle, marginBottom: 16 }}>compact · default · comfortable</p>

      {DENSITIES.map((d) => (
        <div key={d} style={{ marginBottom: 32 }}>
          <p style={labelStyle}>density=&quot;{d}&quot; — row height {d === 'compact' ? 40 : d === 'default' ? 52 : 64}px</p>
          <div style={tableCardStyle}>
            <Table<UserRow>
              columns={USER_COLUMNS.slice(0, 4)}
              rows={USERS.slice(0, 3)}
              density={d}
            />
          </div>
        </div>
      ))}

      <div style={dividerStyle} />

      {/* ── Section 4: onRowClick 없음 (no hover, no cursor pointer) ── */}
      <h2 style={h2Style}>Read-only (onRowClick 없음)</h2>
      <p style={{ ...metaStyle, marginBottom: 12 }}>
        커서 변경 없음 · hover bg 없음
      </p>
      <div style={tableCardStyle}>
        <Table<UserRow>
          columns={USER_COLUMNS}
          rows={USERS.slice(0, 5)}
          density="default"
        />
      </div>
    </section>
  );
}
