'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const data = [
  { month: 'Jan', value: 30 },
  { month: 'Feb', value: 45 },
  { month: 'Mar', value: 55 },
  { month: 'Apr', value: 40 },
  { month: 'May', value: 65 },
  { month: 'Jun', value: 75 },
  { month: 'Jul', value: 50 },
  { month: 'Aug', value: 60 },
  { month: 'Sep', value: 70 },
  { month: 'Oct', value: 45 },
  { month: 'Nov', value: 35 },
  { month: 'Dec', value: 25 },
];

const highestIdx = data.reduce(
  (maxIdx, item, idx, arr) => (item.value > arr[maxIdx].value ? idx : maxIdx),
  0
);

export default function TaskPerformanceChart() {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-sm h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-sm font-semibold text-[#111827]"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          Task Performance by Domain
        </h3>
        <button
          className="px-3 py-1 rounded-full bg-[#f3f4f6] text-xs font-medium text-[#6b7280] hover:bg-[#e5e7eb] transition-colors"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          Monthly ▾
        </button>
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: "'JetBrains Mono', monospace" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: "'JetBrains Mono', monospace" }}
              domain={[0, 80]}
              ticks={[0, 20, 40, 60, 80]}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={32}>
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={index === highestIdx ? '#7c3aed' : '#c4b5fd'}
                  className="transition-all duration-300"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
