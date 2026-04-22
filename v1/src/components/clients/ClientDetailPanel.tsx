import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Calendar,
  Briefcase,
  DollarSign,
  TrendingUp,
  Activity,
  Pencil,
  Save,
  Undo2,
  Plus,
  Trash2
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import type { Client, ClientStatus, ClientTier } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';

interface ClientDetailPanelProps {
  client: Client | null;
  onClose: () => void;
  onSave: (client: Client) => void;
}

type Tab = 'overview' | 'payments' | 'performance' | 'comms';

const tabs: { key: Tab; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'payments', label: 'Payments' },
  { key: 'performance', label: 'Performance' },
  { key: 'comms', label: 'Comms Log' }
];

const statusOptions: ClientStatus[] = ['Healthy', 'At Risk', 'Onboarding', 'Critical'];
const tierOptions: ClientTier[] = ['Enterprise', 'Growth', 'Starter'];

const invoiceStatusStyles = {
  Paid: 'bg-emerald-50 text-emerald-700',
  Pending: 'bg-amber-50 text-amber-700',
  Overdue: 'bg-rose-50 text-rose-700'
};

interface NewCommsForm {
  author: string;
  time: string;
  message: string;
}

interface NewPerformanceForm {
  week: string;
  engagement: string;
  reach: string;
}

