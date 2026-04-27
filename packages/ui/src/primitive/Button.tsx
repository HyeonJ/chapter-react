'use client';

/**
 * Button — spec §3.1
 *
 * Three variants: primary (terracotta fill) | outlined (terra border) | text (no fill)
 * Three sizes: sm (32px) | md (40px) | lg (56px)
 * Shape: --radius-pill (999px). Flat — no shadow.
 * Transition: bg var(--dur-fast) var(--ease-smooth), transform var(--dur-instant) var(--ease-smooth)
 * Active: scale(0.98)
 */

import React from 'react';
import Icon from './Icon';

export interface ButtonProps {
  readonly variant?: 'primary' | 'outlined' | 'text';
  readonly size?: 'sm' | 'md' | 'lg';
  readonly disabled?: boolean;
  readonly loading?: boolean;
  readonly fullWidth?: boolean;
  readonly leadingIcon?: string;
  readonly trailingIcon?: string;
  readonly onClick?: React.MouseEventHandler<HTMLButtonElement>;
  readonly type?: 'button' | 'submit' | 'reset';
  readonly children?: React.ReactNode;
  readonly className?: string;
  readonly 'aria-label'?: string;
}

const SIZE_HEIGHT: Record<NonNullable<ButtonProps['size']>, number> = {
  sm: 32,
  md: 40,
  lg: 56,
};

const SIZE_PADDING: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: '0 14px',
  md: '0 18px',
  lg: '0 24px',
};

const SIZE_FONT: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'var(--text-caption)',
  md: 'var(--text-body)',
  lg: 'var(--text-body)',
};

const SIZE_ICON: Record<NonNullable<ButtonProps['size']>, number> = {
  sm: 16,
  md: 18,
  lg: 20,
};

const BASE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 6,
  borderRadius: 'var(--radius-pill)',
  fontFamily: 'var(--font-body)',
  fontWeight: 600,
  letterSpacing: 0,
  lineHeight: 1,
  cursor: 'pointer',
  border: 'none',
  outline: 'none',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  userSelect: 'none',
  // No shadow — flat per spec Don't #1
  boxShadow: 'none',
  transition:
    'background-color var(--dur-fast) var(--ease-smooth), transform var(--dur-instant) var(--ease-smooth)',
};

function getVariantStyle(
  variant: NonNullable<ButtonProps['variant']>,
  isDisabledOrLoading: boolean
): React.CSSProperties {
  if (isDisabledOrLoading) {
    switch (variant) {
      case 'primary':
        return {
          background: 'var(--muted)',
          color: 'var(--bg)',
          border: 'none',
          opacity: 0.6,
          cursor: 'not-allowed',
        };
      case 'outlined':
        return {
          background: 'transparent',
          color: 'var(--muted)',
          border: '1.5px solid var(--muted)',
          opacity: 1,
          cursor: 'not-allowed',
        };
      case 'text':
        return {
          background: 'transparent',
          color: 'var(--muted)',
          border: 'none',
          opacity: 1,
          cursor: 'not-allowed',
        };
    }
  }

  switch (variant) {
    case 'primary':
      return {
        background: 'var(--terra)',
        color: 'var(--bg)',
        border: 'none',
      };
    case 'outlined':
      // border is terra ONLY — spec Don't #2
      return {
        background: 'transparent',
        color: 'var(--terra)',
        border: '1.5px solid var(--terra)',
      };
    case 'text':
      return {
        background: 'transparent',
        color: 'var(--terra)',
        border: 'none',
      };
  }
}

export default function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  onClick,
  type = 'button',
  children,
  className,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const isInactive = disabled || loading;
  const iconSize = SIZE_ICON[size];

  const style: React.CSSProperties = {
    ...BASE_STYLE,
    ...getVariantStyle(variant, isInactive),
    height: SIZE_HEIGHT[size],
    padding: SIZE_PADDING[size],
    fontSize: SIZE_FONT[size],
    width: fullWidth ? '100%' : undefined,
  };

  return (
    <button
      type={type}
      disabled={isInactive}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-disabled={isInactive}
      aria-busy={loading}
      className={className}
      style={style}
      onMouseEnter={(e) => {
        if (isInactive) return;
        const el = e.currentTarget;
        if (variant === 'primary') {
          el.style.backgroundColor = 'var(--terra-dim)';
        } else if (variant === 'outlined' || variant === 'text') {
          el.style.backgroundColor = 'var(--terra-bg)';
        }
      }}
      onMouseLeave={(e) => {
        if (isInactive) return;
        const el = e.currentTarget;
        if (variant === 'primary') {
          el.style.backgroundColor = 'var(--terra)';
        } else {
          el.style.backgroundColor = 'transparent';
        }
      }}
      onMouseDown={(e) => {
        if (isInactive) return;
        e.currentTarget.style.transform = 'scale(0.98)';
      }}
      onMouseUp={(e) => {
        if (isInactive) return;
        e.currentTarget.style.transform = 'scale(1)';
      }}
      onBlur={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      {leadingIcon && (
        <Icon name={leadingIcon} size={iconSize} aria-hidden={true} />
      )}
      {children && <span>{children}</span>}
      {trailingIcon && (
        <Icon name={trailingIcon} size={iconSize} aria-hidden={true} />
      )}
    </button>
  );
}
