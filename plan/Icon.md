# Plan: Icon

## 컴포넌트 트리

```
<Icon name size color stroke>
  └─ <svg viewBox="0 0 24 24" aria-hidden="true">
       └─ (각 아이콘별 path/g/circle/rect 요소)
```

## 아이콘 카탈로그

### Navigation (탭바)
- library: 책 3권 수직 스택 (rect x3 or 경계선)
- store: 쇼핑백 outline
- note: 문서 (파일 모양 + 가로선)
- exam: 클립보드 + 체크
- profile: 사람 (원 + 하단 호)

### Reader toolbar
- textSize: "Aa" 타이포그래픽
- pen: 펜/연필
- highlight: 마커 기울기
- bookmark: 리본/플래그
- notes: 리스트 라인들

### Admin sidebar
- dashboard: 2x2 그리드
- users: 두 사람
- book: 책 outline
- order: 영수증
- stats: 바 차트
- globe: 지구본
- chat: 말풍선
- activity: 심박 라인

### General
- search: 돋보기
- close: X
- chevron-right: >
- check: 체크마크
- plus: +
- copy: 겹친 사각형
- mail: 편지봉투

## 토큰 사용
- color default: `currentColor` (CSS color 상속)
- stroke-width: 1.75 (size<16: 1.5)
- stroke-linecap: round
- stroke-linejoin: round
- viewBox: 0 0 24 24

## brand_guardrails 체크리스트
- [ ] emoji 아이콘 절대 금지
- [ ] stroke-based 디자인 (fill 아이콘은 close/check/탭 활성 등 solid shape 한정)
- [ ] stroke-width 1.75 표준
- [ ] color default currentColor
- [ ] viewBox 24x24
- [ ] size 그리드: 16/20/22/24/32
- [ ] 임의 아이콘 라이브러리 추가 금지 (인라인 SVG)
- [ ] purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지
