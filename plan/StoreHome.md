# plan/StoreHome.md

## 컴포넌트 트리

```
StoreHome (페이지)
├── <section> hero (aria-labelledby="hero-heading")
│   ├── heroLeft: kicker + <h1> + <p> sub + <Button> CTA
│   └── heroRight: 3 × BookCover (lg) stacked + rotated
├── <nav> category-filter (aria-label="카테고리 필터")
│   └── Pill × 7 (전체/토익/토플/JLPT/HSK/자격증/어학)
├── <section> featured (aria-labelledby="featured-heading")
│   ├── section label (FEATURED · mono uppercase muted)
│   ├── <h2> 이번 주 추천
│   └── grid 2×3 cards: BookCover md + title + author + price
└── <section> bestsellers (aria-labelledby="bestsellers-heading")
    ├── section label (BESTSELLERS · mono uppercase muted)
    ├── <h2> 지금 가장 많이 보는 책
    └── grid 4 cards: BookCover md + title + author + Pill(terra-soft) opt. + price
```

## 사용할 토큰

- `--bg`, `--bg-soft`, `--bg-sunken` — 배경
- `--ink`, `--ink-soft`, `--muted` — 텍스트
- `--terra`, `--terra-dim`, `--terra-bg` — CTA, active Pill
- `--font-display`, `--font-body`, `--font-mono`
- `--text-display` (48px) / `--text-h1` (28px) / `--text-h2` (20px) / `--text-body` (15px) / `--text-caption` (12px) / `--text-label` (10px) / `--text-data` (11px)
- `--ls-display` / `--ls-head` / `--ls-label` / `--ls-data`
- `--lh-tight` / `--lh-head`
- `--radius-card` (14px), `--radius-pill` (999px)
- `--shadow-1`, `--shadow-2`
- `--line`, `--line-strong`
- `--dur-fast`, `--ease-smooth`

## Brand Guardrails 자체 점검 체크리스트

- [ ] Joyful Commerce 톤 — display 타이포 큼, hero 카피
- [ ] terra primary CTA (Button variant='primary')
- [ ] 가격은 font-mono + ls-data
- [ ] BookCover — publisher color mapping만 (솔리드 컬러)
- [ ] required_imports 전부 사용 (BookCover, Button, Pill, Icon)
- [ ] StoreLayout 안 (App.tsx에서 StoreLayout 감싸기)
- [ ] TopBar 직접 import 안 함 (StoreLayout이 제공)
- [ ] Stamp 최대 1개 (BESTSELLERS 섹션에 1-2개만)
- [ ] purple/magenta/cold tech-blue/neon lime 금지
- [ ] drop shadow 진하게 금지 (max shadow-2)
- [ ] 그라디언트 금지
- [ ] section 시맨틱 + h1/h2/h3 hierarchy
