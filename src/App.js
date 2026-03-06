import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import VisitorLayout from './components/VisitorLayout';
import AdminLayout from './components/AdminLayout';
import AdminRouteGuard from './components/AdminRouteGuard';
import CatalogPage from './pages/visitor/CatalogPage';
import GamePage from './pages/visitor/GamePage';
import GuidePage from './pages/visitor/GuidePage';
import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import GamesListPage from './pages/admin/GamesListPage';
import GameFormPage from './pages/admin/GameFormPage';
import GuidesListPage from './pages/admin/GuidesListPage';
import GuideEditorPage from './pages/admin/GuideEditorPage';
import ProfilePage from './pages/admin/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <Routes>
          {/* Visitor routes */}
          <Route path="/" element={<VisitorLayout />}>
            <Route index element={<CatalogPage />} />
            <Route path="games/:gameSlug" element={<GamePage />} />
            <Route path="games/:gameSlug/guides/:guideSlug" element={<GuidePage />} />
          </Route>

          {/* Admin routes */}
          <Route path="/admin" element={<AdminRouteGuard><AdminLayout /></AdminRouteGuard>}>
            <Route index element={<DashboardPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="games" element={<GamesListPage />} />
            <Route path="games/new" element={<GameFormPage />} />
            <Route path="games/:gameId/edit" element={<GameFormPage />} />
            <Route path="games/:gameId/guides" element={<GuidesListPage />} />
            <Route path="games/:gameId/guides/new" element={<GuideEditorPage />} />
            <Route path="games/:gameId/guides/:guideId/edit" element={<GuideEditorPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<VisitorLayout />}>
            <Route index element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppStateProvider>
  );
}

export default App;
