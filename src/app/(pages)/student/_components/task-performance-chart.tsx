'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { playTick, playClick } from '@/utils/audio';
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

type Period = 'daily' | 'monthly' | 'yearly';

type DataPoint = { label: string; value: number };

const DAILY: DataPoint[] = [
  { label: 'Mon', value: 4 },
  { label: 'Tue', value: 7 },
  { label: 'Wed', value: 3 },
  { label: 'Thu', value: 9 },
  { label: 'Fri', value: 6 },
  { label: 'Sat', value: 2 },
  { label: 'Sun', value: 5 },
  { label: 'Mon', value: 8 },
  { label: 'Tue', value: 11 },
  { label: 'Wed', value: 6 },
  { label: 'Thu', value: 4 },
  { label: 'Fri', value: 9 },
  { label: 'Sat', value: 3 },
  { label: 'Sun', value: 7 },
];

const MONTHLY: DataPoint[] = [
  { label: 'Jan', value: 30 },
  { label: 'Feb', value: 45 },
  { label: 'Mar', value: 55 },
  { label: 'Apr', value: 40 },
  { label: 'May', value: 65 },
  { label: 'Jun', value: 75 },
  { label: 'Jul', value: 50 },
  { label: 'Aug', value: 60 },
  { label: 'Sep', value: 70 },
  { label: 'Oct', value: 45 },
  { label: 'Nov', value: 35 },
  { label: 'Dec', value: 25 },
];

const YEARLY: DataPoint[] = [
  { label: '2022', value: 180 },
  { label: '2023', value: 320 },
  { label: '2024', value: 460 },
  { label: '2025', value: 590 },
  { label: '2026', value: 235 },
];

const PERIODS: { key: Period; label: string }[] = [
  { key: 'daily', label: 'Daily' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'yearly', label: 'Yearly' },
];

const SUBLINES: Record<Period, string> = {
  daily: 'Last 14 days · task velocity',
  monthly: 'Last 12 months · task velocity',
  yearly: 'Last 5 years · task velocity',
};

const PEAK_LABELS: Record<Period, string> = {
  daily: 'peak day',
  monthly: 'peak month',
  yearly: 'peak year',
};

type TooltipPayload = { value?: number; payload?: { label: string } };

function ChartTooltip({
  active,
  payload,
  period,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  period: Period;
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0];
  const periodLabel = period.charAt(0).toUpperCase() + period.slice(1);
  return (
    <div className="rounded-xl border border-border bg-card/90 px-4 py-3 shadow-overlay backdrop-blur-xl ring-1 ring-primary/10">
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">
        {point.payload?.label} · {periodLabel}
      </p>
      <div className="mt-1.5 flex items-baseline gap-2">
        <p className="text-xl font-bold tracking-tight text-foreground tabular-nums">
          {point.value}
        </p>
        <p className="text-xs font-semibold text-muted-foreground">tasks</p>
      </div>
    </div>
  );
}

export default function TaskPerformanceChart() {
  const [period, setPeriod] = useState<Period>('monthly');

  const data = useMemo(() => {
    if (period === 'daily') return DAILY;
    if (period === 'yearly') return YEARLY;
    return MONTHLY;
  }, [period]);

  const { peak, peakIdx, yMax } = useMemo(() => {
    const peakIdx = data.reduce(
      (maxIdx, item, idx, arr) => (item.value > arr[maxIdx].value ? idx : maxIdx),
      0,
    );
    const max = Math.max(...data.map((d) => d.value));
    const yMax = Math.ceil(max / 10) * 10 || 10;
    return { peak: data[peakIdx], peakIdx, yMax };
  }, [data]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col rounded-2xl border border-border bg-card/40 p-6 shadow-sm backdrop-blur-md"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20">
            <TrendingUp className="h-4 w-4" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="text-[15px] font-bold tracking-tight text-foreground">
              Performance Analytics
            </h3>
            <p className="text-[11px] font-medium text-muted-foreground">
              {SUBLINES[period]}
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Period"
          className="flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-background p-0.5 shadow-sm"
        >
          {PERIODS.map(({ key, label }) => {
            const active = period === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setPeriod(key);
                  playClick();
                }}
                onMouseEnter={() => playTick()}
                className={cn(
                  'relative rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-fast outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
                  active
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="perf-period-pill"
                    className="absolute inset-0 rounded-full bg-primary/10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-3 flex items-baseline gap-2">
        <span className="text-2xl font-bold tabular-nums text-foreground">
          {peak.value}
        </span>
        <span className="text-xs text-muted-foreground">
          {PEAK_LABELS[period]} · {peak.label}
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
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
              domain={[0, yMax]}
            />
            <Tooltip
              cursor={{ fill: 'color-mix(in srgb, var(--primary) 8%, transparent)' }}
              content={<ChartTooltip period={period} />}
            />
            <Bar
              dataKey="value"
              radius={[6, 6, 0, 0]}
              maxBarSize={32}
              animationDuration={600}
              animationEasing="ease-out"
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={index === peakIdx ? 'url(#bar-active)' : 'url(#bar-idle)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
