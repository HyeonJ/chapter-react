# Chapter · Components Specification

> **For engineers**: this document describes WHAT to build, not HOW. **Confirmed stack: Spring Boot · React · Tailwind CSS** (mobile TBD — see README).
>
> Source of truth: `brand-spec.md` (brand bible) · `tailwind.config.js` (primary React token source) · `tokens.css` / `design-tokens.json` / `tokens.js` (alt formats) · Prototype HTML files in `/directions`, `/mobile`, `/web` (reference implementations)
>
> Version: 1.1 · 2026-04-24

---

## How to Use This Doc

- Each component section lists: **Purpose · Props · Variants · States · Tokens · Example · Don't**
- Examples are JSX (React). For Tailwind utilities, use class names mapped in `tailwind.config.js` (e.g., `bg-terra`, `text-ink`, `rounded-card`, `shadow-1`, `ease-smooth duration-fast`)
- For dynamic values not expressible as classes (e.g., computed colors), use arbitrary values: `bg-[oklch(0.58_0.18_30)]` or `style={{ color: colors.terra }}` via `tokens.js`
- Prototype HTML files are **visual reference only**. Copy render logic/structure ideas, NOT the React CDN+Babel setup — your production app uses Vite or Next
- If a prototype conflicts with this doc, **this doc wins**

---

# Part 1 · Foundation

## 1.1 Color Tokens

All color usage must come from these tokens. No ad-hoc hex.

| Token | Value | Usage |
|---|---|---|
| `--bg` | `oklch(0.96 0.012 20)` ~#F3EBE8 | Page bg · rose smoke |
| `--bg-soft` | `oklch(0.98 0.008 20)` ~#F8F3F1 | Card bg · elevated surface |
| `--bg-sunken` | `oklch(0.93 0.015 20)` ~#ECE2DE | Recessed section bg |
| `--ink` | `oklch(0.18 0.01 60)` ~#1F1C19 | Primary text |
| `--ink-soft` | `oklch(0.30 0.01 60)` ~#3A3531 | Secondary text |
| `--muted` | `oklch(0.55 0.02 60)` ~#79706A | Captions · labels · placeholders |
| `--terra` | `oklch(0.58 0.18 30)` ~#B84A32 | Primary accent · CTAs · active states · brand mark |
| `--terra-dim` | `oklch(0.68 0.12 30)` ~#C07464 | Terracotta hover/pressed |
| `--terra-bg` | `oklch(0.90 0.05 25)` ~#EDD5CA | Badge soft bg · subtle accent fill |
| `--butter` | `oklch(0.90 0.05 75)` ~#E9DEC3 | Secondary emphasis · highlighter · peach margin notes |
| `--line` | `oklch(0.88 0.012 20)` ~#DFD5D0 | Hair borders |
| `--line-strong` | `oklch(0.78 0.015 20)` ~#C4B8B2 | Focus ring · strong borders |

**Rules**:
- Use `--terra` **sparingly** — one dominant accent per screen. In Admin it's restricted further (primary CTA + active nav only)
- `--butter` is **secondary** — never the only accent on a screen; pair with terracotta for contrast
- NEVER introduce: purple, magenta, cold tech-blue, neon lime

## 1.2 Typography

### Font Stacks

```
--font-display: "Bricolage Grotesque", "Pretendard", sans-serif   /* English display */
--font-body:    "Pretendard", "Inter", -apple-system, "SF Pro Text", sans-serif
--font-mono:    "JetBrains Mono", "SF Mono", "Consolas", monospace
```

**Rule**: Bricolage is English-only. Korean display uses **Pretendard 800/900** — NOT Bricolage (Bricolage lacks Hangul).

### Scale

| Token | Size | Weight | Use |
|---|---|---|---|
| `--text-hero` | 88 (safe-max 82 on 393px) | 800 | Home hero number ("Chapter 7") |
| `--text-display` | 48 | 800 | Card title · section head |
| `--text-h1` | 28 | 700 | Page title |
| `--text-h2` | 20 | 700 | Section head · book title |
| `--text-body` | 15 | 500 | UI body text |
| `--text-reader` | 17 | 400 | E-Book reading (line-height 1.7) |
| `--text-caption` | 12 | 500 | Meta · secondary info |
| `--text-data` | 11 | 500 | Mono numbers · percentages · IDs · timestamps |
| `--text-label` | 10 | 600 uppercase | Signal labels ("TODAY MISSION") |

