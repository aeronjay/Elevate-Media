import React from 'react';
import {
  AlertTriangle,
  Clock,
  Target,
  UserPlus,
  CalendarClock,
  FileText } from
'lucide-react';
import { alerts } from '../../data/mockData';
const iconMap = {
  critical: {
    Icon: AlertTriangle,
    bg: 'bg-rose-50',
    text: 'text-rose-600'
  },
  warning: {
    Icon: Clock,
    bg: 'bg-amber-50',
    text: 'text-amber-600'
  },
  info: {
    Icon: Target,
    bg: 'bg-indigo-50',
    text: 'text-indigo-600'
  },
  success: {
    Icon: UserPlus,
    bg: 'bg-emerald-50',
    text: 'text-emerald-600'
  }
};
const extraIcons = [CalendarClock, FileText];
export function AlertsPanel() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Alerts & Actions
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            {alerts.length} items need your attention
          </p>
        </div>
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-rose-100 px-1.5 text-xs font-semibold text-rose-700">
          {
          alerts.filter((a) => a.type === 'critical' || a.type === 'warning').
          length
          }
        </span>
      </div>
      <ul className="divide-y divide-gray-100">
        {alerts.map((alert, idx) => {
          const config = iconMap[alert.type];
          const Icon =
          idx >= 4 ? extraIcons[idx - 4] ?? config.Icon : config.Icon;
          return (
            <li
              key={alert.id}
              className="flex cursor-pointer items-start gap-3 px-6 py-3.5 transition-colors duration-200 ease-in-out hover:bg-gray-50">
              
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${config.bg} ${config.text}`}>
                
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {alert.title}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">{alert.subtitle}</p>
              </div>
            </li>);

        })}
      </ul>
    </div>);

}