import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { Client } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
interface ClientTableProps {
  clients: Client[];
  onSelect: (client: Client) => void;
}
function healthColor(score: number) {
  if (score >= 75) return 'bg-emerald-500';
  if (score >= 55) return 'bg-amber-500';
  return 'bg-rose-500';
}
export function ClientTable({ clients, onSelect }: ClientTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/50">
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Client
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Tier
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Retainer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Health
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Last Update
              </th>
              <th className="px-6 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {clients.length === 0 &&
            <tr>
                <td
                colSpan={7}
                className="px-6 py-12 text-center text-sm text-gray-500">
                
                  No clients match your filters.
                </td>
              </tr>
            }
            {clients.map((client) =>
            <tr
              key={client.id}
              onClick={() => onSelect(client)}
              className="group cursor-pointer transition-colors duration-200 ease-in-out hover:bg-gray-50">
              
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                      {client.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {client.name}
                      </p>
                      <p className="text-xs text-gray-500">{client.industry}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                    {client.tier}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium tabular-nums text-gray-900">
                  ${client.retainer.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={client.status} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-gray-100">
                      <div
                      className={`h-full rounded-full ${healthColor(client.health)}`}
                      style={{
                        width: `${client.health}%`
                      }} />
                    
                    </div>
                    <span className="text-xs tabular-nums text-gray-600">
                      {client.health}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {client.lastUpdate}
                </td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight className="ml-auto h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-gray-600" />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>);

}