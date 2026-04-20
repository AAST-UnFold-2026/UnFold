'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { PlusCircle } from 'lucide-react';

const data = [
  { name: 'Completed', value: 18, color: '#7c3aed' },
  { name: 'In Progress', value: 5, color: '#0ea5e9' },
  { name: 'Overdue', value: 2, color: '#ef4444' },
  { name: 'Not Started', value: 0, color: '#e5e7eb' },
];

const total = 25;
const completed = 18;

export default function TaskOverviewDonut() {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-sm font-semibold text-[#111827]"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          Task Overview
        </h3>
        <button className="text-[#9ca3af] hover:text-[#6b7280] transition-colors">
          <PlusCircle size={18} />
        </button>
      </div>

      {/* Donut + Legend */}
      <div className="flex items-center gap-6">
        {/* Donut */}
        <div className="relative w-[100px] h-[100px] flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.filter((d) => d.value > 0)}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={45}
                paddingAngle={3}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
                stroke="none"
              >
                {data
                  .filter((d) => d.value > 0)
                  .map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-lg font-bold text-[#111827]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {completed}/{total}
            </span>
            <span className="text-[9px] text-[#9ca3af]" style={{ fontFamily: 'Sora, sans-serif' }}>
              tasks
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-[#374151]" style={{ fontFamily: 'Sora, sans-serif' }}>
                {item.name} ({item.value})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
