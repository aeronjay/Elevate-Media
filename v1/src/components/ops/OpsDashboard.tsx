import React from 'react';
import { Settings2 } from 'lucide-react';
import { ThemeToggleButton } from '../ThemeToggleButton';

interface OpsDashboardProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function OpsDashboard({ isDark, onToggleTheme }: OpsDashboardProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-heading text-gray-900 antialiased p-8">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between pb-8">
        <h1 className="text-3xl font-bold tracking-tight">Ops & Account Management</h1>
        <div className="flex items-center gap-2">
          <ThemeToggleButton isDark={isDark} onToggle={onToggleTheme} />
          <button
            onClick={() => window.location.href = '/'}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="flex h-[60vh] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
          <Settings2 className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-gray-900">Ops Module Upcoming</h2>
        <p className="mt-2 text-center text-gray-500 max-w-md">
          This portal is reserved for the Operations team and Account Managers to oversee client deliverables, workflows, and resource allocation.
        </p>
      </div>
    </div>
  );
}
