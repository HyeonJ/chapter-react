# plan/MobileNotes.md

## 컴포넌트 트리

```
MobileNotes (main)
  ├── header
  │   ├── h1 '노트' (Pretendard 800)
  │   └── p mono caption 'TOTAL 24'
  ├── nav aria-label="노트 필터" (가로 스크롤 chip row)
  │   └── button × 5 (전체/북마크/하이라이트/메모/단어) — Pill variant='terra'|'muted'
  └── section aria-label="노트 목록"
      └── article × 6~8 (Card padding='md')
          ├── div.meta-row (Pill 노트종류 + span mono 출처)
          ├── blockquote or p (인용문/단어/메모)
          └── div.foot-row (span mono 날짜 + Icon chevron-right)
```

## 에셋 표
없음 — 토큰 + Tailwind 클래스 + Icon 컴포넌트로 해결

## 사용 토큰
- `--ink`, `--ink-soft`, `--muted`
- `--terra`, `--terra-bg`, `--butter`, `--bg-sunken`
- `--font-body`, `--font-mono`
- `--text-h1` (28px), `--text-body`, `--text-caption`, `--text-data`
- `--fw-bold` (700), `--fw-black` (800)
- `--ls-head`, `--ls-label`, `--ls-data`
- `--sp-2` through `--sp-5`
- `--radius-card`, `--radius-pill`
- `--line`, `--shadow-1`

## brand_guardrails 점검 리스트
- [ ] Mobile Full Joyful Academy 톤 — 따뜻하고 명쾌한 톤 유지
- [ ] 필수 컴포넌트 (Card, Pill, Icon) import 사용
- [ ] MobileLayout 안 — TabBar 직접 import 안 함
- [ ] Stamp 0개 — 노트 페이지에 없음
- [ ] ReaderHighlight 사용 안 함 (Reader 전용)
- [ ] 인용문 = italic blockquote 또는 caption mono (ReaderHighlight 아님)
- [ ] purple/magenta/cold tech-blue/neon lime 금지
- [ ] drop shadow 진하게 금지 (max --shadow-1)
- [ ] <main> + <h1>/<h2>/<h3> 시맨틱 구조
