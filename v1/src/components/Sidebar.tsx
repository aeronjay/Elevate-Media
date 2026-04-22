import React, { Component } from 'react';
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  Wallet,
  UsersRound,
  X,
  Sparkles } from
'lucide-react';
export type ViewKey = 'dashboard' | 'clients' | 'sales' | 'finance' | 'team';
interface NavItem {
  key: ViewKey;
  label: string;
  icon: ComponentType<{
    className?: string;
  }>;
}
const nav: NavItem[] = [
{
  key: 'dashboard',
  label: 'Dashboard',
  icon: LayoutDashboard
},
{
  key: 'clients',
  label: 'Client Hub',
  icon: Users
},
{
  key: 'sales',
  label: 'Sales Tracker',
  icon: TrendingUp
},
{
  key: 'finance',
  label: 'Finance',
  icon: Wallet
},
{
  key: 'team',
  label: 'Team & Tasks',
  icon: UsersRound
}];

interface SidebarProps {
  activeView: ViewKey;
  onNavigate: (key: ViewKey) => void;
  open: boolean;
  onClose: () => void;
}
export function Sidebar({
  activeView,
  onNavigate,
  open,
  onClose
}: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {open &&
      <div
        className="fixed inset-0 z-30 bg-gray-900/40 backdrop-blur-sm lg:hidden"
        onClick={onClose}
        aria-hidden="true" />

      }

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-semibold tracking-tight text-gray-900">
              Elevate Media
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 lg:hidden"
            aria-label="Close sidebar">
            
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.key;
            return (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ease-in-out ${active ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                
                <Icon
                  className={`h-4.5 w-4.5 shrink-0 ${active ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                
                <span>{item.label}</span>
                {active &&
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-600" />
                }
              </button>);

          })}
        </nav>

        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center gap-3 rounded-lg p-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
              AM
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-gray-900">
                Alex Morgan
              </p>
              <p className="truncate text-xs text-gray-500">Admin · CEO</p>
            </div>
          </div>
        </div>
      </aside>
    </>);

}