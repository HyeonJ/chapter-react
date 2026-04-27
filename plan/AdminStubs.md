# plan/AdminStubs.md

## 컴포넌트 트리

```
<AdminStub kind="stats|storeSettings|community|monitoring">
  <section aria-labelledby="stub-heading-{kind}">
    <h2 id="stub-heading-{kind}">  — {title}
    <Card elevation="1" padding="lg">
      <div (empty-state inner)>
        <Icon name={iconName} size={48} color="var(--muted)" />   OR  <span —/>
        <h3>구현 예정</h3>
        <p (italic muted)>이 화면은 다음 마일스톤에서 구현됩니다</p>
        <ul (bulleted list)>
          {upcoming.map(item => <li>{item}</li>)}
        </ul>
      </div>
    </Card>
  </section>
```

## 사용할 토큰

- `var(--muted)` — icon color, muted italic text
- `var(--ink)` — h2/h3 제목
- `var(--ink-soft)` — li 항목
- `var(--font-display)` — h2 제목
- `var(--font-body)` — h3, p, li
- `var(--text-h1)` (28px) — h2 page heading
- `var(--text-h2)` (20px) — h3 empty state heading
- `var(--text-body)` (15px) — p italic body
- `var(--text-caption)` (12px) — li 텍스트 (14px → var(--text-caption) or raw 14)
- `var(--ls-head)` (-0.02em) — h2/h3
- `var(--fw-bold)` (700) — h2/h3
- `var(--sp-5)` (20px) — gap
- `var(--sp-8)` (32px) — card gap + padding

## 에셋

없음 — 아이콘은 Icon 컴포넌트 사용

## Brand guardrails 체크리스트

- [ ] Admin Joyful Lite (Stamp 금지)
- [ ] Empty State 스펙 준수: typographic dash 또는 Icon + serif italic muted + bulleted list
- [ ] 캐릭터/마스코트 금지
- [ ] 가짜 construction 일러 금지
- [ ] Card/Icon 필수 import 사용
- [ ] AdminLayout 안 — main content만
- [ ] purple/magenta/cold tech-blue/neon lime 토큰 외 색 금지
- [ ] drop shadow 금지 (Card elevation="1"은 허용 — shadow-1 barely visible)
- [ ] <section> + <h2> 시맨틱 구조
