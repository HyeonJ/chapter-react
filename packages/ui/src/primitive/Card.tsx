/**
 * Card — spec §3.2
 * Generic content container. Children layout is unconstrained.
 *
 * Brand guardrails enforced:
 *   ✓ No left colored border accent
 *   ✓ Shadow capped at --shadow-3 (modal)
 *   ✓ border-radius: var(--radius-card) 14px
 *   ✓ background: var(--bg-soft) | var(--bg-sunken) — no hex literals
 *   ✓ border: 1px solid var(--line) when bordered=true
 *   ✓ No gradient backgrounds
 */

interface CardProps {
  readonly elevation?: 'flat' | '1' | '2' | '3';
  readonly padding?: 'sm' | 'md' | 'lg' | 'none';
  readonly bordered?: boolean;
  readonly surface?: 'default' | 'sunken';
  readonly className?: string;
  readonly children: React.ReactNode;
}

const elevationStyles: Record<NonNullable<CardProps['elevation']>, React.CSSProperties> = {
  flat: { boxShadow: 'none' },
  '1':  { boxShadow: 'var(--shadow-1)' },
  '2':  { boxShadow: 'var(--shadow-2)' },
  '3':  { boxShadow: 'var(--shadow-3)' },
};

const paddingStyles: Record<NonNullable<CardProps['padding']>, React.CSSProperties> = {
  none: { padding: 0 },
  sm:   { padding: 'var(--sp-3)' },     /* 12px */
  md:   { padding: 'var(--sp-4)' },     /* 16px */
  lg:   { padding: 'var(--sp-5)' },     /* 20px */
};

export default function Card({
  elevation = '1',
  padding = 'md',
  bordered = true,
  surface = 'default',
  className,
  children,
}: CardProps) {
  const style: React.CSSProperties = {
    backgroundColor: surface === 'sunken' ? 'var(--bg-sunken)' : 'var(--bg-soft)',
    borderRadius: 'var(--radius-card)',
    border: bordered ? '1px solid var(--line)' : 'none',
    ...elevationStyles[elevation],
    ...paddingStyles[padding],
  };

  return (
    <div style={style} className={className}>
      {children}
    </div>
  );
}
