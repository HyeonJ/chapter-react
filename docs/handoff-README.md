# Chapter · Engineer Handoff

> **Confirmed Stack (2026-04-24)**: **Spring Boot · React · Tailwind CSS**
>
> This folder contains everything needed to start implementation. No runnable project here — the engineer scaffolds from their preferred template, then imports tokens and builds components per spec.

## 📖 Read in this order

1. **[`../brand-spec.md`](../brand-spec.md)** — brand bible (colors, typography, motion, guardrails). Start here.
2. **[`components-spec.md`](./components-spec.md)** — component API documentation. What to build.
3. **[`tailwind.config.js`](./tailwind.config.js)** — **primary token source for React frontend**. Drop in as-is.
4. **[`tokens.css`](./tokens.css)** — CSS custom properties for any non-Tailwind surfaces or global CSS.
5. **[`design-tokens.json`](./design-tokens.json)** — DTCG format. Use if you need iOS/Android token generation via Style Dictionary.
6. **[`tokens.js`](./tokens.js)** — ES module exports. Useful for inline styles (e.g., SVG fills driven by JS).

## 🛠 Confirmed Stack

| Surface | Tech | Notes |
|---|---|---|
| **Backend** | **Spring Boot** (Java) | REST API. Follows user global CLAUDE.md conventions — `@RestController` / `@Service` / `@Repository`, Flyway for migrations, Testcontainers over H2, MyBatis with entity types (no `Map<String, Object>`) |
| **Web Admin** | **React + Tailwind** | Desktop-fixed per brand-spec §11.2. Suggest **Vite** for speed — no SSR need. `tailwind.config.js` drops in directly. |
| **Web Bookstore** | **React + Tailwind** | Responsive. Same React app as admin is fine (`/admin` vs `/store` routes) OR separate Vite projects sharing a `packages/tokens` workspace. SEO needed → consider **Next.js** App Router. |
| **Mobile learner app** | **React Native (Expo) + NativeWind v4** | Team reuses React skills. Same `tokens.js` imports. Shared `tailwind.config.js` via monorepo or symlink. `react-native-svg` for BrandMark + icons. |
| **Style layer** | **Tailwind v3 or v4** | v4 preferred if starting fresh (supports `@theme` and native oklch). Config file targets v3; for v4 the same tokens go into an `@theme` block in your CSS. NativeWind v4 is Tailwind v3-aligned. |

## 🎨 Reference implementations

Three HTML files — use as VISUAL reference only. They use React 18 CDN + Babel standalone for prototype. Your production React project will use Vite/Next + proper build.

- **[`../directions/direction-A-final.html`](../directions/direction-A-final.html)** — Home + Reader visual baseline
- **[`../mobile/mobile-prototype.html`](../mobile/mobile-prototype.html)** — 5-tab mobile flow
- **[`../web/web-prototype.html`](../web/web-prototype.html)** — admin + store web prototype

## 🖼 Brand assets

- **[`../directions/icons/`](../directions/icons/)** — logo SVG masters + 17 PNG exports
- **[`../animation/`](../animation/)** — logo intro MP4 + GIF for splash screens

## 📐 Architecture suggestions

### Backend (Spring Boot)

```
chapter-api/
├── build.gradle (Gradle Wrapper committed)
├── src/main/java/com/chapter/
│   ├── ChapterApplication.java
│   ├── common/                # ApiResponse, ErrorHandler, JwtFilter
│   ├── auth/                  # signup/login, Refresh Token (delete-before-insert)
│   ├── user/                  # User, UserService, UserController
│   ├── book/                  # e-Book + KMS integration
│   ├── reader/                # bookmarks, highlights, notes
│   ├── exam/                  # questions, sessions, scoring
│   ├── order/                 # subscription, coupon, PG integration
│   ├── store/                 # catalog, cart, checkout
│   └── admin/                 # admin APIs (role-gated)
└── src/main/resources/
    ├── application.yml        # env-driven secrets (no hardcoded defaults)
    ├── db/migration/          # Flyway V1__ ...V2__ ...
    └── mapper/                # MyBatis XML (if chosen over JPA)
```

