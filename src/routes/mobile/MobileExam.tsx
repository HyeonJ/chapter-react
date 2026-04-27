/**
 * MobileExam — /mobile/exam
 *
 * Mobile Exam screen (393px design base).
 * Renders inside MobileLayout (provides max-width 480px container + TabBar).
 *
 * Sections (top → bottom):
 *   1. Header — <h1> '시험'
 *   2. 오늘의 시험 — mono label 'TODAY' + <h2> + 시험 카드 2개 (Card padding='lg')
 *   3. 최근 성적 — <h2> + Stamp '이번 주 PASS' (absolute) + 성적 히스토리 5개
 *   4. 오답 노트 — <h2> + mono 'WRONG ANSWERS · 12' + 오답 카드 4개
 *
 * brand guardrails enforced:
 *   ✓ Stamp 1개 max (최근 성적 섹션 우상단)
 *   ✓ Card / Button / Pill / Stamp / Icon import 사용 (required_imports)
 *   ✓ TabBar 직접 import 없음 (MobileLayout이 제공)
 *   ✓ drop shadow max --shadow-1
 *   ✓ purple/magenta/cold tech-blue/neon lime 금지
 *   ✓ 토큰 전용 색상, hex literal 금지
 *   ✓ <main> + <h1>/<h2>/<h3> 시맨틱 구조
 *   ✓ <article> per 시험 카드 + 오답 카드
 */

import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Pill from '@/components/ui/Pill';
import Stamp from '@/components/ui/Stamp';
import Icon from '@/components/ui/Icon';

/* ─────────────── types ─────────────── */

interface ExamEntry {
  readonly id: number;
  readonly title: string;
  readonly pillLabel: string;
  readonly pillVariant: 'terra' | 'muted';
  readonly meta: string;
  readonly isPrimary: boolean;
  readonly isLocked: boolean;
}

interface ScoreEntry {
  readonly id: number;
  readonly date: string;
  readonly examName: string;
  readonly score: string;
  readonly passed: boolean;
}

interface WrongEntry {
  readonly id: number;
  readonly qNum: number;
  readonly examName: string;
  readonly excerpt: string;
  readonly myAnswer: string;
  readonly correctAnswer: string;
}

/* ─────────────── static data ─────────────── */

const EXAMS: readonly ExamEntry[] = [
  {
    id: 1,
    title: '토익 LC 모의고사 Set 7',
    pillLabel: 'EXAM TODAY',
    pillVariant: 'terra',
    meta: '제한 시간 45분 · 100문항',
    isPrimary: true,
    isLocked: false,
  },
  {
    id: 2,
    title: 'RC 실전 모의고사 Set 3',
    pillLabel: '잠김',
    pillVariant: 'muted',
    meta: '제한 시간 75분 · 100문항',
    isPrimary: false,
    isLocked: true,
  },
];

const SCORES: readonly ScoreEntry[] = [
  { id: 1, date: 'APR 27', examName: '토익 LC 모의고사 Set 6', score: '88', passed: true },
  { id: 2, date: 'APR 24', examName: 'RC 실전 모의고사 Set 2', score: '76', passed: true },
  { id: 3, date: 'APR 21', examName: '토익 LC 모의고사 Set 5', score: '62', passed: false },
  { id: 4, date: 'APR 18', examName: 'Part 5 문법 집중', score: '90', passed: true },
  { id: 5, date: 'APR 15', examName: 'RC 실전 모의고사 Set 1', score: '71', passed: true },
];

const WRONG_ANSWERS: readonly WrongEntry[] = [
  {
    id: 1,
    qNum: 23,
    examName: '토익 LC 모의고사 Set 6',
    excerpt: 'The manager ___ all documents before the important meeting.',
    myAnswer: '(A) reviews',
    correctAnswer: '(B) reviewed',
  },
  {
    id: 2,
    qNum: 47,
    examName: 'RC 실전 모의고사 Set 2',
    excerpt: 'The proposal must be submitted ___ Friday afternoon.',
    myAnswer: '(A) until',
    correctAnswer: '(B) by',
  },
  {
    id: 3,
    qNum: 12,
    examName: '토익 LC 모의고사 Set 5',
    excerpt: 'All employees are ___ to complete the training by month-end.',
    myAnswer: '(C) requiring',
    correctAnswer: '(B) required',
  },
  {
    id: 4,
    qNum: 58,
    examName: 'RC 실전 모의고사 Set 2',
    excerpt: 'The new policy applies ___ of department or position.',
    myAnswer: '(C) regarding',
    correctAnswer: '(A) regardless',
  },
];

/* ─────────────── component ─────────────── */

