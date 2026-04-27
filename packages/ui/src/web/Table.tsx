'use client';

/**
 * Table<T> — spec §5.3 (Admin)
 *
 * Linear-inspired data table with clean horizontal-only dividers.
 * No vertical grid lines, no zebra rows, no drop shadow.
 * Header: mono 11px uppercase --muted, border-bottom 1px --line
 * Cells: body 13px, padding 16px vertical
 * Mono columns: ID / timestamp / email / money — var(--font-mono) auto-applied
 * Row hover: bg --bg-soft (only when onRowClick provided)
 * Density: compact (40px) | default (52px) | comfortable (64px)
 */

import React from 'react';

/* ─── Types ─────────────────────────────────────────────────────────────── */

export interface Column<T> {
  readonly key: keyof T | string;
  readonly label: string;
  readonly align?: 'left' | 'right' | 'center';
  readonly render?: (row: T) => React.ReactNode;
  /** Auto-apply --font-mono. Set true for ID/timestamp/email/money columns. */
  readonly mono?: boolean;
}

export interface TableProps<T> {
  readonly columns: readonly Column<T>[];
  readonly rows: readonly T[];
  readonly onRowClick?: (row: T) => void;
  readonly density?: 'compact' | 'default' | 'comfortable';
  readonly className?: string;
}

/* ─── Constants ─────────────────────────────────────────────────────────── */

const DENSITY_HEIGHT: Record<NonNullable<TableProps<unknown>['density']>, number> = {
  compact: 40,
  default: 52,
  comfortable: 64,
};

/* ─── Styles ─────────────────────────────────────────────────────────────── */

const tableStyle: React.CSSProperties = {
  width: '100%',
  borderCollapse: 'collapse',
  // No border on table itself — spec Don't #3, guardrail
};

const thStyle = (align: Column<unknown>['align'] = 'left'): React.CSSProperties => ({
  textAlign: align,
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-data)',        // 11px
  fontWeight: 500,
  color: 'var(--muted)',
  letterSpacing: 'var(--ls-data)',     // 0.08em
  textTransform: 'uppercase',
  paddingBottom: 12,
  paddingLeft: 16,
  paddingRight: 16,
  paddingTop: 0,
  borderBottom: '1px solid var(--line)',
  // No vertical borders — spec Don't #1
  borderLeft: 'none',
  borderRight: 'none',
  borderTop: 'none',
});

const tdStyle = (mono: boolean, align: Column<unknown>['align'] = 'left'): React.CSSProperties => ({
  textAlign: align,
  fontFamily: mono ? 'var(--font-mono)' : 'var(--font-body)',
  fontSize: 13,                        // body 13-14px per spec
  color: 'var(--ink)',
  paddingLeft: 16,
  paddingRight: 16,
  paddingTop: 0,
  paddingBottom: 0,
  verticalAlign: 'middle',
  // No vertical borders — spec Don't #1
  borderLeft: 'none',
  borderRight: 'none',
});

/* ─── Component ─────────────────────────────────────────────────────────── */

function TableInner<T extends object>(
  {
    columns,
    rows,
    onRowClick,
    density = 'default',
    className,
  }: TableProps<T>,
  _ref: React.ForwardedRef<HTMLTableElement>
) {
  const rowHeight = DENSITY_HEIGHT[density];
  const isClickable = onRowClick != null;

  const trBaseStyle: React.CSSProperties = {
    height: rowHeight,
    borderBottom: '1px solid var(--line)',
    // No border-top, no left/right borders — horizontal only
    borderTop: 'none',
    cursor: isClickable ? 'pointer' : undefined,
    transition: isClickable
      ? 'background-color var(--dur-instant) var(--ease-smooth)'
      : undefined,
  };

  function handleRowKeyDown(
    e: React.KeyboardEvent<HTMLTableRowElement>,
    row: T
  ) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onRowClick?.(row);
    }
  }

  function getCellValue(row: T, col: Column<T>): React.ReactNode {
    if (col.render) return col.render(row);
    const key = col.key as keyof T;
    const value = row[key];
    if (value === null || value === undefined) return '—';
    return String(value);
  }

  return (
    <table
      ref={_ref}
      style={tableStyle}
      className={className}
    >
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={String(col.key)}
              scope="col"
              style={thStyle(col.align)}
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIdx) => (
          <tr
            key={rowIdx}
            style={trBaseStyle}
            tabIndex={isClickable ? 0 : undefined}
            role={isClickable ? 'button' : undefined}
            aria-label={isClickable ? `행 ${rowIdx + 1} 선택` : undefined}
            onClick={isClickable ? () => onRowClick(row) : undefined}
            onKeyDown={isClickable ? (e) => handleRowKeyDown(e, row) : undefined}
            onMouseEnter={
              isClickable
                ? (e) => {
                    (e.currentTarget as HTMLTableRowElement).style.backgroundColor =
                      'var(--bg-soft)';
                  }
                : undefined
            }
            onMouseLeave={
              isClickable
                ? (e) => {
                    (e.currentTarget as HTMLTableRowElement).style.backgroundColor = '';
                  }
                : undefined
            }
            onFocus={
              isClickable
                ? (e) => {
                    (e.currentTarget as HTMLTableRowElement).style.backgroundColor =
                      'var(--bg-soft)';
                  }
                : undefined
            }
            onBlur={
              isClickable
                ? (e) => {
                    (e.currentTarget as HTMLTableRowElement).style.backgroundColor = '';
                  }
                : undefined
            }
          >
            {columns.map((col) => (
              <td
                key={String(col.key)}
                style={tdStyle(col.mono ?? false, col.align)}
              >
                {getCellValue(row, col)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Generic component with forwardRef requires a cast due to TypeScript limitation
const Table = React.forwardRef(TableInner) as <T extends object>(
  props: TableProps<T> & { ref?: React.ForwardedRef<HTMLTableElement> }
) => React.ReactElement;

export default Table;
