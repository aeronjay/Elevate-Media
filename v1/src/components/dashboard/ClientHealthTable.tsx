import React from 'react';
import { clients } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
export function ClientHealthTable() {
  const topClients = clients.slice(0, 5);
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Client Health Overview
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Real-time status across your active book
          </p>
        </div>
        <button className="text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-700">
          View all
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Client
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Retainer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                Last Update
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {topClients.map((client) =>
            <tr
              key={client.id}
              className="transition-colors duration-200 ease-in-out hover:bg-gray-50">
              
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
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
                <td className="px-6 py-4 text-sm font-medium tabular-nums text-gray-900">
                  ${client.retainer.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={client.status} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {client.lastUpdate}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>);

}