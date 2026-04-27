# plan/Lockup.md

## Component Tree

```
<Lockup size="md" inverted={false} pill="ADMIN">
  <div (flex row, items-center, gap)>
    <BrandMark size={markSize} color={color} />
    <Wordmark size={wordSize} color={color} />
    {pill && <span (pill label)>ADMIN</span>}
  </div>
</Lockup>
```

## Size Mapping

| size | BrandMark | Wordmark | gap         |
|------|-----------|----------|-------------|
| sm   | 16        | 18       | 5px (18*0.3 ~5.4 → 5px) |
| md   | 22        | 26       | 8px (26*0.3 ~7.8 → 8px) |
| lg   | 32        | 38       | 11px (38*0.3 ~11.4 → 11px) |

## Tokens Used

- `var(--terra)` — default mark color
- `var(--ink)` — default wordmark color
- `var(--bg-soft)` — inverted color for both
- `var(--terra)` — pill fill
- `var(--bg)` — pill text (on terra fill)
- `var(--font-display)` — pill font
- `var(--text-label)` / 10px — pill font size
- `var(--radius-chip)` — pill border radius
- `var(--ls-label)` / 0.15em — pill letter spacing

## Brand Guardrails Check

- [x] BrandMark/Wordmark 인라인 재구현 금지 — import 사용
- [x] 수직 배치 금지 — flex-row 유지
- [x] 회전 금지 — no transform
- [x] 사이즈별 정확한 비율: sm(16+18) / md(22+26) / lg(32+38)
- [x] gap = wordmark*0.3 계산값 사용
- [x] inverted = 색만 반전
- [x] pill 라벨: Bricolage 800 uppercase + terra/butter + radius-chip
- [x] drop shadow 금지
- [x] 그라디언트 금지
