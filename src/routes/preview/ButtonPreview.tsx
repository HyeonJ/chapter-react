/**
 * ButtonPreview — /__preview/Button
 *
 * Renders: 3 variants × 3 sizes, icon combos, disabled, loading, fullWidth.
 */

import React from 'react';
import Button from '../../components/ui/Button';

const sectionStyle: React.CSSProperties = {
  background: 'var(--bg)',
  minHeight: '100vh',
  padding: '48px 40px',
  fontFamily: 'var(--font-body)',
  color: 'var(--ink)',
};

const headingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 800,
  fontSize: 'var(--text-h1)',
  letterSpacing: 'var(--ls-head)',
  color: 'var(--ink)',
  marginBottom: 32,
};

const subheadingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 'var(--text-h2)',
  color: 'var(--ink-soft)',
  marginBottom: 16,
  marginTop: 40,
};

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--text-data)',
  color: 'var(--muted)',
  fontFamily: 'var(--font-mono)',
  letterSpacing: 'var(--ls-data)',
  marginBottom: 8,
};

const rowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 12,
  marginBottom: 8,
};

const dividerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--line)',
  margin: '40px 0',
};

const VARIANTS = ['primary', 'outlined', 'text'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;

export default function ButtonPreview() {
  return (
    <section style={sectionStyle} aria-label="Button component preview">
      <h1 style={headingStyle}>Button</h1>

      {/* Variant × Size matrix */}
      <h2 style={subheadingStyle}>Variants × Sizes</h2>
      {VARIANTS.map((variant) => (
        <div key={variant} style={{ marginBottom: 24 }}>
          <p style={labelStyle}>variant=&quot;{variant}&quot;</p>
          <div style={rowStyle}>
            {SIZES.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {size === 'sm' ? '소형 버튼' : size === 'md' ? '중형 버튼' : '대형 버튼'}
              </Button>
            ))}
          </div>
        </div>
      ))}

      <div style={dividerStyle} />

      {/* Leading icon */}
      <h2 style={subheadingStyle}>Leading Icon</h2>
      <div style={rowStyle}>
        <Button variant="primary" size="sm" leadingIcon="search">검색</Button>
        <Button variant="primary" size="md" leadingIcon="plus">새 항목</Button>
        <Button variant="primary" size="lg" leadingIcon="check">완료</Button>
      </div>
      <div style={rowStyle}>
        <Button variant="outlined" size="sm" leadingIcon="mail">이메일</Button>
        <Button variant="outlined" size="md" leadingIcon="copy">복사</Button>
        <Button variant="text" size="md" leadingIcon="bookmark">저장</Button>
      </div>

      <div style={dividerStyle} />

      {/* Trailing icon */}
      <h2 style={subheadingStyle}>Trailing Icon</h2>
      <div style={rowStyle}>
        <Button variant="primary" size="md" trailingIcon="chevron-right">계속하기</Button>
        <Button variant="outlined" size="md" trailingIcon="chevron-right">플랜 관리</Button>
        <Button variant="text" size="md" trailingIcon="chevron-right">더 보기</Button>
      </div>

      <div style={dividerStyle} />

      {/* Both icons */}
      <h2 style={subheadingStyle}>Leading + Trailing Icon</h2>
      <div style={rowStyle}>
        <Button variant="primary" size="md" leadingIcon="book" trailingIcon="chevron-right">
          도서 목록
        </Button>
        <Button variant="outlined" size="md" leadingIcon="stats" trailingIcon="chevron-right">
          통계 보기
        </Button>
      </div>

      <div style={dividerStyle} />

      {/* Disabled state */}
      <h2 style={subheadingStyle}>Disabled 상태</h2>
      <p style={labelStyle}>primary: bg=--muted opacity 0.6 | outlined/text: border/text=--muted</p>
      <div style={rowStyle}>
        <Button variant="primary" size="md" disabled>결제하기</Button>
        <Button variant="outlined" size="md" disabled>플랜 관리</Button>
        <Button variant="text" size="md" disabled>이메일로 내보내기</Button>
      </div>
      <div style={rowStyle}>
        <Button variant="primary" size="sm" disabled leadingIcon="check">완료</Button>
        <Button variant="outlined" size="lg" disabled>대형 비활성</Button>
      </div>

      <div style={dividerStyle} />

      {/* Loading state */}
      <h2 style={subheadingStyle}>Loading 상태</h2>
      <p style={labelStyle}>muted state — no spinner per spec</p>
      <div style={rowStyle}>
        <Button variant="primary" size="md" loading>처리 중...</Button>
        <Button variant="outlined" size="md" loading>로딩</Button>
        <Button variant="text" size="md" loading>불러오는 중</Button>
      </div>

      <div style={dividerStyle} />

      {/* fullWidth */}
      <h2 style={subheadingStyle}>fullWidth</h2>
      <div style={{ maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Button variant="primary" size="lg" fullWidth>결제하기</Button>
        <Button variant="outlined" size="md" fullWidth>플랜 관리</Button>
        <Button variant="text" size="sm" fullWidth>취소</Button>
      </div>

      <div style={dividerStyle} />

      {/* Real-world usage examples */}
      <h2 style={subheadingStyle}>실 사용 예시</h2>

      <p style={labelStyle}>결제 CTA (primary lg fullWidth)</p>
      <div style={{ maxWidth: 360, marginBottom: 24 }}>
        <Button variant="primary" size="lg" fullWidth trailingIcon="chevron-right">
          결제하기
        </Button>
      </div>

      <p style={labelStyle}>Admin action row</p>
      <div style={rowStyle}>
        <Button variant="primary" size="md" leadingIcon="plus">책 등록</Button>
        <Button variant="outlined" size="md">CSV 내보내기</Button>
        <Button variant="text" size="md">필터 초기화</Button>
      </div>

      <p style={{ ...labelStyle, marginTop: 24 }}>독자 앱 플로우 (outlined + text)</p>
      <div style={rowStyle}>
        <Button variant="outlined" size="md">플랜 관리</Button>
        <Button variant="text" size="md">이메일로 내보내기</Button>
      </div>

      <p style={{ ...labelStyle, marginTop: 24 }}>소형 인라인 버튼 (sm)</p>
      <div style={rowStyle}>
        <Button variant="primary" size="sm">시작하기</Button>
        <Button variant="outlined" size="sm">더보기</Button>
        <Button variant="text" size="sm" leadingIcon="close">닫기</Button>
      </div>
    </section>
  );
}
