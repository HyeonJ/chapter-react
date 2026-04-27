# MobileProfile — Plan

## Component Tree

```
MobileProfile (main)
  ├── header section (center-stack): avatar circle + h1 + email
  ├── section[aria-label="통계"] — grid cols-3
  │     ├── Card (×3) — number + label
  ├── nav[aria-label="설정 메뉴"] — Card wrapper
  │     └── ul > li × 6 (button: Icon + label + chevron-right Icon)
  └── Button variant="outlined" size="md" fullWidth — 로그아웃
```

## Tokens Used

| token | usage |
|---|---|
| `--terra` | avatar bg, outlined button border |
| `--bg` | avatar text color |
| `--ink` | body text |
| `--ink-soft` | email |
| `--muted` | stat labels, menu chevrons |
| `--bg-soft` | card surface |
| `--line` | menu row borders |
| `--font-body` | main text (Korean) |
| `--font-mono` | email, stat labels, stat numbers |
| `--font-display` | avatar initial, h1 |
| `--text-h1` | 28px name heading |
| `--text-body` | menu labels |
| `--text-caption` | email |
| `--text-label` | stat labels uppercase |
| `--radius-card` | card border radius |
| `--shadow-1` | card shadow |

## Brand Guardrails Checklist

- [ ] Joyful Academy 톤 유지
- [ ] Card/Button/Icon 필수 import 사용 (required_imports)
- [ ] MobileLayout 안 — TabBar 직접 import 안 함
- [ ] Stamp 0개 (Profile 화면)
- [ ] purple/magenta/cold tech-blue/neon lime 금지
- [ ] drop shadow 진하게 금지 (--shadow-1 max)
- [ ] `<main>` + `<h1>` 사용
