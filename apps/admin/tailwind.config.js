/**
 * Chapter · Tailwind Config
 *
 * Maps all design tokens from brand-spec.md + tokens.css into Tailwind utilities.
 * Use with Tailwind v3 or v4. For v4, prefer tokens.css via `@theme` — this file
 * targets v3 content config. Color values are hex approximations of oklch; for
 * pixel-perfect brand color, use `oklch(...)` via arbitrary values `bg-[oklch(...)]`.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx,html}',
    './index.html',
    '../../packages/ui/src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    // ============ COLORS ============
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      black: '#000000',

      // Brand tokens (flat, not nested — matches brand-spec naming)
      bg:         { DEFAULT: '#F3EBE8', soft: '#F8F3F1', sunken: '#ECE2DE' },
      ink:        { DEFAULT: '#1F1C19', soft: '#3A3531' },
      muted:      '#79706A',
      terra:      { DEFAULT: '#B84A32', dim: '#C07464', bg: '#EDD5CA' },
      butter:     '#E9DEC3',
      line:       { DEFAULT: '#DFD5D0', strong: '#C4B8B2' },
    },

    // ============ FONT FAMILIES ============
    fontFamily: {
      display: ['"Bricolage Grotesque"', 'Pretendard', 'sans-serif'],
      sans:    ['Pretendard', 'Inter', '-apple-system', '"SF Pro Text"', 'sans-serif'],
      mono:    ['"JetBrains Mono"', '"SF Mono"', 'Consolas', 'monospace'],
    },

    // ============ FONT SIZES ============
    // Paired with sensible line-heights.
    fontSize: {
      hero:    ['88px', { lineHeight: '0.9',  letterSpacing: '-0.04em' }],
      display: ['48px', { lineHeight: '1.0',  letterSpacing: '-0.03em' }],
      h1:      ['28px', { lineHeight: '1.2',  letterSpacing: '-0.02em' }],
      h2:      ['20px', { lineHeight: '1.3',  letterSpacing: '-0.015em' }],
      body:    ['15px', { lineHeight: '1.5' }],
      reader:  ['17px', { lineHeight: '1.7' }],
      caption: ['12px', { lineHeight: '1.5' }],
      data:    ['11px', { lineHeight: '1.5',  letterSpacing: '0.08em' }],
      label:   ['10px', { lineHeight: '1.3',  letterSpacing: '0.15em' }],

      // Fallback standard scale for tailwind's default `text-xs`…`text-xl` users
      xs:   ['12px', { lineHeight: '1.5' }],
      sm:   ['14px', { lineHeight: '1.5' }],
      base: ['15px', { lineHeight: '1.5' }],
      lg:   ['17px', { lineHeight: '1.5' }],
      xl:   ['20px', { lineHeight: '1.3' }],
      '2xl':['28px', { lineHeight: '1.2' }],
      '3xl':['48px', { lineHeight: '1.0' }],
      '4xl':['88px', { lineHeight: '0.9' }],
    },

    fontWeight: {
      normal:    '400',
      medium:    '500',
      semibold:  '600',
      bold:      '700',
      black:     '800',
    },

    // ============ SPACING (4px base) ============
    // Overrides default to enforce the 10-step scale.
    spacing: {
      0:  '0',
      px: '1px',
      1:  '4px',
      2:  '8px',
      3:  '12px',
      4:  '16px',
      5:  '20px',
      6:  '24px',
      8:  '32px',
      10: '40px',
      14: '56px',
      18: '72px',
      // Common tailwind multiples kept for convenience
      12: '48px',
      16: '64px',
      20: '80px',
      24: '96px',
      32: '128px',
    },

    // ============ BORDER RADIUS ============
    borderRadius: {
      none:  '0',
      chip:  '6px',
      input: '10px',
      card:  '14px',
      pill:  '9999px',
      full:  '9999px',
      // Aliases
      sm:  '6px',
      DEFAULT: '10px',
      md: '10px',
      lg: '14px',
      xl: '14px',
    },

    // ============ SHADOW ============
    boxShadow: {
      none: 'none',
      1: '0 1px 3px rgb(0 0 0 / 0.04), 0 1px 2px rgb(0 0 0 / 0.02)',
      2: '0 4px 14px rgb(0 0 0 / 0.06), 0 2px 4px rgb(0 0 0 / 0.03)',
      3: '0 12px 40px rgb(0 0 0 / 0.10), 0 4px 12px rgb(0 0 0 / 0.04)',
      // Aliases
      sm: '0 1px 3px rgb(0 0 0 / 0.04), 0 1px 2px rgb(0 0 0 / 0.02)',
      DEFAULT: '0 4px 14px rgb(0 0 0 / 0.06), 0 2px 4px rgb(0 0 0 / 0.03)',
      lg: '0 12px 40px rgb(0 0 0 / 0.10), 0 4px 12px rgb(0 0 0 / 0.04)',
    },

    // ============ MOTION ============
    transitionDuration: {
      instant: '100ms',
      fast:    '200ms',
      medium:  '320ms',
      slow:    '520ms',
      DEFAULT: '200ms',
    },
    transitionTimingFunction: {
      smooth: 'cubic-bezier(0.32, 0.72, 0, 1)',
      bounce: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      DEFAULT: 'cubic-bezier(0.32, 0.72, 0, 1)',
    },

    // ============ EXTEND ============
    extend: {
      rotate: {
        'stamp': '4deg',
        'check': '-8deg',
      },
      letterSpacing: {
        'display': '-0.04em',
        'head':    '-0.02em',
        'label':   '0.15em',
        'data':    '0.08em',
      },
      lineHeight: {
        'tight':  '0.9',
        'head':   '1.1',
        'reader': '1.7',
      },
    },
  },

  plugins: [
    // Suggested: @tailwindcss/typography (for Reader body content)
    // require('@tailwindcss/typography'),
  ],
};
