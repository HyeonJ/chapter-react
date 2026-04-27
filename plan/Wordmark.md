# plan/Wordmark.md

## 컴포넌트 트리
```
<Wordmark>
  └── <span> (inline-block, font-display 800 -0.035em 1)
        "Chapter"
```

## 에셋 표
없음 — 순수 타이포그래피 컴포넌트

## 사용할 토큰
- `var(--font-display)` → Bricolage Grotesque + Pretendard
- `var(--ink)` → default color
- `var(--text-h2)` → 20px default size (size prop으로 override)

## brand_guardrails 자체 점검
- [x] Bricolage Grotesque 800 영문 전용 — fontFamily: var(--font-display)
- [x] letter-spacing -0.035em 고정
- [x] color 기본 var(--ink), prop으로 override 가능
- [x] Inter-as-display 금지 — var(--font-display) 사용
- [x] 금지 색상 없음 (default ink만)
- [x] drop shadow 금지 — span에 shadow 없음
- [x] 그라디언트 fill 금지 — 없음
- [x] font-family: var(--font-display) 직접 사용 (하드코딩 지양)
