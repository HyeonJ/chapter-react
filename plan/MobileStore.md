# MobileStore — plan

## 컴포넌트 트리

```
MobileStore (main)
  ├── header (h1 '서점')
  ├── search bar (Input variant='search' size='md' leadingIcon='search')
  ├── category chips (가로 스크롤 Pill 그룹)
  ├── section h2 'BESTSELLERS · 이번 주'
  │   └── 가로 스크롤 카드 row
  │       └── 카드 × 4 (BookCover md + 제목 mono caption + 가격 mono + 첫 카드 Stamp '1')
  └── section h2 'ALL BOOKS'
      └── grid grid-cols-2 gap-4
          └── 책 카드 × 10 (BookCover sm + 제목 + 저자 caption + 가격 row + Pill terra-soft 할인율)
```

## 에셋 표

없음 (spec 모드 — 토큰/컴포넌트만)

## 사용 토큰

- 색상: --bg, --bg-soft, --bg-sunken, --ink, --ink-soft, --muted, --terra, --terra-bg, --line
- 타이포: --font-display, --font-body, --font-mono, --text-h1, --text-caption, --text-data, --text-label, --ls-label, --ls-data
- 간격: --sp-1~--sp-6, --sp-8
- 반경: --radius-card, --radius-pill

## Brand Guardrails 자체 점검 체크리스트

- [ ] Stamp 1개 max (첫 번째 베스트셀러 카드에만)
- [ ] 가격은 font-mono 사용
- [ ] 할인율 Pill은 terra-soft
- [ ] BookCover publisher color 다양하게 사용
- [ ] purple/magenta/cold tech-blue/neon lime 없음
- [ ] drop shadow 진하게 금지 (shadow-1 max)
- [ ] MobileLayout 안에서 동작 (TabBar 직접 import 안 함)
- [ ] <main> + <h1>/<h2> 시맨틱 구조
