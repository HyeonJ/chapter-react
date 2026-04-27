/**
 * PillPreview — /__preview/Pill
 *
 * Renders all 4 variants × 2 sizes, plus real-world usage examples.
 */

import React from "react";
import Pill, { Badge } from "../../components/ui/Pill";

const sectionStyle: React.CSSProperties = {
  background: "var(--bg)",
  minHeight: "100vh",
  padding: "48px 40px",
  fontFamily: "var(--font-body)",
  color: "var(--ink)",
};

const headingStyle: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontWeight: 800,
  fontSize: "var(--text-h1)",
  letterSpacing: "var(--ls-head)",
  color: "var(--ink)",
  marginBottom: 32,
};

const subheadingStyle: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontWeight: 700,
  fontSize: "var(--text-h2)",
  color: "var(--ink-soft)",
  marginBottom: 16,
  marginTop: 40,
};

const groupStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 12,
  marginBottom: 8,
};

const labelStyle: React.CSSProperties = {
  fontSize: "var(--text-data)",
  color: "var(--muted)",
  fontFamily: "var(--font-mono)",
  letterSpacing: "var(--ls-data)",
  marginBottom: 8,
};

const dividerStyle: React.CSSProperties = {
  borderTop: "1px solid var(--line)",
  margin: "40px 0",
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "12px 0",
  borderBottom: "1px solid var(--line)",
};

const nameStyle: React.CSSProperties = {
  flex: 1,
  fontSize: "var(--text-body)",
  fontWeight: 600,
  color: "var(--ink)",
};

const metaStyle: React.CSSProperties = {
  fontSize: "var(--text-caption)",
  color: "var(--muted)",
  fontFamily: "var(--font-mono)",
};

export default function PillPreview() {
  return (
    <section style={sectionStyle} aria-label="Pill component preview">
      <h1 style={headingStyle}>Pill / Badge</h1>

      {/* Variant × Size matrix */}
      <h2 style={subheadingStyle}>Variants × Sizes</h2>

      {(
        [
          { variant: "terra", label: 'variant="terra"' },
          { variant: "butter", label: 'variant="butter"' },
          { variant: "muted", label: 'variant="muted"' },
          { variant: "terra-soft", label: 'variant="terra-soft"' },
        ] as const
      ).map(({ variant, label }) => (
        <div key={variant} style={{ marginBottom: 20 }}>
          <p style={labelStyle}>{label}</p>
          <div style={groupStyle}>
            <Pill variant={variant} size="md">
              md size
            </Pill>
            <Pill variant={variant} size="sm">
              sm size
            </Pill>
          </div>
        </div>
      ))}

      <div style={dividerStyle} />

      {/* Real-world usage */}
      <h2 style={subheadingStyle}>실 사용 예시</h2>

      {/* Plan status pills */}
      <p style={labelStyle}>구독 플랜 상태 (Admin 사용자 테이블)</p>
      <div style={groupStyle}>
        <Pill variant="terra">Pro 연간</Pill>
        <Pill variant="terra">Pro 월간</Pill>
        <Pill variant="muted">Free</Pill>
        <Pill variant="muted">휴면</Pill>
        <Pill variant="muted">탈퇴</Pill>
        <Pill variant="butter">예약 발행</Pill>
      </div>

      {/* Store product badge */}
      <p style={{ ...labelStyle, marginTop: 24 }}>
        서점 상품 배지 (terra-soft)
      </p>
      <div style={groupStyle}>
        <Pill variant="terra-soft">BESTSELLER · 1위</Pill>
        <Pill variant="terra-soft" size="sm">
          BESTSELLER
        </Pill>
      </div>

      {/* Filter chips */}
      <p style={{ ...labelStyle, marginTop: 24 }}>필터 칩 (active vs inactive)</p>
      <div style={groupStyle}>
        <Pill variant="terra">토익</Pill>
        <Pill variant="muted">토플</Pill>
        <Pill variant="muted">JLPT</Pill>
        <Pill variant="muted">자격증</Pill>
        <Pill variant="muted">어학</Pill>
      </div>

      <div style={dividerStyle} />

      {/* Admin user table simulation */}
      <h2 style={subheadingStyle}>Admin 사용자 테이블 시뮬레이션</h2>
      <div role="list" aria-label="사용자 목록">
        {[
          { name: "김수현", email: "soohyun@naver.com", plan: "Pro 연간", planVar: "terra" as const },
          { name: "이준호", email: "junho.lee@gmail.com", plan: "Free", planVar: "muted" as const },
          { name: "정하은", email: "haeun@gmail.com", plan: "휴면", planVar: "muted" as const },
          { name: "한소은", email: "soeun.han@naver.com", plan: "탈퇴", planVar: "muted" as const },
          { name: "윤서영", email: "seoyoung.yun@kakao.com", plan: "예약 발행", planVar: "butter" as const },
        ].map((user) => (
          <div key={user.email} role="listitem" style={rowStyle}>
            <span style={nameStyle}>{user.name}</span>
            <span style={metaStyle}>{user.email}</span>
            <Pill variant={user.planVar} size="sm">
              {user.plan}
            </Pill>
          </div>
        ))}
      </div>

      <div style={dividerStyle} />

      {/* Badge alias */}
      <h2 style={subheadingStyle}>Badge (Pill alias)</h2>
      <p style={labelStyle}>Badge는 Pill의 시맨틱 alias — 동일 컴포넌트</p>
      <div style={groupStyle}>
        <Badge variant="terra">Pro 연간</Badge>
        <Badge variant="butter">예약 발행</Badge>
        <Badge variant="muted" size="sm">
          Free
        </Badge>
        <Badge variant="terra-soft">BESTSELLER</Badge>
      </div>
    </section>
  );
}
