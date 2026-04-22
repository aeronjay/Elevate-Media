import React, { useState, useEffect } from 'react';
import { Construction } from 'lucide-react';
import { Sidebar, type ViewKey } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/dashboard/Dashboard';
import { ClientHub } from './components/clients/ClientHub';
import { Login, type Role } from './components/auth/Login';
import { SalesDashboard } from './components/sales/SalesDashboard';
import { OpsDashboard } from './components/ops/OpsDashboard';

const placeholderLabels: Record<
  Exclude<ViewKey, 'dashboard' | 'clients'>,
  string> =
{
  sales: 'Sales Tracker',
  finance: 'Finance',
  team: 'Team & Tasks'
};
export function AdminApp() {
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
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {activeView === 'dashboard' && <Dashboard />}
          {activeView === 'clients' && <ClientHub />}
          {activeView !== 'dashboard' && activeView !== 'clients' &&
          <ComingSoon
            label={
            placeholderLabels[activeView as keyof typeof placeholderLabels]
            } />

          }
        </main>
      </div>
    </div>);

}

export function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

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
    return <AdminApp />;
  }

  if (currentPath === '/sales') {
    return <SalesDashboard />;
  }

  if (currentPath === '/ops') {
    return <OpsDashboard />;
  }

  // Fallback to login if root or unknown route
  return <Login onLogin={handleLogin} />;
}

function ComingSoon({ label }: {label: string;}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-sm rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Construction className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-gray-900">{label}</h2>
        <p className="mt-1 text-sm text-gray-500">
          This module is part of the Agency OS roadmap. Check back soon for the
          full experience.
        </p>
      </div>
    </div>);

}