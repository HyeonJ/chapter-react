/**
 * InputPreview — /__preview/Input
 *
 * Renders: 3 variants × 3 sizes, leadingIcon combos, disabled, aria-label examples.
 */

import React, { useState } from 'react';
import Input from '../../components/ui/Input';

const pageStyle: React.CSSProperties = {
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

const colStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  maxWidth: 480,
  marginBottom: 8,
};

const rowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 12,
  maxWidth: 960,
  marginBottom: 8,
};

const dividerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--line)',
  margin: '40px 0',
};

const VARIANTS = ['default', 'search', 'mono'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;

function ControlledInput(props: React.ComponentProps<typeof Input>) {
  const [val, setVal] = useState('');
  return (
    <Input
      {...props}
      value={val}
      onChange={(e) => setVal(e.target.value)}
    />
  );
}

export default function InputPreview() {
  return (
    <section style={pageStyle} aria-label="Input component preview">
      <h1 style={headingStyle}>Input</h1>

      {/* Variant × Size matrix */}
      <h2 style={subheadingStyle}>Variants × Sizes</h2>
      {VARIANTS.map((variant) => (
        <div key={variant} style={{ marginBottom: 24 }}>
          <p style={labelStyle}>variant=&quot;{variant}&quot;</p>
          <div style={colStyle}>
            {SIZES.map((size) => (
              <ControlledInput
                key={size}
                variant={variant}
                size={size}
                placeholder={`${variant} / ${size} placeholder`}
                aria-label={`${variant} ${size} input`}
              />
            ))}
          </div>
        </div>
      ))}

      <div style={dividerStyle} />

      {/* leadingIcon */}
      <h2 style={subheadingStyle}>Leading Icon</h2>
      <div style={colStyle}>
        <p style={labelStyle}>search variant + leadingIcon=&quot;search&quot; — sm / md / lg</p>
        <ControlledInput
          variant="search"
          size="sm"
          leadingIcon="search"
          placeholder="검색 sm"
          aria-label="소형 검색 입력"
        />
        <ControlledInput
          variant="search"
          size="md"
          leadingIcon="search"
          placeholder="검색 md"
          aria-label="중형 검색 입력"
        />
        <ControlledInput
          variant="search"
          size="lg"
          leadingIcon="search"
          placeholder="검색 lg"
          aria-label="대형 검색 입력"
        />
      </div>
      <div style={{ ...colStyle, marginTop: 16 }}>
        <p style={labelStyle}>default variant + leadingIcon</p>
        <ControlledInput
          variant="default"
          size="md"
          leadingIcon="mail"
          placeholder="이메일 주소"
          type="email"
          aria-label="이메일 주소 입력"
        />
        <ControlledInput
          variant="default"
          size="md"
          leadingIcon="book"
          placeholder="도서 제목"
          aria-label="도서 제목 입력"
        />
      </div>

      <div style={dividerStyle} />

      {/* Disabled */}
      <h2 style={subheadingStyle}>Disabled 상태</h2>
      <div style={colStyle}>
        {VARIANTS.map((variant) => (
          <Input
            key={variant}
            variant={variant}
            size="md"
            placeholder={`${variant} — disabled`}
            disabled
            aria-label={`${variant} disabled input`}
          />
        ))}
        <Input
          variant="search"
          size="md"
          leadingIcon="search"
          placeholder="검색 disabled"
          disabled
          aria-label="검색 disabled"
        />
      </div>

      <div style={dividerStyle} />

      {/* aria-label usage */}
      <h2 style={subheadingStyle}>aria-label 사용 예시</h2>
      <p style={labelStyle}>label 없는 standalone 인풋 — aria-label 필수</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
        <div>
          <label
            htmlFor="input-email"
            style={{ display: 'block', fontSize: 'var(--text-caption)', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: 6 }}
          >
            이메일
          </label>
          <ControlledInput
            id="input-email"
            type="email"
            size="md"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label
            htmlFor="input-coupon"
            style={{ display: 'block', fontSize: 'var(--text-caption)', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: 6 }}
          >
            쿠폰 코드
          </label>
          <ControlledInput
            id="input-coupon"
            variant="mono"
            size="md"
            placeholder="WELCOME10"
          />
        </div>
        <div>
          <ControlledInput
            variant="search"
            size="md"
            leadingIcon="search"
            placeholder="이메일·이름·ID 검색"
            aria-label="사용자 검색"
          />
        </div>
      </div>

      <div style={dividerStyle} />

      {/* Real-world usage examples */}
      <h2 style={subheadingStyle}>실 사용 예시</h2>

      <p style={labelStyle}>Admin TopBar 검색 (search + mono + sm)</p>
      <div style={{ maxWidth: 300, marginBottom: 24 }}>
        <ControlledInput
          variant="search"
          size="sm"
          leadingIcon="search"
          placeholder="검색 · 사용자·주문·책"
          aria-label="관리자 검색"
        />
      </div>

      <p style={labelStyle}>쿠폰 입력 (mono + md)</p>
      <div style={{ maxWidth: 360, marginBottom: 24 }}>
        <ControlledInput
          variant="mono"
          size="md"
          placeholder="WELCOME10"
          aria-label="쿠폰 코드 입력"
        />
      </div>

      <p style={labelStyle}>Store TopBar 검색 (search + md)</p>
      <div style={{ maxWidth: 360, marginBottom: 24 }}>
        <ControlledInput
          variant="search"
          size="md"
          leadingIcon="search"
          placeholder="토익, 토플, JLPT 검색"
          aria-label="서점 검색"
        />
      </div>

      <p style={labelStyle}>로그인 폼 (default × sm/md/lg)</p>
      <div style={{ maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        <div>
          <label
            htmlFor="preview-id"
            style={{ display: 'block', fontSize: 'var(--text-caption)', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: 6 }}
          >
            아이디
          </label>
          <ControlledInput
            id="preview-id"
            type="text"
            size="md"
            placeholder="아이디 입력"
          />
        </div>
        <div>
          <label
            htmlFor="preview-pw"
            style={{ display: 'block', fontSize: 'var(--text-caption)', fontWeight: 600, color: 'var(--ink-soft)', marginBottom: 6 }}
          >
            비밀번호
          </label>
          <ControlledInput
            id="preview-pw"
            type="password"
            size="md"
            placeholder="비밀번호 입력"
          />
        </div>
      </div>

      <p style={labelStyle}>전체 너비 sm / md / lg 비교</p>
      <div style={{ maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <ControlledInput size="sm" placeholder="size=sm 전체 너비" aria-label="sm full width" />
        <ControlledInput size="md" placeholder="size=md 전체 너비" aria-label="md full width" />
        <ControlledInput size="lg" placeholder="size=lg 전체 너비" aria-label="lg full width" />
      </div>
    </section>
  );
}
