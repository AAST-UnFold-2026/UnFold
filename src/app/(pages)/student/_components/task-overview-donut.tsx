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
      className="rounded-2xl border border-border bg-card p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Task Overview</h3>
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
                innerRadius={34}
                outerRadius={50}
                paddingAngle={data.length > 1 ? 4 : 0}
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
            <span className="text-lg font-bold tabular-nums text-foreground">
              {percent}%
            </span>
            <span className="text-[10px] text-muted-foreground">
              {completedTasks}/{total}
            </span>
          </motion.div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
              style={{ backgroundColor: 'var(--primary)' }}
            />
            <span className="text-xs text-muted-foreground">
              Completed
              <span className="ml-1 font-semibold text-foreground tabular-nums">
                {completedTasks}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
              style={{ backgroundColor: 'var(--success)' }}
            />
            <span className="text-xs text-muted-foreground">
              In Progress
              <span className="ml-1 font-semibold text-foreground tabular-nums">
                {inProgress}
              </span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
