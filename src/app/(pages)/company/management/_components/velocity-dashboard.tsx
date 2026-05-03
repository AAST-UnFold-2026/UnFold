"use client";
import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, CheckCircle2, AlertTriangle, BarChart3 } from "@/lib/icons";
import { useAgileStore } from "@/store/agile-store";
import { cn } from "@/lib/utils";
import type { VelocityStats } from "@/types";

function MiniBar({ value, max, planned, label }: { value: number; max: number; planned: number; label: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  const plannedPct = max > 0 ? (planned / max) * 100 : 0;
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="text-[10px] font-black text-foreground/80">{value}<span className="text-muted-foreground/50">/{planned}</span></div>
      <div className="w-10 bg-muted/30 rounded-t-lg overflow-hidden relative" style={{ height: 60 }}>
        {/* planned line */}
        <div className="absolute left-0 right-0 border-t border-dashed border-amber-500/40" style={{ bottom: `${plannedPct}%` }} />
        <motion.div initial={{ height: 0 }} animate={{ height: `${pct}%` }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-md"
          style={{ opacity: pct < plannedPct * 0.7 ? 0.5 : 1 }} />
      </div>
      <div className="text-[9px] text-muted-foreground/50 font-bold text-center leading-tight max-w-[48px] truncate">{label}</div>
    </div>
  );
}

export default function VelocityDashboard({ stats }: { stats: VelocityStats }) {
  const TrendIcon = stats.trend === "up" ? TrendingUp : stats.trend === "down" ? TrendingDown : Minus;
  const trendColor = stats.trend === "up" ? "#10B981" : stats.trend === "down" ? "#EF4444" : "#6B7280";
  const maxVal = Math.max(...stats.sprints.map(s => Math.max(s.completed, s.planned)), 1);

  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
      className="mb-6 p-5 rounded-3xl bg-card/30 border border-border/40 backdrop-blur-md shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <BarChart3 size={18} className="text-primary" />
          </div>
          <div>
            <h3 className="text-[13px] font-black text-foreground">Velocity Dashboard</h3>
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
              Based on {stats.sprints.length} completed sprint{stats.sprints.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Stability badge */}
        <div className={cn("flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[10px] font-black uppercase tracking-widest",
          stats.isStabilised ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-amber-500/10 border-amber-500/30 text-amber-400")}>
          {stats.isStabilised ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
          {stats.isStabilised ? "Velocity Stabilised" : "Stabilising..."}
        </div>
      </div>

      <div className="flex items-end gap-6">
        {/* Chart */}
        <div className="flex items-end gap-3 flex-1">
          {stats.sprints.map((s, i) => (
            <MiniBar key={i} value={s.completed} planned={s.planned} max={maxVal} label={s.name} />
          ))}
          {/* Average line indicator */}
          <div className="flex flex-col items-center gap-1.5">
            <div className="text-[10px] font-black text-primary">{stats.average}</div>
            <div className="w-10 flex items-center justify-center" style={{ height: 60 }}>
              <div className="w-full border-t-2 border-dashed border-primary/60" />
            </div>
            <div className="text-[9px] text-primary/60 font-bold">Avg</div>
          </div>
        </div>

        {/* Stats panel */}
        <div className="shrink-0 space-y-3 min-w-[180px]">
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-[9px] text-primary/60 font-black uppercase tracking-widest">Avg Velocity</p>
              <p className="text-xl font-black text-primary">{stats.average} <span className="text-[10px] text-primary/60">SP</span></p>
            </div>
            <div className="p-3 rounded-xl bg-muted/10 border border-border/50">
              <p className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">Std Dev</p>
              <p className="text-xl font-black text-foreground">{stats.stdDeviation}</p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-muted/10 border border-border/50">
            <p className="text-[9px] text-muted-foreground font-black uppercase tracking-widest mb-1">Trend</p>
            <div className="flex items-center gap-2">
              <TrendIcon size={16} style={{ color: trendColor }} />
              <span className="text-sm font-black capitalize" style={{ color: trendColor }}>{stats.trend}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
            <p className="text-[9px] text-emerald-400/60 font-black uppercase tracking-widest mb-1">Recommended Next Sprint</p>
            <p className="text-sm font-black text-emerald-400">{stats.recommendedRange[0]} – {stats.recommendedRange[1]} SP</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/20">
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-bold">
          <div className="w-3 h-3 rounded-sm bg-primary" /> Completed SP
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-bold">
          <div className="w-3 h-0.5 border-t border-dashed border-amber-500" style={{ width: 12 }} /> Planned SP
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-bold">
          <div className="w-3 h-0.5 border-t-2 border-dashed border-primary/60" style={{ width: 12 }} /> Average line
        </div>
      </div>
    </motion.div>
  );
}
