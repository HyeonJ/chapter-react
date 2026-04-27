/**
 * MobileReader — TOEIC RC passage reader page for mobile.
 *
 * Route: /mobile/reader (MobileLayout children — TabBar hidden by isReader flag)
 * Preview: /__preview/MobileReader
 *
 * Layout (top → bottom):
 *  1. Sticky top bar: Back | chapter mono | page counter pill
 *  2. Progressbar sm (46%)
 *  3. <article> body:
 *     - kicker label Q.42 (mono uppercase)
 *     - <h2> passage title (Bricolage 800)
 *     - memo header block (To/From/Date/Subject)
 *     - 3 body paragraphs with ReaderHighlight (terra × 1 + butter × 1)
 *  4. Sticky bottom toolbar: 5 icon buttons (textSize/pen/highlight/bookmark/notes)
 *
 * Brand guardrails:
 *  - var(--text-reader) 17px, var(--lh-reader) 1.7 on body paragraphs
 *  - Stamp: 0 (Reader = learning immersion)
 *  - ReaderHighlight: 2 total (within 2-3 max)
 *  - No gradient, no heavy shadow, no purple/cold-blue/neon tokens
 */

import { useNavigate } from 'react-router-dom';
import ReaderHighlight from '@/components/domain/ReaderHighlight';
import Progressbar from '@/components/domain/Progressbar';
import Icon from '@/components/ui/Icon';

