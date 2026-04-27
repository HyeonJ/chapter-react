# plan/BrandMark.md

## 컴포넌트 트리
```
BrandMark (div wrapper — color CSS property)
  └── svg (viewBox 0 0 100 100, fill currentColor, width/height from size prop)
        ├── rect x=20 y=30 w=30 h=10 rx=5 opacity=0.42
        ├── rect x=20 y=46 w=52 h=10 rx=5 opacity=0.70
        └── rect x=20 y=62 w=72 h=10 rx=5
```

## 에셋 표
없음 — canonical SVG 인라인 JSX로 이식 (logo-mark.svg 참조)

## 사용할 토큰
- `var(--terra)` — 기본 color prop 값
- `var(--ink)` — preview에서 대안 색상

## brand_guardrails 자체 점검 체크리스트
- [ ] rect 3개 고정 (추가/삭제 금지)
- [ ] opacity 비율 0.42 / 0.70 / 1.0 고정
- [ ] viewBox 0 0 100 100 고정
- [ ] fill="currentColor" 패턴 유지 (color는 wrapper div의 CSS color로 상속)
- [ ] 그림자/외곽선/그라디언트 fill 금지
- [ ] 회전 금지
- [ ] size 최소 16px 강제
- [ ] 이모지 아이콘 금지
- [ ] drop shadow 금지
