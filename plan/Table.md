# plan/Table.md

## 컴포넌트 트리

```
Table<T>
  ├── <table> (border-collapse: collapse, width: 100%)
  │   ├── <thead>
  │   │   └── <tr>
  │   │       └── <th scope="col"> × N  (mono 11px uppercase muted)
  │   └── <tbody>
  │       └── <tr> × rows (height: density-mapped, hover bg-soft)
  │           └── <td> × N (body 13px, mono if column.mono)
  └── (consumers wrap in a Card or scrollable container)
```

## 에셋 표

없음 (순수 토큰/CSS 구현)

## 사용 토큰

- `--font-mono` — 헤더 + mono 셀
- `--font-body` — 일반 셀
- `--text-data` (11px) — 헤더 font-size
- `--muted` — 헤더 색상
- `--ls-data` (0.08em) — 헤더 letter-spacing
- `--line` — row dividers (수평만, 수직 금지)
- `--bg-soft` — row hover
- `--ink` — 셀 텍스트

## Brand Guardrails 자체 점검

- [ ] 수직 grid line 절대 금지 (수평 dividers만)
- [ ] alternating row(zebra) 절대 금지
- [ ] drop shadow on table 금지
- [ ] table 자체 border 없음, border-collapse: collapse
- [ ] header: mono 11px uppercase muted
- [ ] cells: body 13-14px, padding 16px vertical
- [ ] ID/timestamp/email/money: var(--font-mono)
- [ ] row hover: bg var(--bg-soft)
- [ ] Admin variant: Pill만 (Stamp 금지)
- [ ] 시맨틱: table/thead/tbody/tr/th/td 사용
- [ ] scope='col' on th
