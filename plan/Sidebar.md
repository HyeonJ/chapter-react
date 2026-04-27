# Plan: Sidebar (spec §5.1)

## 컴포넌트 트리

```
<aside> (width 240px, height 100vh, bg-soft, border-right: 1px solid --line)
  ├── header (padding 20px)
  │   └── <Lockup size="sm" pill="ADMIN" />
  │       border-bottom 1px --line, margin-bottom 8px
  ├── <nav> (flex: 1, overflow-y: auto)
  │   └── <ul> (list-style: none, padding 8px, gap 2px)
  │       └── <li> × 8
  │           └── <button> (onClick → onChange(key))
  │               ├── indicator bar 3px (absolute left, terra if active)
  │               ├── <Icon name size={18} color active:terra / muted >
  │               ├── <span> label (14px, 500, active:terra / ink)
  │               └── <span> shortcut (font-mono, 11px, muted)
  └── footer (user area, padding 16px, border-top 1px --line)
      ├── avatar circle (32px, terra bg, initials)
      ├── user info (name 12px ink, email 10px mono muted)
      └── chevron-right icon (muted, 14px)
```

## 에셋 표

없음 — 토큰 + inline SVG (Icon 컴포넌트 사용)

## 사용할 토큰

- `var(--bg-soft)` — sidebar 배경
- `var(--bg-sunken)` — hover bg, shortcut badge bg
- `var(--bg)` — 전체 앱 bg
- `var(--line)` — 경계선
- `var(--terra)` — active indicator, active icon/text, avatar bg
- `var(--muted)` — inactive icon/text, shortcut text
- `var(--ink)` — inactive label text
- `var(--font-mono)` — shortcut 텍스트
- `var(--font-display)` — lockup 워드마크
- `var(--ease-smooth)`, `var(--dur-fast)` — hover transition

## Brand Guardrails (자체 점검 리스트)

- [ ] Lockup, Icon 컴포넌트 import 사용 (인라인 재구현 금지)
- [ ] Admin 화면 → Stamp 사용 금지 (Joyful Lite 톤)
- [ ] terra 사용 범위 축소 (active state 좌측 indicator + active text/icon만)
- [ ] active state: 3px 좌측 terra indicator bar + terra icon/text
- [ ] hover bg: var(--bg-soft) (pressed 아닌 단순 hover)
- [ ] purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지
- [ ] drop shadow 진하게 금지
- [ ] 그라디언트 금지
- [ ] width 240px 고정
- [ ] 각 nav item: icon 18px + label + 우측 키보드 단축키 (mono)
- [ ] 키보드 단축키 표기 'G D' 같은 형식, var(--font-mono) 11px var(--muted)
- [ ] <aside> 또는 <nav> 시맨틱 요소
- [ ] active item에 aria-current='page'
