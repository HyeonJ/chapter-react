/**
 * AdminDashboard — /admin/dashboard
 *
 * spec 모드 · Admin Joyful Lite variant
 *
 * Brand guardrails enforced:
 *   ✓ No Stamp (Admin variant — Pill only)
 *   ✓ terra restricted to trend arrows (primary accent) — no fill backgrounds
 *   ✓ KpiCard / Chart / Table / Icon / Pill imported, NOT re-implemented
 *   ✓ No Sidebar/TopBar import (AdminLayout handles layout)
 *   ✓ page wrapper padding 24-32px (matches AdminLayout main padding)
 *   ✓ <section> semantic + h2 page heading
 *   ✓ No gradient, no heavy drop shadow, no purple/magenta/neon
 *   ✓ Table uses Icon (stroke) for status — no emoji icons
 *   ✓ All colors via design tokens only
 */

import KpiCard from '@/components/web/KpiCard';
import Chart, { ChartDataPoint } from '@/components/web/Chart';
import Table, { Column } from '@/components/web/Table';
import Icon from '@/components/ui/Icon';
import Pill from '@/components/ui/Pill';
import Card from '@/components/ui/Card';

/* ─── Types ─────────────────────────────────────────────────────────────── */

interface ActivityRow {
  readonly id: string;
  readonly timestamp: string;
  readonly user: string;
  readonly action: string;
  readonly detail: string;
  readonly status: 'completed' | 'pending' | 'refunded' | 'new' | 'reading';
}

/* ─── Static data ────────────────────────────────────────────────────────── */

const KPI_DATA = [
  {
    label: 'DAU · 오늘 활성 사용자',
    value: '12,348',
    trend: { direction: 'up' as const, delta: '+8.2%' },
    compare: '전주 대비',
  },
  {
    label: '이번 주 매출',
    value: '₩24,680,000',
    trend: { direction: 'up' as const, delta: '+14.1%' },
    compare: '지난 주 대비',
  },
  {
    label: '신규 주문',
    value: '1,892',
    trend: { direction: 'down' as const, delta: '-2.3%' },
    compare: '전주 대비',
  },
  {
    label: '활성 구독',
    value: '8,940',
    trend: { direction: 'up' as const, delta: '+3.7%' },
    compare: '전월 대비',
  },
] as const;

const READS_DATA: ReadonlyArray<ChartDataPoint> = [
  { x: 'MON', primary: 420, secondary: 140 },
  { x: 'TUE', primary: 512, secondary: 210 },
  { x: 'WED', primary: 488, secondary: 180 },
  { x: 'THU', primary: 610, secondary: 240 },
  { x: 'FRI', primary: 702, secondary: 300 },
  { x: 'SAT', primary: 830, secondary: 360 },
  { x: 'SUN', primary: 560, secondary: 250 },
];

const REVENUE_DATA: ReadonlyArray<ChartDataPoint> = [
  { x: 'MON', primary: 2_840_000 },
  { x: 'TUE', primary: 3_120_000 },
  { x: 'WED', primary: 2_680_000 },
  { x: 'THU', primary: 4_240_000 },
  { x: 'FRI', primary: 5_180_000 },
  { x: 'SAT', primary: 3_960_000 },
  { x: 'SUN', primary: 2_660_000 },
];

const ACTIVITY_ROWS: ReadonlyArray<ActivityRow> = [
  { id: 'evt-001', timestamp: '17:42', user: '김민준', action: '주문 완료', detail: '해커스 RC 1200제', status: 'completed' },
  { id: 'evt-002', timestamp: '17:28', user: '이서연', action: '주문 완료', detail: 'YBM 기출 실전서', status: 'completed' },
  { id: 'evt-003', timestamp: '17:12', user: '박지후', action: '환불 요청', detail: 'ETS 공식 Vol.1', status: 'refunded' },
  { id: 'evt-004', timestamp: '16:47', user: '최은서', action: '신규 가입', detail: '—', status: 'new' },
  { id: 'evt-005', timestamp: '16:30', user: '정하윤', action: '구독 결제', detail: 'Pro 연간 ₩119,000', status: 'completed' },
  { id: 'evt-006', timestamp: '16:12', user: '윤도현', action: '주문 완료', detail: '시나공 VOCA', status: 'completed' },
  { id: 'evt-007', timestamp: '15:54', user: '임지원', action: '도서 열람', detail: '파고다 VOCA', status: 'reading' },
  { id: 'evt-008', timestamp: '15:23', user: '한수빈', action: '구독 결제', detail: 'Pro 월간 ₩14,900', status: 'pending' },
];

/* ─── Status Pill helper ─────────────────────────────────────────────────── */

const STATUS_CONFIG: Record<
  ActivityRow['status'],
  { variant: 'terra' | 'butter' | 'muted' | 'terra-soft'; label: string }
> = {
  completed: { variant: 'terra-soft', label: '완료' },
  pending:   { variant: 'butter',     label: '처리 중' },
  refunded:  { variant: 'muted',      label: '환불' },
  new:       { variant: 'terra',      label: '신규' },
  reading:   { variant: 'muted',      label: '열람 중' },
};

function StatusPill({ status }: { readonly status: ActivityRow['status'] }) {
  const cfg = STATUS_CONFIG[status];
  return <Pill variant={cfg.variant} size="sm">{cfg.label}</Pill>;
}

