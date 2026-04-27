'use client';

/**
 * Input — spec §3.6
 *
 * Text input including search and mono variants.
 * - bg: var(--bg-soft)
 * - border: 1px var(--line), focus: 2px var(--line-strong)
 * - border-radius: var(--radius-input) default, var(--radius-pill) for search
 * - placeholder: var(--muted)
 * - mono variant: var(--font-mono) + letter-spacing var(--ls-data)
 * - leadingIcon: Icon component (never inline SVG)
 * - NO terracotta border, NO drop shadow
 */

import React, { useState } from 'react';
import Icon from './Icon';

export interface InputProps {
  readonly variant?: 'default' | 'search' | 'mono';
  readonly size?: 'sm' | 'md' | 'lg';
  readonly leadingIcon?: string;
  readonly placeholder?: string;
  readonly value?: string;
  readonly onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readonly type?: string;
  readonly name?: string;
  readonly id?: string;
  readonly disabled?: boolean;
  readonly 'aria-label'?: string;
  readonly className?: string;
}

/** Icon size per input size */
const ICON_SIZE: Record<NonNullable<InputProps['size']>, number> = {
  sm: 16,
  md: 18,
  lg: 20,
};

/** Height per input size */
const INPUT_HEIGHT: Record<NonNullable<InputProps['size']>, number> = {
  sm: 36,
  md: 44,
  lg: 52,
};

/** Horizontal padding (px) per input size */
const INPUT_PADDING_H: Record<NonNullable<InputProps['size']>, number> = {
  sm: 12,
  md: 14,
  lg: 16,
};

/** Font size per input size */
const INPUT_FONT_SIZE: Record<NonNullable<InputProps['size']>, string> = {
  sm: '13px',
  md: 'var(--text-body)',
  lg: '16px',
};

/** Left-side padding when leadingIcon is present */
const ICON_PADDING_LEFT: Record<NonNullable<InputProps['size']>, number> = {
  sm: 32,  // icon-left(10) + icon-size(16) + gap(6)
  md: 38,  // icon-left(12) + icon-size(18) + gap(8)
  lg: 44,  // icon-left(13) + icon-size(20) + gap(11)
};

/** Icon left offset from input left edge */
const ICON_LEFT: Record<NonNullable<InputProps['size']>, number> = {
  sm: 10,
  md: 12,
  lg: 13,
};

export default function Input({
  variant = 'default',
  size = 'md',
  leadingIcon,
  placeholder,
  value,
  onChange,
  type = 'text',
  name,
  id,
  disabled = false,
  'aria-label': ariaLabel,
  className,
}: InputProps) {
  const [focused, setFocused] = useState(false);

  const height = INPUT_HEIGHT[size];
  const paddingH = INPUT_PADDING_H[size];
  const fontSize = INPUT_FONT_SIZE[size];
  const iconSize = ICON_SIZE[size];
  const paddingLeft = leadingIcon ? ICON_PADDING_LEFT[size] : paddingH;

  const isSearch = variant === 'search';
  const isMono = variant === 'mono';

  const borderRadius = isSearch ? 'var(--radius-pill)' : 'var(--radius-input)';

  const wrapperStyle: React.CSSProperties = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    width: '100%',
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    height: `${height}px`,
    paddingLeft: `${paddingLeft}px`,
    paddingRight: `${paddingH}px`,
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: 'var(--bg-soft)',
    border: focused
      ? '2px solid var(--line-strong)'
      : '1px solid var(--line)',
    borderRadius,
    color: 'var(--ink)',
    fontSize,
    fontFamily: isMono ? 'var(--font-mono)' : 'var(--font-body)',
    letterSpacing: isMono ? 'var(--ls-data)' : undefined,
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color var(--dur-fast) var(--ease-smooth)',
    cursor: disabled ? 'not-allowed' : 'text',
    opacity: disabled ? 0.5 : 1,
  };

  const iconContainerStyle: React.CSSProperties = {
    position: 'absolute',
    left: `${ICON_LEFT[size]}px`,
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    color: 'var(--muted)',
  };

  return (
    <div style={wrapperStyle} className={className}>
      {leadingIcon && (
        <span style={iconContainerStyle} aria-hidden="true">
          <Icon name={leadingIcon} size={iconSize} color="var(--muted)" />
        </span>
      )}
      {/*
        placeholder:text-muted — Tailwind class sets ::placeholder color to var(--muted).
        chapter-input-base — global class defined in src/styles/index.css for ::placeholder.
      */}
      <input
        type={type}
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel}
        style={inputStyle}
        className="chapter-input"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
}
