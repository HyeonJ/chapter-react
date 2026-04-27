import BookCover, { type BookCoverColor, type BookCoverSize } from '../../components/domain/BookCover';

const COLORS: Array<{ color: BookCoverColor; publisher: string }> = [
  { color: 'terra',   publisher: '해커스' },
  { color: 'deepRed', publisher: 'YBM' },
  { color: 'sage',    publisher: '시나공/길벗' },
  { color: 'ink',     publisher: 'ETS' },
  { color: 'olive',   publisher: '길벗이지톡' },
  { color: 'slate',   publisher: '시원스쿨/파고다' },
];

const SIZES: BookCoverSize[] = ['xs', 'sm', 'md', 'lg'];

const SAMPLE_TITLES: Record<BookCoverColor, string> = {
  terra:   'RC 1200',
  deepRed: 'ETS TOEIC 기출',
  sage:    '시나공 VOCA 22000',
  ink:     'ETS TOEIC Vol.1',
  olive:   '김대균 토익 BASIC',
  slate:   '시원스쿨 토익 750+',
};

export default function BookCoverPreview() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        padding: '40px 32px',
        fontFamily: 'var(--font-body)',
      }}
    >
      <header style={{ marginBottom: 40 }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: '-0.02em',
            color: 'var(--ink)',
            margin: 0,
          }}
        >
          BookCover Preview
        </h1>
        <p
          style={{
            fontSize: 13,
            color: 'var(--muted)',
            margin: '8px 0 0',
          }}
        >
          6 publisher colors × 4 sizes + showLines on/off
        </p>
      </header>

      {/* Section 1: 6 colors × 4 sizes */}
      <section aria-labelledby="grid-heading" style={{ marginBottom: 56 }}>
        <h2
          id="grid-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            marginBottom: 24,
          }}
        >
          Color × Size Grid
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {COLORS.map(({ color, publisher }) => (
            <div key={color}>
              <p
                style={{
                  fontSize: 11,
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--muted)',
                  marginBottom: 12,
                  letterSpacing: '0.06em',
                }}
              >
                {color} — {publisher}
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: 24,
                  flexWrap: 'wrap',
                }}
              >
                {SIZES.map((size) => (
                  <div
                    key={size}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <BookCover
                      color={color}
                      title={SAMPLE_TITLES[color]}
                      size={size}
                    />
                    <span
                      style={{
                        fontSize: 10,
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--muted)',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {size}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: showLines on vs off */}
      <section aria-labelledby="lines-heading" style={{ marginBottom: 56 }}>
        <h2
          id="lines-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            marginBottom: 24,
          }}
        >
          showLines on vs off (sm size)
        </h2>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {COLORS.map(({ color, publisher }) => (
            <div key={color} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <BookCover color={color} title={SAMPLE_TITLES[color]} size="sm" showLines={true} />
                  <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
                    on
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <BookCover color={color} title={SAMPLE_TITLES[color]} size="sm" showLines={false} />
                  <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
                    off
                  </span>
                </div>
              </div>
              <span
                style={{
                  fontSize: 10,
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--muted)',
                  textAlign: 'center',
                }}
              >
                {publisher}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: lg size showcase with real titles */}
      <section aria-labelledby="lg-heading">
        <h2
          id="lg-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            marginBottom: 24,
          }}
        >
          Large (lg) — real book titles
        </h2>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <BookCover color="terra" title="RC 1200" size="lg" />
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
              해커스 · RC 1200
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <BookCover color="ink" title="ETS TOEIC Vol.1" size="lg" />
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
              ETS · TOEIC Vol.1
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <BookCover color="deepRed" title="YBM 기출 VOCA" size="lg" />
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
              YBM · 기출 VOCA
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <BookCover color="sage" title="시나공 VOCA 22000" size="lg" showLines />
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>
              시나공 · VOCA 22000
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