### Letter Spacing

- Display (hero/display): `-0.04em`
- Headings (h1/h2): `-0.02em`
- Body: `0`
- Label (uppercase): `0.15em`
- Mono data: `0.08em`

### Rendering

```css
text-wrap: balance;          /* on headlines */
text-wrap: pretty;           /* on body paragraphs */
-webkit-font-smoothing: antialiased;
text-rendering: optimizeLegibility;
```

## 1.3 Spacing

4px base scale: `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 56 · 72`. Don't introduce intermediate values (no 10px or 18px).

## 1.4 Radius

| Token | Value | Use |
|---|---|---|
| `--radius-chip` | 6px | Badge · chip · stamp |
| `--radius-input` | 10px | Input · small block |
| `--radius-card` | 14px | Card · panel (default) |
| `--radius-pill` | 999px | Pill button · rounded chip |

## 1.5 Shadow

- `--shadow-1`: barely visible, default surface
- `--shadow-2`: floating elements (popover · dropdown)
- `--shadow-3`: modal · focused CTA

**Rule**: shadows must be **nearly invisible** at default state. No heavy drop shadows. Per brand-spec §9 anti-slop rule.

## 1.6 Motion

```css
--ease-smooth: cubic-bezier(0.32, 0.72, 0, 1);        /* default UI */
--ease-bounce: cubic-bezier(0.175, 0.885, 0.32, 1.275); /* achievement */
--dur-instant: 100ms;
--dur-fast:    200ms;
--dur-medium:  320ms;
--dur-slow:    520ms;
```

**Rule**: no linear easing. No animation purely for decoration. See §8.3 of brand-spec for specific key interaction specs.

---

# Part 2 · Brand

## 2.1 `<BrandMark>` — Logo Symbol

**Purpose**: The 3-bar progress stack. Used as app icon, favicon, inline brand mark, section marker.

**Canonical SVG** (never modify geometry):

```svg
<svg viewBox="0 0 100 100" fill="currentColor">
  <rect x="20" y="30" width="30" height="10" rx="5" opacity="0.42"/>
  <rect x="20" y="46" width="52" height="10" rx="5" opacity="0.70"/>
  <rect x="20" y="62" width="72" height="10" rx="5"/>
</svg>
```

**Props**:
- `size` — number (px). Default 22. Minimum 16 (smaller — wordmark should not appear next to it)
- `color` — CSS color. Default `var(--terra)`. Uses `currentColor` internally

**Usage**:
```jsx
<BrandMark size={22} />
<BrandMark size={64} color="var(--ink)" />
```

**Don't**:
- ❌ Change number of bars (3 only)
- ❌ Change opacity ratios
- ❌ Rotate
- ❌ Replace with alternative mark in certain contexts — consistency is non-negotiable

## 2.2 `<Wordmark>` — Text Mark

**Purpose**: The "Chapter" wordmark in Bricolage Grotesque 800.

**Props**:
- `size` — number (px). Default matches `--text-h2` (20px)
- `color` — CSS color. Default `var(--ink)`

**Usage**:
```jsx
<span style={{
  fontFamily: 'var(--font-display)',
  fontWeight: 800,
  letterSpacing: '-0.035em',
  color: 'var(--ink)',
  fontSize: 20,
  lineHeight: 1,
}}>Chapter</span>
```

## 2.3 `<Lockup>` — BrandMark + Wordmark

**Purpose**: Standard horizontal brand presentation. Used in app headers, splash screens.

**Props**:
- `size` — `sm` (16px mark + 18px wordmark) | `md` (22 + 26) | `lg` (32 + 38)
- `inverted` — boolean. Invert colors for dark bg
- `pill` — optional text label rendered as adjacent pill (e.g., "ADMIN")

**Layout**: horizontal flex, `gap: cap-height × 0.3` between mark and wordmark.

**Usage**:
```jsx
<Lockup size="md" />
<Lockup size="sm" pill="ADMIN" />
<Lockup size="lg" inverted />
```

---

# Part 3 · Primitive Components

## 3.1 `<Button>`

**Purpose**: Actionable element. Three variants for different emphasis.

