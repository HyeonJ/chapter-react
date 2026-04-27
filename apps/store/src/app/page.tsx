import type { Metadata } from "next";
import { Lockup, BookCover, Button, Pill } from "@chapter/ui";

export const metadata: Metadata = {
  title: "Chapter — 학습자를 위한 디지털 서점",
  description:
    "토익·토플·JLPT·자격증·어학 교재를 한 곳에서. eBook + 스마트 리더 + 노트 + 시험 도구.",
};

export default function StoreHomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        padding: "48px 24px 96px",
      }}
    >
      <section style={{ maxWidth: 1080, margin: "0 auto" }}>
        <header style={{ marginBottom: 48 }}>
          <Lockup size="lg" />
          <h1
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
            Next.js · App Router 스모크
          </h1>
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--ink-soft)",
              fontSize: 15,
              marginBottom: 16,
            }}
          >
            @chapter/ui · @chapter/tokens monorepo workspace 패키지가 Next.js
            transpilePackages 설정으로 정상 import.
          </p>
          <Pill variant="terra-soft">Stage 3 · spec × nextjs-app-router</Pill>
        </header>

        <section
          aria-labelledby="demo-title"
          style={{ display: "flex", gap: 24, alignItems: "flex-start" }}
        >
          <div style={{ display: "flex", gap: 16 }}>
            <BookCover color="terra" title="해커스 토익 RC" size="md" />
            <BookCover color="ink" title="ETS TOEIC LC" size="md" />
            <BookCover color="sage" title="시나공 정보처리" size="md" />
          </div>
          <div>
            <h2
              id="demo-title"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 24,
                marginBottom: 12,
                color: "var(--ink)",
              }}
            >
              컴포넌트 import 검증
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 16 }}>
              BookCover · Lockup · Button · Pill 모두 @chapter/ui 에서 직접 import.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <Button variant="primary" size="md">
                서점 둘러보기
              </Button>
              <Button variant="outlined" size="md">
                무료 체험
              </Button>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
