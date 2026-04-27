# plan/MobileLibrary.md

## 컴포넌트 트리
```
MobileLibrary (route: /mobile/library)
  └─ <main> (semantic)
       ├─ <header> greeting row — <h2> greeting + <span> mono date
       ├─ <section> hero — "Chapter 7" fluid clamp(56px, 21vw, 82px) Pretendard 800 + mono sub
       ├─ <section> stats grid — grid-cols-2
       │    ├─ Card (terra bg) — TODAY label + 23분 mono big + sub
       │    └─ Card (butter bg) — STREAK label + 15일 mono big + Icon check (-8deg terra)
       ├─ <section> 오늘의 미션 — Card padding='lg' relative
       │    ├─ <h3> 오늘의 미션
       │    ├─ mission title
       │    ├─ Progressbar value=66 size='md' showLabel currentPage=2 totalPages=3
       │    └─ Stamp '2 / 3' rotation=4 variant='terracotta' (absolute top-right)
       └─ <section> 내 서재
            ├─ <h3> 내 서재 + Icon chevron-right View all
            └─ book list (3 rows) each: BookCover sm + meta(title/publisher/Progressbar sm)
```

## 사용 토큰
- 색상: var(--terra), var(--terra-bg), var(--butter), var(--bg), var(--bg-soft), var(--bg-sunken), var(--ink), var(--ink-soft), var(--muted), var(--line)
- 타이포: var(--font-display), var(--font-body), var(--font-mono), var(--text-hero), var(--text-h2), var(--text-body), var(--text-caption), var(--text-data), var(--text-label), var(--fw-black), var(--ls-display), var(--ls-label), var(--ls-data)
- 간격: var(--sp-1) ~ var(--sp-6)
- 반경: var(--radius-card), var(--radius-chip), var(--radius-pill)
- 그림자: var(--shadow-1)

## Hero 타이포그래피
- "Chapter 7"에서 "7"만 terra 색
- fluid: clamp(56px, 21vw, 82px) — Pretendard 800 (한국어)
- 부카피: 지금 읽는 챕터 — mono uppercase muted

## 통계 카드
- Card 1: terra 배경 (var(--terra)) — 글씨 var(--bg)
- Card 2: butter 배경 (var(--butter)) — 글씨 var(--ink)
- 둘 다 Card 컴포넌트가 아닌 div 직접 사용 (배경색 override 필요 — Card는 bg-soft만 지원)
  → Card surface 없이 style={{ background: 'var(--terra)' }} 가능, Card는 wrapper만

## 미션 카드 Stamp 배치
- Card position='relative'
- Stamp: position absolute top-4 right-4 z-10

## brand_guardrails 체크리스트
- [ ] 퍼플/마젠타 그라디언트 없음
- [ ] 이모지 아이콘 없음 (svg Icon만)
- [ ] 좌측 컬러 border 카드 없음
- [ ] drop shadow max --shadow-1
- [ ] 그라디언트 없음
- [ ] hero 한국어: Pretendard 800 (Bricolage 미사용)
- [ ] Stamp screen당 1개 (미션 카드에만 1개)
- [ ] max-width 480px — MobileLayout이 처리
- [ ] <main> 시맨틱 + h2/h3 hierarchy
