# plan/MobileReader.md

## Component Tree

```
MobileReader
├── <header> sticky top — Reader TopBar
│   ├── <button> back (Icon 'close', 44x44)
│   ├── <p> chapter title mono (center)
│   └── <span> page counter mono pill (right)
├── <Progressbar> value=46 size='sm'
└── <main>
    └── <article> padding 22px
        ├── <p> kicker label 'Q.42' mono uppercase muted
        ├── <h2> 'Reading Passage Title' Bricolage 800
        ├── <section> memo header block
        │   ├── <p> title 'Memo'
        │   └── 4x <dl> rows (To/From/Date/Subject)
        ├── <p> body paragraph 1 (with ReaderHighlight terra + note)
        ├── <p> body paragraph 2 (with ReaderHighlight butter)
        ├── <p> body paragraph 3
        └── <footer> sticky bottom Reader Toolbar
            └── 5x <button> (Icon 22px + label 10px mono)
```

## Tokens Used

- `--bg-soft` — page background, memo block bg
- `--ink` — primary text
- `--ink-soft` — secondary text
- `--muted` — captions, kicker, memo key labels
- `--terra` — kicker color, page pill color
- `--line` — borders (top-bar, memo, toolbar)
- `--font-display` — h2 passage title (Bricolage 800)
- `--font-body` — body text (Pretendard)
- `--font-mono` — captions, labels, page counter
- `--text-reader` — 17px body
- `--text-caption` — 12px captions
- `--text-data` — 11px mono data
- `--text-label` — 10px toolbar labels
- `--lh-reader` — 1.7 line-height
- `--lh-head` — 1.1 h2
- `--ls-head` — -0.02em
- `--ls-label` — 0.15em
- `--ls-data` — 0.08em
- `--radius-card` — 14px memo block
- `--radius-pill` — page counter pill
- `--sp-*` — spacing

## Brand Guardrails (self-check)

- [ ] Reader mobile only — no TabBar (MobileLayout handles via isReader)
- [ ] ReaderHighlight max 2-3 per screen (using exactly 2)
- [ ] Required imports used: ReaderHighlight, Progressbar, Icon
- [ ] var(--text-reader) 17px, line-height 1.7
- [ ] Note = Korean translation via note prop
- [ ] Stamp: 0 (Reader page = no stamp)
- [ ] No purple/magenta/cold-tech-blue/neon-lime tokens
- [ ] No drop shadow (heavy) — shadow-1 max if needed
- [ ] No gradient
- [ ] Toolbar: exactly 5 icons (textSize/pen/highlight/bookmark/notes)
- [ ] <main> semantic + <h2> for passage title, <h1> for chapter
- [ ] max-width 480px handled by MobileLayout
```