**Props**:
- `variant` — `primary` (terracotta fill) | `outlined` (line border, terra text) | `text` (no fill, terra text)
- `size` — `sm` (32px tall) | `md` (40px) | `lg` (56px)
- `disabled` — boolean
- `loading` — boolean (shows muted state, no spinner needed at prototype level)
- `fullWidth` — boolean
- `leadingIcon` / `trailingIcon` — optional SVG

**Styling per variant**:

| Variant | Default | Hover | Active | Disabled |
|---|---|---|---|---|
| primary | bg: `--terra`, text: `--bg` | bg: `--terra-dim` | transform: scale(0.98) | bg: `--muted`, opacity 0.6 |
| outlined | border: 1.5px `--terra`, text: `--terra` | bg: `--terra-bg` | transform: scale(0.98) | border: `--muted`, text: `--muted` |
| text | text: `--terra` | bg: `--terra-bg` rounded | transform: scale(0.98) | text: `--muted` |

**Shape**: `--radius-pill` (fully rounded). Height fixed per size.

**Transitions**: `background-color var(--dur-fast) var(--ease-smooth)`, `transform var(--dur-instant) var(--ease-smooth)`.

**Example**:
```jsx
<Button variant="primary" size="lg" fullWidth>결제하기</Button>
<Button variant="outlined">플랜 관리</Button>
<Button variant="text">이메일로 내보내기</Button>
```

**Don't**:
- ❌ Add shadow to buttons (flat)
- ❌ Make outlined variant's border colored (e.g., butter border) — always terracotta
- ❌ Use emoji in button labels

## 3.2 `<Card>`

**Purpose**: Container for a grouped piece of content.

**Props**:
- `elevation` — `flat` (no shadow) | `1` (default) | `2` (popover) | `3` (modal)
- `padding` — `sm` (12px) | `md` (16px) | `lg` (20px) | `none`
- `bordered` — boolean (default true) — renders 1px `--line`
- `surface` — `default` (uses `--bg-soft`) | `sunken` (uses `--bg-sunken`)

**Styling**: `background: var(--bg-soft)`, `border-radius: var(--radius-card)`, `border: 1px solid var(--line)`, `box-shadow: var(--shadow-1)` default.

**Example**:
```jsx
<Card elevation="1" padding="md">
  <h2>오늘 학습</h2>
  <p>23분</p>
</Card>
```

**Don't**:
- ❌ Add a colored left-border accent (classic AI slop pattern, forbidden per brand-spec §9)
- ❌ Nest cards more than 2 deep (use bordered div instead)

## 3.3 `<Stamp>` — Signature Badge

**Purpose**: The tilted "achievement" badge used as Chapter's handmade signature.

**Props**:
- `children` — text content (e.g., "2 / 3", "PASS", "COMPLETE")
- `rotation` — degrees. Default `4`. Range: `-6` to `+6`
- `variant` — `terracotta` (default) | `butter` | `muted`

**Styling**:
```css
border: 2px solid var(--terra);
color: var(--terra);
padding: 6px 10px;
border-radius: var(--radius-chip);
font-family: var(--font-display);
font-weight: 800;
font-size: var(--text-label);
letter-spacing: var(--ls-label);
text-transform: uppercase;
transform: rotate(4deg);
```

**Animation on mount** (optional):
`scale(0.8) rotate(0) → scale(1) rotate(4deg)` with `--ease-bounce` and `--dur-medium`.

**Example**:
```jsx
<Stamp>2 / 3</Stamp>
<Stamp rotation={-3}>PASS</Stamp>
<Stamp variant="butter">NEW</Stamp>
```

**Critical rule**: **MAX 1-2 stamps per screen**. Per brand-spec §10. More = AI slop.

**Forbidden in Admin** per §11.2 — use plain `<Pill>` instead.

## 3.4 `<Pill>` / `<Badge>`

**Purpose**: Status indicator, filter chip, small inline tag.

**Props**:
- `variant` — `terra` | `butter` | `muted` | `terra-soft`
- `size` — `sm` | `md`

**Styling per variant**:

