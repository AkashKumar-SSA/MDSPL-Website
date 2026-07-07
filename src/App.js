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

  useEffect(() => {
    const handleHashChange = () => setActivePageId(routeFromHash());
    window.addEventListener('hashchange', handleHashChange);

    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/dashboard');
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const activePage = useMemo(
    () => pageConfigs[activePageId] || pageConfigs.dashboard,
    [activePageId]
  );

  const navigateTo = (pageId) => {
    window.location.hash = `/${pageId}`;
    setActivePageId(pageId);
  };

  return (
    <div className={`mgdh-shell ${isSidebarCollapsed ? 'is-sidebar-collapsed' : ''}`}>
      <Sidebar
        activePageId={activePageId}
        collapsed={isSidebarCollapsed}
        items={menuItems}
        onNavigate={navigateTo}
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
