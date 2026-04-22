'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { PlusCircle } from 'lucide-react';

type Props = {
  completedTasks?: number;
  totalProjects?: number;
};

export default function TaskOverviewDonut({
  completedTasks = 0,
  totalProjects = 0,
}: Props) {
  const inProgress = Math.max(0, totalProjects - completedTasks);
  const total = completedTasks + inProgress || 1; // avoid 0-division

  const data = [
    { name: 'Completed', value: completedTasks, color: 'var(--primary)' },
    { name: 'In Progress', value: inProgress, color: 'var(--success)' },
  ].filter((d) => d.value > 0);

  // Fallback if no data at all
  if (data.length === 0) {
    data.push({ name: 'No Data', value: 1, color: 'var(--border)' });
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">
          Task Overview
        </h3>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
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
                data={data}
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
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-foreground">
              {completedTasks}/{total}
            </span>
            <span className="text-[9px] text-muted-foreground">tasks</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--primary)' }} />
            <span className="text-xs text-muted-foreground">Completed ({completedTasks})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
            <span className="text-xs text-muted-foreground">In Progress ({inProgress})</span>
          </div>
        </div>
      </div>
    </div>
  );
}
