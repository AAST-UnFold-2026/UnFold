"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Target, Activity, CheckCircle2, TrendingUp, BarChart2, TrendingDown } from "@/lib/icons";
import { useAgileStore } from "@/store/agile-store";
import { cn } from "@/lib/utils";
import SprintBurndownChart from "./sprint-burndown-chart";
import SprintBurnupChart from "./sprint-burnup-chart";

interface StrategicSummaryPanelProps {
  sprintId?: string | null;
}

export default function StrategicSummaryPanel({ sprintId }: StrategicSummaryPanelProps) {
  const { getSprintChartData, getVelocityStats, activeSprintId, epics } = useAgileStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'burndown' | 'burnup'>('overview');

  // If no specific sprint provided, fallback to standard view (or we could show overall stats)
  const actualSprintId = sprintId || activeSprintId;
  const chartData = actualSprintId ? getSprintChartData(actualSprintId) : null;
  const velocityData = getVelocityStats();

  // Calculate some epic-based alignment for the fallback view if no sprint is active
  const totalEpics = epics.length;
  const completedEpics = epics.filter(e => e.status === 'done' || e.progress === 100).length;
  const strategicAlignment = totalEpics > 0 ? Math.round((completedEpics / totalEpics) * 100) : 100;

  if (!chartData) {
    // Fallback to original static metrics if no active sprint
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <SummaryCard icon={<Target className="text-primary" size={18} />} label="Strategic Alignment" value={`${strategicAlignment}%`} status={strategicAlignment > 80 ? "Optimized" : "Needs Review"} color="primary" progress={strategicAlignment} />
        <SummaryCard icon={<Activity className="text-emerald-500" size={18} />} label="Delivery Velocity" value={velocityData?.average?.toString() || "0"} status="Pts/Sprint" color="emerald" progress={Math.min(100, (velocityData?.average || 0) * 2)} />
        <SummaryCard icon={<CheckCircle2 className="text-blue-500" size={18} />} label="Sprint Health" value="Good" status="Stable" color="blue" progress={85} />
        <SummaryCard icon={<TrendingUp className="text-amber-500" size={18} />} label="Resource Load" value="82%" status="Optimal" color="amber" progress={82} />
      </div>
    );
  }

  // Active Sprint Live View
  return (
    <div className="mb-6 rounded-[32px] bg-card/30 border border-border/40 backdrop-blur-xl shadow-lg overflow-hidden">
      {/* Header / Tabs */}
      <div className="px-6 py-4 border-b border-border/30 flex items-center justify-between bg-muted/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
            <Zap size={14} className="text-primary fill-primary/20" />
          </div>
          <div>
            <h3 className="text-[13px] font-black text-foreground">Active Sprint Analytics</h3>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
              Live Project Dashboard Data
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 bg-background/50 p-1 rounded-xl border border-border/40">
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'burndown', label: 'Burndown', icon: TrendingDown },
            { id: 'burnup', label: 'Burnup', icon: TrendingUp }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === tab.id 
                  ? "bg-primary text-foreground shadow-md shadow-primary/20" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/10"
              )}
            >
              <tab.icon size={12} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 min-h-[300px]">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 md:grid-cols-4 gap-4 h-full">
              <SummaryCard 
                icon={<Target className="text-primary" size={18} />} 
                label="Sprint Progress" 
                value={`${Math.round(chartData.completionPercentage)}%`} 
                status="Completed" 
                color="primary" 
                progress={chartData.completionPercentage} 
              />
              <SummaryCard 
                icon={<Activity className="text-emerald-500" size={18} />} 
                label="Story Points" 
                value={`${chartData.totalCompletedSP}`} 
                status={`/ ${chartData.totalPlannedSP} SP`} 
                color="emerald" 
                progress={chartData.completionPercentage} 
              />
              <SummaryCard 
                icon={<BarChart2 className="text-blue-500" size={18} />} 
                label="Time Elapsed" 
                value={`Day ${chartData.daysElapsed}`} 
                status={`of ${chartData.daysTotal} Days`} 
                color="blue" 
                progress={(chartData.daysElapsed / chartData.daysTotal) * 100} 
              />
              <SummaryCard 
                icon={<TrendingUp className="text-amber-500" size={18} />} 
                label="Expected Pace" 
                value={chartData.totalCompletedSP >= chartData.dataPoints[chartData.daysElapsed]?.idealRemaining ? "Ahead" : "Behind"} 
                status="vs Ideal Line" 
                color="amber" 
                progress={chartData.totalCompletedSP >= chartData.dataPoints[chartData.daysElapsed]?.idealRemaining ? 100 : 40} 
              />
            </motion.div>
          )}

          {activeTab === 'burndown' && (
            <motion.div key="burndown" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="h-full flex items-center justify-center">
              <SprintBurndownChart data={chartData} />
            </motion.div>
          )}

          {activeTab === 'burnup' && (
            <motion.div key="burnup" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="h-full flex items-center justify-center">
              <SprintBurnupChart data={chartData} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Re-using the same SummaryCard style, slightly modified for dynamic data
function SummaryCard({ icon, label, value, status, color, progress }: any) {
  const barColorMap: Record<string, string> = { primary: "bg-primary", emerald: "bg-emerald-500", blue: "bg-blue-500", amber: "bg-amber-500" };
  const glowColorMap: Record<string, string> = { primary: "shadow-primary/20", emerald: "shadow-emerald-500/20", blue: "shadow-blue-500/20", amber: "shadow-amber-500/20" };
  const textColorMap: Record<string, string> = { primary: "text-primary", emerald: "text-emerald-500", blue: "text-blue-500", amber: "text-amber-500" };
  const barColor = barColorMap[color]; const glowColor = glowColorMap[color]; const textColor = textColorMap[color];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-3xl bg-muted/10 border border-border/30 shadow-lg relative overflow-hidden group hover:bg-muted/10 transition-all">
      <div className="absolute -top-12 -right-12 p-3 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity rotate-12 scale-150">
        {React.cloneElement(icon, { size: 120 })}
      </div>
      <div className="flex items-start justify-between mb-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl bg-muted/10 flex items-center justify-center border border-border/50 ${textColor}`}>
            {icon}
          </div>
          <div>
            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">{label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-foreground tracking-tighter">{value}</span>
              <div className="flex items-center gap-1">
                <span className={`text-[9px] font-black uppercase tracking-widest ${textColor}`}>{status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-2 relative z-10">
        <div className="flex justify-between text-[8px] font-black text-muted-foreground uppercase tracking-widest">
          <span>Metric Progress</span>
          <span className="text-foreground">{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 w-full bg-muted/10 rounded-full overflow-hidden relative border border-border/30">
          <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }} transition={{ duration: 1.5, ease: "easeOut" }}
            className={`h-full ${barColor} ${glowColor} shadow-[0_0_15px_rgba(124,34,255,0.3)] relative`}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
