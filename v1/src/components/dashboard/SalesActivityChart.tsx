import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend } from
'recharts';
import { salesActivity } from '../../data/mockData';
export function SalesActivityChart() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Sales Activity
          </h2>
          <p className="mt-0.5 text-xs text-gray-500">
            Projected vs actual revenue · last 8 months
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-200">
            Monthly
          </button>
          <button className="rounded-md px-3 py-1.5 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-50">
            Quarterly
          </button>
        </div>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={salesActivity}
            margin={{
              top: 8,
              right: 8,
              bottom: 8,
              left: 8
            }}>
            
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#f1f5f9"
              vertical={false} />
            
            <XAxis
              dataKey="month"
              stroke="#94a3b8"
              fontSize={12}
              tickLine={false}
              axisLine={false} />
            
            <YAxis
              stroke="#94a3b8"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                fontSize: 12
              }}
              formatter={(v: number) => `$${v.toLocaleString()}`} />
            
            <Legend
              iconType="circle"
              wrapperStyle={{
                fontSize: 12,
                paddingTop: 8
              }} />
            
            <Bar
              dataKey="projected"
              name="Projected"
              fill="#d1d5db"
              radius={[6, 6, 0, 0]} />
            
            <Bar
              dataKey="actual"
              name="Actual"
              fill="#4f46e5"
              radius={[6, 6, 0, 0]} />
            
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>);

}