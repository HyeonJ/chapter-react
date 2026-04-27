/**
 * MobileNotes — /mobile/notes
 *
 * Mobile Notes screen (393px design base).
 * Renders inside MobileLayout (provides max-width 480px + TabBar).
 *
 * Sections (top → bottom):
 *   1. Header — <h1> '노트' + mono caption 'TOTAL 24'
 *   2. Filter chips — 가로 스크롤 Pill 그룹 (전체/북마크/하이라이트/메모/단어)
 *   3. Note card list — 7개 <article> in <Card padding="md">
 *      - meta row: Pill (노트 종류) + mono 출처
 *      - quote/term: italic blockquote 또는 mono 단어 정의
 *      - foot row: mono 날짜 + chevron-right Icon
 *
 * brand guardrails enforced:
 *   ✓ Stamp 0개 (노트 페이지는 Stamp 없음)
 *   ✓ ReaderHighlight 사용 안 함 (Reader 전용)
 *   ✓ blockquote로 인용문 시맨틱 처리
 *   ✓ Pill / Card / Icon import 사용 (required_imports 준수)
 *   ✓ TabBar 직접 import 없음 (MobileLayout이 제공)
 *   ✓ drop shadow max --shadow-1
 *   ✓ purple/magenta/cold tech-blue/neon lime 금지
 *   ✓ 토큰 전용 색상
 */

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Pill from '@/components/ui/Pill';
import Icon from '@/components/ui/Icon';

/* ─────────────── types ─────────────── */

type NoteType = 'highlight' | 'bookmark' | 'memo' | 'vocab';
type FilterKey = 'all' | NoteType;

interface NoteEntry {
  readonly id: number;
  readonly type: NoteType;
  readonly source: string;
  readonly quote?: string;
  readonly translation?: string;
  readonly memo?: string;
  readonly vocabKey?: string;
  readonly vocabVal?: string;
  readonly date: string;
}

/* ─────────────── static data ─────────────── */

const FILTERS: ReadonlyArray<{ k: FilterKey; label: string }> = [
  { k: 'all',       label: '전체' },
  { k: 'bookmark',  label: '북마크' },
  { k: 'highlight', label: '하이라이트' },
  { k: 'memo',      label: '메모' },
  { k: 'vocab',     label: '단어' },
];

const NOTES: readonly NoteEntry[] = [
  {
    id: 1,
    type: 'highlight',
    source: '해커스 토익 RC · Ch.7 p.142',
    quote: 'regardless of department',
    translation: '부서에 관계없이',
    date: '2026.04.27 14:23',
  },
  {
    id: 2,
    type: 'highlight',
    source: '해커스 토익 RC · Ch.7 p.89',
    quote: 'in light of the new regulations',
    translation: '새로운 규정을 감안하여',
    date: '2026.04.25 11:05',
  },
  {
    id: 3,
    type: 'bookmark',
    source: 'YBM 기출문제집 · p.210',
    quote: 'pending approval',
    translation: '승인 대기 중',
    date: '2026.04.24 09:40',
  },
  {
    id: 4,
    type: 'memo',
    source: 'YBM 기출문제집 · p.210',
    memo: '계약서·결재 지문에서 pending approval 자주 등장. "awaiting authorization"과 세트로 외우기.',
    date: '2026.04.24 09:45',
  },
  {
    id: 5,
    type: 'vocab',
    source: '시나공 VOCA 22000 · p.34',
    vocabKey: 'comply with',
    vocabVal: '= adhere to, follow. 규정·정책 동사구로 묶어 외우기.',
    date: '2026.04.23 20:11',
  },
  {
    id: 6,
    type: 'highlight',
    source: '해커스 토익 RC · Ch.6 p.156',
    quote: 'furthermore',
    translation: '게다가, 더욱이',
    date: '2026.04.22 18:30',
  },
  {
    id: 7,
    type: 'vocab',
    source: '시나공 VOCA 22000 · p.58',
    vocabKey: 'incorporate',
    vocabVal: '= include, integrate. 비즈니스 문서에서 "통합하다" 의미로 빈출.',
    date: '2026.04.21 16:55',
  },
];

/* ─────────────── pill variant mapping ─────────────── */

const TYPE_PILL_VARIANT: Record<NoteType, 'terra' | 'butter' | 'muted' | 'terra-soft'> = {
  highlight: 'terra',
  bookmark:  'butter',
  memo:      'terra-soft',
  vocab:     'muted',
};

const TYPE_LABEL: Record<NoteType, string> = {
  highlight: 'HIGHLIGHT',
  bookmark:  'BOOKMARK',
  memo:      'MEMO',
  vocab:     '단어',
};

/* ─────────────── sub-components ─────────────── */

interface NoteCardProps {
  readonly note: NoteEntry;
}

