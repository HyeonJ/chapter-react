# plan/MobileExam.md

## 컴포넌트 트리

```
MobileExam (route /mobile/exam, /c/Users/softpuzzle/workspace/chapter-react/src/routes/mobile/MobileExam.tsx)
  <main>
    <h1> 시험
    <section aria-label="오늘의 시험">
      <h2> 오늘의 시험 (mono label TODAY + heading)
      <article> 시험 카드 1 (Card padding='lg')
        Pill variant='terra'  D-DAY / EXAM TODAY
        <h3> 토익 LC 모의고사 Set 7
        mono caption 제한 시간 45분 · 100문항
        Button variant='primary' size='lg' fullWidth
      <article> 시험 카드 2 (Card padding='lg', locked)
        Pill variant='muted'  잠김
        <h3> Part 7 독해
        mono caption 5문항 · 12분
    <section aria-label="최근 성적" (relative)
      <h2> 최근 성적
      Stamp '이번 주 PASS' (variant='terracotta', rotation=4) - absolute top-right
      <ul> 성적 히스토리 rows x 5
        날짜 mono + 시험명 + 점수 mono Bricolage800 terra + Pill PASS/FAIL
    <section aria-label="오답 노트">
      <h2> 오답 노트
      mono caption WRONG ANSWERS · 12
      <ul>
        <li> x 4 (Card padding='md')
          mono caption 문제번호 + 시험명
          <p italic> 문제 발췌
          정답 vs 내 답 row
```

## 에셋 표

없음 (spec 모드 — 토큰 + Tailwind + 기존 컴포넌트)

## 사용 토큰

- 색: `--terra`, `--terra-bg`, `--bg`, `--bg-soft`, `--bg-sunken`, `--ink`, `--ink-soft`, `--muted`, `--line`
- 타이포: `--font-display`, `--font-body`, `--font-mono`, `--text-h1`, `--text-h2`, `--text-body`, `--text-caption`, `--text-data`, `--text-label`
- 간격: `--sp-1`~`--sp-6`, `--sp-8`
- 쉐도우: `--shadow-1` (only)
- 반경: `--radius-card`, `--radius-chip`, `--radius-pill`

## Brand Guardrails 자체 점검

- [x] Mobile Full Joyful Academy 톤 — 따뜻한 terra + rose smoke 팔레트
- [x] Stamp 1개 max — '이번 주 PASS' 1개만 (최근 성적 섹션 상단)
- [x] required_imports Card/Button/Pill/Stamp/Icon import 사용
- [x] MobileLayout 안 — TabBar 직접 import 없음
- [x] purple/magenta/cold tech-blue/neon lime 금지 — 토큰 전용
- [x] drop shadow 진하게 금지 — shadow-1만
- [x] <main> + <h1>/<h2>/<h3> 시맨틱 구조
