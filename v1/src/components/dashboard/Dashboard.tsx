import React from 'react';
import { DollarSign, Users, Clock, Sparkles } from 'lucide-react';
import { KpiCard } from './KpiCard';
import { ClientHealthTable } from './ClientHealthTable';
import { AlertsPanel } from './AlertsPanel';
import { SalesActivityChart } from './SalesActivityChart';
import { kpis } from '../../data/mockData';
const icons = [DollarSign, Users, Clock, Sparkles];
export function Dashboard() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          Welcome back, Alex
        </h1>
        <p className="mt-1 text-sm text-gray-500">{today}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, i) =>
        <KpiCard key={kpi.label} {...kpi} Icon={icons[i]} />
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ClientHealthTable />
        </div>
        <div>
          <AlertsPanel />
        </div>
      </div>

      <SalesActivityChart />
    </div>);

}