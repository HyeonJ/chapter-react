# AdminOrders 구현 플랜

## 컴포넌트 트리
AdminOrders (section)
  ├── header (h2 "주문" + 부제)
  ├── div[role="search"] (액션 바)
  │   ├── Input (검색)
  │   ├── 기간 필터 Pill 그룹
  │   ├── 결제상태 Pill 그룹 (interactive chips)
  │   └── Button (내보내기)
  ├── Card > Table<OrderRow>
  │   └── columns: 주문번호/사용자/상품/금액/결제상태/결제수단/일시
  └── 페이지네이션

## 사용 토큰
- 배경: var(--bg), var(--bg-soft), var(--bg-sunken)
- 텍스트: var(--ink), var(--ink-soft), var(--muted)
- 테두리: var(--line), var(--line-strong)
- 폰트: var(--font-mono), var(--font-body), var(--font-display)
- 상태 Pill: terra-soft(완료), butter(대기), muted(환불/취소)

## Brand Guardrails 자체 점검
- [ ] Admin Joyful Lite → Stamp 금지, Pill 사용
- [ ] terra 활용 축소 → 내보내기 Button(primary) + 필터 활성 상태만
- [ ] 결제상태 → red/green 금지, terra-soft/butter/muted 토큰만
- [ ] purple/magenta/cold-blue/neon 금지
- [ ] drop shadow 금지 (table, input)
- [ ] <section> + <h2> 필수
- [ ] 필수 import: Table, Pill, Button, Input, Icon