| Variant | Bg | Text | Use |
|---|---|---|---|
| terra | `--terra` | `--bg` | Active filter · "Pro 연간" status · primary count |
| butter | `--butter` | `--ink` | Neutral warning · "예약 발행" · secondary |
| muted | `--bg-sunken` | `--muted` | Inactive · "Free" · "탈퇴" · "종료" |
| terra-soft | `--terra-bg` | `--terra` | Subtle emphasis · "BESTSELLER · 1위" |

**Shape**: `--radius-pill`, padding `6px 10px`, font-size `--text-caption`.

**Example**:
```jsx
<Pill variant="terra">Pro 연간</Pill>
<Pill variant="muted">휴면</Pill>
<Pill variant="terra-soft">BESTSELLER · 1위</Pill>
```

## 3.5 `<Icon>`

**Purpose**: Standardized SVG icon wrapper.

**Props**:
- `name` — string, matches entry in icon catalog (see §10)
- `size` — number. Default 20. Common: 16 · 20 · 22 · 24 · 32
- `color` — CSS color. Default `currentColor`
- `stroke` — number (only for stroke icons). Default 1.75

**Rule**: All icons use **stroke-based** design, `stroke-linecap: round`, `stroke-linejoin: round`, stroke-width 1.75 (except tiny `<16` where use 1.5).

**Forbidden**: emoji as icon. Fill icons only for solid shapes like close X, checkmark, filled tab-active state.

**Example**:
```jsx
<Icon name="library" size={22} />
<Icon name="check" size={16} color="var(--terra)" />
```

## 3.6 `<Input>`

**Purpose**: Text input (including search).

**Props**:
- `variant` — `default` | `search` | `mono`
- `leadingIcon` — SVG (e.g., search icon)
- `placeholder` — string
- `value` / `onChange` — standard
- `size` — `sm` (36px) | `md` (44px) | `lg` (52px)

**Styling**:
- bg: `--bg-soft` (subtle offset from page)
- border: 1px `--line`, on focus: 2px `--line-strong`
- border-radius: `--radius-input` default, `--radius-pill` for search
- placeholder color: `--muted`
- when `variant="mono"`: font-family `--font-mono`, letter-spacing `--ls-data`

**Don't**:
- ❌ Use terracotta border for input (reserve terra for actions/brand)
- ❌ Use drop shadow on input

---

# Part 4 · Chapter-Specific Components

## 4.1 `<BookCover>`

**Purpose**: Render a book as a solid color block with title overlay. No fake photographic covers — the brand does NOT use generated cover art (per direction-A final decision).

**Props**:
- `color` — `terra` | `deepRed` | `sage` | `ink` | `olive` | `slate` (publisher-mapped)
- `title` — string
- `size` — `xs` (32×42) | `sm` (48×64) | `md` (80×106) | `lg` (240×320)
- `showLines` — boolean. If true, render 2 small white horizontal stripes inside (mimics cover design). Default true for `xs` and `sm`, false for `md` and `lg`.

**Styling**:
- Solid color fill per `color` prop
- Title overlay in Bricolage 800 (if size ≥ md) or abbreviation only (if size ≤ sm)
- Border-radius: 4px (xs/sm), 6px (md), 8px (lg)

**Color → Publisher mapping** (from prototypes):
- `terra` → 해커스
- `deepRed` → YBM
- `sage` → 시나공 / 길벗
- `ink` → ETS
- `olive` → 길벗이지톡
- `slate` → 시원스쿨 / 파고다

**Example**:
```jsx
<BookCover color="terra" title="RC 1200" size="sm" showLines />
<BookCover color="ink" title="ETS TOEIC" size="lg" />
```

## 4.2 `<IosFrame>` — **PROTOTYPE ONLY · NOT IN PRODUCTION**

**Purpose**: iPhone 15 Pro bezel wrapper. Used ONLY in HTML prototypes/demos. React Native production app does NOT use this — the OS provides bezel/status bar/dynamic island. This section is kept for reference only.

**In React Native production**: use `SafeAreaView` from `react-native-safe-area-context` for top/bottom insets. Status bar color via `<StatusBar barStyle="dark-content" />`. No wrapper needed.

```tsx
import { SafeAreaView } from 'react-native-safe-area-context';
<SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
  <LibraryScreen />
</SafeAreaView>
```

## 4.3 `<TabBar>` (Mobile Bottom Nav)

**Purpose**: Bottom tab bar for the mobile app. 5 tabs: 서재 · 서점 · 노트 · 시험 · 프로필.

