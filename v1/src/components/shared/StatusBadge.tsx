import React from 'react';
import type { ClientStatus } from '../../data/mockData';
interface StatusBadgeProps {
  status: ClientStatus;
}
const styles: Record<ClientStatus, string> = {
  Healthy: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  'At Risk': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Onboarding: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  Critical: 'bg-rose-50 text-rose-700 ring-rose-600/20'
};
const dots: Record<ClientStatus, string> = {
  Healthy: 'bg-emerald-500',
  'At Risk': 'bg-amber-500',
  Onboarding: 'bg-indigo-500',
  Critical: 'bg-rose-500'
};
export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}>
      
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>);

}