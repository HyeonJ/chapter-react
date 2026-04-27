/**
 * ChartPreview — /__preview/Chart
 *
 * spec §5.5 데모:
 * 1. 일별 DAU (7일, primary-only)
 * 2. 이번 주 매출 vs 전주 (7일, primary + secondary)
 * 3. 14일 신규 가입 추이 (primary + secondary)
 */

import React from 'react';
import Chart from '../../components/web/Chart';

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
  margin: '0 0 8px',
};

const metaStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-data)',
  color: 'var(--muted)',
  letterSpacing: 'var(--ls-data)',
  textTransform: 'uppercase',
  margin: '0 0 40px',
};

const h2Style: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 700,
  fontSize: 'var(--text-h2)',
  color: 'var(--ink)',
  letterSpacing: 'var(--ls-head)',
  margin: '0 0 4px',
};

const subStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-data)',
  color: 'var(--muted)',
  letterSpacing: 'var(--ls-data)',
  margin: '0 0 16px',
};

const chartCardStyle: React.CSSProperties = {
  background: 'var(--bg-soft)',
  border: '1px solid var(--line)',
  borderRadius: 'var(--radius-card)',
  padding: '20px 20px 16px',
  marginBottom: 32,
};

const dividerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--line)',
  margin: '48px 0',
};

/* ─── Demo data ─────────────────────────────────────────────────────────── */

// 1. 일별 DAU 7일 (primary only)
const DAU_DATA = [
  { x: 'MON', primary: 10840 },
  { x: 'TUE', primary: 11320 },
  { x: 'WED', primary: 12100 },
  { x: 'THU', primary: 11780 },
  { x: 'FRI', primary: 13240 },
  { x: 'SAT', primary: 14900 },
  { x: 'SUN', primary: 12348 },
] as const;

// 2. 이번 주 매출 vs 전주 비교 (₩ 단위 → K로 표시)
const REVENUE_DATA = [
  { x: 'MON', primary: 3180,  secondary: 2740 },
  { x: 'TUE', primary: 2940,  secondary: 2600 },
  { x: 'WED', primary: 3520,  secondary: 3100 },
  { x: 'THU', primary: 4210,  secondary: 3450 },
  { x: 'FRI', primary: 4680,  secondary: 3820 },
  { x: 'SAT', primary: 5940,  secondary: 4960 },
  { x: 'SUN', primary: 4680,  secondary: 3900 },
] as const;

// 3. 14일 신규 가입 추이
const SIGNUP_DATA = [
  { x: '4/14', primary: 182, secondary: 74 },
  { x: '4/15', primary: 210, secondary: 88 },
  { x: '4/16', primary: 194, secondary: 80 },
  { x: '4/17', primary: 228, secondary: 96 },
  { x: '4/18', primary: 267, secondary: 110 },
  { x: '4/19', primary: 312, secondary: 128 },
  { x: '4/20', primary: 280, secondary: 104 },
  { x: '4/21', primary: 298, secondary: 116 },
  { x: '4/22', primary: 320, secondary: 130 },
  { x: '4/23', primary: 344, secondary: 142 },
  { x: '4/24', primary: 308, secondary: 122 },
  { x: '4/25', primary: 370, secondary: 150 },
  { x: '4/26', primary: 390, secondary: 164 },
  { x: '4/27', primary: 412, secondary: 172 },
] as const;

/* ─── Preview ────────────────────────────────────────────────────────────── */

export default function ChartPreview(): React.ReactElement {
  return (
    <section style={pageStyle} aria-label="Chart component preview">
      <h1 style={h1Style}>Chart</h1>
      <p style={metaStyle}>spec §5.5 · Admin · Inline SVG line chart</p>

      {/* ── 1. DAU (primary-only) ── */}
      <h2 style={h2Style}>일별 DAU</h2>
      <p style={subStyle}>지난 7일 · 일간 활성 사용자 · primary-only</p>
      <div style={chartCardStyle}>
        <Chart
          data={DAU_DATA}
          width={600}
          height={220}
          primaryLabel="DAU"
          showLegend={true}
          showGrid={true}
          ariaLabel="지난 7일 일별 DAU 차트"
        />
      </div>

      <div style={dividerStyle} />

      {/* ── 2. 매출 비교 ── */}
      <h2 style={h2Style}>이번 주 매출 vs 전주</h2>
      <p style={subStyle}>7일 · 단위 ₩천 · primary=이번 주, secondary=전주</p>
      <div style={chartCardStyle}>
        <Chart
          data={REVENUE_DATA}
          width={600}
          height={220}
          primaryLabel="이번 주"
          secondaryLabel="전주"
          showLegend={true}
          showGrid={true}
          ariaLabel="이번 주 대 전주 매출 비교 차트"
        />
      </div>

      <div style={dividerStyle} />

      {/* ── 3. 14일 신규 가입 ── */}
      <h2 style={h2Style}>신규 가입 추이</h2>
      <p style={subStyle}>최근 14일 · primary=신규 가입, secondary=앱 설치</p>
      <div style={chartCardStyle}>
        <Chart
          data={SIGNUP_DATA}
          width={600}
          height={240}
          primaryLabel="신규 가입"
          secondaryLabel="앱 설치"
          showLegend={true}
          showGrid={true}
          ariaLabel="최근 14일 신규 가입 추이 차트"
        />
      </div>

      <div style={dividerStyle} />

      {/* ── 4. showGrid=false / showLegend=false 변형 ── */}
      <h2 style={h2Style}>showGrid=false · showLegend=false</h2>
      <p style={subStyle}>그리드 없이 라인만 표시</p>
      <div style={chartCardStyle}>
        <Chart
          data={DAU_DATA}
          width={600}
          height={180}
          primaryLabel="DAU"
          showGrid={false}
          showLegend={false}
          ariaLabel="그리드 없는 DAU 차트"
        />
      </div>
    </section>
  );
}