Global CLAUDE.md rules apply:
- RuntimeException-based custom exceptions, log.error with stack trace
- `@Transactional(readOnly = true)` for reads
- DTO-wrap when >3 params
- MyBatis entity types (no `Map<String, Object>`)
- Flyway (not `schema.sql`), Testcontainers (not H2)

### Mobile (React Native + Expo + NativeWind)

```
chapter-mobile/
├── package.json
├── app.json / app.config.ts    # Expo config — name, slug, iOS/Android bundle IDs
├── tailwind.config.js          # ← from handoff (reuse web's via workspace or symlink)
├── metro.config.js             # NativeWind transformer
├── babel.config.js             # nativewind/babel plugin
├── global.css                  # @tailwind base; @tailwind components; @tailwind utilities;
├── assets/
│   ├── fonts/
│   │   ├── BricolageGrotesque-*.ttf
│   │   ├── Pretendard-*.ttf
│   │   └── JetBrainsMono-*.ttf
│   ├── icon.png                # ← from directions/icons/png/icon-ios-1024.png
│   ├── splash.png              # Chapter logo on rose smoke bg
│   └── adaptive-icon.png       # ← from directions/icons/png/icon-android-maskable-512.png
├── src/
│   ├── App.tsx                 # navigation root
│   ├── navigation/             # React Navigation — BottomTabNavigator (서재/서점/노트/시험/프로필)
│   ├── screens/
│   │   ├── LibraryScreen.tsx
│   │   ├── ReaderScreen.tsx
│   │   ├── NotesScreen.tsx
│   │   ├── ExamScreen.tsx
│   │   ├── StoreScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── components/
│   │   ├── foundation/         # Button, Card, Pill, Stamp, Icon — RN versions
│   │   ├── brand/              # BrandMark via react-native-svg
│   │   └── app/                # BookCover, ReaderHighlight, TabBar, Progressbar
│   ├── lib/
│   │   ├── tokens.ts           # ← from handoff/tokens.js
│   │   └── api.ts              # axios → Spring Boot
│   ├── hooks/                  # useAuth, useBook, etc.
│   └── services/               # DRM/KMS SDK wrapper, PG SDK wrapper
└── ios/ · android/             # native shells (Expo prebuild)
```

**RN-specific notes**:
- **Fonts**: bundle `.ttf` via `expo-font` + `useFonts()` at app root. Load Bricolage Grotesque, Pretendard (for Korean — critical), JetBrains Mono.
- **SVG**: `react-native-svg` for `<BrandMark>`. Inline the canonical 3-bar `<Rect>` with opacity 0.42/0.70/1.
- **NativeWind classes** work in `className` on most core RN components. Use `oklch()` via arbitrary values — NativeWind v4 supports `bg-[oklch(0.58_0.18_30)]` (underscores for spaces).
- **iOS-specific**: status bar padding via `react-native-safe-area-context`. Don't hand-write the Dynamic Island — it's provided by the OS.
- **Screen capture prevention**: brief §8 says Android-possible / iOS-not. Use `expo-screen-capture` for Android block.
- **Animations**: use `react-native-reanimated` for stamp pop / progress fill. Map easing curves from `tokens.ts` motion tokens.
- **Monorepo option**: `pnpm workspaces` with `packages/tokens` (shared), `apps/web`, `apps/mobile`. Optional — simpler to start with 2 separate repos + symlink `tailwind.config.js`.

### Web Frontend (React + Tailwind + Vite)

```
chapter-web/
├── package.json
├── tailwind.config.js        # ← from this handoff
├── src/
│   ├── main.tsx
│   ├── App.tsx               # router (admin / store)
│   ├── styles/
│   │   ├── index.css         # @tailwind base/components/utilities + @import tokens.css optional
│   │   └── tokens.css        # ← from this handoff (for non-Tailwind global)
│   ├── lib/
│   │   ├── tokens.ts         # ← from this handoff (typed)
│   │   └── api.ts            # axios client
│   ├── components/
│   │   ├── foundation/       # Button, Card, Pill, Input, Icon
│   │   ├── brand/            # BrandMark, Wordmark, Lockup
│   │   ├── mobile-ish/       # ReaderHighlight, BookCover, Progressbar
│   │   └── admin/            # Sidebar, TopBar, Table, KpiCard
│   ├── routes/
│   │   ├── admin/            # dashboard, users, books, orders, ...
│   │   └── store/            # home, detail, cart, checkout
│   └── hooks/                # useAuth, useShortcuts (G+D etc.)
└── index.html
```

