# PROGRESS — chapter-react

> 진행 상황 진실의 원천. 섹션/컴포넌트 완료 시 여기에 기록.

## 프로젝트 메타
- **mode**: spec
- **template**: vite-react-ts
- **source**: Spec Bundle · /c/Users/softpuzzle/workspace/chapter/handoff
- **Figma URL**: N/A (spec mode)
- **fileKey**: N/A (spec mode)
- **Desktop 캔버스**: 1280px (web, admin/store)
- **Mobile 캔버스**: 393px (iPhone 15 Pro 기준 — RN 컴포넌트는 web 프로젝트에서 skip)
- **타겟 surface**: Web (Admin · Store) — RN-only 컴포넌트(IosFrame/TabBar)는 본 React 프로젝트에서 제외

## Phase 1 — 부트스트랩
- [x] Vite 스캐폴드
- [x] 토큰 소스 주입 (handoff 복사)
- [x] `docs/token-audit.md` 생성
- [x] `docs/project-context.md` 검토 (spec 모드, vite-react-ts)

## Phase 2 — 분해 (Phase 2b spec 모드)

### 컴포넌트 카탈로그 분석 (2026-04-27)

`docs/components-spec.md` Part 1~5 파싱 결과:

- **Part 1 Foundation** — 색상/타이포/spacing/radius/shadow/motion 토큰. **이미 `tokens.css` + `tailwind.config.js`로 주입됨** → 별도 컴포넌트 구현 없음 (검토만)
- **Part 2 Brand** (3개 컴포넌트)
- **Part 3 Primitive** (6개 컴포넌트)
- **Part 4 Chapter-Specific** (3개 web 호환 + 2개 RN/프로토타입 전용 skip)
- **Part 5 Web Components** (5개)
- **Part 6~12** — 패턴/규칙 (forbidden patterns, a11y, motion ref, icon catalog, breakpoints) → 가드레일로 워커에 주입

**총 구현 단위: 17개 컴포넌트** (Brand 3 + Primitive 6 + Domain 3 + Web 5)

### 의존성 그래프

```
Layer 0 (독립):
  BrandMark, Wordmark, Icon, Card, Stamp, Pill,
  BookCover, ReaderHighlight, Progressbar, Table, Chart

Layer 1 (Layer 0 의존):
  Lockup    ← BrandMark + Wordmark
  Button    ← Icon (leadingIcon/trailingIcon 옵션)
  Input     ← Icon (leadingIcon)
  KpiCard   ← Card

Layer 2 (Layer 1 의존):
  Sidebar   ← Lockup + Icon
  TopBar    ← Lockup + Icon + Input
```

### 구현 순서 (Brand → Primitive → Domain → Web)

#### Phase 3-A · Brand (Part 2)
- [ ] 1. **BrandMark** — 3-bar SVG 로고 (`src/components/brand/BrandMark.tsx`)
- [ ] 2. **Wordmark** — "Chapter" 텍스트 마크 (`src/components/brand/Wordmark.tsx`)
- [ ] 3. **Lockup** — BrandMark + Wordmark (`src/components/brand/Lockup.tsx`)

#### Phase 3-B · Primitive (Part 3)
- [ ] 4. **Icon** — SVG 아이콘 래퍼 + 카탈로그 (`src/components/ui/Icon.tsx`)
- [ ] 5. **Card** — 컨테이너 (`src/components/ui/Card.tsx`)
- [ ] 6. **Stamp** — 기울인 뱃지 (`src/components/ui/Stamp.tsx`)
- [ ] 7. **Pill** / Badge — 상태 칩 (`src/components/ui/Pill.tsx`)
- [ ] 8. **Button** — 3 variant (`src/components/ui/Button.tsx`)
- [ ] 9. **Input** — 텍스트 입력 (`src/components/ui/Input.tsx`)

#### Phase 3-C · Domain (Part 4 · Chapter-Specific)
- [ ] 10. **BookCover** — 솔리드 컬러 + 제목 오버레이 (`src/components/domain/BookCover.tsx`)
- [ ] 11. **ReaderHighlight** — 인라인 하이라이트 + 마진 노트 (`src/components/domain/ReaderHighlight.tsx`)
- [ ] 12. **Progressbar** — 책 진도 바 (`src/components/domain/Progressbar.tsx`)
- ~~IosFrame~~ — PROTOTYPE ONLY, 스킵
- ~~TabBar~~ — RN 전용, web 프로젝트에서 스킵

