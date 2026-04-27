/**
 * KpiCardPreview — /__preview/KpiCard
 * Showcases KpiCard with a variety of dashboard metrics:
 * DAU, MAU, 매출, 환불률, 신규가입, 활성 학습 시간
 * Covers: trend up / down / no trend, with/without compare
 */

import KpiCard from '@/components/web/KpiCard';

const kpiItems = [
  {
    label: 'DAU · 오늘 활성 사용자',
    value: '12,348',
    trend: { direction: 'up' as const, delta: '+8.2%' },
    compare: '전주 대비',
  },
  {
    label: 'MAU · 월간 활성 사용자',
    value: '184,920',
    trend: { direction: 'up' as const, delta: '+3.4%' },
    compare: '전월 대비',
  },
  {
    label: '이번 주 매출',
    value: '₩24,680,000',
    trend: { direction: 'up' as const, delta: '+14.1%' },
    compare: '전주 대비',
  },
  {
    label: '환불률',
    value: '2.3%',
    trend: { direction: 'down' as const, delta: '-0.4%p' },
    compare: '전주 대비',
  },
  {
    label: '신규 가입',
    value: '1,204',
    trend: { direction: 'down' as const, delta: '-2.1%' },
    compare: '어제 대비',
  },
  {
    label: '활성 학습 시간 (평균)',
    value: '47분',
    compare: '오늘 기준',
  },
];

export default function KpiCardPreview() {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg)',
        padding: 'var(--sp-8)',
      }}
    >
      {/* Header */}
      <header style={{ marginBottom: 'var(--sp-8)' }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-h1)',
            fontWeight: 800,
            color: 'var(--ink)',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          KpiCard Preview
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-caption)',
            color: 'var(--muted)',
            marginTop: 'var(--sp-1)',
            marginBottom: 0,
          }}
        >
          spec §5.4 — Dashboard metric cards
        </p>
      </header>

      {/* KPI Grid — 4 cols desktop, 2 cols tablet, 1 col mobile */}
      <section aria-label="KPI 지표 그리드">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {kpiItems.map((item) => (
            <KpiCard
              key={item.label}
              label={item.label}
              value={item.value}
              trend={item.trend}
              compare={item.compare}
            />
          ))}
        </div>
      </section>

      {/* Additional showcase: no trend variants */}
      <section aria-label="추가 예시" style={{ marginTop: 'var(--sp-8)' }}>
        <h2
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            fontWeight: 600,
            color: 'var(--muted)',
            textTransform: 'uppercase',
            letterSpacing: 'var(--ls-data)',
            marginBottom: 'var(--sp-4)',
          }}
        >
          Trend 없음 · Compare 없음 변형
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <KpiCard
            label="총 책 수"
            value="8,412"
          />
          <KpiCard
            label="평균 평점"
            value="4.7"
            compare="전체 기간"
          />
          <KpiCard
            label="활성 구독"
            value="8,940"
            trend={{ direction: 'up', delta: '+3.7%' }}
          />
        </div>
      </section>
    </div>
  );
}
