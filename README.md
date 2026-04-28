# Chapter

학습자를 위한 디지털 서점·스마트 리더 프로젝트의 **풀스택 학습 데모**.
Spring Boot · React · Next.js · PostgreSQL 한 monorepo 안에 통합.

> **목적**: 디자인 시스템 → 페이지 시연 → 백엔드 → API client → 프론트 통합까지
> 한 사이클 풀스택을 직접 만들면서 패턴 검증. 실 서비스 출시는 아님.

---

## 스택

| 레이어 | 기술 |
|--------|------|
| **Backend** | Spring Boot 3.5 · Java 21 · Gradle · MyBatis · Flyway · JWT (jjwt) · Springdoc OpenAPI |
| **DB** | PostgreSQL 16 (Docker Compose) |
| **Frontend (Admin)** | Vite + React 18 + react-router-dom · TypeScript |
| **Frontend (Store)** | Next.js 14 (App Router) · TypeScript · SSR/SSG |
| **Design System** | `@chapter/tokens` (DTCG JSON + CSS vars + JS) · `@chapter/ui` (18 컴포넌트) |
| **API Client** | `@chapter/api-client` (fetch wrapper + TanStack Query hooks) |
| **Monorepo** | npm workspaces |

## 디렉토리

```
chapter-react/
├── apps/
│   ├── admin/       Vite + React Router (Joyful Lite — 운영자용 SPA)
│   ├── store/       Next.js App Router (Joyful Commerce — SEO/SSR)
│   └── api/         Spring Boot (REST API + JWT + MyBatis)
└── packages/
    ├── tokens/      디자인 토큰 (CSS / JS / DTCG JSON)
    ├── ui/          공유 컴포넌트 18개 (brand/primitive/domain/web)
    └── api-client/  TS fetch wrapper + 11 React Query hooks
```

## 실행 방법

### 사전 요구

- Node.js 20+, npm 11+
- Java 21
- Docker Desktop (PostgreSQL 컨테이너용)

### 1. 의존성 설치

```bash
npm install
```

### 2. PostgreSQL 컨테이너 기동

```bash
cd apps/api
docker compose up -d   # postgres:16-alpine on :5432
```

### 3. Spring Boot 백엔드 실행

```bash
cd apps/api
./gradlew bootRun      # http://127.0.0.1:8080
```

Flyway가 첫 실행 시 5 테이블 + 14권 시드 + admin/user 계정을 자동 생성합니다.

- Swagger UI: http://127.0.0.1:8080/swagger-ui.html
- 헬스체크: http://127.0.0.1:8080/api/v1/health

### 4. Frontend dev 서버

```bash
# 루트에서
npm run dev --workspace=@chapter/admin   # http://127.0.0.1:5173
npm run dev --workspace=@chapter/store   # http://127.0.0.1:5181
```

### 로그인 자격 (dev fixture)

| 역할 | 이메일 | 비밀번호 |
|------|-------|---------|
| ADMIN | `admin@chapter.kr` | `admin1234` |
| USER | `user@chapter.kr` | `user1234` |

### 환경 변수

`apps/api/.env.example` 참조. `.env` 로 복사 후 사용:

```bash
CHAPTER_JWT_SECRET=<32+ chars secret>
DB_URL=jdbc:postgresql://localhost:5432/chapterdb
DB_USERNAME=chapter
DB_PASSWORD=dev-password
```

Frontend 는 `VITE_API_BASE_URL` (admin) / `NEXT_PUBLIC_API_BASE_URL` (store) 로
백엔드 base URL 변경 가능. default `http://127.0.0.1:8080`.

## 풀스택 통신 흐름

```
Browser
  ├ store (Next.js, 5181)  ─┐
  │   useBooks() → fetch    │ Authorization: Bearer <JWT>
  └ admin (Vite, 5173)     ─┤ JSON / ApiResponse<T> envelope
      useLogin() / useAdminUsers()
                             ↓
Spring Boot (8080)
  ├ JwtAuthenticationFilter (Bearer → SecurityContext)
  ├ /api/v1/auth/{login,refresh,logout,me}
  ├ /api/v1/books{,/{id},/bestsellers}
  ├ /api/v1/orders (인증 필요)
  └ /api/v1/admin/{users,orders,books} (ADMIN role)
                             ↓
PostgreSQL 16 (5432)
  Flyway: V1__init.sql (5 tables) + V2__seed_books.sql (14 rows)
```

## 디자인 시스템

`docs/components-spec.md` (Chapter handoff) 의 18 컴포넌트 — Brand 3 / Primitive 6 /
Domain 3 / Web 6 — 을 spec 모드로 변환. 각 컴포넌트는 `/__preview/<Name>` 라우트에서
단독 시연 가능. brand-spec § anti-AI-slop 가드레일 (purple/magenta 금지, terra 1/screen,
Stamp 1-2/screen 등) 자동 게이트로 검증.

## 진행 상황 / 로드맵

[ROADMAP.md](./ROADMAP.md) 참조.

## 라이선스

학습/포트폴리오 목적. 별도 라이선스 미적용.