**Props**:
- `active` — current tab key (`library` | `store` | `notes` | `exam` | `profile`)
- `onChange` — `(key) => void`

**Styling**:
- Height: 76px (including safe-area bottom padding)
- Bg: `var(--bg-soft)`, border-top: 1px `--line`
- Each tab: icon 22px + label 10px mono
- Active tab: color `var(--terra)`, icon filled variant
- Inactive: color `var(--muted)`, icon stroked

**Tab entries**:
```js
[
  { key: 'library', icon: 'library',  label: '서재' },
  { key: 'store',   icon: 'store',    label: '서점' },
  { key: 'notes',   icon: 'note',     label: '노트' },
  { key: 'exam',    icon: 'exam',     label: '시험' },
  { key: 'profile', icon: 'profile',  label: '프로필' },
]
```

## 4.4 `<ReaderHighlight>`

**Purpose**: Inline span highlighting within reader body text, plus optional margin note.

**Props**:
- `children` — the highlighted phrase
- `variant` — `terra` (default) | `butter`
- `note` — optional Korean translation / memo, rendered as a small bubble

**Styling (inline)**:
- Background: `color-mix(in oklch, var(--terra) 30%, transparent)` for terra, `--butter` for butter variant
- Color: `--ink`
- Padding: `1px 3px`
- Border-radius: 2px

**Note bubble** (when `note` prop present):
- Positioned absolute relative to the highlight
- Bg: `--butter`, border: 1.5px `--terra`
- Small Pretendard 12px
- Leader line from the highlighted word to the bubble (optional subtle connector)

**Don't**:
- ❌ Use `<mark>` with default yellow — always use token colors
- ❌ Put more than 2-3 highlights per reader screen (attention dilution)

## 4.5 `<Progressbar>`

**Purpose**: Book reading progress visualized.

**Props**:
- `value` — 0-100
- `size` — `sm` (4px tall) | `md` (6px) | `lg` (10px)
- `showLabel` — boolean. Label format: "PAGE 142/310 · 46%" (mono)

**Styling**:
- Track: `var(--bg-sunken)` or `oklch(0.90 0.02 70)`
- Fill: `var(--terra)`
- Border-radius: `--radius-pill` on both track and fill

---

# Part 5 · Web Components

## 5.1 `<Sidebar>` (Admin)

**Purpose**: Left nav for admin space. Linear-inspired.

**Props**:
- `active` — current view key
- `onChange` — callback
- `user` — `{ name, email, avatar }`

**Structure**:
- Width: 240px fixed
- Top: `<Lockup size="sm" pill="ADMIN" />`
- Nav: 8 items (dashboard, users, books, orders, stats, storeSettings, community, monitoring)
- Each nav item row: icon 18px + label + keyboard shortcut (right-side mono, e.g., "G D")
- Active state: 3px terracotta left-indicator bar + terracotta icon/text
- Hover: background `--bg-soft`
- Bottom: user avatar circle + name + dropdown indicator

**Keyboard shortcuts**: `G D` (Dashboard), `G U` (Users), `G B` (Books), `G O` (Orders), `G S` (Stats), `G W` (Store settings), `G C` (Community), `G M` (Monitoring). Implement with a global listener tracking the G key + next-key-within-1s.

## 5.2 `<TopBar>` (Web shared)

Two flavors: Admin and Store.

### 5.2.1 Admin TopBar
- Left: breadcrumb ("Admin / Dashboard") in mono caption
- Center: global search input (pill, mono placeholder "검색 · ⌘K")
- Right: notification bell + space switcher button "Store →"
- `⌘K` / `Ctrl+K` focuses search input

### 5.2.2 Store TopBar
- Left: `<Lockup size="sm" />` (no ADMIN pill)
- Center: horizontal menu (토익 · 토플 · JLPT · 자격증 · 어학)
- Right: search icon (expandable), cart icon with count badge, 로그인 link, "Admin →"

Height: 64px. Sticky top. Bg: `--bg-soft`, border-bottom: 1px `--line`.

## 5.3 `<Table>` (Admin)

**Purpose**: Data table with Linear-inspired clean rows.

**Props**:
- `columns` — `[{ key, label, align, render }]`
- `rows` — array of data
- `onRowClick` — optional
- `density` — `compact` (40px row) | `default` (52px) | `comfortable` (64px)

