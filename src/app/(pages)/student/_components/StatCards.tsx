'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

type Props = {
  completedTasks?: number;
  totalProjects?: number;
  certCount?: number;
};

export default function StatCards({
  completedTasks = 0,
  totalProjects = 0,
  certCount = 0,
}: Props) {
  const stats = [
    { emoji: '✅', value: `${completedTasks}`, label: 'Tasks Completed', tint: 'bg-primary/10' },
    { emoji: '📁', value: `${totalProjects}`, label: 'Total Projects', tint: 'bg-blue-500/10' },
    { emoji: '🏅', value: `${certCount}`, label: 'Certifications', tint: 'bg-primary/10' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-3"
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${stat.tint}`}>
            {stat.emoji}
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground tabular-nums">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
          <button className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary transition-colors mt-auto group">
            View details
            <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      ))}
    </div>
  );
}
