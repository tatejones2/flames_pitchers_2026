import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PlayerLayout } from './components/layout/PlayerLayout';
import { findPlayer, PLAYERS } from './data/players';
import { LAST_PLAYER_KEY, storage } from './lib/storage';
import ArmCarePage from './pages/ArmCarePage';
import BullpensPage from './pages/BullpensPage';
import CalendarPage from './pages/CalendarPage';
import DrillsPage from './pages/DrillsPage';
import GoalsPage from './pages/GoalsPage';
import MedBallPage from './pages/MedBallPage';
import ReportPage from './pages/ReportPage';
import TodayPage from './pages/TodayPage';

function RootRedirect() {
  const last = storage.get(LAST_PLAYER_KEY);
  const id = findPlayer(last ?? undefined)?.id ?? PLAYERS[0]?.id;
  return id ? <Navigate to={`/${id}/today`} replace /> : <p className="container">No players registered.</p>;
}

/** Scroll to top when the page (pathname) changes, but not when only ?date= changes. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:playerId" element={<PlayerLayout />}>
          <Route index element={<Navigate to="today" replace />} />
          <Route path="today" element={<TodayPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="arm-care" element={<ArmCarePage />} />
          <Route path="drills" element={<DrillsPage />} />
          <Route path="med-ball" element={<MedBallPage />} />
          <Route path="bullpens" element={<BullpensPage />} />
          <Route path="report" element={<ReportPage />} />
          <Route path="goals" element={<GoalsPage />} />
          <Route path="*" element={<Navigate to="today" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