**Styling**:
- `border-collapse: collapse`
- Only **horizontal** dividers (1px `--line` between rows) — no vertical grid lines
- Header: mono 11px uppercase muted, padding-bottom 12px, border-bottom 1px `--line`
- Cells: body 13-14px, padding 16px vertical
- ID/timestamp/email/money cells: use `--font-mono` automatically
- Row hover: bg `--bg-soft`

**Don't**:
- ❌ Add vertical borders
- ❌ Use alternating row colors (zebra) — it fights the subtle row separators
- ❌ Use drop shadow on table

## 5.4 `<KpiCard>`

**Purpose**: Dashboard metric.

**Props**:
- `label` — e.g., "DAU · 오늘 활성 사용자"
- `value` — e.g., "12,348" or "₩24,680,000"
- `trend` — `{ direction: 'up'|'down', delta: string }` e.g., `{ direction: 'up', delta: '+8.2%' }`
- `compare` — string (optional), e.g., "전주 대비"

**Styling**:
- `<Card elevation="1" padding="lg">`
- Label: `--text-data` mono uppercase `--muted`
- Value: `--font-display` 32px `--fw-black`, tight letter-spacing
- Trend arrow + delta: up = `--terra`, down = `--muted`
- Compare: caption mono `--muted`

## 5.5 `<Chart>` (simple line chart)

For dashboards, keep charts simple and on-brand:
- 2-color only: `--terra` primary line, `--butter` secondary
- Axis labels: mono `--text-data` `--muted`
- Grid lines: dotted 1px `--line`, very subtle
- No 3D, no gradients, no area fills unless absolutely needed

---

# Part 6 · Patterns

## 6.1 Empty State

Structure:
- Small SVG illustration OR typographic `—` dash as placeholder (no stock-photo style illustration)
- Body text in serif italic muted ("이 뷰는 프로토타입 다음 단계에서 구현됩니다")
- Small bulleted list of what will be here

**Don't**:
- ❌ Cute mascot (mascot is Direction C, rejected)
- ❌ Fake "construction" illustration

## 6.2 Loading State

- Use a `<Skeleton>` rectangle with subtle `--bg-sunken` bg
- No spinners (brand-spec §8 forbids infantile spinners)
- For page transitions, transparent 200ms fade is fine

## 6.3 Stamp Placement

Per brand-spec §10: ONE stamp max per screen. Good placements:
- Mission card right-side badge ("2/3")
- Exam result "PASS" seal
- Store product detail "BESTSELLER · 1위" (this one can be 2° tilt)
- Order confirmation "PURCHASED" (only on completion screen)

---

# Part 7 · Forbidden Patterns

Per brand-spec §9 anti-AI-slop. Never implement:

1. Purple/magenta gradients anywhere
2. Emoji as icons (only real content text — "😢 오늘 힘들죠?" is user content, OK)
3. Rounded card with **left colored border accent** (classic Material/Tailwind slop)
4. Drop-shadow stacks that look "lifted" (use max `--shadow-2` for popovers)
5. Inter-as-display
6. Fake stock-photo book covers
7. Mascot / cute character (that was Direction C)
8. Confetti / celebration particles (that was Direction C Quest)
9. `<mark>` with default yellow
10. Blur overlays as loading states

---

# Part 8 · Accessibility

Not optional:

- Minimum contrast: WCAG AA for body text, AAA desired for `--muted` on body text
- Color is never the only conveyor of meaning (status pills have text labels)
- Focus rings: `outline: 2px solid var(--line-strong); outline-offset: 2px;` on any interactive element
- Tap targets: minimum 44×44 on mobile
- Korean reading apps: prefer `lang="ko"` + `hyphens: auto`

---

# Part 9 · Animation Reference

Key interactions (brand-spec §8.3):

