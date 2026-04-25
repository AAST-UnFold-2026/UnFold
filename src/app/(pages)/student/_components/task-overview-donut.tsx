'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Plus } from 'lucide-react';

type Props = {
  completedTasks?: number;
  totalProjects?: number;
};

export default function TaskOverviewDonut({
  completedTasks = 0,
  totalProjects = 0,
}: Props) {
  const inProgress = Math.max(0, totalProjects - completedTasks);
  const total = completedTasks + inProgress || 1;
  const percent = Math.round((completedTasks / total) * 100);

  const data = [
    { name: 'Completed', value: completedTasks, color: 'var(--primary)' },
    { name: 'In Progress', value: inProgress, color: 'var(--success)' },
  ].filter((d) => d.value > 0);

  if (data.length === 0) {
    data.push({ name: 'No Data', value: 1, color: 'var(--border)' });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[24px] border border-border bg-card/40 p-6 shadow-sm backdrop-blur-md"
    >
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-[15px] font-bold tracking-tight text-foreground">Status Overview</h3>
        <button
          className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Add task"
        >
          <Plus size={16} strokeWidth={2.25} />
        </button>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative h-[110px] w-[110px] flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={38}
                outerRadius={48}
                paddingAngle={data.length > 1 ? 6 : 0}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
                stroke="none"
                animationDuration={900}
                animationEasing="ease-out"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.35 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <span className="text-xl font-bold tracking-tighter text-foreground tabular-nums">
              {percent}%
            </span>
            <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground/60">
              Total
            </span>
          </motion.div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-primary ring-4 ring-primary/10" />
            <div className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">Completed</span>
              <span className="text-sm font-bold text-foreground tabular-nums">{completedTasks}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-success ring-4 ring-success/10" />
            <div className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">Active</span>
              <span className="text-sm font-bold text-foreground tabular-nums">{inProgress}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