/* ─── Action cell with Icon ──────────────────────────────────────────────── */

const ACTION_ICON: Record<string, string> = {
  '주문 완료': 'order',
  '환불 요청': 'activity',
  '신규 가입': 'users',
  '구독 결제': 'check',
  '도서 열람': 'book',
};

function ActionCell({ action }: { readonly action: string }) {
  const iconName = ACTION_ICON[action] ?? 'note';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontFamily: 'var(--font-body)',
        fontSize: 13,
        color: 'var(--ink)',
      }}
    >
      <Icon name={iconName} size={14} color="var(--muted)" aria-hidden />
      {action}
    </span>
  );
}

/* ─── Table columns ──────────────────────────────────────────────────────── */

const ACTIVITY_COLUMNS: readonly Column<ActivityRow>[] = [
  {
    key: 'timestamp',
    label: '시각',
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
        {row.timestamp}
      </span>
    ),
  },
  {
    key: 'user',
    label: '사용자',
    render: (row) => (
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--ink)' }}>
        {row.user}
      </span>
    ),
  },
  {
    key: 'action',
    label: '동작',
    render: (row) => <ActionCell action={row.action} />,
  },
  {
    key: 'detail',
    label: '상세',
    render: (row) => (
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--ink-soft)' }}>
        {row.detail}
      </span>
    ),
  },
  {
    key: 'status',
    label: '상태',
    render: (row) => <StatusPill status={row.status} />,
  },
];

/* ─── Section heading style ──────────────────────────────────────────────── */

const sectionHeadingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-h2)',   /* 20px */
  fontWeight: 700,
  color: 'var(--ink)',
  letterSpacing: '-0.02em',
  margin: '0 0 16px 0',
  lineHeight: 1.2,
  textWrap: 'balance' as React.CSSProperties['textWrap'],
};

/* ─── Chart card wrapper style ───────────────────────────────────────────── */

const chartCardInnerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
};

const chartCardTitleStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 15,
  fontWeight: 700,
  color: 'var(--ink)',
  letterSpacing: '-0.01em',
  margin: 0,
};

const chartCardSubStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-data)',   /* 11px */
  color: 'var(--muted)',
  letterSpacing: '0.06em',
  textTransform: 'uppercase' as const,
  margin: '0 0 16px 0',
};

/* ─── Page ───────────────────────────────────────────────────────────────── */

import React from 'react';

export default function AdminDashboard() {
  const today = new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
  }).format(new Date());

  return (
    <section
      aria-labelledby="dash-heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      {/* ── Page header ── */}
      <header>
        <h2
          id="dash-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-h1)',     /* 28px */
            fontWeight: 700,
            color: 'var(--ink)',
            letterSpacing: '-0.02em',
            margin: 0,
            lineHeight: 1.2,
            textWrap: 'balance' as React.CSSProperties['textWrap'],
          }}
        >
          대시보드
        </h2>
        <p
          style={{
            marginTop: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-caption)',  /* 12px */
            color: 'var(--muted)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
          aria-label={`오늘 날짜: ${today}`}
        >
          {today}
        </p>
      </header>

      {/* ── KPI grid ── */}
      <section aria-labelledby="kpi-heading">
        <h3 id="kpi-heading" style={sectionHeadingStyle}>
          주요 지표
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: 16,
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
        >
          {KPI_DATA.map((kpi) => (
            <KpiCard
              key={kpi.label}
              label={kpi.label}
              value={kpi.value}
              trend={kpi.trend}
              compare={kpi.compare}
            />
          ))}
        </div>
      </section>

      {/* ── Charts ── */}
      <section aria-labelledby="chart-heading">
        <h3 id="chart-heading" style={sectionHeadingStyle}>
          추이 차트
        </h3>
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ display: 'grid', gap: 16 }}
        >
          {/* Left: reads + downloads */}
          <Card elevation="1" padding="lg">
            <div style={chartCardInnerStyle}>
              <p style={chartCardTitleStyle}>지난 7일 · 열람 + 다운로드</p>
              <p style={chartCardSubStyle}>unit · sessions</p>
              <Chart
                data={READS_DATA}
                primaryLabel="열람"
                secondaryLabel="다운로드"
                ariaLabel="지난 7일 열람 및 다운로드 추이 차트"
                showLegend
                showGrid
              />
            </div>
          </Card>

          {/* Right: revenue */}
          <Card elevation="1" padding="lg">
            <div style={chartCardInnerStyle}>
              <p style={chartCardTitleStyle}>지난 7일 · 매출 추이</p>
              <p style={chartCardSubStyle}>unit · KRW</p>
              <Chart
                data={REVENUE_DATA}
                primaryLabel="매출"
                ariaLabel="지난 7일 매출 추이 차트"
                showLegend
                showGrid
              />
            </div>
          </Card>
        </div>
      </section>

      {/* ── Activity log table ── */}
      <section aria-labelledby="log-heading">
        <h3 id="log-heading" style={sectionHeadingStyle}>
          활동 로그
        </h3>
        <Card elevation="1" padding="md">
          <Table<ActivityRow>
            columns={ACTIVITY_COLUMNS}
            rows={ACTIVITY_ROWS}
            density="default"
          />
        </Card>
      </section>
    </section>
  );
}
