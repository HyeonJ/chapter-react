/**
 * BrandMark — Chapter Progress Stack Logo Symbol
 *
 * Canonical 3-bar SVG. Never modify bar geometry, opacity ratios, or count.
 * Color inheritance: wrapper div's CSS `color` property → SVG fill="currentColor".
 */

interface BrandMarkProps {
  /** Size in px. Minimum 16 (smaller: do not render next to wordmark alone). Default 22. */
  readonly size?: number;
  /** CSS color value applied to the wrapper div. SVG inherits via currentColor. Default var(--terra). */
  readonly color?: string;
  /** Optional className for additional wrapper styles. */
  readonly className?: string;
}

export default function BrandMark({
  size = 22,
  color = 'var(--terra)',
  className,
}: BrandMarkProps) {
  // Enforce minimum size per spec (16px)
  const resolvedSize = Math.max(16, size);

  return (
    <div
      className={className}
      style={{
        color,
        width: resolvedSize,
        height: resolvedSize,
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-hidden="true"
    >
      {/* Canonical SVG — geometry is write-protected per brand-spec §3.1 */}
      <svg
        viewBox="0 0 100 100"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        width={resolvedSize}
        height={resolvedSize}
      >
        {/* Bar 1 — opacity 0.42 */}
        <rect x="20" y="30" width="30" height="10" rx="5" opacity="0.42" />
        {/* Bar 2 — opacity 0.70 */}
        <rect x="20" y="46" width="52" height="10" rx="5" opacity="0.70" />
        {/* Bar 3 — opacity 1.0 (full) */}
        <rect x="20" y="62" width="72" height="10" rx="5" />
      </svg>
    </div>
  );
}
