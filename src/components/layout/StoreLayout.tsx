import { Outlet } from "react-router-dom";
import TopBar from "@/components/web/TopBar";

export default function StoreLayout() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        background: "var(--bg)",
      }}
    >
      <TopBar variant="store" cartCount={2} />
      <main style={{ flex: 1, width: "100%", maxWidth: 1280, margin: "0 auto", padding: "24px" }}>
        <Outlet />
      </main>
    </div>
  );
}
