import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "@/components/web/Sidebar";
import TopBar from "@/components/web/TopBar";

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
        user={{ name: "관리자", email: "admin@chapter.kr" }}
      />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar variant="admin" breadcrumb={breadcrumb} />
        <main style={{ flex: 1, padding: "24px 32px", overflow: "auto" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
