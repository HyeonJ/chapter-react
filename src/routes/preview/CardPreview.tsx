/**
 * CardPreview — /__preview/Card
 * Demonstrates all Card prop combinations per spec §3.2.
 *
 * Sections:
 *   1. Elevation: flat | 1 | 2 | 3
 *   2. Surface: default | sunken
 *   3. Bordered: on | off
 *   4. Padding: none | sm | md | lg
 */
import Card from '../../components/ui/Card';

function SectionLabel({ children }: { readonly children: React.ReactNode }) {
  return (
    <h2
      className="font-mono uppercase mb-4"
      style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.15em' }}
    >
      {children}
    </h2>
  );
}

function CardSlot({
  label,
  children,
}: {
  readonly label: string;
  readonly children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 min-w-0">
      {children}
      <span
        className="font-mono text-center"
        style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.08em' }}
      >
        {label}
      </span>
    </div>
  );
}

export default function CardPreview() {
  return (
    <main
      className="min-h-screen p-8 md:p-12"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Page header */}
      <header className="mb-10">
        <h1
          className="font-display font-black mb-1"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '28px',
            letterSpacing: '-0.02em',
            color: 'var(--ink)',
          }}
        >
          Card
        </h1>
        <p
          className="font-mono"
          style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.08em' }}
        >
          spec §3.2 · elevation / padding / bordered / surface
        </p>
      </header>

      <div className="flex flex-col gap-10 max-w-3xl">

        {/* 1. Elevation */}
        <section>
          <SectionLabel>elevation</SectionLabel>
          <div className="flex flex-wrap gap-6">
            {(['flat', '1', '2', '3'] as const).map((elev) => (
              <CardSlot key={elev} label={`elevation="${elev}"`}>
                <Card elevation={elev} padding="md">
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '13px',
                      color: 'var(--ink)',
                      margin: 0,
                    }}
                  >
                    오늘 학습
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '22px',
                      color: 'var(--ink)',
                      letterSpacing: '-0.02em',
                      marginTop: '4px',
                      marginBottom: 0,
                    }}
                  >
                    23분
                  </p>
                </Card>
              </CardSlot>
            ))}
          </div>
        </section>

        {/* 2. Surface */}
        <section>
          <SectionLabel>surface</SectionLabel>
          <div className="flex flex-wrap gap-6">
            <CardSlot label='surface="default"'>
              <Card surface="default" padding="md">
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--ink)', margin: 0 }}>
                  기본 배경
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginTop: 4, marginBottom: 0, letterSpacing: '0.08em' }}>
                  var(--bg-soft)
                </p>
              </Card>
            </CardSlot>
            <CardSlot label='surface="sunken"'>
              <Card surface="sunken" padding="md">
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--ink)', margin: 0 }}>
                  선크 배경
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginTop: 4, marginBottom: 0, letterSpacing: '0.08em' }}>
                  var(--bg-sunken)
                </p>
              </Card>
            </CardSlot>
          </div>
        </section>

        {/* 3. Bordered on / off */}
        <section>
          <SectionLabel>bordered</SectionLabel>
          <div className="flex flex-wrap gap-6">
            <CardSlot label="bordered=true (default)">
              <Card bordered={true} padding="md">
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--ink)', margin: 0 }}>
                  테두리 있음
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginTop: 4, marginBottom: 0, letterSpacing: '0.08em' }}>
                  1px solid var(--line)
                </p>
              </Card>
            </CardSlot>
            <CardSlot label="bordered=false">
              <Card bordered={false} padding="md">
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--ink)', margin: 0 }}>
                  테두리 없음
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--muted)', marginTop: 4, marginBottom: 0, letterSpacing: '0.08em' }}>
                  border: none
                </p>
              </Card>
            </CardSlot>
          </div>
        </section>

        {/* 4. Padding */}
        <section>
          <SectionLabel>padding</SectionLabel>
          <div className="flex flex-wrap gap-6">
            {(['none', 'sm', 'md', 'lg'] as const).map((pad) => (
              <CardSlot key={pad} label={`padding="${pad}"`}>
                <Card padding={pad} elevation="1">
                  <div
                    style={{
                      backgroundColor: 'var(--bg-sunken)',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '80px',
                      height: '40px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        color: 'var(--muted)',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {pad === 'none' ? '0' : pad === 'sm' ? '12px' : pad === 'md' ? '16px' : '20px'}
                    </span>
                  </div>
                </Card>
              </CardSlot>
            ))}
          </div>
        </section>

        {/* 5. Realistic content example */}
        <section>
          <SectionLabel>실제 사용 예시</SectionLabel>
          <div className="flex flex-col gap-4 md:flex-row md:gap-6">
            <Card elevation="1" padding="lg" className="flex-1">
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  color: 'var(--muted)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  margin: '0 0 8px',
                }}
              >
                오늘의 미션
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '18px',
                  letterSpacing: '-0.02em',
                  color: 'var(--ink)',
                  margin: '0 0 4px',
                }}
              >
                Part 7 단일 지문
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  color: 'var(--ink-soft)',
                  margin: 0,
                }}
              >
                3문항 풀기
              </p>
            </Card>

            <Card elevation="1" padding="lg" surface="sunken" className="flex-1">
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  color: 'var(--muted)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  margin: '0 0 8px',
                }}
              >
                학습 진도
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '18px',
                  letterSpacing: '-0.02em',
                  color: 'var(--ink)',
                  margin: '0 0 4px',
                }}
              >
                Chapter 7
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  color: 'var(--ink-soft)',
                  margin: 0,
                }}
              >
                64% 완료
              </p>
            </Card>
          </div>
        </section>

      </div>
    </main>
  );
}
