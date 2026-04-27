/**
 * LockupPreview — /__preview/Lockup
 *
 * Demonstrates Lockup at all 3 sizes × inverted on/off + pill="ADMIN" variant.
 * Spec §2.3.
 */

import Lockup from '@/components/brand/Lockup';
import type { LockupSize } from '@/components/brand/Lockup';

const SIZES: LockupSize[] = ['sm', 'md', 'lg'];

interface DemoCardProps {
  readonly label: string;
  readonly darkBg?: boolean;
  readonly children: React.ReactNode;
}

function DemoCard({ label, darkBg = false, children }: DemoCardProps) {
  return (
    <section
      style={{
        background: darkBg ? 'var(--ink)' : 'var(--bg-soft)',
        borderRadius: 'var(--radius-card)',
        padding: '24px',
        border: darkBg ? 'none' : '1px solid var(--line)',
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          color: 'var(--muted)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '20px',
          fontWeight: 600,
        }}
      >
        {label}
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '32px' }}>
        {children}
      </div>
    </section>
  );
}

interface SizedVariantProps {
  readonly inverted?: boolean;
  readonly pill?: string;
}

function SizedVariants({ inverted = false, pill }: SizedVariantProps) {
  return (
    <>
      {SIZES.map((sz) => (
        <div
          key={sz}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '10px',
          }}
        >
          <Lockup size={sz} inverted={inverted} pill={pill} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              color: inverted ? 'var(--muted)' : 'var(--muted)',
              letterSpacing: '0.08em',
            }}
          >
            {sz}
            {inverted ? ' · inverted' : ''}
            {pill ? ` · pill="${pill}"` : ''}
          </span>
        </div>
      ))}
    </>
  );
}

export default function LockupPreview() {
  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg)',
        padding: '32px',
      }}
    >
      {/* Page header */}
      <header style={{ marginBottom: '40px' }}>
        <div style={{ marginBottom: '8px' }}>
          <Lockup size="md" />
        </div>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--muted)',
            letterSpacing: '0.08em',
          }}
        >
          Lockup · spec §2.3 · Preview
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
        {/* Default — 3 sizes */}
        <DemoCard label="Default — sm / md / lg">
          <SizedVariants />
        </DemoCard>

        {/* Inverted — dark background */}
        <DemoCard label="Inverted — on dark bg (var(--ink))" darkBg>
          <SizedVariants inverted />
        </DemoCard>

        {/* Pill = ADMIN */}
        <DemoCard label='pill="ADMIN" — sm / md / lg'>
          <SizedVariants pill="ADMIN" />
        </DemoCard>

        {/* Inverted + pill */}
        <DemoCard label='inverted + pill="ADMIN" — on dark bg' darkBg>
          <SizedVariants inverted pill="ADMIN" />
        </DemoCard>

        {/* Props spec callout */}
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
            Props API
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
            {([
              ['size', '"sm" | "md" | "lg" — default "md"'],
              ['inverted', 'boolean — default false. Switch to var(--bg-soft) on dark bg'],
              ['pill', 'string? — optional adjacent chip label'],
              ['sm', 'BrandMark 16 + Wordmark 18 + gap 5px'],
              ['md', 'BrandMark 22 + Wordmark 26 + gap 8px'],
              ['lg', 'BrandMark 32 + Wordmark 38 + gap 11px'],
            ] as [string, string][]).map(([key, val]) => (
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