| Interaction | Duration | Easing | Details |
|---|---|---|---|
| Button hover | 200ms | `--ease-smooth` | bg color change |
| Button tap | 100ms | `--ease-smooth` | scale(0.98) |
| Chapter complete stamp | 520ms | `--ease-bounce` | `scale(0.8) rotate(0) → scale(1) rotate(4deg)` |
| Highlight sweep-in | 120ms | `--ease-smooth` | bg color 0 → full |
| Margin note bubble | 320ms | `--ease-smooth` | fade + slide-in 8px |
| Check mark appearance | 200ms | `--ease-smooth` | opacity + scale, tilt -8° constant |
| Page transition (screens) | 320ms | `--ease-smooth` | fade + 8px slide. Don't iOS-mimic slide |
| Logo intro | 660ms total | stagger `--ease-smooth` | 3 bars sweep in sequentially (details in brand-spec §3.1) |

---

# Part 10 · Icon Catalog

Icons used across prototypes. All stroke 1.75, round caps, 24×24 viewBox, currentColor.

**Navigation / Tab Bar**:
- library (book stack)
- store (shopping bag outline)
- note (document with horizontal lines)
- exam (clipboard with check)
- profile (person outline)

**Reader toolbar**:
- textSize ("Aa" typographic)
- pen (writing pen)
- highlight (marker tilted)
- bookmark (flag/ribbon)
- notes (list lines)

**Admin sidebar**:
- dashboard (grid 2×2)
- users (2 people)
- book (book outline)
- order (receipt)
- stats (bar chart)
- globe (store settings)
- chat (speech bubble)
- activity (heart-rate line)

**General actions**:
- search (magnifier)
- close (X)
- chevron-right
- check
- plus
- copy (stacked rectangles)
- mail (envelope)

Each icon SVG should be committed as a separate file in `icons/` of the production repo, or bundled via your icon library of choice (e.g., Lucide, Phosphor — but override their stroke-width to 1.75 to match our spec).

---

# Part 11 · Layout Breakpoints

No mobile-first responsive for admin (desktop-fixed). For store, use Tailwind defaults remapped:

- `sm:` 640px — collapsible menu below
- `md:` 768px — 2-column book grids
- `lg:` 1024px — full multi-column layout
- `xl:` 1280px — max store content width (inside `1440px` viewport)

Mobile learner app (**React Native + Expo + NativeWind**): design at **393px (iPhone 15 Pro logical)**. No CSS breakpoints — RN uses `Dimensions` API + `PixelRatio` if needed. Use `SafeAreaView` for top/bottom insets. `<IosFrame>` was prototype-only, NOT used in production (OS provides bezel).

---

# Part 12 · Handoff Files Reference

```
handoff/
├── README.md                # this dir's entry point (confirmed stack + scaffolding plan)
├── components-spec.md       # THIS FILE
├── tailwind.config.js       # ★ primary token source for React
├── tokens.css               # :root custom properties (for non-Tailwind global CSS)
├── design-tokens.json       # DTCG-compatible JSON (for Style Dictionary / mobile token pipelines)
└── tokens.js                # ESM export (for inline styles in JS)

directions/icons/            # logo assets
├── logo-mark.svg
├── icon-ios-master.svg
├── icon-android-fg.svg
├── icon-android-bg.svg
├── icon-web-master.svg
├── site.webmanifest
└── png/*.png                # 17 rasterized PNG exports

animation/                   # motion reference
├── logo-intro.html          # source
├── logo-intro.mp4           # 2s loop, 25fps
├── logo-intro-60fps.mp4     # interpolated smoother variant
└── logo-intro.gif           # palette-optimized

directions/direction-A-final.html       # REFERENCE implementation
mobile/mobile-prototype.html            # REFERENCE implementation
web/web-prototype.html                  # REFERENCE implementation
```

---

# Appendix A · Decision Log

Key decisions the engineer should know, from brand-spec.md:

1. **Direction A confirmed** over B/C — Joyful Academy philosophy (Sagmeister × Cash App × Duolingo)
2. **Terracotta + Rose Smoke palette** chosen specifically to avoid Stripe Press / Lovart / Readwise visual overlap
3. **Progress Stack (Classic 3-bar gradient)** as logo mark — opacity 42/70/100, NEVER modify
4. **Hero typography safe-max 82px** on iPhone 15 Pro — anything higher must use fluid clamp
5. **Admin uses Joyful Lite variant** — no stamps, terracotta restricted to primary CTAs + active nav, mono-heavy tables
6. **Store uses Joyful Commerce** — can have more display typography, one signature stamp allowed on product detail

---

*Questions / gaps? → escalate to design owner, update `brand-spec.md` first, then sync this doc.*