## 🚫 Non-negotiable (per brand-spec §9 / §10 / §11)

1. Every color from a token. No ad-hoc hex.
2. Korean display = Pretendard 800/900. Never Bricolage for Korean.
3. Hero typography safe-max 82px on iPhone 15 Pro.
4. Admin = Joyful Lite (no stamps, terracotta only on primary CTAs + active nav).
5. Store = Joyful Commerce (one signature stamp allowed on product detail).
6. Logo bars never modified (3-bar progress stack, opacity 42/70/100).
7. No emoji icons. No purple gradients. No mascot.

## ✅ First-week checklist (suggested)

### Backend (Spring Boot)

- [ ] Initialize via Spring Initializr (Gradle, Java 21, Spring Web + Security + Validation)
- [ ] Commit Gradle Wrapper (gradlew, gradlew.bat, gradle-wrapper.jar) + `.gitattributes` (LF/CRLF)
- [ ] Set up Flyway + Postgres Testcontainers
- [ ] Scaffold 3 domains: user, book, order
- [ ] Wire JwtFilter + env-based JWT secret (fail-fast if missing)
- [ ] ApiResponse wrapper: `{ success, data }` / `{ success, message }` per global CLAUDE.md
- [ ] `GET /health` green + CI green

### Web (React + Tailwind + Vite)

- [ ] `npm create vite@latest chapter-web -- --template react-ts`
- [ ] Install Tailwind v3 (or v4), copy `tailwind.config.js` from this handoff
- [ ] Import `tokens.css` in `src/styles/index.css`
- [ ] Install fonts: Bricolage Grotesque (Google Fonts), Pretendard (cdnjs), JetBrains Mono
- [ ] Build Foundation components: `<Button>`, `<Card>`, `<Pill>`, `<Input>`, `<Icon>` (components-spec §3)
- [ ] Build `<BrandMark>` from canonical SVG (components-spec §2.1)
- [ ] Render a "hello" page with `<Lockup />` + `<Button variant="primary">` — verify it looks identical to `direction-A-final.html`
- [ ] Mock API client pointing to Spring Boot dev server

### Mobile (React Native + Expo + NativeWind)

- [ ] `npx create-expo-app chapter-mobile -t expo-template-blank-typescript`
- [ ] Install NativeWind v4: `npm install nativewind@latest` + `tailwindcss@3 react-native-reanimated react-native-svg`
- [ ] Wire `tailwind.config.js` (reuse web's — symlink or copy) + `babel.config.js` (`nativewind/babel`) + `metro.config.js` (`withNativeWind`)
- [ ] Import fonts via `expo-font` — bundle `.ttf`s, call `useFonts()` at App root, block render until loaded
- [ ] Install `@react-navigation/native` + `@react-navigation/bottom-tabs` + native dependencies
- [ ] Build `<BrandMark>` with `react-native-svg` `<Rect>` × 3
- [ ] Build `<TabBar>` via `BottomTabNavigator` with 5 tabs (서재/서점/노트/시험/프로필)
- [ ] Build `<IosFrame>`? **NO** — on real device the OS provides bezel/status bar/dynamic island. IosFrame was prototype-only
- [ ] Configure `app.json`: set iOS `bundleIdentifier`, Android `package`, icon from `directions/icons/png/`, splash with terracotta bg + BrandMark
- [ ] Set up `expo-screen-capture` for Android capture blocking (brief §8)
- [ ] `expo start` → scan QR → verify Library screen renders with tokens identical to `mobile-prototype.html`

## 📞 Escalation

Before deviating from spec: update `brand-spec.md` with requested change + reasoning, then sync `components-spec.md`. Don't improvise.
