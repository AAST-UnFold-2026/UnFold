'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

const stats = [
  {
    emoji: '✅',
    value: '18/25',
    label: 'Tasks Completed',
    bgTint: '#ede9fe',
  },
  {
    emoji: '⏳',
    value: '5/7',
    label: 'Pending Tasks',
    bgTint: '#dbeafe',
  },
  {
    emoji: '🏅',
    value: '4',
    label: 'Achievements Earned',
    bgTint: '#ede9fe',
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-3"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{ backgroundColor: stat.bgTint }}
          >
            {stat.emoji}
          </div>
          <div>
            <p
              className="text-2xl font-bold text-[#111827]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {stat.value}
            </p>
            <p className="text-xs text-[#6b7280] mt-0.5" style={{ fontFamily: 'Sora, sans-serif' }}>
              {stat.label}
            </p>
          </div>
          <button className="flex items-center gap-1 text-xs font-medium text-[#374151] hover:text-[#7c3aed] transition-colors mt-auto group">
            View details
            <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      ))}
    </div>
  );
}
