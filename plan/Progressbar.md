# plan/Progressbar.md

## 컴포넌트 트리
- Progressbar (root div — flex-col wrapper)
  - label (선택, showLabel=true): span with mono style
  - track div (role="progressbar", aria-valuenow, aria-valuemin, aria-valuemax, aria-label)
    - fill div (inline style width: `${clampedValue}%`)

## 에셋
없음 (토큰/Tailwind CSS만)

## 사용 토큰
- `var(--bg-sunken)` — track background
- `var(--terra)` — fill background
- `var(--radius-pill)` — border-radius (track + fill)
- `var(--dur-medium)` — fill transition duration
- `var(--ease-smooth)` — fill transition easing
- `var(--font-mono)` — label font
- `var(--text-data)` — label font-size (11px)
- `var(--ls-data)` — label letter-spacing (0.08em)
- `var(--muted)` — label color

## Size 매핑
- sm: 4px
- md: 6px
- lg: 10px

## Brand Guardrails 점검
- [x] track: var(--bg-sunken) 사용 (그라디언트 금지)
- [x] fill: var(--terra) 단색 (그라디언트 금지)
- [x] border-radius: var(--radius-pill) 999px (track + fill 모두)
- [x] label: font-mono, ls-data, uppercase 형식
- [x] value 0~100 클램프
- [x] role="progressbar" + aria 속성
- [x] drop shadow 없음
- [x] spinner/circular 없음 (linear bar만)
