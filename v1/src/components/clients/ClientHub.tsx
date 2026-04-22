import React, { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import {
  clients as allClients,
  type Client,
  type ClientStatus,
  type ClientTier } from
'../../data/mockData';
import { ClientTable } from './ClientTable';
import { ClientDetailPanel } from './ClientDetailPanel';
const statusOptions: ('All' | ClientStatus)[] = [
'All',
'Healthy',
'At Risk',
'Onboarding',
'Critical'];

const tierOptions: ('All' | ClientTier)[] = [
'All',
'Enterprise',
'Growth',
'Starter'];

export function ClientHub() {
  const [clients, setClients] = useState<Client[]>(allClients);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'All' | ClientStatus>('All');
  const [tier, setTier] = useState<'All' | ClientTier>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedClient = clients.find((client) => client.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    return clients.filter((c) => {
      if (status !== 'All' && c.status !== status) return false;
      if (tier !== 'All' && c.tier !== tier) return false;
      if (
      search &&
      !c.name.toLowerCase().includes(search.toLowerCase()) &&
      !c.industry.toLowerCase().includes(search.toLowerCase()))

      return false;
      return true;
    });
  }, [clients, search, status, tier]);

  const handleSaveClient = (updatedClient: Client) => {
    setClients((previous) =>
      previous.map((client) => (client.id === updatedClient.id ? updatedClient : client))
    );
  };

  const handleAddClient = () => {
    const newClient: Client = {
      id: `c-${Date.now()}`,
      name: 'New Client',
      industry: 'Unspecified',
      tier: 'Starter',
      retainer: 0,
      status: 'Onboarding',
      lastUpdate: 'Just now',
      accountManager: 'Alex Morgan',
      startDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric'
      }),
      contractValue: 0,
      health: 50,
      description: 'Add client summary and goals.',
      invoices: [],
      performance: [{ week: 'W1', engagement: 0, reach: 0 }],
      comms: []
    };

    setClients((previous) => [newClient, ...previous]);
    setSelectedId(newClient.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
            Client Hub
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage {clients.length} active accounts across your book of
            business
          </p>
        </div>
        <button
          onClick={handleAddClient}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-md"
        >
          <Plus className="h-4 w-4" />
          Add New Client
        </button>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clients..."
              className="w-full rounded-lg border border-transparent bg-gray-100 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 transition-all duration-200 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            
          </div>
          <Select
            label="Status"
            value={status}
            onChange={(v) => setStatus(v as typeof status)}
            options={statusOptions} />
          
          <Select
            label="Tier"
            value={tier}
            onChange={(v) => setTier(v as typeof tier)}
            options={tierOptions} />
          
          <div className="ml-auto text-xs text-gray-500">
            Showing{' '}
            <span className="font-semibold text-gray-900">
              {filtered.length}
            </span>{' '}
            of {clients.length}
          </div>
        </div>
      </div>

      <ClientTable clients={filtered} onSelect={(client) => setSelectedId(client.id)} />

      <ClientDetailPanel
        client={selectedClient}
        onSave={handleSaveClient}
        onClose={() => setSelectedId(null)}
      />
    </div>);

}
interface SelectProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}
function Select({ label, value, onChange, options }: SelectProps) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-transparent bg-gray-100 py-2 pl-3 pr-8 text-sm font-medium text-gray-900 transition-all duration-200 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
        
        {options.map((o) =>
        <option key={o} value={o}>
            {o}
          </option>
        )}
      </select>
    </div>);

}
