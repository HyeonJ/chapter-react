# KpiCard 구현 계획

## 컴포넌트 트리

```
<article aria-label={label}>          // 시맨틱 wrapper
  <Card elevation="1" padding="lg">   // required_imports
    <h3>label</h3>                    // mono uppercase muted
    <p>value</p>                      // display 32px black
    <div>                             // trend + compare row
      <span>trend arrow + delta</span> // terra(up) / muted(down)
      <span>compare</span>            // muted caption mono
    </div>
  </Card>
</article>
```

## 에셋

없음 — 토큰 + inline SVG arrow

## 사용할 토큰

- `--font-mono` / `--text-data` (11px) / `--muted` / `--ls-data` 0.08em — label
- `--font-display` / 32px / `--fw-black` 800 / `--ink` / `-0.02em` — value
- `--terra` (up trend), `--muted` (down trend) — trend delta
- `--font-body` / `--text-caption` 12px / `--muted` — compare
- `var(--shadow-1)` via Card elevation="1"

## brand_guardrails 체크리스트

- [ ] Card import 사용 (인라인 재구현 금지)
- [ ] label: var(--text-data) + var(--muted) + mono uppercase
- [ ] value: var(--font-display) 32px fw-800, -0.02em letter-spacing
- [ ] trend up: var(--terra), down: var(--muted) — red/green 금지
- [ ] compare: caption mono var(--muted)
- [ ] drop shadow: Card elevation 1 (--shadow-1 only)
- [ ] purple/magenta/neon 금지
- [ ] 그라디언트 금지
- [ ] padding lg (Card padding="lg")
