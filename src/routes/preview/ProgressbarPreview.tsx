/**
 * ProgressbarPreview — Preview route for /__preview/Progressbar
 *
 * Demonstrates:
 *  - 3 sizes: sm / md / lg
 *  - Values: 0 / 25 / 50 / 75 / 100
 *  - showLabel: off / on (pct% only / PAGE n/total · pct%)
 *  - currentPage + totalPages examples
 *  - Mobile-first (full-width bar, works at 375px)
 */

import Progressbar from '../../components/domain/Progressbar';

interface DemoRowProps {
  readonly label: string;
  readonly children: React.ReactNode;
}

function DemoRow({ label, children }: DemoRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          fontWeight: 500,
          letterSpacing: 'var(--ls-data)',
          color: 'var(--muted)',
          textTransform: 'uppercase',
          margin: 0,
        }}
      >
        {label}
      </p>
      {children}
    </div>
  );
}

interface SectionHeadProps {
  readonly children: React.ReactNode;
}

function SectionHead({ children }: SectionHeadProps) {
  return (
    <h2
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--text-h2)',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        color: 'var(--ink)',
        margin: '0 0 20px',
      }}
    >
      {children}
    </h2>
  );
}

export default function ProgressbarPreview() {
  return (
    <main
      style={{
        background: 'var(--bg)',
        minHeight: '100vh',
        padding: '48px 24px 80px',
        fontFamily: 'var(--font-body)',
        color: 'var(--ink)',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* ─── Header ─────────────────────────────────────────────────── */}
      <header style={{ marginBottom: 48 }}>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            color: 'var(--muted)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Component Preview · Progressbar
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-h1)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            margin: '0 0 8px',
            color: 'var(--ink)',
          }}
        >
          Progressbar
        </h1>
        <p
          style={{
            fontSize: 'var(--text-body)',
            color: 'var(--ink-soft)',
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          독서 진도 표시 바. track = var(--bg-sunken), fill = var(--terra), flat.
        </p>
      </header>

      <div style={{ maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 48 }}>

        {/* ─── 1. Sizes ──────────────────────────────────────────────── */}
        <section aria-label="size 변형">
          <SectionHead>Size</SectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <DemoRow label="sm — 4px height">
              <Progressbar value={60} size="sm" />
            </DemoRow>
            <DemoRow label="md — 6px height (default)">
              <Progressbar value={60} size="md" />
            </DemoRow>
            <DemoRow label="lg — 10px height">
              <Progressbar value={60} size="lg" />
            </DemoRow>
          </div>
        </section>

        {/* ─── 2. Values ─────────────────────────────────────────────── */}
        <section aria-label="value 변형">
          <SectionHead>Values — 0 / 25 / 50 / 75 / 100</SectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[0, 25, 50, 75, 100].map((v) => (
              <DemoRow key={v} label={`value=${v}`}>
                <Progressbar value={v} size="md" />
              </DemoRow>
            ))}
          </div>
        </section>

        {/* ─── 3. showLabel=false (default) ──────────────────────────── */}
        <section aria-label="showLabel false">
          <SectionHead>showLabel=false (default)</SectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <DemoRow label="sm · value=46">
              <Progressbar value={46} size="sm" />
            </DemoRow>
            <DemoRow label="md · value=46">
              <Progressbar value={46} size="md" />
            </DemoRow>
            <DemoRow label="lg · value=46">
              <Progressbar value={46} size="lg" />
            </DemoRow>
          </div>
        </section>

        {/* ─── 4. showLabel=true (pct% only) ─────────────────────────── */}
        <section aria-label="showLabel true 퍼센트만">
          <SectionHead>showLabel=true — percent only</SectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[0, 25, 50, 75, 100].map((v) => (
              <DemoRow key={v} label={`value=${v}`}>
                <Progressbar
                  value={v}
                  size="md"
                  showLabel
                  ariaLabel={`독서 진도 ${v}%`}
                />
              </DemoRow>
            ))}
          </div>
        </section>

        {/* ─── 5. showLabel=true (PAGE n/total · pct%) ───────────────── */}
        <section aria-label="showLabel PAGE 형식">
          <SectionHead>showLabel=true — PAGE n/total · pct% (mono label)</SectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <DemoRow label="PAGE 142/310 · 46% · size=md">
              <Progressbar
                value={46}
                size="md"
                showLabel
                currentPage={142}
                totalPages={310}
                ariaLabel="페이지 142 / 310"
              />
            </DemoRow>
            <DemoRow label="PAGE 1/310 · 0% · size=sm">
              <Progressbar
                value={0}
                size="sm"
                showLabel
                currentPage={1}
                totalPages={310}
                ariaLabel="페이지 1 / 310"
              />
            </DemoRow>
            <DemoRow label="PAGE 155/310 · 50% · size=lg">
              <Progressbar
                value={50}
                size="lg"
                showLabel
                currentPage={155}
                totalPages={310}
                ariaLabel="페이지 155 / 310"
              />
            </DemoRow>
            <DemoRow label="PAGE 310/310 · 100% · size=md">
              <Progressbar
                value={100}
                size="md"
                showLabel
                currentPage={310}
                totalPages={310}
                ariaLabel="페이지 310 / 310 완독"
              />
            </DemoRow>
          </div>
        </section>

        {/* ─── 6. 카드 컨텍스트 예시 ─────────────────────────────────── */}
        <section aria-label="카드 컨텍스트 예시">
          <SectionHead>실제 사용 컨텍스트 — 서재 카드</SectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

            {/* Book A */}
            <div
              style={{
                background: 'var(--bg-soft)',
                border: '1px solid var(--line)',
                borderRadius: 'var(--radius-card)',
                padding: '16px',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-body)',
                  fontWeight: 700,
                  color: 'var(--ink)',
                  margin: '0 0 4px',
                }}
              >
                해커스 토익 RC 1200
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-caption)',
                  color: 'var(--muted)',
                  margin: '0 0 12px',
                }}
              >
                해커스
              </p>
              <Progressbar
                value={66}
                size="sm"
                showLabel
                currentPage={205}
                totalPages={310}
                ariaLabel="해커스 토익 RC 1200 독서 진도"
              />
            </div>

            {/* Book B */}
            <div
              style={{
                background: 'var(--bg-soft)',
                border: '1px solid var(--line)',
                borderRadius: 'var(--radius-card)',
                padding: '16px',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-body)',
                  fontWeight: 700,
                  color: 'var(--ink)',
                  margin: '0 0 4px',
                }}
              >
                ETS 토익 공식 문제집
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-caption)',
                  color: 'var(--muted)',
                  margin: '0 0 12px',
                }}
              >
                ETS
              </p>
              <Progressbar
                value={12}
                size="sm"
                showLabel
                currentPage={37}
                totalPages={312}
                ariaLabel="ETS 토익 공식 문제집 독서 진도"
              />
            </div>
          </div>
        </section>

        {/* ─── 7. Edge case — 클램프 ─────────────────────────────────── */}
        <section aria-label="edge case 클램프">
          <SectionHead>Edge Cases — 클램프 (0~100)</SectionHead>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <DemoRow label="value=-20 → clamps to 0">
              <Progressbar value={-20} size="md" showLabel ariaLabel="음수 클램프 테스트" />
            </DemoRow>
            <DemoRow label="value=150 → clamps to 100">
              <Progressbar value={150} size="md" showLabel ariaLabel="초과 클램프 테스트" />
            </DemoRow>
          </div>
        </section>

      </div>
    </main>
  );
}
