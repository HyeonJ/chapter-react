import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Sidebar, TopBar } from '@chapter/ui';
import { tokenStore } from '@chapter/api-client';
import { useLogout } from '@chapter/api-client/react';

const ROUTE_BY_KEY: Record<string, string> = {
  dashboard: "/admin/dashboard",
  users: "/admin/users",
  books: "/admin/books",
  orders: "/admin/orders",
  stats: "/admin/stats",
  storeSettings: "/admin/store-settings",
  community: "/admin/community",
  monitoring: "/admin/monitoring",
};

const KEY_BY_PATH: Record<string, string> = {
  "/admin/dashboard": "dashboard",
  "/admin/users": "users",
  "/admin/books": "books",
  "/admin/orders": "orders",
  "/admin/stats": "stats",
  "/admin/store-settings": "storeSettings",
  "/admin/community": "community",
  "/admin/monitoring": "monitoring",
};

const TITLE_BY_KEY: Record<string, string> = {
  dashboard: "대시보드",
  users: "사용자",
  books: "도서",
  orders: "주문",
  stats: "통계",
  storeSettings: "서점 설정",
  community: "커뮤니티",
  monitoring: "모니터링",
};

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useLogout();
  const user = tokenStore.getUser();

  // 인증 가드 — 미로그인이거나 USER role 이면 /login 으로
  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  const activeKey = KEY_BY_PATH[location.pathname] ?? "dashboard";
  const breadcrumb = ["Admin", TITLE_BY_KEY[activeKey] ?? "—"];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "var(--bg)",
      }}
    >
      <Sidebar
        active={activeKey}
        onChange={(key) => {
          const target = ROUTE_BY_KEY[key];
          if (target) navigate(target);
        }}
        user={{ name: user.name, email: user.email }}
      />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar variant="admin" breadcrumb={breadcrumb} />
        <main style={{ flex: 1, padding: "24px 32px", overflow: "auto" }}>
          <Outlet />
        </main>
        <div style={{ padding: "8px 32px", borderTop: "1px solid var(--line)", textAlign: "right" }}>
          <button
            type="button"
            onClick={() => logout.mutate(undefined, { onSuccess: () => navigate('/login') })}
            style={{
              background: 'transparent',
              border: '1px solid var(--line)',
              padding: '6px 12px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 'var(--text-caption)',
              color: 'var(--muted)',
              cursor: 'pointer',
            }}
          >
            로그아웃 ({user.email})
          </button>
        </div>
      </div>
    </div>
  );
}
