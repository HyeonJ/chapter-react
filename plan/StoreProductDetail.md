# Plan: StoreProductDetail

## 컴포넌트 트리

```
<article> (전체 페이지)
  <nav aria-label="breadcrumb"> (mono caption --muted)
  <section> (Hero — lg:grid-cols-2)
    <div> (좌: Cover 영역)
      <BookCover size="lg" /> (주 커버)
      <div> (썸네일 4개)
        <BookCover size="xs" /> × 4
    <div> (우: 상세 정보)
      <Stamp variant="terracotta" rotation=4> (BESTSELLER · 1위)
      <h1> (책 제목)
      <p> (저자)
      <div> (평점)
      <div> (가격 영역 — strikethrough + 할인가 + Pill)
      <p> (설명)
      <div> (수량 조절 + CTA Buttons)
  <section> (스펙 그리드)
  <section> (도서 소개)
  <section> (이런 책은 어때요 — 추천 4개)
```

## 사용 토큰

- `var(--font-mono)` — 가격, 평점, breadcrumb, spec labels
- `var(--font-display)` — h1 제목, 할인가 큰 폰트
- `var(--font-body)` — 본문 텍스트
- `var(--terra)` — primary accent (CTA, 할인가, 평점 별)
- `var(--terra-bg)` — Pill terra-soft bg
- `var(--ink)` — 기본 텍스트
- `var(--ink-soft)` — 저자, 설명 텍스트
- `var(--muted)` — breadcrumb, 정가 strikethrough, spec labels, 평점 카운트
- `var(--bg-soft)` — spec 그리드 배경
- `var(--line)` — 구분선
- `var(--shadow-2)` — CTA 버튼 (max shadow-2)
- `var(--text-h1)` — 28px 제목
- `var(--text-caption)` — 12px 브레드크럼, 메타
- `var(--text-label)` — 10px Stamp 텍스트
- `var(--ls-data)` — 0.08em mono 데이터

## Brand Guardrails 자체 점검

- [x] Store Joyful Commerce 톤 — display 타이포 + terra CTA
- [x] 필수 컴포넌트 import (BookCover/Button/Pill/Stamp/Icon) 재구현 금지
- [x] Stamp 1개 max (BESTSELLER · 1위 정확히 1개)
- [x] BookCover 큰 사이즈 hero 영역 (size="lg")
- [x] 가격 var(--font-mono), strikethrough discount
- [x] primary CTA Button 1-2개 (장바구니 추가 + 바로 구매)
- [x] article + h1 + h2 시맨틱
- [x] 보라/그라디언트 금지
- [x] drop shadow max shadow-2
