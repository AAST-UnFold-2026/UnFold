'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, TrendingUp } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  Tooltip,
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

const peak = data[highestIdx];

type TooltipPayload = { value?: number; payload?: { month: string } };
function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0];
  return (
    <div className="rounded-xl border border-border bg-card/90 px-4 py-3 shadow-xl backdrop-blur-xl ring-1 ring-primary/10">
      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary/60">
        {point.payload?.month} Performance
      </p>
      <div className="mt-1.5 flex items-baseline gap-2">
        <p className="text-xl font-bold tracking-tight text-foreground">
          {point.value}
        </p>
        <p className="text-xs font-semibold text-muted-foreground">
          tasks
        </p>
      </div>
    </div>
  );
}

export default function TaskPerformanceChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col rounded-[24px] border border-border bg-card/40 p-6 shadow-sm backdrop-blur-md"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20">
            <TrendingUp className="h-4.5 w-4.5" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="text-[15px] font-bold tracking-tight text-foreground">
              Performance Analytics
            </h3>
            <p className="text-[11px] font-medium text-muted-foreground">Monthly task velocity</p>
          </div>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground transition-all hover:bg-secondary hover:text-foreground">
          Monthly
          <ChevronDown className="h-3 w-3" strokeWidth={3} />
        </button>
      </div>

      <div className="mb-3 flex items-baseline gap-2">
        <span className="text-2xl font-bold tabular-nums text-foreground">
          {peak.value}
        </span>
        <span className="text-xs text-muted-foreground">
          peak in {peak.month}
        </span>
      </div>

      <div className="min-h-[220px] flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
            <defs>
              <linearGradient id="bar-active" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={1} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.6} />
              </linearGradient>
              <linearGradient id="bar-idle" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.45} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.18} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--border)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
              domain={[0, 80]}
              ticks={[0, 20, 40, 60, 80]}
            />
            <Tooltip
              cursor={{ fill: 'color-mix(in srgb, var(--primary) 8%, transparent)' }}
              content={<ChartTooltip />}
            />
            <Bar
              dataKey="value"
              radius={[6, 6, 0, 0]}
              maxBarSize={32}
              animationDuration={900}
              animationEasing="ease-out"
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={index === highestIdx ? 'url(#bar-active)' : 'url(#bar-idle)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
