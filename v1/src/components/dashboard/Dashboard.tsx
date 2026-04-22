import React from 'react';
import { DollarSign, Users, Clock, Sparkles } from 'lucide-react';
import { KpiCard } from './KpiCard';
import { ClientHealthTable } from './ClientHealthTable';
import { AlertsPanel } from './AlertsPanel';
import { SalesActivityChart } from './SalesActivityChart';
import { alerts, clients, salesActivity } from '../../data/mockData';
const icons = [DollarSign, Users, Clock, Sparkles];
export function Dashboard() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const totalRevenueProjection = salesActivity.reduce(
    (sum, month) => sum + month.projected,
    0
  );
  const currentMonthActual = salesActivity[salesActivity.length - 1]?.actual ?? 0;
  const previousMonthActual = salesActivity[salesActivity.length - 2]?.actual ?? 1;
  const activityTrend = previousMonthActual
    ? (currentMonthActual - previousMonthActual) / previousMonthActual * 100
    : 0;

  const averageClientHealth = clients.length
    ? clients.reduce((sum, client) => sum + client.health, 0) / clients.length
    : 0;
  const atRiskClients = clients.filter(
    (client) => client.status === 'At Risk' || client.status === 'Critical'
  ).length;

  const actionableAlerts = alerts.filter(
    (alert) => alert.type === 'critical' || alert.type === 'warning'
  ).length;
  const previousActionableBaseline = Math.max(alerts.length - 1, 1);
  const alertTrend = Math.abs(
    (actionableAlerts - previousActionableBaseline) / previousActionableBaseline * 100
  );

  const dashboardKpis = [
    {
      label: 'Total Revenue Projection',
      value: `$${Math.round(totalRevenueProjection / 1000)}k`,
      trend: 6.3,
      positive: true
    },
    {
      label: 'Avg Client Health',
      value: `${averageClientHealth.toFixed(0)}%`,
      trend: 4.8,
      positive: true
    },
    {
      label: 'Sales Activity (Actual)',
      value: `$${currentMonthActual.toLocaleString()}`,
      trend: Math.abs(Number(activityTrend.toFixed(1))),
      positive: activityTrend >= 0
    },
    {
      label: 'Actionable Alerts',
      value: `${actionableAlerts}`,
      trend: Number(alertTrend.toFixed(1)),
      positive: actionableAlerts <= atRiskClients
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          Welcome back, Alex
        </h1>
        <p className="mt-1 text-sm text-gray-500">{today}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardKpis.map((kpi, i) =>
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
