import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Calendar,
  Briefcase,
  DollarSign,
  TrendingUp,
  Activity } from
'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip } from
'recharts';
import type { Client } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
interface ClientDetailPanelProps {
  client: Client | null;
  onClose: () => void;
}
type Tab = 'overview' | 'payments' | 'performance' | 'comms';
const tabs: {
  key: Tab;
  label: string;
}[] = [
{
  key: 'overview',
  label: 'Overview'
},
{
  key: 'payments',
  label: 'Payments'
},
{
  key: 'performance',
  label: 'Performance'
},
{
  key: 'comms',
  label: 'Comms Log'
}];

const invoiceStatusStyles = {
  Paid: 'bg-emerald-50 text-emerald-700',
  Pending: 'bg-amber-50 text-amber-700',
  Overdue: 'bg-rose-50 text-rose-700'
};
export function ClientDetailPanel({ client, onClose }: ClientDetailPanelProps) {
  const [tab, setTab] = useState<Tab>('overview');
  return (
    <AnimatePresence>
      {client &&
      <>
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.2
          }}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm" />
        
          <motion.aside
          initial={{
            x: '100%'
          }}
          animate={{
            x: 0
          }}
          exit={{
            x: '100%'
          }}
          transition={{
            type: 'spring',
            damping: 30,
            stiffness: 300
          }}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-2xl flex-col bg-white shadow-2xl">
          
            {/* Header */}
            <div className="flex items-start justify-between border-b border-gray-200 px-6 py-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-base font-semibold text-indigo-700">
                  {client.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-gray-900">
                      {client.name}
                    </h2>
                    <span className="inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                      {client.tier}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {client.industry}
                  </p>
                  <div className="mt-2">
                    <StatusBadge status={client.status} />
                  </div>
                </div>
              </div>
              <button
              onClick={onClose}
              className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
              aria-label="Close">
              
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-gray-200 px-4">
              {tabs.map((t) =>
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`relative px-4 py-3 text-sm font-medium transition-colors duration-200 ${tab === t.key ? 'text-indigo-700' : 'text-gray-500 hover:text-gray-800'}`}>
              
                  {t.label}
                  {tab === t.key &&
              <motion.div
                layoutId="tab-underline"
                className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-indigo-600" />

              }
                </button>
            )}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait">
                <motion.div
                key={tab}
                initial={{
                  opacity: 0,
                  y: 8
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{
                  opacity: 0,
                  y: -8
                }}
                transition={{
                  duration: 0.15
                }}>
                
                  {tab === 'overview' && <OverviewTab client={client} />}
                  {tab === 'payments' && <PaymentsTab client={client} />}
                  {tab === 'performance' && <PerformanceTab client={client} />}
                  {tab === 'comms' && <CommsTab client={client} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.aside>
        </>
      }
    </AnimatePresence>);

}
function InfoRow({
  Icon,
  label,
  value




}: {Icon: typeof User;label: string;value: string;}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-gray-900">{value}</p>
      </div>
    </div>);

}
function OverviewTab({ client }: {client: Client;}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <InfoRow
          Icon={User}
          label="Account Manager"
          value={client.accountManager} />
        
        <InfoRow Icon={Calendar} label="Start Date" value={client.startDate} />
        <InfoRow Icon={Briefcase} label="Industry" value={client.industry} />
        <InfoRow
          Icon={DollarSign}
          label="Contract Value"
          value={`$${client.contractValue.toLocaleString()}`} />
        
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-gray-900">
          About this account
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          {client.description}
        </p>
      </div>
    </div>);

}
function PaymentsTab({ client }: {client: Client;}) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50/50">
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
              Date
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
              Invoice
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-500">
              Amount
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-gray-500">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {client.invoices.map((inv) =>
          <tr key={inv.id} className="transition-colors hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-600">{inv.date}</td>
              <td className="px-4 py-3 text-sm font-medium text-gray-900">
                #{inv.id.toUpperCase()}
              </td>
              <td className="px-4 py-3 text-right text-sm font-medium tabular-nums text-gray-900">
                ${inv.amount.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right">
                <span
                className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${invoiceStatusStyles[inv.status]}`}>
                
                  {inv.status}
                </span>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>);

}
function PerformanceTab({ client }: {client: Client;}) {
  const latest = client.performance[client.performance.length - 1];
  const first = client.performance[0];
  const engagementDelta =
  (latest.engagement - first.engagement) / first.engagement * 100;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            <TrendingUp className="h-3.5 w-3.5" />
            Engagement Rate
          </div>
          <p className="mt-2 text-2xl font-semibold text-gray-900">
            {latest.engagement}%
          </p>
          <p
            className={`mt-1 text-xs font-medium ${engagementDelta >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            
            {engagementDelta >= 0 ? '+' : ''}
            {engagementDelta.toFixed(1)}% since start
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            <Activity className="h-3.5 w-3.5" />
            Weekly Reach
          </div>
          <p className="mt-2 text-2xl font-semibold text-gray-900">
            {latest.reach}k
          </p>
          <p className="mt-1 text-xs text-gray-500">Last week</p>
        </div>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-gray-900">
          Engagement trend
        </h3>
        <div className="mt-4 h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={client.performance}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f1f5f9"
                vertical={false} />
              
              <XAxis
                dataKey="week"
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false} />
              
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false} />
              
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid #e5e7eb',
                  fontSize: 12
                }} />
              
              <Line
                type="monotone"
                dataKey="engagement"
                stroke="#4f46e5"
                strokeWidth={2.5}
                dot={{
                  r: 3,
                  fill: '#4f46e5'
                }}
                activeDot={{
                  r: 5
                }} />
              
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>);

}
function CommsTab({ client }: {client: Client;}) {
  return (
    <ol className="relative space-y-5 border-l border-gray-200 pl-6">
      {client.comms.map((c) =>
      <li key={c.id} className="relative">
          <span className="absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-white bg-indigo-500 ring-1 ring-indigo-200" />
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-900">{c.author}</p>
              <p className="text-xs text-gray-500">{c.time}</p>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
              {c.message}
            </p>
          </div>
        </li>
      )}
      {client.comms.length === 0 &&
      <li className="text-sm text-gray-500">No communications logged yet.</li>
      }
    </ol>);

}