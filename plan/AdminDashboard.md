# AdminDashboard — plan

## 컴포넌트 트리

```
AdminDashboard (route /admin/dashboard)
  <section aria-labelledby="dash-heading">
    PageHeader (h2 + date subtitle)
    <section aria-labelledby="kpi-heading">
      h3 KPI
      grid 4col → KpiCard x4
    <section aria-labelledby="chart-heading">
      h3 차트
      grid 2col → Card>Chart (읽기/다운) | Card>Chart (매출)
    <section aria-labelledby="log-heading">
      h3 활동 로그
      Card > Table (timestamp/user/action/detail/status)
```

## 에셋

없음 (전부 토큰 + SVG icon)

## 사용할 토큰

- `--font-display` / `--font-mono` / `--font-body`
- `--text-h1` (28px), `--text-caption` (12px), `--text-data` (11px)
- `--bg`, `--bg-soft`, `--bg-sunken`
- `--ink`, `--ink-soft`, `--muted`
- `--terra`, `--terra-bg`, `--butter`, `--line`
- `--shadow-1`
- `--radius-card`, `--radius-pill`
- `--sp-2` (8px), spacing scale 4/8/12/16/20/24/32

## Brand Guardrails 점검 리스트

- [ ] Admin 화면 → Joyful Lite: Stamp 사용 금지, Pill만
- [ ] terra 사용 범위: primary CTA + 활성 상태만 (trend arrow 허용)
- [ ] 필수 컴포넌트 import 사용 (KpiCard/Chart/Table/Icon/Pill 직접 재구현 금지)
- [ ] page wrapper padding 24-32px
- [ ] `<section>` 시맨틱 + h2 page heading
- [ ] Sidebar/TopBar 페이지에 직접 import 안 함
- [ ] purple/magenta/cold tech-blue/neon lime 금지
- [ ] drop shadow 진하게 금지
- [ ] 그라디언트 금지
- [ ] 테이블 emoji icon 금지 (Icon 컴포넌트 stroke 아이콘)
