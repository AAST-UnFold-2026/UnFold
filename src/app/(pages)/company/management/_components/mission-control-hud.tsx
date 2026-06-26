"use client";

import React, { useState } from "react";
import { 
  Search, Bell, Activity, Zap, Plus, ChevronRight, 
  LayoutDashboard, Cpu, Radio
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";

interface MissionControlHUDProps {
  project?: { name: string; key: string };
  activeTab: string;
  onTabChange: (tab: any) => void;
  onSearch?: (term: string) => void;
  onNotificationClick?: () => void;
  onActivityClick?: () => void;
  onCreateClick?: () => void;
  notificationCount?: number;
  showActivity?: boolean;
}

// Store
import { useAgileStore } from "@/store/agile-store";

export default function MissionControlHUD({
  project,
  activeTab,
  onTabChange,
  onSearch,
  onNotificationClick,
  onActivityClick,
  onCreateClick,
  notificationCount = 0,
  showActivity = false
}: MissionControlHUDProps) {
  const { data: session } = useSession();
  const { orchestrationMode, setOrchestrationMode, activeSprintId, getVelocityStats, getSprintChartData } = useAgileStore();
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Dynamic calculations
  const velocityStats = getVelocityStats();
  const sprintData = activeSprintId ? getSprintChartData(activeSprintId) : null;

  const velocity = velocityStats?.average || 0;
  
  let efficiency = 0;
  if (velocityStats?.sprints && velocityStats.sprints.length > 0) {
    const totalCompleted = velocityStats.sprints.reduce((acc, s) => acc + s.completed, 0);
    const totalPlanned = velocityStats.sprints.reduce((acc, s) => acc + s.planned, 0);
    efficiency = totalPlanned > 0 ? (totalCompleted / totalPlanned) * 100 : 0;
  } else if (sprintData && sprintData.totalPlannedSP > 0) {
    efficiency = (sprintData.totalCompletedSP / sprintData.totalPlannedSP) * 100;
  }

  const progress = sprintData?.completionPercentage || 0;

  return (
    <div className="flex flex-col shrink-0 z-40 relative px-8 pt-6 pb-2 w-full">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between w-full h-16 px-2 bg-background/80 backdrop-blur-3xl border border-white/[0.08] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
      >
        {/* Top Beam Effect */}
        <div className="absolute top-0 left-1/4 right-1/4 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

        {/* 1. Branding (Left) */}
        <div className="flex items-center gap-4 pl-4 shrink-0">
           <div className="flex items-center gap-3">
             <h1 className="text-lg font-black text-foreground uppercase tracking-tighter leading-none mt-0.5">Project Dashboard</h1>
             <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
               <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[7px] font-black text-emerald-500 uppercase tracking-widest">Live</span>
             </div>
           </div>
        </div>

        <div className="h-6 w-px bg-muted/10 mx-4 shrink-0" />

        {/* 2. Mode Toggle */}
        <div className="flex p-1 bg-muted/10 rounded-[18px] shrink-0 border border-white/[0.04]">
          <button 
            onClick={() => setOrchestrationMode('orchestrator')}
            className={cn(
              "px-4 py-2 rounded-[14px] text-[9px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2",
              orchestrationMode === 'orchestrator' 
                ? "bg-primary text-foreground shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)]" 
                : "text-muted-foreground/40 hover:text-foreground/80 hover:bg-muted/10"
            )}
          >
            <Cpu size={14} />
            <span className="hidden xl:inline">Orchestrator</span>
          </button>
          <button 
            onClick={() => setOrchestrationMode('signals')}
            className={cn(
              "px-4 py-2 rounded-[14px] text-[9px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2",
              orchestrationMode === 'signals' 
                ? "bg-primary text-foreground shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)]" 
                : "text-muted-foreground/40 hover:text-foreground/80 hover:bg-muted/10"
            )}
          >
            <Radio size={14} />
            <span className="hidden xl:inline">Signals</span>
          </button>
        </div>

        <div className="h-6 w-px bg-muted/10 mx-4 shrink-0 hidden lg:block" />

        {/* 3. Telemetry (Center-ish) */}
        <div className="hidden lg:flex items-center gap-6">
           <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                <Zap size={12} className="text-emerald-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-[6px] font-black text-muted-foreground/40 uppercase tracking-widest leading-none">Velocity</span>
                <span className="text-[12px] font-black text-foreground font-mono leading-none mt-1">{velocity.toFixed(1)} <span className="text-[8px] text-muted-foreground/40 tracking-tighter">pts</span></span>
              </div>
           </div>

           <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                <Activity size={12} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[6px] font-black text-muted-foreground/40 uppercase tracking-widest leading-none">Efficiency</span>
                <span className="text-[12px] font-black text-foreground font-mono leading-none mt-1">{efficiency.toFixed(1)} <span className="text-[8px] text-muted-foreground/40 tracking-tighter">%</span></span>
              </div>
           </div>

           <div className="flex flex-col min-w-[100px]">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[6px] font-black text-muted-foreground/40 uppercase tracking-widest">Progress</span>
                <span className="text-[10px] font-black text-muted-foreground/70 font-mono">{Math.round(progress)}%</span>
              </div>
              <div className="w-full h-1 bg-muted/10 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]" />
              </div>
           </div>
        </div>

        <div className="h-6 w-px bg-muted/10 mx-4 shrink-0 hidden md:block" />

        {/* 4. Search & Identity & Actions (Right) */}
        <div className="flex items-center gap-4 pr-1 shrink-0">
           <div className="relative group hidden md:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search..." 
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                onChange={(e) => onSearch?.(e.target.value)}
                className={cn(
                  "h-10 rounded-xl bg-muted/10 border border-white/[0.06] pl-9 pr-4 text-[11px] font-bold outline-none transition-all duration-500 placeholder:text-muted-foreground/30 shadow-inner",
                  isSearchFocused ? "w-48 border-primary/30" : "w-32"
                )}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-10 group-focus-within:opacity-0 transition-opacity">
                <span className="text-[9px] font-bold tracking-tighter">CMD K</span>
              </div>
           </div>

           <div className="flex items-center gap-3 cursor-pointer p-1.5 pr-3 rounded-xl hover:bg-muted/10 transition-colors border border-transparent hover:border-white/[0.05]">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-[10px] font-black border border-primary/20 shadow-inner shrink-0">
                MT
              </div>
              <div className="flex flex-col items-start hidden sm:flex">
                <p className="text-[10px] font-black text-foreground uppercase tracking-tight leading-none">{session?.user?.name || 'MonBon Tech'}</p>
                <p className="text-[8px] font-bold text-primary uppercase tracking-widest mt-1 leading-none">Lead</p>
              </div>
           </div>

           <Button
              onClick={() => {
                console.log("HUD: New button clicked");
                onCreateClick?.();
              }}
              className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-foreground font-black text-[11px] uppercase tracking-widest shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] transition-all flex items-center gap-2"
            >
              <Plus size={14} strokeWidth={3} />
              <span className="hidden sm:inline">New</span>
           </Button>
        </div>

      </motion.div>
    </div>
  );
}
