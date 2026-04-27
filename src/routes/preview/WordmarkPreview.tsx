/**
 * WordmarkPreview — /__preview/Wordmark
 * Demonstrates Wordmark at sizes 18/20/26/38 and various colors per spec §2.2.
 */
import Wordmark from '../../components/brand/Wordmark';
import BrandMark from '../../components/brand/BrandMark';

interface DemoRowProps {
  readonly label: string;
  readonly sizes: number[];
  readonly color?: string;
  readonly darkBg?: boolean;
}

function DemoRow({ label, sizes, color, darkBg = false }: DemoRowProps) {
  return (
    <section
      style={{
        background: darkBg ? 'var(--ink)' : 'var(--bg-soft)',
        borderRadius: 'var(--radius-card)',
        padding: '24px',
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          color: 'var(--muted)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '16px',
          fontWeight: 600,
        }}
      >
        {label}
      </h2>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          gap: '32px',
        }}
      >
        {sizes.map((sz) => (
          <div
            key={sz}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '8px',
            }}
          >
            <Wordmark size={sz} color={color} />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                color: 'var(--muted)',
                letterSpacing: '0.08em',
              }}
            >
              {sz}px
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function WordmarkPreview() {
  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg)',
        padding: '32px',
      }}
    >
      {/* Header — Lockup preview */}
      <header style={{ marginBottom: '40px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '8px',
          }}
        >
          <BrandMark size={22} />
          <Wordmark size={20} />
        </div>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--muted)',
            letterSpacing: '0.08em',
          }}
        >
          Wordmark · spec §2.2 · Preview
        </p>
      </header>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          maxWidth: '720px',
        }}
      >
        {/* Spec sizes: 18 / 20 / 26 / 38 */}
        <DemoRow
          label="Default color: var(--ink) — spec sizes"
          sizes={[18, 20, 26, 38]}
        />

        {/* Terra color */}
        <DemoRow
          label="color: var(--terra)"
          sizes={[18, 20, 26, 38]}
          color="var(--terra)"
        />

        {/* Muted color */}
        <DemoRow
          label="color: var(--muted)"
          sizes={[18, 20, 26, 38]}
          color="var(--muted)"
        />

        {/* Inverted — bg-soft on dark */}
        <DemoRow
          label="color: var(--bg-soft) — on dark bg"
          sizes={[18, 20, 26, 38]}
          color="var(--bg-soft)"
          darkBg
        />

        {/* letter-spacing & font spec callout */}
        <section
          style={{
            background: 'var(--bg-soft)',
            borderRadius: 'var(--radius-card)',
            padding: '24px',
            border: '1px solid var(--line)',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              color: 'var(--muted)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '16px',
              fontWeight: 600,
            }}
          >
            Typography Spec
          </h2>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            {[
              ['font-family', 'var(--font-display)  →  Bricolage Grotesque, Pretendard'],
              ['font-weight', '800'],
              ['letter-spacing', '-0.035em  (fixed — not from scale)'],
              ['line-height', '1'],
              ['color (default)', 'var(--ink)'],
            ].map(([key, val]) => (
              <li
                key={key}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  color: 'var(--ink-soft)',
                }}
              >
                <span style={{ color: 'var(--terra)', marginRight: '8px' }}>{key}</span>
                {val}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
