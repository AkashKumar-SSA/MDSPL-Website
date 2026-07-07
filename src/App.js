import { useEffect, useMemo, useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import EntityPage from './components/EntityPage';
import DashboardPage from './pages/DashboardPage';
import CashOrderPage from './pages/CashOrderPage';
import { menuItems, pageConfigs } from './data/mockData';

function routeFromHash() {
  const route = window.location.hash.replace('#/', '').replace('#', '');
  return pageConfigs[route] ? route : 'dashboard';
}

function App() {
  const [activePageId, setActivePageId] = useState(routeFromHash);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [pinnedMenuIds, setPinnedMenuIds] = useState(() => {
    const stored = window.localStorage.getItem('mgdh-pinned-menus');
    return stored ? JSON.parse(stored) : ['dashboard', 'cash-order'];
  });
  const [recentMenuIds, setRecentMenuIds] = useState(() => {
    const stored = window.localStorage.getItem('mgdh-recent-menus');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    const handleHashChange = () => setActivePageId(routeFromHash());
    window.addEventListener('hashchange', handleHashChange);

    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/dashboard');
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('mgdh-pinned-menus', JSON.stringify(pinnedMenuIds));
  }, [pinnedMenuIds]);

  useEffect(() => {
    window.localStorage.setItem('mgdh-recent-menus', JSON.stringify(recentMenuIds));
  }, [recentMenuIds]);

  useEffect(() => {
    if (pinnedMenuIds.includes(activePageId)) {
      setRecentMenuIds((prev) => prev.filter((id) => id !== activePageId));
      return;
    }

    setRecentMenuIds((prev) => {
      const next = [activePageId, ...prev.filter((id) => id !== activePageId && !pinnedMenuIds.includes(id))];
      return next.slice(0, 5);
    });
  }, [activePageId, pinnedMenuIds]);

  const activePage = useMemo(
    () => pageConfigs[activePageId] || pageConfigs.dashboard,
    [activePageId]
  );

  const navigateTo = (pageId) => {
    window.location.hash = `/${pageId}`;
    setActivePageId(pageId);
  };

  const handlePinToggle = (menuId) => {
    setPinnedMenuIds((prev) => {
      const isPinned = prev.includes(menuId);
      const next = isPinned ? prev.filter((id) => id !== menuId) : [menuId, ...prev];

      setRecentMenuIds((prevRecent) => {
        const filtered = prevRecent.filter((id) => id !== menuId && !next.includes(id));
        if (isPinned) {
          return [menuId, ...filtered].slice(0, 5);
        }
        return filtered;
      });

      return next;
    });
  };

  return (
    <div className={`mgdh-shell ${isSidebarCollapsed ? 'is-sidebar-collapsed' : ''}`}>
      <Sidebar
        activePageId={activePageId}
        collapsed={isSidebarCollapsed}
        items={menuItems}
        pinnedMenuIds={pinnedMenuIds}
        recentMenuIds={recentMenuIds}
        onNavigate={navigateTo}
        onPinToggle={handlePinToggle}
        onToggle={() => setIsSidebarCollapsed((value) => !value)}
      />
      {activePageId === 'dashboard' ? (
        <DashboardPage page={activePage} />
      ) : activePageId === 'cash-order' ? (
        <CashOrderPage page={activePage} />
      ) : (
        <EntityPage page={activePage} />
      )}
    </div>
  );
}

export default App;
