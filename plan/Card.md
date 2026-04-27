# Card component plan

## Component tree

Card.tsx
  └─ div (base container)
       └─ children (free layout, no forced inner structure)

CardPreview.tsx
  └─ main (bg-bg page wrapper)
       ├─ header
       ├─ section (elevation demo: flat/1/2/3)
       ├─ section (surface: default/sunken)
       ├─ section (bordered: on/off)
       └─ section (padding: none/sm/md/lg)

## Props

interface CardProps {
  readonly elevation?: 'flat' | '1' | '2' | '3'   // default '1'
  readonly padding?: 'sm' | 'md' | 'lg' | 'none'  // default 'md'
  readonly bordered?: boolean                      // default true
  readonly surface?: 'default' | 'sunken'          // default 'default'
  readonly className?: string
  readonly children: React.ReactNode
}

## Token mapping

| Prop value | CSS token / Tailwind class |
|---|---|
| elevation=flat | box-shadow: none |
| elevation=1 | box-shadow: var(--shadow-1) |
| elevation=2 | box-shadow: var(--shadow-2) |
| elevation=3 | box-shadow: var(--shadow-3) |
| padding=sm | padding: 12px (p-3) |
| padding=md | padding: 16px (p-4) |
| padding=lg | padding: 20px (p-5) |
| padding=none | padding: 0 |
| surface=default | background: var(--bg-soft) |
| surface=sunken | background: var(--bg-sunken) |
| bordered=true | border: 1px solid var(--line) |
| bordered=false | border: none |

border-radius: var(--radius-card) = 14px → rounded-card (Tailwind alias)

## Brand guardrails checklist (pre-implementation)

- [ ] 좌측 컬러 border accent 절대 금지
- [ ] drop shadow max --shadow-2 (elevation=3 모달용은 --shadow-3 허용)
- [ ] nesting 2 depth 초과 금지 (Card 구현 자체는 1 depth — children 자유)
- [ ] border-radius: var(--radius-card) 14px
- [ ] background: var(--bg-soft) or var(--bg-sunken) — hex literal 금지
- [ ] border: 1px solid var(--line) 기본
- [ ] 그라디언트 배경 금지
- [ ] purple/magenta/cold tech-blue/neon lime 토큰 외 색 절대 금지
