# plan/Pill.md

## 컴포넌트 트리

```
<Pill>  (= <Badge> alias)
  └─ <span> (inline-flex, radius-pill)
       └─ {children}  ← text label (JSX, not raster)
```

## 에셋 표

| 에셋 | 타입 | 비고 |
|------|------|------|
| 없음 | — | 순수 CSS+토큰 구현 |

## 사용할 토큰

| 용도 | 토큰 |
|------|------|
| terra variant bg | `var(--terra)` |
| terra variant text | `var(--bg)` |
| butter variant bg | `var(--butter)` |
| butter variant text | `var(--ink)` |
| muted variant bg | `var(--bg-sunken)` |
| muted variant text | `var(--muted)` |
| terra-soft variant bg | `var(--terra-bg)` |
| terra-soft variant text | `var(--terra)` |
| border-radius | `var(--radius-pill)` |
| font-size md | `var(--text-caption)` 12px |
| font-size sm | 11px (--text-data) |

## Brand Guardrails 자체 점검

- [ ] color는 토큰만 (--terra/--butter/--muted/--terra-bg/--bg/--ink/--bg-sunken)
- [ ] shape: --radius-pill (999px)
- [ ] purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지
- [ ] drop shadow 금지 (flat)
- [ ] 그라디언트 금지
- [ ] Admin 화면에서 Stamp 대신 Pill 사용 (Stamp 컴포넌트와 의미 구분)
- [ ] color는 단일 의미 전달 보조 — text label 필수 (a11y: 색만으로 의미 전달 금지)
