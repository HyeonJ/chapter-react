import { Link } from "react-router-dom";
import { Lockup } from '@chapter/ui';

type LinkItem = { to: string; label: string; sub?: string };

const ADMIN: LinkItem[] = [
  { to: "/admin/dashboard", label: "대시보드", sub: "KPI · 차트 · 활동 로그" },
  { to: "/admin/users", label: "사용자", sub: "12,348명 관리" },
  { to: "/admin/books", label: "도서", sub: "1,247권 카탈로그" },
  { to: "/admin/orders", label: "주문", sub: "최근 30일 1,832건" },
  { to: "/admin/stats", label: "통계", sub: "구현 예정" },
  { to: "/admin/store-settings", label: "서점 설정", sub: "구현 예정" },
  { to: "/admin/community", label: "커뮤니티", sub: "구현 예정" },
  { to: "/admin/monitoring", label: "모니터링", sub: "구현 예정" },
];

// Store는 별도 Next.js 앱 (@chapter/store, http://127.0.0.1:5180)
const STORE_URL = "http://127.0.0.1:5180";
const STORE: LinkItem[] = [
  { to: `${STORE_URL}/`, label: "서점 홈", sub: "Hero · Featured · Bestsellers" },
  { to: `${STORE_URL}/product/1`, label: "상품 상세", sub: "BookCover lg + 결제 CTA" },
  { to: `${STORE_URL}/cart`, label: "장바구니", sub: "주문 요약" },
  { to: `${STORE_URL}/checkout`, label: "결제하기", sub: "Form + Payment" },
];

const MOBILE: LinkItem[] = [
  { to: "/mobile/library", label: "내 서재", sub: "Hero · 통계 · 미션" },
  { to: "/mobile/reader", label: "리더", sub: "Highlight · Note bubble" },
  { to: "/mobile/notes", label: "노트", sub: "Highlight · Bookmark · 단어" },
  { to: "/mobile/exam", label: "시험", sub: "오늘의 시험 · 성적 · 오답" },
  { to: "/mobile/store", label: "모바일 서점", sub: "검색 · 베스트 · 그리드" },
  { to: "/mobile/profile", label: "프로필", sub: "통계 · 메뉴" },
];

const PREVIEW: string[] = [
  "BrandMark", "Wordmark", "Lockup",
  "Icon", "Card", "Stamp", "Pill", "Button", "Input",
  "BookCover", "ReaderHighlight", "Progressbar",
  "Table", "Chart", "KpiCard", "Sidebar", "TopBar", "TabBar",
];

const sectionStyle: React.CSSProperties = {
  marginTop: 40,
};

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-mono-data, 11px)",
  letterSpacing: "var(--ls-data, 0.08em)",
  color: "var(--muted)",
  textTransform: "uppercase",
  fontWeight: 500,
  display: "block",
  marginBottom: 12,
};

const cardStyle: React.CSSProperties = {
  display: "block",
  padding: 16,
  background: "var(--bg-soft)",
  border: "1px solid var(--line)",
  borderRadius: "var(--radius-card, 14px)",
  textDecoration: "none",
  color: "var(--ink)",
  transition: "background-color var(--dur-fast, 200ms) var(--ease-smooth, ease)",
};

const cardLabelStyle: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 800,
  fontSize: 16,
  letterSpacing: "-0.01em",
  marginBottom: 4,
};

const cardSubStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: 13,
  color: "var(--muted)",
};

const previewChipStyle: React.CSSProperties = {
  display: "inline-block",
  padding: "6px 10px",
  borderRadius: 999,
  background: "var(--bg-sunken)",
  color: "var(--muted)",
  fontFamily: "var(--font-mono)",
  fontSize: 12,
  textDecoration: "none",
  marginRight: 6,
  marginBottom: 6,
};

function CardLink({ items, cols }: { items: LinkItem[]; cols: number }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gap: 12,
      }}
    >
      {items.map((it) => {
        const isExternal = it.to.startsWith("http");
        if (isExternal) {
          return (
            <a key={it.to} href={it.to} style={cardStyle} target="_blank" rel="noreferrer">
              <span style={cardLabelStyle}>{it.label}</span>
              {it.sub ? <span style={cardSubStyle}>{it.sub}</span> : null}
            </a>
          );
        }
        return (
          <Link key={it.to} to={it.to} style={cardStyle}>
            <span style={cardLabelStyle}>{it.label}</span>
            {it.sub ? <span style={cardSubStyle}>{it.sub}</span> : null}
          </Link>
        );
      })}
    </div>
  );
}

export default function HomePlaceholder() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        padding: "48px 24px 96px",
      }}
    >
      <section
        aria-labelledby="home-title"
        style={{ maxWidth: 1080, margin: "0 auto" }}
      >
        <header style={{ marginBottom: 32 }}>
          <Lockup size="lg" />
          <h1
            id="home-title"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: 40,
              letterSpacing: "-0.02em",
              marginTop: 24,
              marginBottom: 8,
              color: "var(--ink)",
            }}
          >
            디자인 시스템 카탈로그
          </h1>
          <p style={{ fontFamily: "var(--font-body)", color: "var(--ink-soft)", fontSize: 15 }}>
            17 컴포넌트 · 18 페이지. 아래 카드를 눌러 각 화면을 둘러보세요.
          </p>
        </header>

        <section aria-labelledby="admin-title" style={sectionStyle}>
          <span style={labelStyle}>ADMIN · 8</span>
          <h2 id="admin-title" style={cardLabelStyle}>웹 어드민</h2>
          <p style={{ ...cardSubStyle, marginBottom: 16 }}>
            Joyful Lite — Sidebar + TopBar 레이아웃, 1280px 데스크톱 톤
          </p>
          <CardLink items={ADMIN} cols={4} />
        </section>

        <section aria-labelledby="store-title" style={sectionStyle}>
          <span style={labelStyle}>STORE · 4</span>
          <h2 id="store-title" style={cardLabelStyle}>온라인 서점</h2>
          <p style={{ ...cardSubStyle, marginBottom: 16 }}>
            Joyful Commerce — Hero / Detail / Cart / Checkout 풀 플로우
          </p>
          <CardLink items={STORE} cols={4} />
        </section>

        <section aria-labelledby="mobile-title" style={sectionStyle}>
          <span style={labelStyle}>MOBILE · 6</span>
          <h2 id="mobile-title" style={cardLabelStyle}>모바일 학습자 앱</h2>
          <p style={{ ...cardSubStyle, marginBottom: 16 }}>
            Full Joyful Academy — 393px 뷰포트 · TabBar bottom nav
          </p>
          <CardLink items={MOBILE} cols={3} />
        </section>

        <section aria-labelledby="preview-title" style={sectionStyle}>
          <span style={labelStyle}>COMPONENT PREVIEWS · 18</span>
          <h2 id="preview-title" style={cardLabelStyle}>컴포넌트 카탈로그</h2>
          <p style={{ ...cardSubStyle, marginBottom: 16 }}>
            Brand 3 · Primitive 6 · Domain 3 · Web 5 · TabBar — 단독 시연
          </p>
          <nav aria-label="Component previews">
            {PREVIEW.map((name) => (
              <Link key={name} to={`/__preview/${name}`} style={previewChipStyle}>
                {name}
              </Link>
            ))}
          </nav>
        </section>
      </section>
    </main>
  );
}