export function ClientDetailPanel({ client, onClose, onSave }: ClientDetailPanelProps) {
  const [tab, setTab] = useState<Tab>('overview');
  const [draft, setDraft] = useState<Client | null>(client);
  const [isEditing, setIsEditing] = useState(false);
  const [newComms, setNewComms] = useState<NewCommsForm>({
    author: '',
    time: '',
    message: ''
  });
  const [newPerformance, setNewPerformance] = useState<NewPerformanceForm>({
    week: '',
    engagement: '',
    reach: ''
  });

  useEffect(() => {
    setTab('overview');
    setDraft(client);
    setIsEditing(false);
    setNewComms({ author: '', time: '', message: '' });
    setNewPerformance({ week: '', engagement: '', reach: '' });
  }, [client?.id]);

  const hasUnsavedChanges = useMemo(() => {
    if (!client || !draft) return false;
    return JSON.stringify(client) !== JSON.stringify(draft);
  }, [client, draft]);

  if (!client || !draft) {
    return null;
  }

  const updateDraft = (updates: Partial<Client>) => {
    setDraft((previous) => (previous ? { ...previous, ...updates } : previous));
  };

  const updatePerformanceRow = (
    index: number,
    field: 'week' | 'engagement' | 'reach',
    value: string
  ) => {
    const nextPerformance = draft.performance.map((row, rowIndex) => {
      if (rowIndex !== index) return row;

      if (field === 'week') {
        return { ...row, week: value };
      }

      const numericValue = Number(value);
      return {
        ...row,
        [field]: Number.isNaN(numericValue) ? 0 : numericValue
      };
    });

    updateDraft({ performance: nextPerformance });
  };

  const removePerformanceRow = (index: number) => {
    updateDraft({
      performance: draft.performance.filter((_, rowIndex) => rowIndex !== index)
    });
  };

  const addPerformanceRow = () => {
    if (!newPerformance.week.trim()) return;

    const engagement = Number(newPerformance.engagement);
    const reach = Number(newPerformance.reach);

    updateDraft({
      performance: [
        ...draft.performance,
        {
          week: newPerformance.week.trim(),
          engagement: Number.isNaN(engagement) ? 0 : engagement,
          reach: Number.isNaN(reach) ? 0 : reach
        }
      ]
    });

    setNewPerformance({ week: '', engagement: '', reach: '' });
  };

  const updateCommsRow = (
    id: string,
    field: 'author' | 'time' | 'message',
    value: string
  ) => {
    updateDraft({
      comms: draft.comms.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry
      )
    });
  };

  const removeCommsRow = (id: string) => {
    updateDraft({
      comms: draft.comms.filter((entry) => entry.id !== id)
    });
  };

  const addCommsRow = () => {
    if (!newComms.message.trim() || !newComms.author.trim()) return;

    updateDraft({
      comms: [
        {
          id: `m-${Date.now()}`,
          author: newComms.author.trim(),
          time: newComms.time.trim() || 'Just now',
          message: newComms.message.trim()
        },
        ...draft.comms
      ]
    });

    setNewComms({ author: '', time: '', message: '' });
  };

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, pointerEvents: 'auto' }}
        exit={{ opacity: 0, pointerEvents: 'none' }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm"
      />

      <motion.aside
        key="panel"
        initial={{ x: '100%' }}
        animate={{ x: 0, pointerEvents: 'auto' }}
        exit={{ x: '100%', pointerEvents: 'none' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-2xl flex-col bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-gray-200 px-6 py-5">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-base font-semibold text-indigo-700">
              {draft.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-gray-900">{draft.name}</h2>
                <span className="inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                  {draft.tier}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-gray-500">{draft.industry}</p>
              <div className="mt-2">
                <StatusBadge status={draft.status} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </button>
            )}

            {isEditing && (
              <>
                <button
                  onClick={() => {
                    setDraft(client);
                    setIsEditing(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                >
                  <Undo2 className="h-4 w-4" />
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!hasUnsavedChanges) {
                      setIsEditing(false);
                      return;
                    }
                    onSave(draft);
                    setIsEditing(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
                >
                  <Save className="h-4 w-4" />
                  Save
                </button>
              </>
            )}

            <button
              onClick={onClose}
              className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-1 border-b border-gray-200 px-4">
          {tabs.map((entry) => (
            <button
              key={entry.key}
              onClick={() => setTab(entry.key)}
              className={`relative px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                tab === entry.key ? 'text-indigo-700' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {entry.label}
              {tab === entry.key && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-indigo-600"
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {tab === 'overview' && (
                <OverviewTab
                  client={draft}
                  isEditing={isEditing}
                  onUpdate={updateDraft}
                />
              )}
              {tab === 'payments' && <PaymentsTab client={draft} />}
              {tab === 'performance' && (
                <PerformanceTab
                  client={draft}
                  isEditing={isEditing}
                  onUpdateRow={updatePerformanceRow}
                  onRemoveRow={removePerformanceRow}
                  onAddRow={addPerformanceRow}
                  newPerformance={newPerformance}
                  setNewPerformance={setNewPerformance}
                />
              )}
              {tab === 'comms' && (
                <CommsTab
                  client={draft}
                  isEditing={isEditing}
                  onUpdateComms={updateCommsRow}
                  onRemoveComms={removeCommsRow}
                  onAddComms={addCommsRow}
                  newComms={newComms}
                  setNewComms={setNewComms}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}

function InfoRow({
  Icon,
  label,
  value
}: {
  Icon: typeof User;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-gray-900">{value}</p>
      </div>
    </div>
  );
}

function OverviewTab({
  client,
  isEditing,
  onUpdate
}: {
  client: Client;
  isEditing: boolean;
  onUpdate: (updates: Partial<Client>) => void;
}) {
  if (!isEditing) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <InfoRow Icon={User} label="Account Manager" value={client.accountManager} />
          <InfoRow Icon={Calendar} label="Start Date" value={client.startDate} />
          <InfoRow Icon={Briefcase} label="Industry" value={client.industry} />
          <InfoRow
            Icon={DollarSign}
            label="Contract Value"
            value={`$${client.contractValue.toLocaleString()}`}
          />
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900">About this account</h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{client.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-xl border border-gray-200 bg-slate-50 p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <InputField
          label="Client Name"
          value={client.name}
          onChange={(value) => onUpdate({ name: value })}
        />
        <InputField
          label="Industry"
          value={client.industry}
          onChange={(value) => onUpdate({ industry: value })}
        />
        <InputField
          label="Account Manager"
          value={client.accountManager}
          onChange={(value) => onUpdate({ accountManager: value })}
        />
        <InputField
          label="Start Date"
          value={client.startDate}
          onChange={(value) => onUpdate({ startDate: value })}
        />
        <InputField
          label="Retainer"
          type="number"
          value={String(client.retainer)}
          onChange={(value) => onUpdate({ retainer: Number(value) || 0 })}
        />
        <InputField
          label="Contract Value"
          type="number"
          value={String(client.contractValue)}
          onChange={(value) => onUpdate({ contractValue: Number(value) || 0 })}
        />
        <InputField
          label="Health Score"
          type="number"
          value={String(client.health)}
          onChange={(value) => onUpdate({ health: Number(value) || 0 })}
        />
        <div>
          <label className="text-xs font-medium text-gray-600">Last Update</label>
          <input
            value={client.lastUpdate}
            onChange={(event) => onUpdate({ lastUpdate: event.target.value })}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600">Tier</label>
          <select
            value={client.tier}
            onChange={(event) => onUpdate({ tier: event.target.value as ClientTier })}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {tierOptions.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600">Status</label>
          <select
            value={client.status}
            onChange={(event) => onUpdate({ status: event.target.value as ClientStatus })}
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-gray-600">Description</label>
        <textarea
          rows={4}
          value={client.description}
          onChange={(event) => onUpdate({ description: event.target.value })}
          className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        />
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = 'text'
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'number';
}) {
  return (
    <div>
      <label className="text-xs font-medium text-gray-600">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
      />
    </div>
  );
}

function PaymentsTab({ client }: { client: Client }) {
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
          {client.invoices.map((invoice) => (
            <tr key={invoice.id} className="transition-colors hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-600">{invoice.date}</td>
              <td className="px-4 py-3 text-sm font-medium text-gray-900">
                #{invoice.id.toUpperCase()}
              </td>
              <td className="px-4 py-3 text-right text-sm font-medium tabular-nums text-gray-900">
                ${invoice.amount.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right">
                <span
                  className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${
                    invoiceStatusStyles[invoice.status]
                  }`}
                >
                  {invoice.status}
                </span>
              </td>
            </tr>
          ))}
          {client.invoices.length === 0 && (
            <tr>
              <td className="px-4 py-6 text-center text-sm text-gray-500" colSpan={4}>
                No invoice records yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function PerformanceTab({
  client,
  isEditing,
  onUpdateRow,
  onRemoveRow,
  onAddRow,
  newPerformance,
  setNewPerformance
}: {
  client: Client;
  isEditing: boolean;
  onUpdateRow: (index: number, field: 'week' | 'engagement' | 'reach', value: string) => void;
  onRemoveRow: (index: number) => void;
  onAddRow: () => void;
  newPerformance: NewPerformanceForm;
  setNewPerformance: React.Dispatch<React.SetStateAction<NewPerformanceForm>>;
}) {
  const latest = client.performance[client.performance.length - 1] ?? {
    engagement: 0,
    reach: 0
  };
  const first = client.performance[0] ?? { engagement: 0 };
  const engagementDelta =
    first.engagement === 0 ? 0 : ((latest.engagement - first.engagement) / first.engagement) * 100;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            <TrendingUp className="h-3.5 w-3.5" />
            Engagement Rate
          </div>
          <p className="mt-2 text-2xl font-semibold text-gray-900">{latest.engagement}%</p>
          <p
            className={`mt-1 text-xs font-medium ${
              engagementDelta >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {engagementDelta >= 0 ? '+' : ''}
            {engagementDelta.toFixed(1)}% since start
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            <Activity className="h-3.5 w-3.5" />
            Weekly Reach
          </div>
          <p className="mt-2 text-2xl font-semibold text-gray-900">{latest.reach}k</p>
          <p className="mt-1 text-xs text-gray-500">Last week</p>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-gray-900">Engagement trend</h3>
        <div className="mt-4 h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={client.performance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="week"
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid #e5e7eb',
                  fontSize: 12
                }}
              />
              <Line
                type="monotone"
                dataKey="engagement"
                stroke="#4f46e5"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#4f46e5' }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {isEditing && (
        <div className="space-y-3 rounded-xl border border-gray-200 bg-slate-50 p-4">
          <h4 className="text-sm font-semibold text-gray-800">Edit Performance Metrics</h4>
          <div className="space-y-2">
            {client.performance.map((row, index) => (
              <div key={`${row.week}-${index}`} className="grid grid-cols-10 gap-2">
                <input
                  value={row.week}
                  onChange={(event) => onUpdateRow(index, 'week', event.target.value)}
                  className="col-span-3 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
                />
                <input
                  type="number"
                  value={String(row.engagement)}
                  onChange={(event) => onUpdateRow(index, 'engagement', event.target.value)}
                  className="col-span-3 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
                />
                <input
                  type="number"
                  value={String(row.reach)}
                  onChange={(event) => onUpdateRow(index, 'reach', event.target.value)}
                  className="col-span-3 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => onRemoveRow(index)}
                  className="col-span-1 inline-flex items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-10 gap-2">
            <input
              placeholder="Week"
              value={newPerformance.week}
              onChange={(event) =>
                setNewPerformance((previous) => ({ ...previous, week: event.target.value }))
              }
              className="col-span-3 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Engagement"
              value={newPerformance.engagement}
              onChange={(event) =>
                setNewPerformance((previous) => ({ ...previous, engagement: event.target.value }))
              }
              className="col-span-3 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
            />
            <input
              type="number"
              placeholder="Reach"
              value={newPerformance.reach}
              onChange={(event) =>
                setNewPerformance((previous) => ({ ...previous, reach: event.target.value }))
              }
              className="col-span-3 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm"
            />
            <button
              type="button"
              onClick={onAddRow}
              className="col-span-1 inline-flex items-center justify-center rounded-lg bg-indigo-600 text-white transition hover:bg-indigo-500"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CommsTab({
  client,
  isEditing,
  onUpdateComms,
  onRemoveComms,
  onAddComms,
  newComms,
  setNewComms
}: {
  client: Client;
  isEditing: boolean;
  onUpdateComms: (id: string, field: 'author' | 'time' | 'message', value: string) => void;
  onRemoveComms: (id: string) => void;
  onAddComms: () => void;
  newComms: NewCommsForm;
  setNewComms: React.Dispatch<React.SetStateAction<NewCommsForm>>;
}) {
  if (!isEditing) {
    return (
      <ol className="relative space-y-5 border-l border-gray-200 pl-6">
        {client.comms.map((entry) => (
          <li key={entry.id} className="relative">
            <span className="absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-white bg-indigo-500 ring-1 ring-indigo-200" />
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-900">{entry.author}</p>
                <p className="text-xs text-gray-500">{entry.time}</p>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{entry.message}</p>
            </div>
          </li>
        ))}
        {client.comms.length === 0 && (
          <li className="text-sm text-gray-500">No communications logged yet.</li>
        )}
      </ol>
    );
  }

  return (
    <div className="space-y-3 rounded-xl border border-gray-200 bg-slate-50 p-4">
      <h4 className="text-sm font-semibold text-gray-800">Edit Communication Log</h4>

      <div className="space-y-2">
        {client.comms.map((entry) => (
          <div key={entry.id} className="space-y-2 rounded-lg border border-gray-200 bg-white p-3">
            <div className="grid grid-cols-2 gap-2">
              <input
                value={entry.author}
                onChange={(event) => onUpdateComms(entry.id, 'author', event.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                value={entry.time}
                onChange={(event) => onUpdateComms(entry.id, 'time', event.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <textarea
              rows={2}
              value={entry.message}
              onChange={(event) => onUpdateComms(entry.id, 'message', event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => onRemoveComms(entry.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-dashed border-gray-300 bg-white p-3">
        <p className="text-xs font-medium text-gray-600">Add communication</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <input
            placeholder="Author"
            value={newComms.author}
            onChange={(event) =>
              setNewComms((previous) => ({ ...previous, author: event.target.value }))
            }
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            placeholder="Time label"
            value={newComms.time}
            onChange={(event) =>
              setNewComms((previous) => ({ ...previous, time: event.target.value }))
            }
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <textarea
          rows={2}
          placeholder="Message"
          value={newComms.message}
          onChange={(event) =>
            setNewComms((previous) => ({ ...previous, message: event.target.value }))
          }
          className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={onAddComms}
          className="mt-2 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          Add Log Entry
        </button>
      </div>
    </div>
  );
}
