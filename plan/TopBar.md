# plan/TopBar.md

## 컴포넌트 트리

```
<TopBar variant="admin">
  <header role="banner">
    <nav aria-label="Breadcrumb"> breadcrumb text
    <div> center search <Input variant="search" leadingIcon="search" />
    <div> right group: bell <Icon name="chat">, space switcher <button>
  </header>

<TopBar variant="store">
  <header role="banner">
    <Lockup size="sm" />
    <nav aria-label="Main"> <ul> 5x <li><button>
    <div> flex-1 spacer
    <div> right: search toggle + <Input>, cart+badge, login btn, Admin link
  </header>
```

## 에셋 표

없음 (토큰·Icon·Lockup·Input 으로 전부 처리)

## 사용할 토큰

- `var(--bg-soft)` — TopBar background
- `var(--line)` — border-bottom, input border
- `var(--line-strong)` — switcher btn border, focus ring
- `var(--ink)` — primary text, button text
- `var(--ink-soft)` — menu items
- `var(--muted)` — breadcrumb / placeholder
- `var(--terra)` — cart badge bg, notification dot, active hover
- `var(--terra-bg)` — cart badge soft (alternative)
- `var(--bg)` — badge text bg, kbd bg
- `var(--font-mono)` — breadcrumb, kbd, placeholder hint
- `var(--font-body)` — menu items, login btn
- `var(--font-display)` — switcher btn
- `var(--text-data)` — 11px breadcrumb / mono caption
- `var(--text-body)` — 15px menu
- `var(--text-caption)` — 12px
- `var(--ls-label)` — breadcrumb uppercase
- `var(--radius-pill)` — switcher, bell button
- `var(--shadow-1)` — max shadow (sticky)

## brand_guardrails 점검 리스트

- [ ] Lockup, Icon, Input 컴포넌트 import 사용 (인라인 재구현 금지)
- [ ] Admin variant: 좌측 breadcrumb + 중앙 search + 우측 알림/space switcher
- [ ] Store variant: 좌측 Lockup + 중앙 메뉴 + 우측 search/cart/login/admin link
- [ ] height 64px 고정
- [ ] sticky top, bg var(--bg-soft), border-bottom 1px var(--line)
- [ ] drop shadow 진하게 금지 (max --shadow-1)
- [ ] purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지
- [ ] 그라디언트 금지
- [ ] Cmd+K / Ctrl+K 글로벌 단축키 — useEffect + window.addEventListener
- [ ] Admin 톤은 Joyful Lite — Stamp/뱃지 사용 자제
- [ ] Store 메뉴 아이템: 토익 / 토플 / JLPT / 자격증 / 어학 (5개)
- [ ] <header> 시맨틱 요소 사용
