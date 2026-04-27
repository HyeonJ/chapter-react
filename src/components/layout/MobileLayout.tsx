import { Outlet, useLocation, useNavigate } from "react-router-dom";
import TabBar from "@/components/web/TabBar";

type TabKey = "library" | "store" | "notes" | "exam" | "profile";

const ROUTE_BY_KEY: Record<TabKey, string> = {
  library: "/mobile/library",
  store: "/mobile/store",
  notes: "/mobile/notes",
  exam: "/mobile/exam",
  profile: "/mobile/profile",
};

const KEY_BY_PATH: Record<string, TabKey> = {
  "/mobile/library": "library",
  "/mobile/store": "store",
  "/mobile/notes": "notes",
  "/mobile/exam": "exam",
  "/mobile/profile": "profile",
  "/mobile/reader": "library",
};

export default function MobileLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeKey: TabKey = KEY_BY_PATH[location.pathname] ?? "library";
  const isReader = location.pathname === "/mobile/reader";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        background: "var(--bg)",
        maxWidth: 480,
        margin: "0 auto",
        position: "relative",
      }}
    >
      <main
        style={{
          flex: 1,
          paddingBottom: isReader ? 0 : 84,
          width: "100%",
        }}
      >
        <Outlet />
      </main>
      {!isReader && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40 }}>
          <div style={{ maxWidth: 480, margin: "0 auto" }}>
            <TabBar
              active={activeKey}
              onChange={(key) => navigate(ROUTE_BY_KEY[key])}
            />
          </div>
        </div>
      )}
    </div>
  );
}