#### Phase 3-D · Web (Part 5)
- [ ] 13. **Table** — Linear-inspired 데이터 테이블 (`src/components/web/Table.tsx`)
- [ ] 14. **Chart** — 단순 라인 차트 (`src/components/web/Chart.tsx`)
- [ ] 15. **KpiCard** — 대시보드 메트릭 (`src/components/web/KpiCard.tsx`)
- [ ] 16. **Sidebar** — Admin 좌측 nav (`src/components/web/Sidebar.tsx`)
- [ ] 17. **TopBar** — Admin/Store 상단 바 (`src/components/web/TopBar.tsx`)

## Phase 3 — 구현

> Phase 2b 승인 후 채워짐. 각 컴포넌트마다:
> - 독립 preview 라우트(`/__preview/<Component>`)에서 G1/G7 측정
> - G4(토큰)/G5(a11y)/G6(text-ratio)/G8(literal text)/G10(write-protection) PASS 필수
> - PASS 시 자동 커밋: `feat(component): <Name> 구현 (G4-G10 PASS)`

## Phase 4 — 통합 검증
- [ ] 컴포넌트 카탈로그 라우트 (`/__catalog`) 추가 (선택)
- [ ] 대표 컴포넌트 시각 검증
- [ ] PROGRESS.md 최종 상태 보고

## Brand Guardrails (워커 주입용 — Phase 3 워커 prompt 기본값)

`docs/components-spec.md` Part 7 + `~/workspace/chapter/brand-spec.md` §9에서 추출:

### 색상 금지
- ❌ Purple / Magenta 그라디언트 일체 금지 (AI slop 1위)
- ❌ Cold tech-blue (#00AAFF 계열) 금지 — Chapter는 웜 모노크롬
- ❌ Neon lime / 형광 연두 금지 (Direction C 폐기)
- ❌ 토큰 외 새 색 즉흥 생성 금지

### 사용 빈도 제한
- ⚠ `--terra` **한 화면 1개** dominant accent 원칙 (Admin은 primary CTA + active nav만)
- ⚠ `--butter` 단독 사용 금지 (`--terra`와 페어링 필수)
- ⚠ Stamp 컴포넌트 **screen 당 1개 max** (1-2개 한도, Admin은 0개)
- ⚠ ReaderHighlight 한 reader 화면당 2-3개 max

### 형태/패턴 금지
- ❌ Emoji as icon (UI 아이콘 자리에 emoji 금지, 사용자 콘텐츠는 OK)
- ❌ 좌측 컬러 border accent 카드 (Material/Tailwind slop)
- ❌ Drop shadow 진하게 (max `--shadow-2`, 거의 안 보일 정도)
- ❌ Inter-as-display (Inter는 body만)
- ❌ 가짜 stock-photo 책 커버 (BookCover는 솔리드 색만)
- ❌ 마스코트/캐릭터 일러스트 (Direction C 폐기)
- ❌ Confetti / 셀러브레이션 particles
- ❌ `<mark>` 기본 yellow 사용
- ❌ Blur 오버레이 로딩 스테이트

### Table 전용 금지
- ❌ 수직 grid line
- ❌ Zebra 행 (alternating row colors)
- ❌ Drop shadow on table

### Button 전용 금지
- ❌ Shadow on button (flat)
- ❌ Outlined variant의 border가 terra 외 색
- ❌ Emoji in button labels

### Input 전용 금지
- ❌ Terracotta border (terra는 actions/brand 전용)
- ❌ Drop shadow on input

## Reference HTML (워커 주입용)

handoff 리포 절대 경로 (워커가 Read 도구로 직접 읽음):

| 컴포넌트군 | reference_html |
|-----------|---------------|
| Brand (BrandMark/Wordmark/Lockup) | `/c/Users/softpuzzle/workspace/chapter/directions/direction-A-final.html`, `/c/Users/softpuzzle/workspace/chapter/directions/icons/logo-mark.svg` |
| Primitive (Icon) | `/c/Users/softpuzzle/workspace/chapter/directions/app-icons.html` |
| Primitive (Button/Card/Stamp/Pill/Input) | `/c/Users/softpuzzle/workspace/chapter/directions/direction-A-final.html`, `/c/Users/softpuzzle/workspace/chapter/web/web-prototype.html` |
| Domain (BookCover) | `/c/Users/softpuzzle/workspace/chapter/web/web-prototype.html`, `/c/Users/softpuzzle/workspace/chapter/mobile/mobile-prototype.html` |
| Domain (ReaderHighlight/Progressbar) | `/c/Users/softpuzzle/workspace/chapter/mobile/mobile-prototype.html`, `/c/Users/softpuzzle/workspace/chapter/directions/direction-A-final.html` |
| Web (Table/KpiCard/Chart/Sidebar/TopBar) | `/c/Users/softpuzzle/workspace/chapter/web/web-prototype.html` |
