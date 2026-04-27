import type { Metadata } from "next";
import { TopBar } from "@chapter/ui";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s · Chapter",
    default: "Chapter — 학습자를 위한 디지털 서점",
  },
  description:
    "토익·토플·JLPT·자격증·어학 교재를 한 곳에서. eBook + 스마트 리더 + 노트 + 시험 도구.",
  openGraph: {
    title: "Chapter — 학습자를 위한 디지털 서점",
    description:
      "토익·토플·JLPT·자격증·어학 교재를 한 곳에서. eBook + 스마트 리더 + 노트 + 시험 도구.",
    type: "website",
    locale: "ko_KR",
    siteName: "Chapter",
  },
  robots: { index: true, follow: true },
};

interface RootLayoutProps {
  readonly children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              minHeight: "100vh",
              background: "var(--bg)",
            }}
          >
            <TopBar variant="store" cartCount={2} />
            <main
              style={{
                flex: 1,
                width: "100%",
                maxWidth: 1280,
                margin: "0 auto",
                padding: "24px",
              }}
            >
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
