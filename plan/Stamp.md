# plan/Stamp.md

## 컴포넌트 트리

```
<Stamp>
  └─ <span> (inline-block, border + rotate)
       └─ {children}
```

단순 단일 엘리먼트 컴포넌트. CSS 애니메이션 via @keyframes (animateOnMount prop).

## 에셋

없음 (순수 CSS + 토큰).

## 사용할 토큰

| 토큰 | 용도 |
|---|---|
| `var(--terra)` | terracotta variant border + color |
| `var(--butter)` | butter variant border |
| `var(--ink)` | butter variant text (가독성) |
| `var(--muted)` | muted variant border + color |
| `var(--radius-chip)` | border-radius 6px |
| `var(--font-display)` | Bricolage Grotesque |
| `var(--text-label)` | 10px font-size |
| `var(--ls-label)` | 0.15em letter-spacing |
| `var(--ease-bounce)` | mount 애니메이션 easing |
| `var(--dur-medium)` | mount 애니메이션 duration 320ms |

## brand_guardrails 체크리스트

- [ ] Stamp 한 화면 1-2개 max — 주석 명시
- [ ] Admin 화면에서는 Stamp 사용 금지 — JSDoc에 경고 추가
- [ ] rotation 범위 -6 ~ +6 클램프 (Math.min/Math.max 강제)
- [ ] border 2px solid var(--terra) terracotta 기준
- [ ] border-radius var(--radius-chip) 6px
- [ ] font-family var(--font-display) Bricolage 800 uppercase
- [ ] letter-spacing var(--ls-label) 0.15em
- [ ] drop shadow 금지 (no box-shadow)
- [ ] 그라디언트 금지 (background: transparent)
- [ ] 수공예 디테일 임의 변형 금지
