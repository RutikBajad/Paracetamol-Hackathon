import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHumanAtlas = location.pathname === '/human-atlas';
  const MainContent = isHumanAtlas ? 'div' : 'main';
  const isDashboard = location.pathname === '/dashboard';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className={`app-shell flex h-screen overflow-hidden bg-surface text-on-surface${isDashboard ? ' spatial-shell' : ''}`}>
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenuClick={() => setMobileOpen(true)} />
        <MainContent className={`min-h-0 flex-1 bg-surface ${isHumanAtlas ? 'overflow-hidden' : 'overflow-y-auto'}`}>
          <div className={`mx-auto w-full ${isHumanAtlas ? 'h-full max-w-none p-0' : 'max-w-[1600px] p-gutter-md md:p-page-margin'}`}>
            <Outlet />
          </div>
        </MainContent>
      </div>
    </div>
  );
}