export default function MobileReader() {
  const navigate = useNavigate();

  const handleBack = () => navigate('/mobile/library');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: 'var(--bg-soft)',
        color: 'var(--ink)',
        fontFamily: 'var(--font-body)',
        position: 'relative',
        paddingBottom: 80,
      }}
    >
      {/* ── 1. Sticky Top Bar ─────────────────────────────────── */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'var(--bg-soft)',
          borderBottom: '1px solid var(--line)',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        {/* Back button — 44×44 touch target */}
        <button
          type="button"
          onClick={handleBack}
          aria-label="뒤로 가기"
          style={{
            background: 'none',
            border: 'none',
            padding: 10,
            margin: -10,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--ink)',
            minWidth: 44,
            minHeight: 44,
          }}
        >
          {/* chevron-right rotated 180° = chevron-left */}
          <span style={{ display: 'block', transform: 'rotate(180deg)' }}>
            <Icon name="chevron-right" size={22} aria-label={undefined} />
          </span>
        </button>

        {/* Chapter title — center, mono semibold */}
        <h1
          style={{
            flex: 1,
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-caption)',
            fontWeight: 600,
            color: 'var(--ink)',
            letterSpacing: 'var(--ls-data)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            margin: 0,
          }}
        >
          해커스 토익 RC · Ch.7
        </h1>

        {/* Page counter pill */}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            fontWeight: 500,
            color: 'var(--terra)',
            letterSpacing: '0.05em',
            padding: '4px 10px',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius-pill)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          142 / 310
        </span>
      </header>

      {/* ── 2. Progress Bar ───────────────────────────────────── */}
      <div style={{ padding: '0 0', lineHeight: 0 }}>
        <Progressbar value={46} size="sm" ariaLabel="독서 진도 46%" />
      </div>

      {/* ── 3. Body ───────────────────────────────────────────── */}
      <main style={{ flex: 1, padding: '20px 22px 24px' }}>
        <article>
          {/* Kicker label */}
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-label)',
              fontWeight: 600,
              color: 'var(--terra)',
              letterSpacing: 'var(--ls-label)',
              textTransform: 'uppercase',
              marginBottom: 10,
              margin: 0,
              marginBlockEnd: 10,
            }}
          >
            Q.42
          </p>

          {/* Passage title — Bricolage 800 */}
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'var(--text-h1)',
              lineHeight: 'var(--lh-head)',
              letterSpacing: 'var(--ls-head)',
              color: 'var(--ink)',
              marginBottom: 20,
              margin: 0,
              marginBlockEnd: 20,
              textWrap: 'balance',
            } as React.CSSProperties}
          >
            Reading Passage Title
          </h2>

          {/* Memo header block */}
          <section
            aria-label="메모 헤더"
            style={{
              background: '#fff',
              borderRadius: 'var(--radius-card)',
              border: '1px solid var(--line)',
              padding: '16px 18px 14px',
              marginBottom: 20,
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'var(--text-h2)',
                letterSpacing: '-0.015em',
                color: 'var(--ink)',
                marginBottom: 10,
                margin: 0,
                marginBlockEnd: 10,
              }}
            >
              Memo
            </p>
            <dl style={{ margin: 0 }}>
              {(
                [
                  ['To', 'All Department Managers'],
                  ['From', 'Human Resources'],
                  ['Date', 'March 15'],
                  ['Subject', 'Updated Remote Work Policy'],
                ] as const
              ).map(([key, val]) => (
                <div
                  key={key}
                  style={{
                    display: 'flex',
                    gap: 8,
                    lineHeight: 1.6,
                    marginBottom: 2,
                  }}
                >
                  <dt
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-data)',
                      fontWeight: 600,
                      color: 'var(--muted)',
                      width: 64,
                      flexShrink: 0,
                    }}
                  >
                    {key}
                  </dt>
                  <dd
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 13,
                      fontWeight: 500,
                      color: 'var(--ink)',
                      margin: 0,
                    }}
                  >
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Body paragraphs */}

          {/* Paragraph 1 — with ReaderHighlight terra + note */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-reader)',
              lineHeight: 'var(--lh-reader)',
              color: 'var(--ink)',
              textWrap: 'pretty',
              marginBottom: 'var(--sp-6)',
              margin: 0,
              marginBlockEnd: 'var(--sp-6)',
            } as React.CSSProperties}
          >
            Effective April 1, all employees will be eligible to work remotely up to
            three days per week,{' '}
            <ReaderHighlight variant="terra" note="~에 관계없이">
              regardless of department
            </ReaderHighlight>
            . This new policy supersedes the previous guidelines issued in January and
            applies to all staff members with at least six months of employment. Employees
            are encouraged to coordinate scheduling with their direct supervisors to ensure
            adequate team coverage throughout the workweek.
          </p>

          {/* Paragraph 2 — with ReaderHighlight butter */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-reader)',
              lineHeight: 'var(--lh-reader)',
              color: 'var(--ink)',
              textWrap: 'pretty',
              marginBottom: 'var(--sp-6)',
              margin: 0,
              marginBlockEnd: 'var(--sp-6)',
            } as React.CSSProperties}
          >
            All remote workers must{' '}
            <ReaderHighlight variant="butter">
              comply with the established guidelines
            </ReaderHighlight>{' '}
            for virtual meetings and remain available during core business hours from
            10 a.m. to 3 p.m. local time. Equipment requests and technical support
            inquiries should be directed to the IT department no later than two weeks
            before the intended remote work start date.
          </p>

          {/* Paragraph 3 */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-reader)',
              lineHeight: 'var(--lh-reader)',
              color: 'var(--ink)',
              textWrap: 'pretty',
              margin: 0,
            } as React.CSSProperties}
          >
            Questions regarding this policy update should be submitted to the Human
            Resources department via the internal portal by March 25. A comprehensive
            FAQ document will be distributed to all managers by the end of the month.
            We appreciate your continued cooperation as we implement these changes.
          </p>
        </article>
      </main>

      {/* ── 4. Reader Toolbar (sticky bottom) ─────────────────── */}
      <footer
        aria-label="리더 툴바"
        style={{
          position: 'sticky',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'var(--bg-soft)',
          borderTop: '1px solid var(--line)',
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          padding: '10px 4px 16px',
          height: 64,
          boxSizing: 'border-box',
          zIndex: 30,
        }}
      >
        {(
          [
            { icon: 'textSize', label: '글자크기' },
            { icon: 'pen',      label: '필기' },
            { icon: 'highlight', label: '형광펜' },
            { icon: 'bookmark', label: '북마크' },
            { icon: 'notes',    label: '노트' },
          ] as const
        ).map(({ icon, label }) => (
          <button
            key={icon}
            type="button"
            aria-label={label}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--ink-soft)',
              minHeight: 44,
              padding: 0,
            }}
          >
            <Icon name={icon} size={22} />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-label)',
                fontWeight: 500,
                letterSpacing: 'var(--ls-label)',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                lineHeight: 1,
                userSelect: 'none',
              }}
            >
              {label}
            </span>
          </button>
        ))}
      </footer>
    </div>
  );
}
