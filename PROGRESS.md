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
- [x] components-spec.md Part 1~5 파싱
- [x] 분류: Brand 3 / Primitive 6 / Domain 3 / Web 5 = **17개**
- [x] 의존성 그래프 (Layer 0~2)
- [x] IosFrame / TabBar skip 결정
- [x] brand_guardrails 추출 (project-context.md §8)
- [x] reference HTML 매핑 (project-context.md §7)
- [x] 사용자 승인 (2026-04-27)

## Phase 3 — 구현 (17/17 PASS)

### Phase 3-A · Brand (Part 2)
- [x] 1. **BrandMark** — `src/components/brand/BrandMark.tsx`
- [x] 2. **Wordmark** — `src/components/brand/Wordmark.tsx`
- [x] 3. **Lockup** — `src/components/brand/Lockup.tsx`

### Phase 3-B · Primitive (Part 3)
- [x] 4. **Icon** (25 카탈로그) — `src/components/ui/Icon.tsx`
- [x] 5. **Card** — `src/components/ui/Card.tsx`
- [x] 6. **Stamp** — `src/components/ui/Stamp.tsx`
- [x] 7. **Pill** / Badge — `src/components/ui/Pill.tsx`
- [x] 8. **Button** — `src/components/ui/Button.tsx`
- [x] 9. **Input** — `src/components/ui/Input.tsx`

### Phase 3-C · Domain (Part 4)
- [x] 10. **BookCover** — `src/components/domain/BookCover.tsx`
- [x] 11. **ReaderHighlight** — `src/components/domain/ReaderHighlight.tsx`
- [x] 12. **Progressbar** — `src/components/domain/Progressbar.tsx`
- [skip] IosFrame — PROTOTYPE ONLY (spec 명시)
- [skip] TabBar — RN 전용 (vite-react-ts 프로젝트에서 제외)

### Phase 3-D · Web (Part 5)
- [x] 13. **Table** — `src/components/web/Table.tsx`
- [x] 14. **Chart** — `src/components/web/Chart.tsx`
- [x] 15. **KpiCard** — `src/components/web/KpiCard.tsx`
- [x] 16. **Sidebar** — `src/components/web/Sidebar.tsx`
- [x] 17. **TopBar** — `src/components/web/TopBar.tsx`

## Phase 4 — 통합 검증

### 게이트 결과 (17/17)

| 컴포넌트 | G1 | G4 | G5 | G6 | G7 | G8 | G10 |
|---------|----|----|----|----|----|----|----|
| BrandMark | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Wordmark | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Lockup | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Icon | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Card | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Stamp | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Pill | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Button | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Input | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| BookCover | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| ReaderHighlight | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Progressbar | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Table | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Chart | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| KpiCard | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| Sidebar | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |
| TopBar | NO_BASELINE | ✅ | ✅ | ✅ | SKIP | ✅ | ✅ |

- **G1 NO_BASELINE**: spec 모드 baseline PNG 미준비 — 차단 아님 (워크플로 명시)
- **G7 SKIP**: `@lhci/cli` 미설치 — 차단 아님

### 빌드/타입 검증
- [x] `npm run build` 성공 (vite 5.4.21, 69 modules, dist 11.27 kB CSS + 266.85 kB JS)
- [x] `npx tsc --noEmit` 클린 (InputPreview.tsx unused 변수 1건 정리 후)

### Preview 라우트 17개 등록
- `/__preview/BrandMark`, `/Wordmark`, `/Lockup`
- `/__preview/Icon`, `/Card`, `/Stamp`, `/Pill`, `/Button`, `/Input`
- `/__preview/BookCover`, `/ReaderHighlight`, `/Progressbar`
- `/__preview/Table`, `/Chart`, `/KpiCard`, `/Sidebar`, `/TopBar`

### 후속 메모
- **G1 baseline 확정 권장**: 시각 검증 후 `--update-baseline` 으로 baseline 확정 → CI 회귀 차단
- **G7 환경 보강**: `npm i -D @lhci/cli lighthouse` + dev 서버 가동 후 a11y/SEO 점수 측정
- **추가 토큰화 검토** (BookCover): deepRed/sage/olive/slate 4종은 OKLCH literal 직접 사용 중. tailwind.config.js 또는 tokens.css 에 publisher color 토큰 추가하면 G4 추적 일원화 가능
- **TabBar**(RN) 후속: 모바일 RN 프로젝트 분리 시 Part 4.3 spec 으로 재구현