export default function MobileExam() {
  return (
    <main
      style={{
        width: '100%',
        minHeight: '100%',
        background: 'var(--bg)',
        padding: 'var(--sp-4) var(--sp-6) var(--sp-10)',
        fontFamily: 'var(--font-body)',
        color: 'var(--ink)',
      }}
    >
      {/* ── Header ── */}
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 'var(--text-h1)',
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          margin: '0 0 var(--sp-6)',
          color: 'var(--ink)',
        }}
      >
        시험
      </h1>

      {/* ── 오늘의 시험 섹션 ── */}
      <section aria-label="오늘의 시험" style={{ marginBottom: 'var(--sp-8)' }}>
        {/* mono label + heading */}
        <div style={{ marginBottom: 'var(--sp-3)' }}>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-label)',
              letterSpacing: '0.18em',
              color: 'var(--muted)',
              textTransform: 'uppercase',
              marginBottom: 'var(--sp-1)',
            }}
          >
            TODAY
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'var(--text-h2)',
              letterSpacing: '-0.015em',
              lineHeight: 1.2,
              margin: 0,
              color: 'var(--ink)',
            }}
          >
            오늘의 시험
          </h2>
        </div>

        {/* 시험 카드 목록 */}
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
          {EXAMS.map((exam) => (
            <li key={exam.id}>
              <article style={{ opacity: exam.isLocked ? 0.55 : 1 }}>
                <Card elevation="1" padding="lg">
                  {/* meta row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 'var(--sp-3)',
                    }}
                  >
                    <Pill variant={exam.pillVariant} size="sm">
                      {exam.pillLabel}
                    </Pill>
                    {exam.isLocked && (
                      <Icon name="lock" size={16} color="var(--muted)" />
                    )}
                  </div>

                  {/* 시험명 */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: 'var(--text-h2)',
                      letterSpacing: '-0.02em',
                      lineHeight: 1.2,
                      margin: '0 0 var(--sp-2)',
                      color: exam.isPrimary ? 'var(--ink)' : 'var(--ink-soft)',
                    }}
                  >
                    {exam.title}
                  </h3>

                  {/* 메타 캡션 */}
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-data)',
                      letterSpacing: '0.08em',
                      color: 'var(--muted)',
                      margin: '0 0 var(--sp-4)',
                    }}
                  >
                    {exam.meta}
                  </p>

                  {/* 시험 시작 버튼 */}
                  {!exam.isLocked && (
                    <Button variant="primary" size="lg" fullWidth type="button">
                      시험 시작
                    </Button>
                  )}
                </Card>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* ── 최근 성적 섹션 ── */}
      <section
        aria-label="최근 성적"
        style={{ marginBottom: 'var(--sp-8)', position: 'relative' }}
      >
        {/* heading row — Stamp absolute top-right */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: 'var(--sp-4)',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'var(--text-h2)',
              letterSpacing: '-0.015em',
              lineHeight: 1.2,
              margin: 0,
              color: 'var(--ink)',
            }}
          >
            최근 성적
          </h2>
          {/* Stamp — 페이지 단위 1개 max */}
          <div style={{ marginTop: 'var(--sp-1)' }}>
            <Stamp variant="terracotta" rotation={4} animateOnMount>
              이번 주 PASS
            </Stamp>
          </div>
        </div>

        {/* 성적 히스토리 */}
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)' }}>
          {SCORES.map((row) => (
            <li key={row.id}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'var(--bg-soft)',
                  borderRadius: 'var(--radius-card)',
                  border: '1px solid var(--line)',
                  padding: 'var(--sp-3) var(--sp-4)',
                  boxShadow: 'var(--shadow-1)',
                }}
              >
                {/* 좌: 날짜 + 시험명 */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-data)',
                      letterSpacing: '0.08em',
                      color: 'var(--muted)',
                      marginBottom: 'var(--sp-1)',
                    }}
                  >
                    {row.date}
                  </span>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 500,
                      fontSize: 'var(--text-caption)',
                      color: 'var(--ink-soft)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {row.examName}
                  </span>
                </div>

                {/* 우: 점수 + PASS/FAIL Pill */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--sp-2)',
                    flexShrink: 0,
                    marginLeft: 'var(--sp-3)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: 'var(--text-h2)',
                      letterSpacing: '-0.03em',
                      color: 'var(--terra)',
                    }}
                  >
                    {row.score}
                  </span>
                  <Pill variant={row.passed ? 'terra-soft' : 'muted'} size="sm">
                    {row.passed ? 'PASS' : 'FAIL'}
                  </Pill>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── 오답 노트 섹션 ── */}
      <section aria-label="오답 노트">
        {/* heading + mono 부제 */}
        <div style={{ marginBottom: 'var(--sp-4)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'var(--text-h2)',
              letterSpacing: '-0.015em',
              lineHeight: 1.2,
              margin: '0 0 var(--sp-1)',
              color: 'var(--ink)',
            }}
          >
            오답 노트
          </h2>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              letterSpacing: '0.08em',
              color: 'var(--muted)',
              textTransform: 'uppercase',
            }}
          >
            WRONG ANSWERS · 12
          </span>
        </div>

        {/* 오답 항목 */}
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
          {WRONG_ANSWERS.map((item) => (
            <li key={item.id}>
              <article>
                <Card elevation="1" padding="md">
                  {/* 문제 번호 + 시험명 */}
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-data)',
                      letterSpacing: '0.1em',
                      color: 'var(--muted)',
                      textTransform: 'uppercase',
                      margin: '0 0 var(--sp-2)',
                    }}
                  >
                    Q {item.qNum} · {item.examName}
                  </p>

                  {/* 문제 발췌 — italic */}
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontStyle: 'italic',
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: 'var(--ink)',
                      margin: '0 0 var(--sp-3)',
                      textWrap: 'pretty',
                    }}
                  >
                    {item.excerpt}
                  </p>

                  {/* 정답 vs 내 답 */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-1)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 'var(--text-data)',
                          letterSpacing: '0.1em',
                          color: 'var(--muted)',
                          textTransform: 'uppercase',
                          minWidth: 44,
                        }}
                      >
                        내 답
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: 'var(--text-caption)',
                          color: 'var(--muted)',
                          textDecoration: 'line-through',
                        }}
                      >
                        {item.myAnswer}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 'var(--text-data)',
                          letterSpacing: '0.1em',
                          color: 'var(--muted)',
                          textTransform: 'uppercase',
                          minWidth: 44,
                        }}
                      >
                        정답
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontWeight: 700,
                          fontSize: 'var(--text-caption)',
                          color: 'var(--terra)',
                        }}
                      >
                        {item.correctAnswer}
                      </span>
                    </div>
                  </div>
                </Card>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
