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
    <div className="bg-card border border-border rounded-2xl p-5 shadow-sm h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">
          Task Performance by Domain
        </h3>
        <button className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground hover:bg-muted/80 transition-colors">
          Monthly ▾
        </button>
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              domain={[0, 80]}
              ticks={[0, 20, 40, 60, 80]}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={32}>
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={index === highestIdx ? "var(--primary)" : "color-mix(in srgb, var(--primary) 38%, transparent)"}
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
