# plan/StoreCheckout.md

## 컴포넌트 트리
```
StoreCheckout (section[aria-labelledby="checkout-heading"])
├── h1 + p (페이지 헤더)
├── div.checkout-layout (lg: grid 1fr 360px)
│   ├── div (좌측 폼 컬럼)
│   │   ├── Card — 구매자 정보
│   │   │   └── form > fieldset > legend + Input×3 (이름/이메일/연락처)
│   │   ├── Card — 결제 수단
│   │   │   └── fieldset > legend + 4개 button 그리드 (신용카드/카카오페이/네이버페이/계좌이체)
│   │   └── Card — 약관 동의
│   │       └── fieldset > legend + 3개 checkbox row
│   └── div.checkout-summary-sticky (우측 요약)
│       └── Card elevation='1' padding='lg'
│           ├── h2 주문 내역
│           ├── ul 상품 미리보기 (BookCover xs + 제목 + 가격)
│           ├── hr (구분선)
│           ├── dl 소계/쿠폰/배송/합계
│           ├── Button primary lg fullWidth 결제하기
│           └── p 안전 결제 SSL (mono caption)
```

## 에셋
없음 (토큰 + 컴포넌트만)

## 사용 토큰
- --bg-soft, --bg-sunken, --line, --line-strong
- --ink, --ink-soft, --muted
- --terra, --terra-bg, --terra-dim
- --font-body, --font-mono, --font-display
- --text-h1, --text-h2, --text-body, --text-caption, --text-data
- --fw-black, --fw-bold, --fw-semi
- --ls-head, --ls-data
- --sp-1 ~ --sp-10
- --radius-card, --radius-input, --radius-pill, --radius-chip
- --shadow-1
- --dur-fast, --ease-smooth

## brand_guardrails 자체 점검 리스트
- [ ] Joyful Commerce 톤: 명확하고 친근한 문구
- [ ] 필수 컴포넌트 import: BookCover, Button, Card, Input, Pill, Icon 모두 사용
- [ ] Stamp 미사용 (결제 폼이므로)
- [ ] Form 시맨틱: <form> + <fieldset> + <legend>
- [ ] Input 컴포넌트 통일, terra border 없음
- [ ] 결제수단: button 그룹 (type=button, aria-pressed)
- [ ] 금지 색상 없음 (purple/magenta/cold blue/neon lime)
- [ ] drop shadow 진하게 금지 (max --shadow-2)
- [ ] <section> + <h1> '결제하기'
