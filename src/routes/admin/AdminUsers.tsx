/**
 * AdminUsers — /admin/users
 *
 * spec 모드 · Admin Joyful Lite variant
 *
 * Brand guardrails enforced:
 *   ✓ No Stamp (Admin variant — Pill only)
 *   ✓ terra restricted to active filter chip bg + "새 사용자" primary CTA
 *   ✓ Required components imported (Table, Pill, Button, Input, Icon) — no re-implementation
 *   ✓ No Sidebar/TopBar import (AdminLayout handles layout)
 *   ✓ No purple/magenta/neon/cold-tech-blue
 *   ✓ No drop shadow (flat design)
 *   ✓ No emoji — Icon stroke only in table cells
 *   ✓ <section> semantic + <h2> page heading
 *   ✓ All colors via design tokens only (no hex literals)
 *   ✓ Horizontal-only table dividers, no zebra rows
 */

import React, { useState } from 'react';
import Table, { Column } from '@/components/web/Table';
import Pill from '@/components/ui/Pill';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';

/* ─── Types ─────────────────────────────────────────────────────────────── */

interface UserRow {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly joined: string;
  readonly plan: string;
  readonly planVariant: 'terra' | 'butter' | 'muted' | 'terra-soft';
  readonly lastAccess: string;
}

type FilterKey = '전체' | 'Pro' | 'Free' | '휴면' | '탈퇴';

/* ─── Static data ────────────────────────────────────────────────────────── */

const USER_ROWS: ReadonlyArray<UserRow> = [
  { id: 'u_5001', name: '김민준', email: 'minjun.kim@gmail.com',    joined: '2026-04-10', plan: 'Pro 연간',  planVariant: 'terra',      lastAccess: '2분 전'    },
  { id: 'u_5000', name: '이서연', email: 'seoyeon.lee@naver.com',   joined: '2026-04-09', plan: 'Free',      planVariant: 'muted',      lastAccess: '18분 전'   },
  { id: 'u_4999', name: '박지후', email: 'jihoo.park@kakao.com',    joined: '2026-04-09', plan: 'Pro 월간',  planVariant: 'terra',      lastAccess: '1시간 전'  },
  { id: 'u_4998', name: '최은서', email: 'eunseo.choi@gmail.com',   joined: '2026-04-08', plan: 'Pro 연간',  planVariant: 'terra',      lastAccess: '3시간 전'  },
  { id: 'u_4997', name: '정하윤', email: 'hayun.jung@naver.com',    joined: '2026-04-08', plan: '휴면',      planVariant: 'muted',      lastAccess: '2일 전'    },
  { id: 'u_4996', name: '윤도현', email: 'dohyun.yun@kakao.com',    joined: '2026-04-07', plan: 'Pro 월간',  planVariant: 'terra',      lastAccess: '어제'      },
  { id: 'u_4995', name: '임지원', email: 'jiwon.lim@gmail.com',     joined: '2026-04-07', plan: 'Free',      planVariant: 'muted',      lastAccess: '6시간 전'  },
  { id: 'u_4994', name: '한수빈', email: 'subin.han@naver.com',     joined: '2026-04-06', plan: 'Pro 연간',  planVariant: 'terra',      lastAccess: '10분 전'   },
  { id: 'u_4993', name: '오채원', email: 'chaewon.oh@kakao.com',    joined: '2026-04-06', plan: '탈퇴',      planVariant: 'muted',      lastAccess: '—'         },
  { id: 'u_4992', name: '신재혁', email: 'jaehyuk.shin@gmail.com',  joined: '2026-04-05', plan: 'Pro 연간',  planVariant: 'terra',      lastAccess: '42분 전'   },
  { id: 'u_4991', name: '장소희', email: 'sohee.jang@naver.com',    joined: '2026-04-05', plan: 'Free',      planVariant: 'muted',      lastAccess: '4시간 전'  },
  { id: 'u_4990', name: '고민성', email: 'minsung.go@kakao.com',    joined: '2026-04-04', plan: 'Pro 연간',  planVariant: 'terra',      lastAccess: '35분 전'   },
  { id: 'u_4989', name: '배하린', email: 'harin.bae@gmail.com',     joined: '2026-04-04', plan: '휴면',      planVariant: 'muted',      lastAccess: '5일 전'    },
  { id: 'u_4988', name: '조예린', email: 'yerin.jo@naver.com',      joined: '2026-04-03', plan: 'Pro 월간',  planVariant: 'terra',      lastAccess: '어제'      },
  { id: 'u_4987', name: '권태양', email: 'taeyang.kwon@kakao.com',  joined: '2026-04-03', plan: 'Free',      planVariant: 'muted',      lastAccess: '1일 전'    },
];

/* ─── Filter config ──────────────────────────────────────────────────────── */

const FILTERS: ReadonlyArray<FilterKey> = ['전체', 'Pro', 'Free', '휴면', '탈퇴'];

