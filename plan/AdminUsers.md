# Plan: AdminUsers (/admin/users)

## Component Tree

```
<section aria-labelledby="users-heading">        // page root
  <header>                                         // page header
    <h2 id="users-heading">사용자</h2>
    <p>총 12,348명</p>
  </header>
  <div role="search" aria-label="사용자 검색·필터">
    <Input variant="search" leadingIcon="search" />
    <div>  // filter Pill group
      <button>전체</button> ... (5 Pill-style filter chips via Pill)
    </div>
    <Button variant="primary" size="sm">새 사용자</Button>
  </div>
  <Card elevation="1" padding="md">
    <Table<UserRow> columns={COLUMNS} rows={ROWS} density="default" />
  </Card>
  <div>  // pagination
    <span>(mono) Page 1 / 247</span>
    <Button variant="text" size="sm">이전</Button>
    <Button variant="text" size="sm">다음</Button>
  </div>
</section>
```

## Tokens Used

- `var(--font-display)` — page h2
- `var(--font-body)` — body cells
- `var(--font-mono)` — ID, email, date, last-access, pagination info
- `var(--text-h1)` (28px) — page heading
- `var(--text-caption)` / `var(--text-data)` — sub labels, mono cells
- `var(--ink)` / `var(--ink-soft)` / `var(--muted)` — text hierarchy
- `var(--terra)` — active filter chip bg, primary CTA button only
- `var(--terra-bg)` / `var(--terra-dim)` — via Button/Pill components
- `var(--bg-soft)` / `var(--bg-sunken)` / `var(--line)` — surfaces & borders
- `var(--ls-head)` / `var(--ls-data)` — letter spacing

## Brand Guardrails Checklist

- [ ] No Stamp — Admin uses Pill only
- [ ] terra only on: active filter chip + "새 사용자" primary button
- [ ] No sidebar/TopBar import (AdminLayout handles layout)
- [ ] No purple/magenta/neon/cold-tech-blue
- [ ] No drop shadow (flat design)
- [ ] No emoji — Icon stroke only
- [ ] <section> + <h2> semantics enforced
- [ ] No hex literals — tokens only
