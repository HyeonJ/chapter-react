# ROADMAP — Chapter 풀스택 학습 데모

## 완료된 작업

### 디자인 시스템 (Phase 1~5)

- [x] **publish-harness 부트스트랩** (spec 모드, handoff 번들 임포트)
- [x] **컴포넌트 18개** 구현 — Brand 3 + Primitive 6 + Domain 3 + Web 6
  - 각 컴포넌트 `/__preview/<Name>` 라우트 + G4/G5/G6/G8/G10 게이트 PASS
  - brand-spec § anti-AI-slop 가드레일 자동 검증
- [x] **G1 baseline 17개** 확정 (`baselines/<Name>/desktop.png`, threshold 2%)
- [x] **페이지 시각 시연 18개** — Admin 8 + Store 4 + Mobile 6 (더미 데이터)
- [x] **Home 인덱스** (`/`) — 카탈로그 + 18 컴포넌트 chip

### Monorepo 분리

- [x] `npm workspaces` 셋업
- [x] `apps/admin` — Vite + React (Joyful Lite, 1280px 데스크톱)
- [x] `apps/store` — Next.js 14 App Router (Joyful Commerce, SEO/SSR)
- [x] `packages/tokens` — DTCG JSON + CSS vars + JS export
- [x] `packages/ui` — 18 컴포넌트 + index.ts named export
- [x] **publish-harness 확장** — `nextjs-app-router` 템플릿 추가 (Stage 3)

### Backend (Phase A~C)

- [x] **Spring Boot 셋업** — Gradle + Wrapper + Java 21 + Spring Initializr
- [x] **DB 인프라** — PostgreSQL 16 Docker Compose + Flyway 마이그레이션
- [x] **5 테이블** — users / books / orders / order_items / refresh_tokens
- [x] **14권 시드** + admin/user 계정 시드 (BCrypt)
- [x] **JWT 인증** — login/register/refresh/logout/me, jti UUID, role 가드
  - 글로벌 CLAUDE.md "RT 갱신 시 이전 토큰 명시 삭제" 준수
- [x] **Books endpoint** — GET (페이지네이션 + subject/publisher 필터) / bestsellers / 단건
- [x] **Order 도메인** — POST 생성 / GET 내 주문 / GET 단건 (본인 또는 admin)
- [x] **Admin endpoints** — `/admin/{users,orders,books}` (ADMIN role only)
- [x] **Admin Books CRUD** — POST / PUT / DELETE
- [x] Springdoc OpenAPI 활성화 (`/swagger-ui.html`)

### API Client + Frontend 통합 (Phase D~E)

- [x] **`packages/api-client`** — TS fetch wrapper + ApiResponse<T> unwrap + auth interceptor
- [x] **TanStack Query hooks** 11개 — useLogin/useMe/useBooks/useAdminUsers/useCreateOrder/...
- [x] **localStorage tokenStore** — access/refresh/user 영구화 (SSR safe)
- [x] **Store `/` 페이지 통합** — useBooks() → 실 API 14권 표시, 카테고리 서버 필터
- [x] **Admin `/login`** — JWT 발급 + 저장
- [x] **Admin auth gate** — AdminLayout 에서 ADMIN role 검증, USER/anonymous → /login
- [x] **Admin `/admin/users`** — useAdminUsers() → 실 API
- [x] **3-tier 가동 검증** — store 5181 + admin 5173 + api 8080 + PG 5432

---

## 앞으로 할 작업

### 단기 — 풀스택 통합 확장

- [ ] **Store 결제 흐름 통합**
  - [ ] `/cart` 페이지 — 클라이언트 장바구니 상태 (zustand persist)
  - [ ] `/checkout` 폼 → POST `/api/v1/orders` (현재 backend ready)
  - [ ] 결제 완료 페이지 (스탬프 'PURCHASED' 1회 — brand-spec §11.3 허용)
- [ ] **Store `/product/[id]`** — useBook(id) 실 API
- [ ] **Admin Books CRUD UI** — backend는 있고 frontend dummy
  - [ ] 새 도서 추가 모달
  - [ ] 행 클릭 → 수정 모달 (useUpdateBook)
  - [ ] 삭제 확인 (useDeleteBook)
- [ ] **Admin Orders 실 API** — useAdminOrders 통합 (현재 dummy 15행)
- [ ] **Admin Dashboard 실 데이터** — KPI는 별도 endpoint 필요 (집계)
  - [ ] `/api/v1/admin/stats/summary` 추가 (DAU/매출/주문/구독)
  - [ ] `/api/v1/admin/stats/timeseries?days=7` (Chart 용)

### 중기 — 도메인 확장

- [ ] **회원가입 페이지** — 이미 `/api/v1/auth/register` 있음, UI만 필요
- [ ] **사용자 학습 데이터 도메인** — Library/Reader/Notes/Exam 의 백엔드
  - [ ] `reading_progress` 테이블 (책별 진도)
  - [ ] `notes` 테이블 (하이라이트/북마크/단어/메모)
  - [ ] `exam_results` 테이블
- [ ] **Mobile 라우트 결정** — 현재 admin 안 web embed.
  - 옵션 A: 그대로 web 라우트 (현재)
  - 옵션 B: `apps/mobile` Expo RN 별도 앱 (글로벌 brand-spec §11.1 명시)
