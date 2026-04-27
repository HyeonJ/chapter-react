# plan/StoreCart.md

## 컴포넌트 트리

```
StoreCart (section)
├── header: h1 "장바구니" + subtitle mono
├── main layout: lg:grid [1fr 360px] → mobile flex-col
│   ├── left col
│   │   ├── items container (Card-like div or bg-soft border)
│   │   │   └── CartItem × N
│   │   │       ├── BookCover size="sm"
│   │   │       ├── book info (h3 title, author mono, unit price mono)
│   │   │       ├── qty controls (- N + buttons)
│   │   │       ├── line total (mono)
│   │   │       └── delete Icon "close" button
│   │   └── coupon section
│   │       ├── Input variant="default" size="md" placeholder="쿠폰 코드"
│   │       └── Button variant="outlined" size="md" "적용"
│   └── right col (sticky top-[84px])
│       └── Card elevation="1" padding="lg"
│           ├── h2 "주문 요약"
│           ├── 소계 row (mono)
│           ├── 쿠폰 할인 row (mono terra)
│           ├── 배송비 row (mono)
│           ├── divider 1px var(--line)
│           ├── 합계 row (font-display 800 terra)
│           ├── Button variant="primary" size="lg" fullWidth "결제하기"
│           └── caption mono muted (환불 정책)
```

## 에셋 표

없음 (BookCover 컴포넌트로 처리)

## 사용 토큰

- `var(--font-mono)` + `var(--ls-data)` — 가격
- `var(--font-display)` 800 — 합계 총액
- `var(--text-h1)` 28px 700 — h1
- `var(--text-h2)` 20px 700 — h2
- `var(--text-body)` — body text
- `var(--text-caption)` — caption
- `var(--terra)` — 쿠폰 할인 금액, 합계 총액
- `var(--muted)` — 라벨, caption
- `var(--line)` — divider
- `var(--bg-soft)` — 아이템 영역 배경
- `var(--ink)` — primary text
- `var(--ink-soft)` — secondary text
- `var(--shadow-1)` — Card

## Brand Guardrails

- Joyful Commerce 톤
- 필수 컴포넌트 import 사용 (BookCover, Button, Card, Icon, Input)
- Stamp 사용 자제 (Cart는 transaction screen)
- 수량 변경 버튼: plus/minus (Icon 'plus' + 인라인 minus SVG)
- 가격: var(--font-mono), letter-spacing var(--ls-data)
- Card 컴포넌트로 우측 주문 요약 wrapping
- purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지
- drop shadow 진하게 금지
- section + h1 '장바구니'
