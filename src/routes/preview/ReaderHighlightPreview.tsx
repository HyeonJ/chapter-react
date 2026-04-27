/**
 * ReaderHighlightPreview — Preview route for /__preview/ReaderHighlight
 *
 * Demonstrates:
 *  - terra variant (default) with and without note bubble
 *  - butter variant with note bubble
 *  - Usage inside reader-style body text (실제 영어 학습 텍스트)
 *  - Max 2-3 highlights per paragraph (brand guardrail)
 */

import ReaderHighlight from '../../components/domain/ReaderHighlight';

export default function ReaderHighlightPreview() {
  return (
    <main
      style={{
        background: 'var(--bg)',
        minHeight: '100vh',
        padding: '48px 24px 80px',
        fontFamily: 'var(--font-body)',
        color: 'var(--ink)',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      {/* ─── Header ────────────────────────────────────────────────── */}
      <header style={{ marginBottom: 40 }}>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            color: 'var(--muted)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Component Preview · ReaderHighlight
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-h1)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            margin: 0,
            color: 'var(--ink)',
          }}
        >
          ReaderHighlight
        </h1>
        <p style={{ marginTop: 8, fontSize: 'var(--text-body)', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
          인라인 하이라이트 컴포넌트. 탭/클릭하면 한국어 번역 note 버블이 나타납니다.
        </p>
      </header>

      <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 40 }}>

        {/* ─── 섹션 1: terra + butter variant 단독 데모 ─────────────── */}
        <section aria-label="variant 데모">
          <h2
            style={{
              fontSize: 'var(--text-h2)',
              fontWeight: 700,
              letterSpacing: '-0.015em',
              marginBottom: 16,
              color: 'var(--ink)',
            }}
          >
            Variants
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 'var(--text-body)', lineHeight: 1.7 }}>
            <p>
              Terra variant (default):{' '}
              <ReaderHighlight variant="terra">regardless of department</ReaderHighlight>
            </p>
            <p>
              Butter variant:{' '}
              <ReaderHighlight variant="butter">comply with the schedule</ReaderHighlight>
            </p>
            <p>
              Terra with note (클릭/탭해보세요):{' '}
              <ReaderHighlight variant="terra" note="~에 관계없이">regardless of</ReaderHighlight>
              {' '}any prior arrangement.
            </p>
            <p>
              Butter with note:{' '}
              <ReaderHighlight variant="butter" note="~을 준수하다">comply with</ReaderHighlight>
              {' '}the new policy.
            </p>
          </div>
        </section>

        {/* ─── 섹션 2: 실제 학습 텍스트 (토익 Part 7 Memo) ─────────── */}
        <section aria-label="토익 Part 7 리더 예시">
          <h2
            style={{
              fontSize: 'var(--text-h2)',
              fontWeight: 700,
              letterSpacing: '-0.015em',
              marginBottom: 16,
              color: 'var(--ink)',
            }}
          >
            Reader Context — TOEIC Part 7
          </h2>

          {/* Memo block */}
          <article
            style={{
              background: 'var(--bg-soft)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--radius-card)',
              padding: '20px 24px',
            }}
          >
            <header
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-data)',
                color: 'var(--muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              Part 7 · Single Passage · Memo
            </header>

            {/* Paragraph 1 — terra highlights, 2개 max */}
            <p
              style={{
                fontSize: 'var(--text-reader)',
                lineHeight: 1.7,
                color: 'var(--ink)',
                marginBottom: 12,
                textWrap: 'pretty' as React.CSSProperties['textWrap'],
              }}
            >
              Beginning April 1, all employees will be required to work on-site a minimum
              of three days per week. This policy applies{' '}
              <ReaderHighlight variant="terra" note="~에 관계없이">
                regardless of department
              </ReaderHighlight>
              {' '}or position, and{' '}
              <ReaderHighlight variant="terra" note="~을 대체하다 / 무효화하다">
                supersedes
              </ReaderHighlight>
              {' '}any prior arrangements.
            </p>

            {/* Paragraph 2 — butter highlight, 1개 */}
            <p
              style={{
                fontSize: 'var(--text-reader)',
                lineHeight: 1.7,
                color: 'var(--ink)',
                marginBottom: 0,
                textWrap: 'pretty' as React.CSSProperties['textWrap'],
              }}
            >
              Furthermore, managers must ensure their teams{' '}
              <ReaderHighlight variant="butter" note="~을 준수하다">
                comply with
              </ReaderHighlight>
              {' '}the new schedule by the end of Q2. Exceptions will require written
              approval from the HR Director.
            </p>
          </article>
        </section>

        {/* ─── 섹션 3: 어휘 학습 예시 ───────────────────────────────── */}
        <section aria-label="어휘 학습 예시">
          <h2
            style={{
              fontSize: 'var(--text-h2)',
              fontWeight: 700,
              letterSpacing: '-0.015em',
              marginBottom: 16,
              color: 'var(--ink)',
            }}
          >
            Vocabulary Study Context
          </h2>
          <article
            style={{
              background: 'var(--bg-soft)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--radius-card)',
              padding: '20px 24px',
            }}
          >
            <p
              style={{
                fontSize: 'var(--text-reader)',
                lineHeight: 1.7,
                color: 'var(--ink)',
                marginBottom: 12,
                textWrap: 'pretty' as React.CSSProperties['textWrap'],
              }}
            >
              The committee will{' '}
              <ReaderHighlight variant="terra" note="심의하다 / 논의하다">
                deliberate
              </ReaderHighlight>
              {' '}on the proposal before reaching a{' '}
              <ReaderHighlight variant="butter" note="만장일치의">
                unanimous
              </ReaderHighlight>
              {' '}decision.
            </p>
            <p
              style={{
                fontSize: 'var(--text-reader)',
                lineHeight: 1.7,
                color: 'var(--ink)',
                textWrap: 'pretty' as React.CSSProperties['textWrap'],
              }}
            >
              The new regulation will be{' '}
              <ReaderHighlight variant="terra" note="시행되다 / 발효되다">
                implemented
              </ReaderHighlight>
              {' '}starting next fiscal quarter.
            </p>
          </article>
        </section>

        {/* ─── 섹션 4: note 없는 순수 하이라이트 ──────────────────── */}
        <section aria-label="note 없는 하이라이트">
          <h2
            style={{
              fontSize: 'var(--text-h2)',
              fontWeight: 700,
              letterSpacing: '-0.015em',
              marginBottom: 16,
              color: 'var(--ink)',
            }}
          >
            Highlight Only (note 없음)
          </h2>
          <article
            style={{
              background: 'var(--bg-soft)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--radius-card)',
              padding: '20px 24px',
            }}
          >
            <p
              style={{
                fontSize: 'var(--text-reader)',
                lineHeight: 1.7,
                color: 'var(--ink)',
                textWrap: 'pretty' as React.CSSProperties['textWrap'],
              }}
            >
              Please submit your completed application to the{' '}
              <ReaderHighlight>Human Resources department</ReaderHighlight>
              {' '}no later than Friday, May 3rd.
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}