- [ ] **이미지 업로드** — 책 커버 실 이미지 (Cloudflare R2 또는 S3 + presigned URL)

### 인프라 / 운영

- [ ] **테스트 인프라 정비** — Testcontainers (현재 Windows + Docker Desktop 호환 이슈로 보류)
  - 옵션 A: WSL2 Linux 환경에서 진행
  - 옵션 B: GitHub Actions CI 만 활성화 (로컬은 통합 테스트 생략)
  - 옵션 C: Spring 부트 실행 중인 dev PG 재사용 (격리 약함)
- [ ] **CI/CD** — GitHub Actions
  - [ ] Java/Gradle build + test
  - [ ] npm typecheck + build (workspaces)
  - [ ] Docker 이미지 빌드 (api → ghcr.io)
- [ ] **Spring Boot 통합 테스트** — Phase B 인증 흐름 테스트 (login → JWT → admin endpoint)
- [ ] **Frontend 통합 테스트** — Playwright (login → admin/users 실제 데이터 확인)

### 품질 / 보안

- [ ] **글로벌 예외 핸들러** — Spring `@RestControllerAdvice` 로 ApiResponse 형식 통일
- [ ] **요청 검증 에러 메시지** — Validation 실패 시 한국어 메시지
- [ ] **Rate limiting** — `/api/v1/auth/login` brute force 방지 (Bucket4j 등)
- [ ] **CSRF 재검토** — JWT stateless 환경에서 disable이 표준이지만 명시
- [ ] **HttpOnly cookie 토큰 저장** — 현재 localStorage (XSS 위험), production 시 cookie + SameSite
- [ ] **Refresh token 만료 cleanup** — 주기적 expired RT 삭제 (Spring `@Scheduled`)
- [ ] **Lighthouse a11y/SEO 100점** — store 페이지 (현재 미설치, npm i -D @lhci/cli)

### 디자인 / UX

- [ ] **글로벌 CLAUDE.md "serif italic"** — Empty State body 의 serif 토큰 추가
- [ ] **BookCover publisher color 토큰화** — deepRed/sage/olive/slate 4종
  (현재 OKLCH literal 직접 사용, tailwind.config.js 등록 검토)
- [ ] **다크모드 v2** — brand-spec §4.2 예비 토큰 활성화
- [ ] **로딩 스켈레톤** — 현재 "로딩 중…" 텍스트, Skeleton 컴포넌트 필요

### Backend 도메인 보강

- [ ] **Order 상태 전이** — PENDING → COMPLETED (결제 webhook), → CANCELLED (취소)
- [ ] **결제 게이트웨이 연동** — Toss / 카카오페이 (Phase 4 후보)
- [ ] **Email 발송** — 주문 확인, 비밀번호 재설정 (Spring Mail + SMTP)
- [ ] **검색** — Books 의 제목/저자/출판사 fulltext (PG `to_tsvector` 또는 별도 Elasticsearch)
- [ ] **이벤트 로깅** — 사용자 행동 추적 테이블 (학습 시간 / 페이지 이동)

---

## 결정된 비-목표 (YAGNI)

- ❌ **mobile RN 앱 구현** — 학습 목적상 web 라우트로 충분. 실제 RN 은 별도 프로젝트 분리 시 진행
- ❌ **production 운영** — 학습 데모. 도메인/CDN/모니터링 셋업 안 함
- ❌ **GraphQL** — REST 로 학습 충분
- ❌ **OAuth 소셜 로그인** — JWT 자체 인증으로 충분

---

## 측정값 (현재)

| 항목 | 값 |
|------|-----|
| 컴포넌트 수 | 18 (Brand 3 / Primitive 6 / Domain 3 / Web 6) |
| 페이지 (시각 시연) | 18 (Admin 8 / Store 4 / Mobile 6) |
| 백엔드 endpoint | 14 (auth 5 + books 3 + orders 3 + admin 4) |
| 백엔드 테이블 | 5 (users/books/orders/order_items/refresh_tokens) |
| 시드 데이터 | 14권 + 2명 (admin/user) |
| Bundle (admin gzip) | 107 KB |
| Bundle (store route 평균 gzip) | ~100 KB |
| Spring Boot 부팅 시간 | ~3.5초 |

---

## 글로벌 규칙 준수 상태

본인 글로벌 CLAUDE.md 기준:

- ✅ Java 컨벤션 (네이밍/포맷/메서드 길이/예외/로그)
- ✅ MyBatis 사용 (JPA 대신)
- ✅ Flyway 마이그레이션
- ✅ Gradle Wrapper 포함 (clone 즉시 빌드)
- ✅ JWT secret 환경변수 (하드코딩 금지)
- ✅ Refresh Token 갱신 시 이전 토큰 명시 삭제
- ✅ API 응답 형식 `{ success, data, message }`
- ✅ Slf4j 로그 규칙 (Controller/Service 진입 로그)
- ⚠️ **Testcontainers** — Windows + Docker Desktop docker-java 환경 이슈로 보류
- ⚠️ **빌드 + 테스트 통과 확인** — 백엔드 테스트 코드 작성됐으나 실행 환경 보류 (Phase D6)
