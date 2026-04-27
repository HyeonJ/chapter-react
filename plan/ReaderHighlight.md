# plan/ReaderHighlight.md

## 컴포넌트 트리

```
<ReaderHighlight> (mark 또는 span.highlight, inline)
  ├── 텍스트 {children}
  └── [note && isOpen] <div.note-bubble> (absolute, role="tooltip")
        └── <p> {note}
```

## 에셋 표

없음 — 순수 토큰 + 인라인 스타일로 처리.

## 사용할 토큰

| 토큰 | 용도 |
|------|------|
| `var(--terra)` | terra variant 배경(color-mix 30%), note bubble border |
| `var(--butter)` | butter variant 배경, note bubble bg |
| `var(--ink)` | 텍스트 색 |
| `var(--font-body)` | note bubble 폰트 |
| `var(--text-caption)` | note 12px |
| `var(--radius-chip)` | note bubble border-radius 6px |
| `var(--shadow-1)` | note bubble 얕은 그림자 |
| `var(--ease-smooth)` | note bubble 등장 transition |
| `var(--dur-medium)` | note bubble 320ms |

## Brand Guardrails 자체 점검 체크리스트

- [ ] `<mark>` 기본 yellow 절대 금지 — inline style 으로 override
- [ ] highlight 2-3개 max (preview 에서 3개 데모)
- [ ] background: color-mix(in oklch, var(--terra) 30%, transparent) — terra
- [ ] background: var(--butter) — butter
- [ ] color: var(--ink)
- [ ] padding: 1px 3px, border-radius: 2px
- [ ] note bubble: bg=var(--butter), border 1.5px var(--terra), font-size var(--text-caption)
- [ ] note bubble: box-shadow var(--shadow-1) max
- [ ] purple/magenta/cold tech-blue/neon lime 금지
- [ ] `<mark>` user-agent default override 필수
