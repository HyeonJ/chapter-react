# plan/Button.md

## 컴포넌트 트리

```
<button type={type|'button'} ...>
  {leadingIcon && <Icon name={leadingIcon} size={iconSize} />}
  {children && <span>{children}</span>}
  {trailingIcon && <Icon name={trailingIcon} size={iconSize} />}
</button>
```

## 사용할 토큰

| 토큰 | 용도 |
|---|---|
| `var(--terra)` | primary bg, outlined/text color |
| `var(--terra-dim)` | primary hover bg |
| `var(--terra-bg)` | outlined/text hover bg |
| `var(--bg)` | primary text color |
| `var(--muted)` | disabled bg/border/text |
| `var(--radius-pill)` | border-radius 999px |
| `var(--dur-fast)` | bg transition 200ms |
| `var(--dur-instant)` | transform transition 100ms |
| `var(--ease-smooth)` | easing function |

## Size 매핑

| size | height | padding | font-size |
|---|---|---|---|
| sm | 32px | 0 14px | var(--text-caption) 12px |
| md | 40px | 0 18px | var(--text-body) 15px |
| lg | 56px | 0 24px | var(--text-body) 15px |

## Icon size 매핑

sm → 16px, md → 18px, lg → 20px

## Brand Guardrails 자체 점검

- [ ] Button shadow 절대 금지 (flat)
- [ ] outlined variant border는 terra만
- [ ] label에 emoji 금지
- [ ] shape: --radius-pill 999px
- [ ] transition: bg var(--dur-fast) + transform var(--dur-instant)
- [ ] active 상태: transform scale(0.98)
- [ ] disabled: bg --muted (primary), border/text --muted (outlined/text)
- [ ] loading: muted state, no spinner
- [ ] leadingIcon/trailingIcon은 Icon import해서 사용
- [ ] <button> 시맨틱 요소
- [ ] type 속성 명시
