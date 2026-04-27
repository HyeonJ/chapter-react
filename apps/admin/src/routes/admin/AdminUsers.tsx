/**
 * AdminUsers — /admin/users
 *
 * 데이터 소스: GET /api/v1/admin/users (Spring + PostgreSQL).
 * 인증: AdminLayout 가드에서 ADMIN role 검증 후 진입.
 */

import { useState } from 'react';
import { Card, Pill, Button, Input, Table, type Column } from '@chapter/ui';
import { useAdminUsers } from '@chapter/api-client/react';
import type { User } from '@chapter/api-client';

const ROLE_FILTERS = ['전체', 'ADMIN', 'USER'] as const;
type RoleFilter = (typeof ROLE_FILTERS)[number];

const COLUMNS: readonly Column<User>[] = [
  { key: 'id', label: 'ID', mono: true, render: (r) => `#${r.id}` },
  { key: 'name', label: '이름' },
  { key: 'email', label: '이메일', mono: true },
  {
    key: 'role',
    label: '역할',
    render: (r) => (
      <Pill variant={r.role === 'ADMIN' ? 'terra' : 'muted'} size="sm">
        {r.role}
      </Pill>
    ),
  },
  {
    key: 'createdAt',
    label: '가입일',
    mono: true,
    render: (r) => r.createdAt.slice(0, 10),
  },
];

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<RoleFilter>('전체');
  const [page, setPage] = useState(1);
  const size = 20;

  const usersQuery = useAdminUsers(page, size);
  const allItems = usersQuery.data?.items ?? [];
  const total = usersQuery.data?.total ?? 0;

  const filteredItems = allItems.filter((u) => {
    if (filter !== '전체' && u.role !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <section
      aria-labelledby="admin-users-title"
      style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
    >
      <header>
        <h2
          id="admin-users-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: 'var(--ls-head)',
            color: 'var(--ink)',
            margin: 0,
            marginBottom: 4,
          }}
        >
          사용자
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-data)',
            letterSpacing: 'var(--ls-data)',
            color: 'var(--muted)',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          TOTAL {total}
        </p>
      </header>

      <div role="search" style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 240 }}>
          <Input
            variant="search"
            size="md"
            leadingIcon="search"
            placeholder="이메일·이름 검색"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="사용자 검색"
          />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {ROLE_FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={active}
                style={{
                  height: 36,
                  padding: '0 14px',
                  borderRadius: 'var(--radius-pill)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  fontSize: 'var(--text-caption)',
                  border: active ? 'none' : '1.5px solid var(--line-strong)',
                  background: active ? 'var(--terra)' : 'transparent',
                  color: active ? 'var(--bg)' : 'var(--ink-soft)',
                  cursor: 'pointer',
                }}
              >
                {f}
              </button>
            );
          })}
        </div>
        <Button variant="primary" size="md">+ 새 사용자</Button>
      </div>

      <Card elevation="1" padding="none">
        {usersQuery.isLoading && (
          <div style={{ padding: 24, color: 'var(--muted)' }}>로딩 중…</div>
        )}
        {usersQuery.isError && (
          <div style={{ padding: 24, color: 'var(--terra)' }}>
            데이터 로드 실패: {usersQuery.error.message}
          </div>
        )}
        {!usersQuery.isLoading && !usersQuery.isError && (
          <Table
            columns={COLUMNS}
            rows={filteredItems}
            density="default"
          />
        )}
      </Card>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-data)',
          color: 'var(--muted)',
        }}
      >
        <span>
          {filteredItems.length} / {total} 명
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button
            variant="text"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
          >
            이전
          </Button>
          <span>Page {page}</span>
          <Button
            variant="text"
            size="sm"
            onClick={() => setPage((p) => p + 1)}
            disabled={page * size >= total}
          >
            다음
          </Button>
        </div>
      </div>
    </section>
  );
}
