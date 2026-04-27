# plan/Chart.md — spec §5.5 <Chart>

## 컴포넌트 트리

```
<figure role="img" aria-label={ariaLabel}>          ← 시맨틱 wrapper
  <svg viewBox="0 0 {width} {height}">
    <!-- grid lines: dotted, Y-axis-parallel, 4-5개 -->
    <line ... stroke-dasharray="2,4" />
    <!-- Y axis labels: mono 11px muted -->
    <text ... />
    <!-- X axis labels: data[i].x, mono 11px muted -->
    <text ... />
    <!-- Primary line: terra, stroke-width 1.75, round cap/join -->
    <path d="M..." stroke="var(--terra)" />
    <!-- Primary dots: r=3, terra -->
    <circle ... />
    <!-- Secondary line (if secondary data present): butter -->
    <path d="M..." stroke="var(--butter)" />
    <!-- Secondary dots (butter) -->
    <circle ... />
  </svg>
  <!-- Legend (showLegend=true): -->
  <div role="presentation">
    <span> terra dot + primaryLabel </span>
    <span> butter dot + secondaryLabel </span>  (secondary 있을 때만)
  </div>
</figure>
```

## 에셋

없음 (SVG 인라인, 외부 라이브러리 없음)

## 사용 토큰

| 용도 | 토큰 |
|---|---|
| Primary line / dots | `var(--terra)` |
| Secondary line / dots | `var(--butter)` |
| Grid lines | `var(--line)`, dotted |
| Axis labels | `var(--font-mono)`, `var(--text-data)` 11px, `var(--muted)` |
| Legend text | `var(--font-body)` 12px, `var(--muted)` |
| Container bg | transparent (호출자가 결정) |

## Brand Guardrails 자체 점검 리스트

- [ ] 2-color only: var(--terra) primary, var(--butter) secondary — 그 외 계열 금지
- [ ] axis labels: var(--font-mono), var(--text-data) 11px, var(--muted)
- [ ] grid lines: dotted 1px var(--line) — 매우 subtle
- [ ] no 3D, no gradient, no area fills — line only
- [ ] drop shadow on chart 금지
- [ ] purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지
- [ ] 외부 차트 라이브러리 신규 추가 금지 — 인라인 SVG 구현
- [ ] stroke-width 1.75
- [ ] stroke-linecap=round, stroke-linejoin=round
- [ ] Admin variant 톤 — 장식 모션 금지
