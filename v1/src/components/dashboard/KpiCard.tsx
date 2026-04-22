import React from 'react';
import { ArrowUpRight, ArrowDownRight, BoxIcon } from 'lucide-react';
interface KpiCardProps {
  label: string;
  value: string;
  trend: number;
  positive: boolean;
  Icon: BoxIcon;
}
export function KpiCard({ label, value, trend, positive, Icon }: KpiCardProps) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
          {label}
        </p>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
        {value}
      </p>
      <div className="mt-3 flex items-center gap-1.5">
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium ${positive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
          
          {positive ?
          <ArrowUpRight className="h-3 w-3" /> :

          <ArrowDownRight className="h-3 w-3" />
          }
          {positive ? '+' : ''}
          {trend}%
        </span>
        <span className="text-xs text-gray-500">vs last month</span>
      </div>
    </div>);

}