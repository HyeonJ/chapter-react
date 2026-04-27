/**
 * IconPreview — /__preview/Icon
 * Demonstrates the full Icon catalog per spec §3.5 + Part 10.
 */
import Icon, { IconName } from '../../components/ui/Icon';

interface IconGridProps {
  readonly label: string;
  readonly icons: { name: IconName; label: string }[];
  readonly bg?: string;
}

function IconGrid({ label, icons, bg = 'var(--bg-soft)' }: IconGridProps) {
  return (
    <section
      className="rounded-card p-5"
      style={{ backgroundColor: bg, border: '1px solid var(--line)' }}
    >
      <h2
        className="font-mono uppercase mb-4"
        style={{
          fontSize: '10px',
          color: 'var(--muted)',
          letterSpacing: '0.18em',
          fontFamily: 'var(--font-mono)',
          fontWeight: 500,
        }}
      >
        {label}
      </h2>
      <ul className="flex flex-wrap gap-5" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {icons.map(({ name, label: iconLabel }) => (
          <li
            key={name}
            className="flex flex-col items-center gap-2"
            style={{ minWidth: '48px' }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-input)',
                background: 'var(--bg)',
                border: '1px solid var(--line)',
              }}
            >
              <Icon name={name} size={20} color="var(--ink)" />
            </div>
            <span
              className="font-mono text-center"
              style={{
                fontSize: '9px',
                color: 'var(--muted)',
                letterSpacing: '0.04em',
                fontFamily: 'var(--font-mono)',
                maxWidth: '52px',
                wordBreak: 'break-all',
              }}
            >
              {iconLabel}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

interface SizeRowProps {
  readonly name: IconName;
}

function SizeRow({ name }: SizeRowProps) {
  const sizes = [16, 20, 22, 24, 32] as const;
  return (
    <div className="flex flex-wrap items-end gap-6">
      {sizes.map((sz) => (
        <div key={sz} className="flex flex-col items-center gap-2">
          <div
            className="flex items-center justify-center"
            style={{
              width: sz + 16,
              height: sz + 16,
              borderRadius: 'var(--radius-input)',
              background: 'var(--bg)',
              border: '1px solid var(--line)',
            }}
          >
            <Icon name={name} size={sz} color="var(--ink)" />
          </div>
          <span
            className="font-mono"
            style={{ fontSize: '9px', color: 'var(--muted)', letterSpacing: '0.04em', fontFamily: 'var(--font-mono)' }}
          >
            {sz}px
          </span>
        </div>
      ))}
    </div>
  );
}

const NAV_ICONS: { name: IconName; label: string }[] = [
  { name: 'library',  label: 'library' },
  { name: 'store',    label: 'store' },
  { name: 'note',     label: 'note' },
  { name: 'exam',     label: 'exam' },
  { name: 'profile',  label: 'profile' },
];

const READER_ICONS: { name: IconName; label: string }[] = [
  { name: 'textSize',  label: 'textSize' },
  { name: 'pen',       label: 'pen' },
  { name: 'highlight', label: 'highlight' },
  { name: 'bookmark',  label: 'bookmark' },
  { name: 'notes',     label: 'notes' },
];

const ADMIN_ICONS: { name: IconName; label: string }[] = [
  { name: 'dashboard', label: 'dashboard' },
  { name: 'users',     label: 'users' },
  { name: 'book',      label: 'book' },
  { name: 'order',     label: 'order' },
  { name: 'stats',     label: 'stats' },
  { name: 'globe',     label: 'globe' },
  { name: 'chat',      label: 'chat' },
  { name: 'activity',  label: 'activity' },
];

const GENERAL_ICONS: { name: IconName; label: string }[] = [
  { name: 'search',        label: 'search' },
  { name: 'close',         label: 'close' },
  { name: 'chevron-right', label: 'chevron-right' },
  { name: 'check',         label: 'check' },
  { name: 'plus',          label: 'plus' },
  { name: 'copy',          label: 'copy' },
  { name: 'mail',          label: 'mail' },
];

export default function IconPreview() {
  return (
    <main
      className="min-h-screen p-8 md:p-12"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Header */}
      <header className="mb-10">
        <h1
          className="font-display font-black mb-1"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '20px',
            letterSpacing: '-0.02em',
            color: 'var(--ink)',
            lineHeight: 1.2,
          }}
        >
          Icon
        </h1>
        <p
          className="font-mono"
          style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)' }}
        >
          spec §3.5 · Part 10 Icon Catalog · Preview
        </p>
        <p
          className="font-mono mt-1"
          style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.04em', fontFamily: 'var(--font-mono)' }}
        >
          stroke 1.75 · round caps · 24×24 viewBox · currentColor
        </p>
      </header>

      <div className="flex flex-col gap-6 max-w-3xl">

        {/* Navigation */}
        <IconGrid label="Navigation / Tab Bar" icons={NAV_ICONS} />

        {/* Reader */}
        <IconGrid label="Reader Toolbar" icons={READER_ICONS} />

        {/* Admin */}
        <IconGrid label="Admin Sidebar" icons={ADMIN_ICONS} />

        {/* General */}
        <IconGrid label="General Actions" icons={GENERAL_ICONS} />

        {/* Size scale */}
        <section
          className="rounded-card p-5"
          style={{ backgroundColor: 'var(--bg-soft)', border: '1px solid var(--line)' }}
        >
          <h2
            className="font-mono uppercase mb-4"
            style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.18em', fontFamily: 'var(--font-mono)', fontWeight: 500 }}
          >
            Size Grid: 16 · 20 · 22 · 24 · 32
          </h2>
          <SizeRow name="library" />
        </section>

        {/* Color variations */}
        <section
          className="rounded-card p-5"
          style={{ backgroundColor: 'var(--bg-soft)', border: '1px solid var(--line)' }}
        >
          <h2
            className="font-mono uppercase mb-4"
            style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.18em', fontFamily: 'var(--font-mono)', fontWeight: 500 }}
          >
            Color Variations
          </h2>
          <ul className="flex flex-wrap gap-6" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            <li className="flex flex-col items-center gap-2">
              <Icon name="bookmark" size={22} color="var(--ink)" />
              <span style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>ink</span>
            </li>
            <li className="flex flex-col items-center gap-2">
              <Icon name="bookmark" size={22} color="var(--terra)" />
              <span style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>terra</span>
            </li>
            <li className="flex flex-col items-center gap-2">
              <Icon name="bookmark" size={22} color="var(--muted)" />
              <span style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>muted</span>
            </li>
            <li
              className="flex flex-col items-center gap-2 rounded-input p-3"
              style={{ background: 'var(--ink)' }}
            >
              <Icon name="bookmark" size={22} color="var(--bg)" />
              <span style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>on dark</span>
            </li>
          </ul>
        </section>

        {/* Tiny size check: stroke auto-switches to 1.5 */}
        <section
          className="rounded-card p-5"
          style={{ backgroundColor: 'var(--bg-soft)', border: '1px solid var(--line)' }}
        >
          <h2
            className="font-mono uppercase mb-4"
            style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.18em', fontFamily: 'var(--font-mono)', fontWeight: 500 }}
          >
            Tiny size (size&lt;16 → stroke auto 1.5)
          </h2>
          <ul className="flex flex-wrap items-end gap-6" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            <li className="flex flex-col items-center gap-2">
              <Icon name="search" size={12} color="var(--ink)" />
              <span style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>12px</span>
            </li>
            <li className="flex flex-col items-center gap-2">
              <Icon name="search" size={14} color="var(--ink)" />
              <span style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>14px</span>
            </li>
            <li className="flex flex-col items-center gap-2">
              <Icon name="search" size={16} color="var(--ink)" />
              <span style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>16px (1.75)</span>
            </li>
          </ul>
        </section>

        {/* Unknown fallback demo */}
        <section
          className="rounded-card p-5"
          style={{ backgroundColor: 'var(--bg-soft)', border: '1px solid var(--line)' }}
        >
          <h2
            className="font-mono uppercase mb-4"
            style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.18em', fontFamily: 'var(--font-mono)', fontWeight: 500 }}
          >
            Unknown name fallback (console.warn + placeholder box)
          </h2>
          <ul className="flex items-center gap-4" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            <li className="flex flex-col items-center gap-2">
              <Icon name="nonexistent-icon" size={20} color="var(--muted)" />
              <span style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>unknown</span>
            </li>
          </ul>
        </section>

      </div>
    </main>
  );
}
