import { Routes, Route } from "react-router-dom";
import HomePlaceholder from "./routes/HomePlaceholder";
import LoginPage from "./routes/LoginPage";
import AdminLayout from "./components/layout/AdminLayout";
import MobileLayout from "./components/layout/MobileLayout";
import MobileLibrary from "./routes/mobile/MobileLibrary";
import MobileReader from "./routes/mobile/MobileReader";
import MobileNotes from "./routes/mobile/MobileNotes";
import MobileExam from "./routes/mobile/MobileExam";
import MobileStore from "./routes/mobile/MobileStore";
import MobileProfile from "./routes/mobile/MobileProfile";
import AdminDashboard from "./routes/admin/AdminDashboard";
import AdminUsers from "./routes/admin/AdminUsers";
import AdminBooks from "./routes/admin/AdminBooks";
import AdminOrders from "./routes/admin/AdminOrders";
import AdminStub from "./routes/admin/AdminStub";
import BrandMarkPreview from "./routes/preview/BrandMarkPreview";
import WordmarkPreview from "./routes/preview/WordmarkPreview";
import LockupPreview from "./routes/preview/LockupPreview";
import IconPreview from "./routes/preview/IconPreview";
import CardPreview from "./routes/preview/CardPreview";
import StampPreview from "./routes/preview/StampPreview";
import PillPreview from "./routes/preview/PillPreview";
import ButtonPreview from "./routes/preview/ButtonPreview";
import InputPreview from "./routes/preview/InputPreview";
import BookCoverPreview from "./routes/preview/BookCoverPreview";
import ReaderHighlightPreview from "./routes/preview/ReaderHighlightPreview";
import ProgressbarPreview from "./routes/preview/ProgressbarPreview";
import TablePreview from "./routes/preview/TablePreview";
import ChartPreview from "./routes/preview/ChartPreview";
import KpiCardPreview from "./routes/preview/KpiCardPreview";
import SidebarPreview from "./routes/preview/SidebarPreview";
import TopBarPreview from "./routes/preview/TopBarPreview";
import TabBarPreview from "./routes/preview/TabBarPreview";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePlaceholder />} />
      <Route path="/login" element={<LoginPage />} />
      {/* Admin 영역 — AdminLayout이 Sidebar + TopBar 제공 + 인증 가드 */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="books" element={<AdminBooks />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="stats" element={<AdminStub kind="stats" />} />
        <Route path="store-settings" element={<AdminStub kind="storeSettings" />} />
        <Route path="community" element={<AdminStub kind="community" />} />
        <Route path="monitoring" element={<AdminStub kind="monitoring" />} />
      </Route>
      {/* Store 영역은 별도 Next.js 앱(@chapter/store, port 5180)으로 이주됨. */}
      {/* Mobile 영역 — MobileLayout이 TabBar + max-width 480px 제공 */}
      <Route path="/mobile" element={<MobileLayout />}>
        <Route path="library" element={<MobileLibrary />} />
        <Route path="reader" element={<MobileReader />} />
        <Route path="notes" element={<MobileNotes />} />
        <Route path="exam" element={<MobileExam />} />
        <Route path="store" element={<MobileStore />} />
        <Route path="profile" element={<MobileProfile />} />
      </Route>
      {/* Mobile preview 라우트 */}
      <Route path="/__preview/MobileLibrary" element={<MobileLayout />}>
        <Route index element={<MobileLibrary />} />
      </Route>
      <Route path="/__preview/MobileReader" element={<MobileLayout />}>
        <Route index element={<MobileReader />} />
      </Route>
      <Route path="/__preview/MobileNotes" element={<MobileLayout />}>
        <Route index element={<MobileNotes />} />
      </Route>
      <Route path="/__preview/MobileExam" element={<MobileLayout />}>
        <Route index element={<MobileExam />} />
      </Route>
      <Route path="/__preview/MobileStore" element={<MobileLayout />}>
        <Route index element={<MobileStore />} />
      </Route>
      <Route path="/__preview/MobileProfile" element={<MobileLayout />}>
        <Route index element={<MobileProfile />} />
      </Route>
      {/* 컴포넌트 단독 preview */}
      <Route path="/__preview/BrandMark" element={<BrandMarkPreview />} />
      <Route path="/__preview/Wordmark" element={<WordmarkPreview />} />
      <Route path="/__preview/Lockup" element={<LockupPreview />} />
      <Route path="/__preview/Icon" element={<IconPreview />} />
      <Route path="/__preview/Card" element={<CardPreview />} />
      <Route path="/__preview/Stamp" element={<StampPreview />} />
      <Route path="/__preview/Pill" element={<PillPreview />} />
      <Route path="/__preview/Button" element={<ButtonPreview />} />
      <Route path="/__preview/Input" element={<InputPreview />} />
      <Route path="/__preview/BookCover" element={<BookCoverPreview />} />
      <Route path="/__preview/ReaderHighlight" element={<ReaderHighlightPreview />} />
      <Route path="/__preview/Progressbar" element={<ProgressbarPreview />} />
      <Route path="/__preview/Table" element={<TablePreview />} />
      <Route path="/__preview/Chart" element={<ChartPreview />} />
      <Route path="/__preview/KpiCard" element={<KpiCardPreview />} />
      <Route path="/__preview/Sidebar" element={<SidebarPreview />} />
      <Route path="/__preview/TopBar" element={<TopBarPreview />} />
      <Route path="/__preview/TabBar" element={<TabBarPreview />} />
    </Routes>
  );
}