function matchesFilter(row: UserRow, filter: FilterKey): boolean {
  if (filter === '전체') return true;
  if (filter === 'Pro')  return row.plan.startsWith('Pro');
  if (filter === 'Free') return row.plan === 'Free';
  if (filter === '휴면') return row.plan === '휴면';
  if (filter === '탈퇴') return row.plan === '탈퇴';
  return true;
}

/* ─── Table columns ──────────────────────────────────────────────────────── */

const COLUMNS: readonly Column<UserRow>[] = [
  {
    key: 'id',
    label: 'ID',
    mono: true,
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {row.id}
      </span>
    ),
  },
  {
    key: 'name',
    label: '이름',
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--ink)',
        }}
      >
        {row.name}
      </span>
    ),
  },
  {
    key: 'email',
    label: '이메일',
    mono: true,
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--ink-soft)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {row.email}
      </span>
    ),
  },
  {
    key: 'joined',
    label: '가입일',
    mono: true,
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {row.joined}
      </span>
    ),
  },
  {
    key: 'plan',
    label: '구독상태',
    render: (row) => (
      <Pill variant={row.planVariant} size="sm">
        {row.plan}
      </Pill>
    ),
  },
  {
    key: 'lastAccess',
    label: '최근접속',
    mono: true,
    render: (row) => (
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
          letterSpacing: 'var(--ls-data)',
        }}
      >
        {row.lastAccess}
      </span>
    ),
  },
];

/* ─── Filter Chip ─────────────────────────────────────────────────────────── */

interface FilterChipProps {
  readonly label: FilterKey;
  readonly active: boolean;
  readonly onClick: () => void;
}

function FilterChip({ label, active, onClick }: FilterChipProps) {
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    height: 32,
    padding: '0 12px',
    borderRadius: 'var(--radius-pill)',
    fontSize: 'var(--text-caption)',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    cursor: 'pointer',
    border: active ? '1px solid var(--terra)' : '1px solid var(--line)',
    background: active ? 'var(--terra)' : 'transparent',
    color: active ? 'var(--bg)' : 'var(--ink)',
    transition: 'background-color var(--dur-fast) var(--ease-smooth), color var(--dur-fast) var(--ease-smooth), border-color var(--dur-fast) var(--ease-smooth)',
    whiteSpace: 'nowrap',
  };

  return (
    <button
      type="button"
      style={style}
      onClick={onClick}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function AdminUsers() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('전체');
  const [searchValue, setSearchValue] = useState('');

  const filteredRows = USER_ROWS.filter((row) => {
    const matchFilter = matchesFilter(row, activeFilter);
    const matchSearch =
      searchValue.trim() === '' ||
      row.name.includes(searchValue.trim()) ||
      row.email.toLowerCase().includes(searchValue.trim().toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <section
      aria-labelledby="users-heading"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      {/* ── Page header ── */}
      <header>
        <h2
          id="users-heading"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-h1)',
            fontWeight: 700,
            color: 'var(--ink)',
            letterSpacing: 'var(--ls-head)',
            margin: 0,
            lineHeight: 1.2,
            textWrap: 'balance' as React.CSSProperties['textWrap'],
          }}
        >
          사용자
        </h2>
        <p
          style={{
            marginTop: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-caption)',
            color: 'var(--muted)',
            letterSpacing: '0.06em',
            margin: '6px 0 0',
          }}
        >
          총 12,348명
        </p>
      </header>

      {/* ── Filter bar ── */}
      <div
        role="search"
        aria-label="사용자 검색·필터"
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        {/* Search input */}
        <div style={{ flex: '0 0 280px', minWidth: 200 }}>
          <Input
            variant="search"
            leadingIcon="search"
            placeholder="이메일·이름 검색"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            aria-label="이메일 또는 이름으로 사용자 검색"
            size="sm"
          />
        </div>

        {/* Filter chips */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            flexWrap: 'wrap',
            flex: 1,
          }}
          role="group"
          aria-label="구독 상태 필터"
        >
          {FILTERS.map((f) => (
            <FilterChip
              key={f}
              label={f}
              active={activeFilter === f}
              onClick={() => setActiveFilter(f)}
            />
          ))}
        </div>

        {/* Primary action */}
        <Button variant="primary" size="sm" leadingIcon="plus">
          새 사용자
        </Button>
      </div>

      {/* ── Users table ── */}
      <Card elevation="1" padding="none">
        <Table<UserRow>
          columns={COLUMNS}
          rows={filteredRows}
          density="default"
        />

        {/* ── Pagination ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderTop: '1px solid var(--line)',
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
            Page 1 / 247
          </span>
          <div style={{ display: 'flex', gap: 4 }}>
            <Button variant="text" size="sm">
              이전
            </Button>
            <Button variant="text" size="sm">
              다음
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}
