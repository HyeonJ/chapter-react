# plan/Input.md

## 컴포넌트 트리

```
<Input>
  <div wrapper (relative, flex, items-center)>
    [leadingIcon 있으면]
    <div icon-container (absolute, left)>
      <Icon name={leadingIcon} size={iconSize} color="var(--muted)" />
    </div>
    <input type={type} ... style={base + variant + size styles} />
  </div>
</Input>
```

## 에셋

없음 (pure token + Icon import)

## 사용 토큰

- background: `var(--bg-soft)`
- border default: `1px solid var(--line)`
- border focus: `2px solid var(--line-strong)`
- color: `var(--ink)`
- placeholder: `var(--muted)` (CSS `::placeholder` 또는 `placeholder:` Tailwind)
- border-radius default: `var(--radius-input)` (10px)
- border-radius search: `var(--radius-pill)` (999px)
- mono variant font: `var(--font-mono)`
- mono variant letter-spacing: `var(--ls-data)` (0.08em)
- transition: `border-color var(--dur-fast) var(--ease-smooth)`
- size sm: height 36px, padding 0 12px, font 13px
- size md: height 44px, padding 0 14px, font `var(--text-body)` 15px
- size lg: height 52px, padding 0 16px, font 16px

## brand_guardrails 자체 점검 리스트

- [ ] terracotta border 절대 금지 (terra는 actions/brand 전용)
- [ ] drop shadow 금지
- [ ] border 1px solid var(--line) 기본, focus 시 2px solid var(--line-strong)
- [ ] background var(--bg-soft)
- [ ] placeholder color var(--muted)
- [ ] border-radius var(--radius-input) 기본, search는 var(--radius-pill)
- [ ] mono variant: font-family var(--font-mono), letter-spacing var(--ls-data)
- [ ] leadingIcon은 Icon 컴포넌트 import (인라인 SVG 금지)
- [ ] input 시맨틱, type 속성 적절히
- [ ] label 또는 aria-label 권장
- [ ] purple/magenta/cold tech-blue/neon lime 금지
