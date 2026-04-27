/**
 * SidebarPreview — /__preview/Sidebar
 *
 * 두 가지 active state 변형 시연 + user 영역 + onChange 동작.
 */

import { useState } from 'react';
import Sidebar from '@/components/web/Sidebar';

const DEMO_USER = {
  name: '김관리자',
  email: 'admin@chapter.kr',
};

export default function SidebarPreview() {
  const [activeA, setActiveA] = useState('dashboard');
  const [activeB, setActiveB] = useState('books');

  return (
    <main
      style={{
        display: 'flex',
        gap: 48,
        padding: 40,
        minHeight: '100vh',
        background: 'var(--bg)',
        fontFamily: 'var(--font-body)',
        alignItems: 'flex-start',
      }}
    >
      {/* Variant A — dashboard active + user area */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <header
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--muted)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            paddingBottom: 8,
            borderBottom: '1px solid var(--line)',
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--muted)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Variant A — active: {activeA}
          </h2>
        </header>
        <div style={{ border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden' }}>
          <Sidebar
            active={activeA}
            onChange={setActiveA}
            user={DEMO_USER}
          />
        </div>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            color: 'var(--muted)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          클릭하면 active 항목이 바뀝니다
        </p>
      </section>

      {/* Variant B — books active, no user */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <header
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--muted)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            paddingBottom: 8,
            borderBottom: '1px solid var(--line)',
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--muted)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Variant B — active: {activeB} (no user)
          </h2>
        </header>
        <div style={{ border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden' }}>
          <Sidebar
            active={activeB}
            onChange={setActiveB}
          />
        </div>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            color: 'var(--muted)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          user prop 없음 — footer 숨김
        </p>
      </section>
    </main>
  );
}
