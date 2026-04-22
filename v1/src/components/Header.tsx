import React from 'react';
import { Search, Bell, Download, Menu } from 'lucide-react';
import { ThemeToggleButton } from './ThemeToggleButton';
interface HeaderProps {
  onMenuClick: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}
export function Header({ onMenuClick, isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 lg:hidden"
        aria-label="Open sidebar">
        
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative flex-1 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search clients, invoices, tasks..."
          className="w-full rounded-lg border border-transparent bg-gray-100 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 transition-all duration-200 ease-in-out focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <button
          className="relative rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100"
          aria-label="Notifications">
          
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
          </span>
        </button>

        <ThemeToggleButton isDark={isDark} onToggle={onToggleTheme} />

        <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:border-gray-300 hover:text-gray-900">
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Export Data</span>
        </button>
      </div>
    </header>);

}
