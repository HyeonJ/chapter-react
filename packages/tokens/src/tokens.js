/**
 * Chapter · Design Tokens (ESM / CJS)
 *
 * For JS frameworks (React/Vue/Svelte/etc.) that prefer JS imports over CSS vars.
 * Mirrors tokens.css and design-tokens.json.
 *
 * Usage:
 *   import { colors, typography, spacing } from './tokens.js';
 *   style={{ color: colors.terra, fontSize: typography.size.h1 }}
 */

export const colors = {
  bg:           'oklch(0.96 0.012 20)',
  bgSoft:       'oklch(0.98 0.008 20)',
  bgSunken:     'oklch(0.93 0.015 20)',

  ink:          'oklch(0.18 0.01 60)',
  inkSoft:      'oklch(0.30 0.01 60)',
  muted:        'oklch(0.55 0.02 60)',

  terra:        'oklch(0.58 0.18 30)',
  terraDim:     'oklch(0.68 0.12 30)',
  terraBg:      'oklch(0.90 0.05 25)',

  butter:       'oklch(0.90 0.05 75)',

  line:         'oklch(0.88 0.012 20)',
  lineStrong:   'oklch(0.78 0.015 20)',
};

export const hexColors = {
  bg: '#F3EBE8', bgSoft: '#F8F3F1', bgSunken: '#ECE2DE',
  ink: '#1F1C19', inkSoft: '#3A3531', muted: '#79706A',
  terra: '#B84A32', terraDim: '#C07464', terraBg: '#EDD5CA',
  butter: '#E9DEC3',
  line: '#DFD5D0', lineStrong: '#C4B8B2',
};

export const typography = {
  family: {
    display: '"Bricolage Grotesque", "Pretendard", sans-serif',
    body:    '"Pretendard", "Inter", -apple-system, "SF Pro Text", sans-serif',
    mono:    '"JetBrains Mono", "SF Mono", "Consolas", monospace',
  },
  size: {
    hero: 88, display: 48, h1: 28, h2: 20,
    body: 15, reader: 17, caption: 12, data: 11, label: 10,
  },
  weight: {
    regular: 400, medium: 500, semi: 600, bold: 700, black: 800,
  },
  letterSpacing: {
    display: '-0.04em',
    head:    '-0.02em',
    body:    '0',
    label:   '0.15em',
    data:    '0.08em',
  },
  lineHeight: {
    tight: 0.9, head: 1.1, body: 1.5, reader: 1.7,
  },
};

export const spacing = {
  1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 14: 56, 18: 72,
};

export const radius = {
  chip: 6, input: 10, card: 14, pill: 999,
};

export const shadow = {
  1: '0 1px 3px oklch(0 0 0 / 0.04), 0 1px 2px oklch(0 0 0 / 0.02)',
  2: '0 4px 14px oklch(0 0 0 / 0.06), 0 2px 4px oklch(0 0 0 / 0.03)',
  3: '0 12px 40px oklch(0 0 0 / 0.10), 0 4px 12px oklch(0 0 0 / 0.04)',
};

export const motion = {
  ease: {
    smooth: 'cubic-bezier(0.32, 0.72, 0, 1)',
    bounce: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
  dur: {
    instant: 100, fast: 200, medium: 320, slow: 520,
  },
};

export const rotation = {
  stamp: 4,   // degrees
  check: -8,
};

/** SVG source for the brand mark — import as-is into an <svg> component. */
export const brandMark = {
  viewBox: '0 0 100 100',
  paths: [
    { type: 'rect', x: 20, y: 30, width: 30, height: 10, rx: 5, opacity: 0.42 },
    { type: 'rect', x: 20, y: 46, width: 52, height: 10, rx: 5, opacity: 0.70 },
    { type: 'rect', x: 20, y: 62, width: 72, height: 10, rx: 5, opacity: 1.00 },
  ],
};

export default {
  colors, hexColors, typography, spacing, radius, shadow, motion, rotation, brandMark,
};
