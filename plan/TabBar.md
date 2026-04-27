# plan/TabBar.md

## 컴포넌트 트리

```
<nav role="navigation" aria-label="main">           — fixed bottom bar (76px)
  <button> × 5                                       — flex:1, col-flex
    <Icon name={icon} size={22} />                   — currentColor 상속
    <span>라벨</span>                                — 10px, 0.15em, uppercase
```

## 에셋 표

없음 — Icon 컴포넌트 + CSS 토큰만 사용

## 사용할 토큰

- `var(--terra)` — active tab color
- `var(--muted)` — inactive tab color
- `var(--bg-soft)` — nav background
- `var(--line)` — border-top 1px
- `var(--font-body)` — label font (Pretendard)
- `var(--ease-smooth)` — color transition
- `var(--dur-fast)` — 200ms transition

## brand_guardrails 자체 점검 리스트

- [ ] web variant (vite-react-ts), RN 코드 없음
- [ ] 5 tabs 고정: library / store / notes / exam / profile
- [ ] Icon 컴포넌트 import (인라인 SVG 금지)
- [ ] active: color var(--terra)
- [ ] inactive: color var(--muted)
- [ ] height 76px
- [ ] background var(--bg-soft), border-top 1px var(--line)
- [ ] icon 22px + label 10px, letter-spacing 0.15em uppercase
- [ ] purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지
- [ ] drop shadow 금지 (top border만)
- [ ] 그라디언트 금지
- [ ] <nav role="navigation" aria-label="main"> 시맨틱
