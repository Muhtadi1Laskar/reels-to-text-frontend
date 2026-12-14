import { useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MobileNav, Sidebar, Topbar } from './components/Layout';
import VideosPage from './pages/VideosPage';
import RecommendationsPage from './pages/RecommendationsPage';
import CategoriesPage from './pages/CategoriesPage';
import CategoryPage from './pages/CategoryPage';
import VideoDetailPage from './pages/VideoDetailPage';
import RecommendationDetailPage from './pages/RecommendationDetailPage';
import AddReelPage from './pages/AddReelPage';
import JobPage from './pages/JobPage';

export default function App() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => {
      if (!sidebarRef.current?.contains(e.target) && !e.target.closest('#menu-button')) setMenuOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  return (
    <div className="app-shell">
      <Sidebar ref={sidebarRef} open={menuOpen} />
      <main className="main-area">
        <Topbar onMenu={() => setMenuOpen((o) => !o)} />
        <div id="page" className="page-content" aria-live="polite">
          <Routes>
            <Route path="/" element={<Navigate to="/videos" replace />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/category/:key" element={<CategoryPage />} />
            <Route path="/video/:id" element={<VideoDetailPage />} />
            <Route path="/recommendation/:id" element={<RecommendationDetailPage />} />
            <Route path="/add" element={<AddReelPage />} />
            <Route path="/job/:id" element={<JobPage />} />
            <Route path="*" element={<Navigate to="/videos" replace />} />
          </Routes>
        </div>
        <MobileNav />
      </main>
    </div>
  );
}
