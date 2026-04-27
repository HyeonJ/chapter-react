/**
 * AdminBooks — /admin/books
 *
 * Admin Joyful Lite 규칙:
 *   - Stamp 금지, Pill만 사용
 *   - terra는 primary CTA + active filter pill 한정
 *   - Table: 수직 grid line 금지, zebra 금지, drop shadow 금지
 *   - BookCover: publisher color mapping 활용 (size="xs")
 *   - 시맨틱: <section>, <h2>, div[role="search"]
 */

import React, { useState } from 'react';
import Table, { type Column } from '@/components/web/Table';
import BookCover, { type BookCoverColor } from '@/components/domain/BookCover';
import Pill from '@/components/ui/Pill';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Input from '@/components/ui/Input';

/* ─── Types ─────────────────────────────────────────────────────────────── */

type BookStatus = '판매중' | '예약발행' | '품절' | '숨김';
type DrmStatus = '적용' | '미적용';

interface BookRow {
  readonly id: string;
  readonly cover: {
    readonly color: BookCoverColor;
    readonly title: string;
  };
  readonly title: string;
  readonly author: string;
  readonly status: BookStatus;
  readonly price: number;
  readonly drm: DrmStatus;
}

/* ─── Dummy Data ─────────────────────────────────────────────────────────── */

const BOOKS: readonly BookRow[] = [
  {
    id: 'b01',
    cover: { color: 'terra', title: '해커스 토익 RC 1200제' },
    title: '해커스 토익 RC 1200제',
    author: '해커스 어학연구소',
    status: '판매중',
    price: 19800,
    drm: '적용',
  },
  {
    id: 'b02',
    cover: { color: 'deepRed', title: 'YBM 토익 정기시험 기출문제' },
    title: 'YBM 토익 정기시험 기출문제집',
    author: 'YBM 편집부',
    status: '판매중',
    price: 18500,
    drm: '적용',
  },
  {
    id: 'b03',
    cover: { color: 'sage', title: '시나공 토익 VOCA 22000' },
    title: '시나공 토익 VOCA 22000',
    author: '길벗 편집팀',
    status: '판매중',
    price: 15900,
    drm: '미적용',
  },
  {
    id: 'b04',
    cover: { color: 'ink', title: 'ETS TOEIC 공식 문제집 Vol.1' },
    title: 'ETS TOEIC 공식 문제집 Vol.1',
    author: 'ETS',
    status: '판매중',
    price: 22000,
    drm: '적용',
  },
  {
    id: 'b05',
    cover: { color: 'terra', title: '해커스 토익 실전 1000제 LC' },
    title: '해커스 토익 실전 1000제 LC',
    author: '해커스 어학연구소',
    status: '예약발행',
    price: 18000,
    drm: '적용',
  },
  {
    id: 'b06',
    cover: { color: 'olive', title: '김대균 토익 BASIC' },
    title: '김대균 토익 BASIC',
    author: '김대균',
    status: '숨김',
    price: 0,
    drm: '미적용',
  },
  {
    id: 'b07',
    cover: { color: 'slate', title: '시원스쿨 토익 750+' },
    title: '시원스쿨 토익 750+',
    author: '시원스쿨 연구소',
    status: '판매중',
    price: 17500,
    drm: '적용',
  },
  {
    id: 'b08',
    cover: { color: 'slate', title: '파고다 토익 VOCA' },
    title: '파고다 토익 VOCA',
    author: '파고다 어학원',
    status: '판매중',
    price: 14800,
    drm: '미적용',
  },
  {
    id: 'b09',
    cover: { color: 'ink', title: 'ETS TOEIC 공식 Vol.3' },
    title: 'ETS TOEIC 정기시험 1000제 Vol.3',
    author: 'ETS',
    status: '품절',
    price: 22000,
    drm: '적용',
  },
  {
    id: 'b10',
    cover: { color: 'deepRed', title: 'YBM 토플 IBT 실전' },
    title: 'YBM 토플 IBT 실전 모의고사',
    author: 'YBM 편집부',
    status: '판매중',
    price: 24000,
    drm: '적용',
  },
  {
    id: 'b11',
    cover: { color: 'sage', title: '길벗 JLPT N2 한권으로 합격' },
    title: '길벗 JLPT N2 한권으로 합격',
    author: '길벗 일본어 연구팀',
    status: '판매중',
    price: 20000,
    drm: '적용',
  },
  {
    id: 'b12',
    cover: { color: 'olive', title: '길벗이지톡 OPIc IM 공략' },
    title: '길벗이지톡 OPIc IM 공략집',
    author: '이현석',
    status: '예약발행',
    price: 16900,
    drm: '미적용',
  },
  {
    id: 'b13',
    cover: { color: 'terra', title: '해커스 스타트 RC' },
    title: '해커스 토익 스타트 RC',
    author: '해커스 어학연구소',
    status: '판매중',
    price: 15000,
    drm: '적용',
  },
];

