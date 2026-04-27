/**
 * AdminStub — /admin/{stats|store-settings|community|monitoring}
 *
 * spec 모드 · Admin Joyful Lite variant
 * spec §6.1 Empty State 준수
 *
 * Brand guardrails enforced:
 *   ✓ No Stamp (Admin variant — forbidden per spec §3.3)
 *   ✓ No character / mascot illustration (spec §6.1 Don't)
 *   ✓ No fake construction illustration (spec §6.1 Don't)
 *   ✓ Card + Icon imported, NOT re-implemented (required_imports)
 *   ✓ AdminLayout children only — no Sidebar/TopBar import
 *   ✓ Empty State: Icon (size 48) + h3 + italic muted p + bulleted list
 *   ✓ No purple / magenta / cold tech-blue / neon lime
 *   ✓ No heavy drop shadow (Card elevation="1" is barely-visible --shadow-1)
 *   ✓ <section aria-labelledby> + <h2> + <h3> + <ul><li> semantics
 *   ✓ All colors via design tokens only — no hex literals
 *
 * Note: spec §6.1 calls for "serif italic muted" body text. This project has
 * no serif font token (--font-body is Pretendard/sans-serif). Per design
 * intent, we use italic Pretendard (font-style: italic) with var(--muted) as
 * the closest achievable match. Recorded here for future font token addition.
 */

import React from 'react';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import type { IconName } from '@/components/ui/Icon';

/* ─── Types ─────────────────────────────────────────────────────────────── */

export type AdminStubKind = 'stats' | 'storeSettings' | 'community' | 'monitoring';

export interface AdminStubProps {
  readonly kind: AdminStubKind;
}

/* ─── Config per kind ────────────────────────────────────────────────────── */

interface StubConfig {
  readonly title: string;
  readonly icon: IconName;
  readonly headingId: string;
  readonly upcoming: readonly string[];
}

const STUB_CONFIG: Record<AdminStubKind, StubConfig> = {
  stats: {
    title: '통계',
    icon: 'stats',
    headingId: 'admin-stats-heading',
    upcoming: [
      '일별·주별·월별 추이',
      '다운로드 랭킹',
      '세그먼트 분석',
      '코호트 리텐션',
      '학습 분포 히스토그램',
    ],
  },
  storeSettings: {
    title: '서점 설정',
    icon: 'globe',
    headingId: 'admin-store-settings-heading',
    upcoming: [
      '배너 / 카테고리 관리',
      '메타데이터 / SEO',
      '리뷰 / 평점 모더레이션',
      '쿠폰 발행 / 추적',
    ],
  },
  community: {
    title: '커뮤니티',
    icon: 'chat',
    headingId: 'admin-community-heading',
    upcoming: [
      '공지 발행',
      'Q&A 답변',
      '신고 처리',
      '스터디 그룹 감독',
    ],
  },
  monitoring: {
    title: '모니터링',
    icon: 'activity',
    headingId: 'admin-monitoring-heading',
    upcoming: [
      'API 응답 시간',
      '에러 로그',
      '동시접속 추이',
      'DB 부하',
      '결제 실패 알림',
    ],
  },
};

/* ─── Styles ─────────────────────────────────────────────────────────────── */

const pageSectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--sp-6)',   /* 24px */
};

const headingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-h1)',      /* 28px */
  fontWeight: 'var(--fw-bold)' as unknown as number,
  color: 'var(--ink)',
  letterSpacing: 'var(--ls-head)', /* -0.02em */
  lineHeight: 'var(--lh-head)',    /* 1.1 */
  margin: 0,
  textWrap: 'balance' as React.CSSProperties['textWrap'],
};

const emptyStateInnerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 'var(--sp-5)',   /* 20px */
  padding: 'var(--sp-8) 0',  /* extra vertical breathing room inside card */
};

const emptyStateTitleStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-h2)',      /* 20px */
  fontWeight: 'var(--fw-bold)' as unknown as number,
  color: 'var(--ink)',
  letterSpacing: 'var(--ls-head)', /* -0.02em */
  lineHeight: 'var(--lh-head)',
  margin: 0,
};

const emptyStateBodyStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--text-body)',    /* 15px */
  fontStyle: 'italic',             /* closest match to "serif italic" — no serif token in project */
  color: 'var(--muted)',
  lineHeight: 'var(--lh-body)',    /* 1.5 */
  margin: 0,
};

const upcomingListStyle: React.CSSProperties = {
  margin: 0,
  paddingLeft: 'var(--sp-5)',     /* 20px — allows disc to show */
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--sp-2)',              /* 8px between items */
  listStyleType: 'disc',
};

const upcomingItemStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: 14,
  color: 'var(--ink-soft)',
  lineHeight: 'var(--lh-body)',
};

/* ─── Component ──────────────────────────────────────────────────────────── */

export default function AdminStub({ kind }: AdminStubProps) {
  const cfg = STUB_CONFIG[kind];

  return (
    <section aria-labelledby={cfg.headingId} style={pageSectionStyle}>
      {/* Page heading */}
      <h2 id={cfg.headingId} style={headingStyle}>
        {cfg.title}
      </h2>

      {/* Empty State Card — spec §6.1 */}
      <Card elevation="1" padding="lg">
        <div style={emptyStateInnerStyle}>
          {/* Icon placeholder — size 48, muted */}
          <Icon
            name={cfg.icon}
            size={48}
            color="var(--muted)"
            aria-hidden
          />

          {/* Sub-heading */}
          <h3 style={emptyStateTitleStyle}>구현 예정</h3>

          {/* Italic muted body — closest to spec "serif italic" */}
          <p style={emptyStateBodyStyle}>
            이 화면은 다음 마일스톤에서 구현됩니다
          </p>

          {/* Bulleted upcoming feature list */}
          <ul style={upcomingListStyle} aria-label={`${cfg.title} 예정 기능 목록`}>
            {cfg.upcoming.map((item) => (
              <li key={item} style={upcomingItemStyle}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </section>
  );
}
