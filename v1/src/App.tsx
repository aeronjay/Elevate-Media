import React, { useState, useEffect } from 'react';
import { Sidebar, type ViewKey } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/dashboard/Dashboard';
import { ClientHub } from './components/clients/ClientHub';
import { Login, type Role } from './components/auth/Login';
import { SalesDashboard } from './components/sales/SalesDashboard';
import { SalesTrackerTab } from './components/sales/SalesTrackerTab';
import { FinancePaymentsTab } from './components/finance/FinancePaymentsTab';
import { TeamTasksTab } from './components/team/TeamTasksTab';
import { OpsDashboard } from './components/ops/OpsDashboard';

const THEME_STORAGE_KEY = 'agency-os-theme';

function getInitialDarkMode() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'dark') return true;
  if (savedTheme === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

interface AdminAppProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function AdminApp({ isDark, onToggleTheme }: AdminAppProps) {
  const [activeView, setActiveView] = useState<ViewKey>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const handleNavigate = (key: ViewKey) => {  
    setActiveView(key);
    setSidebarOpen(false);
  };
  return (
    <div className="min-h-screen w-full bg-slate-50 font-heading text-gray-900 antialiased">
      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)} />
      

      <div className="lg:pl-64">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          isDark={isDark}
          onToggleTheme={onToggleTheme}
        />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {activeView === 'dashboard' && <Dashboard />}
          {activeView === 'clients' && <ClientHub />}
          {activeView === 'sales' && <SalesTrackerTab />}
          {activeView === 'finance' && <FinancePaymentsTab />}
          {activeView === 'team' && <TeamTasksTab />}
        </main>
      </div>
    </div>);

}

export function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isDark, setIsDark] = useState(getInitialDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((previous) => !previous);
  };

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const handleLogin = (role: Role) => {
    let route = '/admin';
    if (role === 'sales') route = '/sales';
    if (role === 'ops') route = '/ops';
    
    window.history.pushState({}, '', route);
    setCurrentPath(route);
  };

  // Add a listener to handle browser back/forward buttons correctly
  if (currentPath === '/admin') {
    return <AdminApp isDark={isDark} onToggleTheme={handleToggleTheme} />;
  }

  if (currentPath === '/sales') {
    return <SalesDashboard isDark={isDark} onToggleTheme={handleToggleTheme} />;
  }

  if (currentPath === '/ops') {
    return <OpsDashboard isDark={isDark} onToggleTheme={handleToggleTheme} />;
  }

  // Fallback to login if root or unknown route
  return <Login onLogin={handleLogin} isDark={isDark} onToggleTheme={handleToggleTheme} />;
}