/* ─── Filter labels ──────────────────────────────────────────────────────── */

const FILTERS = ['전체', '판매중', '예약발행', '품절', '숨김'] as const;
type Filter = (typeof FILTERS)[number];

/* ─── Status → Pill variant ─────────────────────────────────────────────── */

const STATUS_PILL_VARIANT: Record<BookStatus, React.ComponentProps<typeof Pill>['variant']> = {
  판매중:  'terra-soft',
  예약발행: 'butter',
  품절:    'muted',
  숨김:    'muted',
};

/* ─── Price formatter ───────────────────────────────────────────────────── */

function formatPrice(price: number): string {
  if (price === 0) return '—';
  return `₩${price.toLocaleString('ko-KR')}`;
}

/* ─── Pagination ────────────────────────────────────────────────────────── */

const PAGE_SIZE = 13;

function Pagination({
  total,
  page,
  pageSize,
  onPage,
}: {
  readonly total: number;
  readonly page: number;
  readonly pageSize: number;
  readonly onPage: (p: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <nav
      aria-label="페이지 이동"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 16,
        borderTop: '1px solid var(--line)',
        marginTop: 4,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {total}건 · {page} / {totalPages} 페이지
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
          aria-label="이전 페이지"
          style={{
            width: 32,
            height: 32,
            borderRadius: 'var(--radius-chip)',
            border: '1px solid var(--line)',
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: page <= 1 ? 'not-allowed' : 'pointer',
            opacity: page <= 1 ? 0.4 : 1,
            color: 'var(--ink)',
          }}
        >
          <span style={{ display: 'inline-flex', transform: 'rotate(180deg)' }}>
            <Icon name="chevron-right" size={14} color="var(--ink)" />
          </span>
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPage(p)}
            aria-label={`${p} 페이지`}
            aria-current={p === page ? 'page' : undefined}
            style={{
              width: 32,
              height: 32,
              borderRadius: 'var(--radius-chip)',
              border: p === page ? '1px solid var(--terra)' : '1px solid var(--line)',
              background: p === page ? 'var(--terra-bg)' : 'transparent',
              color: p === page ? 'var(--terra)' : 'var(--ink)',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-data)',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPage(page + 1)}
          aria-label="다음 페이지"
          style={{
            width: 32,
            height: 32,
            borderRadius: 'var(--radius-chip)',
            border: '1px solid var(--line)',
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: page >= totalPages ? 'not-allowed' : 'pointer',
            opacity: page >= totalPages ? 0.4 : 1,
            color: 'var(--ink)',
          }}
        >
          <Icon name="chevron-right" size={14} color="var(--ink)" />
        </button>
      </div>
    </nav>
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────── */

export default function AdminBooks() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<Filter>('전체');
  const [page, setPage] = useState(1);

  /* filter */
  const filtered = BOOKS.filter((b) => {
    const matchFilter =
      activeFilter === '전체' || b.status === (activeFilter as BookStatus);
    const q = search.trim().toLowerCase();
    const matchSearch =
      q === '' || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  /* paginate */
  const pageStart = (page - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  /* reset to page 1 on filter/search change */
  function handleFilter(f: Filter) {
    setActiveFilter(f);
    setPage(1);
  }
  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
    setPage(1);
  }

  /* ── Table columns ── */
  const columns: readonly Column<BookRow>[] = [
    {
      key: 'cover',
      label: '커버',
      render: (row) => (
        <BookCover
          color={row.cover.color}
          title={row.cover.title}
          size="xs"
        />
      ),
    },
    {
      key: 'title',
      label: '제목',
      render: (row) => (
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'var(--ink)',
            fontWeight: 500,
          }}
        >
          {row.title}
        </span>
      ),
    },
    {
      key: 'author',
      label: '저자',
      render: (row) => (
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: 'var(--ink-soft)',
          }}
        >
          {row.author}
        </span>
      ),
    },
    {
      key: 'status',
      label: '상태',
      render: (row) => (
        <Pill variant={STATUS_PILL_VARIANT[row.status]} size="sm">
          {row.status}
        </Pill>
      ),
    },
    {
      key: 'price',
      label: '가격',
      align: 'right',
      mono: true,
      render: (row) => (
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            letterSpacing: 'var(--ls-data)',
            color: row.price === 0 ? 'var(--muted)' : 'var(--ink)',
          }}
        >
          {formatPrice(row.price)}
        </span>
      ),
    },
    {
      key: 'drm',
      label: 'DRM',
      render: (row) => (
        <Pill
          variant={row.drm === '적용' ? 'terra-soft' : 'muted'}
          size="sm"
        >
          {row.drm}
        </Pill>
      ),
    },
  ];

  return (
    <section
      id="admin-books"
      aria-labelledby="admin-books-heading"
      style={{ fontFamily: 'var(--font-body)' }}
    >
      {/* ── Page Header ── */}
      <header style={{ marginBottom: 24 }}>
        <h2
          id="admin-books-heading"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-h2)',
            fontWeight: 700,
            letterSpacing: 'var(--ls-head)',
            color: 'var(--ink)',
            margin: 0,
          }}
        >
          도서
        </h2>
        <p
          style={{
            marginTop: 4,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            color: 'var(--muted)',
            letterSpacing: 'var(--ls-data)',
            textTransform: 'uppercase',
          }}
        >
          총 1,247권
        </p>
      </header>

      {/* ── Action Bar ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 20,
          flexWrap: 'wrap',
        }}
      >
        {/* Search */}
        <div role="search" style={{ width: 240, flexShrink: 0 }}>
          <Input
            variant="search"
            size="sm"
            leadingIcon="search"
            placeholder="제목·저자 검색"
            value={search}
            onChange={handleSearch}
            aria-label="도서 검색"
          />
        </div>

        {/* Filter Pill Group */}
        <div
          role="group"
          aria-label="도서 상태 필터"
          style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1 }}
        >
          {FILTERS.map((f) => {
            const isActive = f === activeFilter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => handleFilter(f)}
                aria-pressed={isActive}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-pill)',
                  border: isActive
                    ? '1px solid var(--terra)'
                    : '1px solid var(--line)',
                  background: isActive ? 'var(--terra-bg)' : 'transparent',
                  color: isActive ? 'var(--terra)' : 'var(--muted)',
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-caption)',
                  fontWeight: 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition:
                    'background-color var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth)',
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* New Book Button */}
        <Button
          variant="primary"
          size="sm"
          leadingIcon="plus"
          aria-label="새 도서 등록"
        >
          새 도서
        </Button>
      </div>

      {/* ── Table ── */}
      <div
        style={{
          background: 'var(--bg-soft)',
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius-card)',
          overflow: 'hidden',
          /* No drop shadow on table — spec Don't */
        }}
      >
        <div style={{ padding: '0 4px' }}>
          <Table<BookRow>
            columns={columns}
            rows={pageRows}
            density="default"
          />
        </div>

        {/* ── Pagination ── */}
        <div style={{ padding: '12px 20px 16px' }}>
          <Pagination
            total={filtered.length}
            page={page}
            pageSize={PAGE_SIZE}
            onPage={setPage}
          />
        </div>
      </div>
    </section>
  );
}
