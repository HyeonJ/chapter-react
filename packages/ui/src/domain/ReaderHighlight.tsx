'use client';

/**
 * ReaderHighlight — Inline phrase highlight for reader body text.
 * Supports optional note bubble (hover/tap toggle).
 *
 * spec §4.4: background terra = color-mix(in oklch, var(--terra) 30%, transparent)
 *            background butter = var(--butter)
 *            color = var(--ink), padding 1px 3px, border-radius 2px
 *
 * Brand guardrails:
 *  - <mark> default yellow overridden with token colors (brand-spec §9 #9)
 *  - Max 2-3 highlights per reader screen (attention dilution)
 *  - Note bubble: bg=var(--butter), border 1.5px var(--terra), shadow max --shadow-1
 *
 * a11y notes:
 *  - When note is present, wraps <mark> in a <button> for interactive semantics.
 *  - When note is absent, renders a plain <mark> (no interaction).
 *  - Note bubble: role="tooltip", referenced via aria-describedby.
 */

import { useState, useRef, useEffect, useCallback, useId } from 'react';

export interface ReaderHighlightProps {
  readonly children: React.ReactNode;
  readonly variant?: 'terra' | 'butter';
  readonly note?: string;
  readonly className?: string;
}

/** Background per variant — inline style to override <mark> user-agent yellow */
const BG_MAP = {
  terra:  'color-mix(in oklch, var(--terra) 30%, transparent)',
  butter: 'var(--butter)',
} as const;

/** Shared mark visual style (no interaction-related properties here) */
function buildMarkStyle(variant: 'terra' | 'butter'): React.CSSProperties {
  return {
    background: BG_MAP[variant],
    color: 'var(--ink)',
    padding: '1px 3px',
    borderRadius: '2px',
    display: 'inline',
    /* Sweep-in on mount */
    transition: `background var(--dur-instant, 100ms) var(--ease-smooth, cubic-bezier(0.32,0.72,0,1))`,
  };
}

export default function ReaderHighlight({
  children,
  variant = 'terra',
  note,
  className,
}: ReaderHighlightProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLButtonElement | null>(null);
  const tooltipId = useId();

  /** Close bubble when clicking outside */
  const handleOutside = useCallback((e: MouseEvent) => {
    if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [isOpen, handleOutside]);

  const markStyle = buildMarkStyle(variant);

  /* ── Case A: no note — plain <mark>, no interaction ── */
  if (!note) {
    return (
      <mark className={className} style={markStyle}>
        {children}
      </mark>
    );
  }

  /* ── Case B: note present — wrap mark in <button> for a11y ── */
  const handleClick = () => setIsOpen((prev) => !prev);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <button
      ref={wrapperRef}
      type="button"
      className={className}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-expanded={isOpen}
      aria-describedby={isOpen ? tooltipId : undefined}
      style={{
        /* Reset button defaults */
        background: 'none',
        border: 'none',
        padding: 0,
        margin: 0,
        font: 'inherit',
        cursor: 'pointer',
        /* Inline-block so it flows with text and provides positioning context */
        display: 'inline-block',
        lineHeight: 'inherit',
        verticalAlign: 'baseline',
        /* Needed so note-bubble (absolute) is anchored here */
        position: 'relative',
        /* Focus ring per brand a11y §8 */
        outline: 'none',
      }}
    >
      {/* The visual highlight is a <mark> nested inside the button */}
      <mark
        style={{
          ...markStyle,
          /* Underline cue so user knows it's interactive */
          textDecoration: 'underline dotted',
          textDecorationColor: 'color-mix(in oklch, var(--terra) 60%, transparent)',
          textUnderlineOffset: '2px',
        }}
      >
        {children}
      </mark>
      {isOpen && (
        <NoteBubble id={tooltipId} note={note} />
      )}
    </button>
  );
}

/* ─── Note Bubble ─────────────────────────────────────────────────────────── */

interface NoteBubbleProps {
  readonly id: string;
  readonly note: string;
}

function NoteBubble({ id, note }: NoteBubbleProps) {
  return (
    <span
      id={id}
      role="tooltip"
      style={{
        /* Positioned above the button-wrapped highlight */
        position: 'absolute',
        bottom: 'calc(100% + 6px)',
        left: '50%',
        transform: 'translateX(-50%)',
        /* Visual — butter bg + terra border */
        background: 'var(--butter)',
        border: '1.5px solid var(--terra)',
        color: 'var(--ink)',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--text-caption)',   /* 12px */
        fontWeight: 500,
        lineHeight: 1.5,
        padding: '6px 10px',
        borderRadius: 'var(--radius-chip)',  /* 6px */
        boxShadow: 'var(--shadow-1)',
        maxWidth: '200px',
        whiteSpace: 'nowrap',
        zIndex: 10,
        /* Entrance animation — fade + slide 8px per brand-spec §9 */
        animation: 'readerNoteIn var(--dur-medium, 320ms) var(--ease-smooth, cubic-bezier(0.32,0.72,0,1)) both',
        userSelect: 'none',
        pointerEvents: 'none',
        /* Positioning context is the button wrapper */
      }}
    >
      {note}
    </span>
  );
}