function NoteCard({ note }: NoteCardProps): React.ReactElement {
  return (
    <article
      aria-label={`${TYPE_LABEL[note.type]} 노트 — ${note.source}`}
      style={{ marginBottom: 'var(--sp-3)' }}
    >
      <Card elevation="1" padding="md">
        {/* meta row: note-type pill + source */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--sp-2)',
            marginBottom: 'var(--sp-3)',
          }}
        >
          <Pill variant={TYPE_PILL_VARIANT[note.type]} size="sm">
            {TYPE_LABEL[note.type]}
          </Pill>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              fontWeight: 500,
              color: 'var(--muted)',
              letterSpacing: 'var(--ls-data)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {note.source}
          </span>
        </div>

        {/* quote block — HIGHLIGHT / BOOKMARK */}
        {(note.type === 'highlight' || note.type === 'bookmark') && note.quote && (
          <blockquote
            style={{
              margin: '0 0 var(--sp-2) 0',
              padding: 0,
              borderLeft: 'none',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-body)',
                fontWeight: 600,
                fontStyle: 'italic',
                color: 'var(--ink-soft)',
                lineHeight: 'var(--lh-body)',
                margin: '0 0 var(--sp-1) 0',
              }}
            >
              &ldquo;{note.quote}&rdquo;
            </p>
            {note.translation && (
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-caption)',
                  fontWeight: 500,
                  color: 'var(--muted)',
                  margin: 0,
                  letterSpacing: '-0.01em',
                }}
              >
                {note.translation}
              </p>
            )}
          </blockquote>
        )}

        {/* memo block — MEMO */}
        {note.type === 'memo' && note.memo && (
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-body)',
              fontWeight: 500,
              color: 'var(--ink-soft)',
              lineHeight: 'var(--lh-body)',
              margin: '0 0 var(--sp-2) 0',
            }}
          >
            {note.memo}
          </p>
        )}

        {/* vocab block — 단어 */}
        {note.type === 'vocab' && note.vocabKey && (
          <dl
            style={{
              margin: '0 0 var(--sp-2) 0',
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--sp-1)',
            }}
          >
            <div style={{ display: 'flex', gap: 'var(--sp-2)', alignItems: 'baseline' }}>
              <dt
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-body)',
                  fontWeight: 700,
                  color: 'var(--ink)',
                  letterSpacing: 'var(--ls-data)',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {note.vocabKey}
              </dt>
              <dd
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-caption)',
                  fontWeight: 500,
                  color: 'var(--ink-soft)',
                  margin: 0,
                  lineHeight: 'var(--lh-body)',
                }}
              >
                {note.vocabVal}
              </dd>
            </div>
          </dl>
        )}

        {/* footer row: date + chevron */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 'var(--sp-2)',
            borderTop: '1px solid var(--line)',
            marginTop: 'var(--sp-1)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              fontWeight: 500,
              color: 'var(--muted)',
              letterSpacing: 'var(--ls-data)',
            }}
          >
            {note.date}
          </span>
          <button
            type="button"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              /* min tap target */
              minWidth: 44,
              minHeight: 44,
              color: 'var(--muted)',
            }}
            aria-label="노트 상세 보기"
          >
            <Icon name="chevron-right" size={16} color="var(--muted)" />
          </button>
        </div>
      </Card>
    </article>
  );
}

/* ─────────────── main page ─────────────── */

export default function MobileNotes(): React.ReactElement {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filtered =
    activeFilter === 'all'
      ? NOTES
      : NOTES.filter((n) => n.type === activeFilter);

  return (
    <main
      style={{
        width: '100%',
        padding: '16px 20px 24px',
        fontFamily: 'var(--font-body)',
        color: 'var(--ink)',
        WebkitFontSmoothing: 'antialiased',
        textRendering: 'optimizeLegibility',
      }}
    >
      {/* ── 1. Header ── */}
      <header style={{ marginTop: 8, marginBottom: 'var(--sp-4)' }}>
        <h1
          style={{
            fontFamily: 'var(--font-body)', /* Pretendard 800 — Korean display */
            fontWeight: 800,
            fontSize: 'var(--text-h1)',
            letterSpacing: 'var(--ls-head)',
            lineHeight: 'var(--lh-head)',
            color: 'var(--ink)',
            margin: '0 0 var(--sp-1) 0',
          }}
        >
          노트
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            fontWeight: 500,
            color: 'var(--muted)',
            letterSpacing: 'var(--ls-label)',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          TOTAL 24
        </p>
      </header>

      {/* ── 2. Filter chips ── */}
      <nav
        aria-label="노트 필터"
        style={{
          display: 'flex',
          gap: 'var(--sp-2)',
          overflowX: 'auto',
          paddingBottom: 'var(--sp-1)',
          marginBottom: 'var(--sp-4)',
          /* hide scrollbar visually but remain scrollable */
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        } as React.CSSProperties}
      >
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.k;
          return (
            <button
              key={f.k}
              type="button"
              onClick={() => setActiveFilter(f.k)}
              aria-pressed={isActive}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px 14px',
                borderRadius: 'var(--radius-pill)',
                border: isActive ? '1px solid var(--terra)' : '1px solid var(--line)',
                background: isActive ? 'var(--terra)' : 'transparent',
                color: isActive ? 'var(--bg)' : 'var(--ink)',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-caption)',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                cursor: 'pointer',
                /* min tap target */
                minHeight: 44,
                transition: `background-color var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth)`,
              }}
            >
              {f.label}
            </button>
          );
        })}
      </nav>

      {/* ── 3. Note card list ── */}
      <section aria-label="노트 목록">
        <h2
          className="sr-only"
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            whiteSpace: 'nowrap',
          }}
        >
          {activeFilter === 'all' ? '전체 노트' : `${FILTERS.find(f => f.k === activeFilter)?.label} 노트`}
        </h2>

        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '48px 0',
              color: 'var(--muted)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-body)',
                fontWeight: 500,
                fontStyle: 'italic',
                margin: 0,
              }}
            >
              이 카테고리에 노트가 없습니다.
            </p>
          </div>
        ) : (
          filtered.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))
        )}
      </section>
    </main>
  );
}
