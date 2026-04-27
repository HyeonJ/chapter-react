# PROGRESS — chapter-react

> 진행 상황 진실의 원천. 섹션/컴포넌트 완료 시 여기에 기록.

## 프로젝트 메타
- **mode**: spec
- **template**: vite-react-ts
- **source**: Spec Bundle · /c/Users/softpuzzle/workspace/chapter/handoff
- **Figma URL**: N/A (spec mode)
- **fileKey**: N/A (spec mode)
- **타겟 surface**: Web (Admin · Store) + 모바일 RN-equivalent 라우트 (web 임베드)

## Phase 1 — 부트스트랩 ✅
- [x] Vite 스캐폴드
- [x] handoff 토큰 주입
- [x] `docs/token-audit.md` / `docs/project-context.md`

## Phase 2 — 분해 ✅
- [x] components-spec.md Part 1~5 파싱 → 17 컴포넌트
- [x] 의존성 그래프 (Layer 0~2)
- [x] brand_guardrails 추출 (project-context.md §8)
- [x] reference HTML 매핑 (§7)
- [x] 사용자 승인 (2026-04-27)

## Phase 3 — 컴포넌트 17/17 ✅

| 분류 | 컴포넌트 |
|------|---------|
| Brand (3) | BrandMark · Wordmark · Lockup |
| Primitive (6) | Icon · Card · Stamp · Pill · Button · Input |
| Domain (3) | BookCover · ReaderHighlight · Progressbar |
| Web (5) | Table · Chart · KpiCard · Sidebar · TopBar |
| (Skip) | IosFrame (PROTOTYPE) · TabBar(RN) — TabBar 는 Phase 5에서 web variant 추가 |

각 컴포넌트별 `/__preview/<Name>` 라우트 등록, G4/G5/G6/G8/G10 ALL PASS.

## Phase 4 — 컴포넌트 baseline 확정 ✅
- [x] 17/17 baseline (`baselines/<Name>/desktop.png`) 확정 — `--update-baseline` 일괄 실행

## Phase 5 — 페이지 카탈로그 18/18 ✅

### 5-A · 선행 (4개)
- [x] **TabBar(web variant)** — components-spec Part 4.3, RN 명시지만 web React로 구현
- [x] **AdminLayout** — Sidebar + TopBar(admin) + Outlet
- [x] **StoreLayout** — TopBar(store) + Outlet (max-w 1280)
- [x] **MobileLayout** — Outlet + TabBar(bottom fixed, /reader 에서 자동 숨김), max-w 480

### 5-B · Web Admin (4개) — Joyful Lite 톤
- [x] **AdminDashboard** — KpiCard 4 + Chart 2 + Table 활동로그
- [x] **AdminUsers** — 검색/필터칩/Table 15행/페이지네이션
- [x] **AdminBooks** — BookCover xs in Table + 가격 mono + DRM Pill
- [x] **AdminOrders** — 기간/결제상태 필터 + Table 15행

### 5-C · Web Store (4개) — Joyful Commerce 톤
- [x] **StoreHome** (`/store`) — Hero + 카테고리 + Featured + Bestsellers
- [x] **StoreProductDetail** (`/store/product/:id`) — Hero(BookCover lg + Stamp 1) + 스펙/소개/추천
- [x] **StoreCart** (`/store/cart`) — items + 쿠폰 + Card sticky 주문요약
- [x] **StoreCheckout** (`/store/checkout`) — form/3 fieldset + 결제수단 + Card sticky

### 5-D · Mobile (6개) — Full Joyful Academy 톤
- [x] **MobileLibrary** (`/mobile/library`) — Hero clamp + 통계 2 + 미션 Card+Stamp + 서재
- [x] **MobileReader** (`/mobile/reader`) — TopBar Reader + 본문 + ReaderHighlight 2 + 툴바 5
- [x] **MobileNotes** (`/mobile/notes`) — 필터 + 노트 카드 7 (HIGHLIGHT/BOOKMARK/MEMO/단어)
- [x] **MobileExam** (`/mobile/exam`) — 오늘 시험 + Stamp 'PASS' + 성적 + 오답 4
- [x] **MobileStore** (`/mobile/store`) — 검색 + 카테고리 + Bestsellers + 그리드
- [x] **MobileProfile** (`/mobile/profile`) — Avatar + 통계 3 + 메뉴 6 + 로그아웃

### 5-E · Admin Stub (4개) — Empty State 통합
- [x] **AdminStats / StoreSettings / Community / Monitoring** — `AdminStub.tsx` 1 컴포넌트 + 4 라우트
  - components-spec Part 6.1 Empty State 패턴 (Icon 48 muted + h3 + italic body + 구현 예정 list)

### 5-F · Home Index (1개)
- [x] **HomePlaceholder** (`/`) — 18 페이지 + 18 컴포넌트 preview 인덱스

## Phase 6 — 통합 검증 ✅

### 게이트 결과
- 컴포넌트 17개: G4/G5/G6/G8/G10 ALL PASS (Phase 3)
- 페이지 18개: G4/G5/G6/G8/G10 ALL PASS (Phase 5)
- Home: G4/G5/G6/G8/G10 PASS

### 빌드/타입
- [x] `npm run build` — vite 5.4.21, **89 modules**, dist 12 KB CSS + 388 KB JS (gzip 102 KB)
- [x] `npx tsc --noEmit` 클린

### G1 baseline (17 컴포넌트)
- [x] `baselines/<Name>/desktop.png` 확정 (threshold 2%)

### G7 Lighthouse
- [ ] (선택) `@lhci/cli` 미설치 — 모든 라우트 SKIP

## 라우트 맵

```
/                          Home (디자인 시스템 인덱스)

/admin                     [AdminLayout]
  ├ /dashboard             AdminDashboard
  ├ /users                 AdminUsers
  ├ /books                 AdminBooks
  ├ /orders                AdminOrders
  ├ /stats                 AdminStub kind='stats'
  ├ /store-settings        AdminStub kind='storeSettings'
  ├ /community             AdminStub kind='community'
  └ /monitoring            AdminStub kind='monitoring'

/store                     [StoreLayout]
  ├ /                      StoreHome (index)
  ├ /product/:id           StoreProductDetail
  ├ /cart                  StoreCart
  └ /checkout              StoreCheckout

/mobile                    [MobileLayout]
  ├ /library               MobileLibrary
  ├ /reader                MobileReader (TabBar 자동 숨김)
  ├ /notes                 MobileNotes
  ├ /exam                  MobileExam
  ├ /store                 MobileStore
  └ /profile               MobileProfile

/__preview/<Name>          18 컴포넌트 단독 카탈로그
```

## 후속 (선택)
- G7: `npm i -D @lhci/cli lighthouse` 후 라우트별 a11y/SEO 측정
- BookCover 4 publisher color (deepRed/sage/olive/slate) 토큰화 → tailwind.config.js
- 스펙 'serif italic' empty-state body — serif 토큰 추가하면 정확 매칭
- TabBar 진짜 RN 버전: 별도 RN 프로젝트로 재구현 (`react-native-safe-area-context` 사용)
