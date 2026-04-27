/**
 * BrandMarkPreview — /__preview/BrandMark
 * Demonstrates BrandMark at various sizes and colors per spec §2.1.
 */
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
      className={[
        'rounded-card p-6',
        darkBg ? 'bg-ink' : 'bg-bg-soft',
      ].join(' ')}
    >
      <h2
        className={[
          'text-label uppercase font-mono mb-4',
          darkBg ? 'text-[var(--muted)]' : 'text-[var(--muted)]',
        ].join(' ')}
        style={{ letterSpacing: '0.15em', fontSize: '10px' }}
      >
        {label}
      </h2>
      <div className="flex flex-wrap items-center gap-6">
        {sizes.map((sz) => (
          <div key={sz} className="flex flex-col items-center gap-2">
            <BrandMark size={sz} color={color} />
            <span
              className={[
                'font-mono',
                darkBg ? 'text-[var(--muted)]' : 'text-[var(--muted)]',
              ].join(' ')}
              style={{ fontSize: '10px', letterSpacing: '0.08em' }}
            >
              {sz}px
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function BrandMarkPreview() {
  return (
    <main
      className="min-h-screen bg-bg p-8 md:p-12"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <BrandMark size={22} />
          <h1
            className="font-display font-black"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '20px',
              letterSpacing: '-0.035em',
              color: 'var(--ink)',
              lineHeight: 1,
            }}
          >
            Chapter
          </h1>
        </div>
        <p
          className="font-mono"
          style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.08em' }}
        >
          BrandMark · spec §2.1 · Preview
        </p>
      </header>

      <div className="flex flex-col gap-6 max-w-2xl">
        {/* Default terra color — standard sizes */}
        <DemoRow
          label="Default color: var(--terra)"
          sizes={[16, 22, 32, 64]}
        />

        {/* Ink color */}
        <DemoRow
          label="color: var(--ink)"
          sizes={[16, 22, 32, 64]}
          color="var(--ink)"
        />

        {/* bg-soft on dark background */}
        <DemoRow
          label="color: var(--bg-soft) — on dark bg"
          sizes={[16, 22, 32, 64]}
          color="var(--bg-soft)"
          darkBg
        />

        {/* Minimum size check */}
        <section className="rounded-card p-6 bg-[var(--bg-soft)]">
          <h2
            className="font-mono uppercase mb-4"
            style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.15em' }}
          >
            Minimum size enforcement (size prop below 16 is clamped)
          </h2>
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <BrandMark size={12} />
              <span
                className="font-mono"
                style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.08em' }}
              >
                prop=12 → 16px
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <BrandMark size={8} />
              <span
                className="font-mono"
                style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.08em' }}
              >
                prop=8 → 16px
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
