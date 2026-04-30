"use client";

import React, { useMemo, useState, useRef } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Plus, 
  Zap,
  MoreHorizontal,
  Calendar,
  Clock,
  Target,
  ChevronDown,
  Users,
  Flag,
  Maximize2,
  Minimize2,
  Settings2,
  Filter,
  Download
} from "@/lib/icons";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAgileStore } from "@/store/agile-store";
import { Button } from "@/components/ui/button";

type ZoomLevel = 'week' | 'month' | 'quarter';

export default function AdvancedTimelineView() {
  const { getEpicsForProject, getProjectTimeline, currentSprints } = useAgileStore();
  
  const epics = getEpicsForProject();
  const timelineMarks = getProjectTimeline();
  const sprints = currentSprints();

  const [expandedRows, setExpandedRows] = useState<string[]>(epics.map(e => e.id));
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>('month');
  const [isCompact, setIsCompact] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(380);
  const [hoveredEpic, setHoveredEpic] = useState<string | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  // Timeline configuration based on zoom
  const { startDate, endDate, unitWidth } = useMemo(() => {
    switch(zoomLevel) {
      case 'week': return { startDate: new Date('2024-04-01'), endDate: new Date('2024-07-01'), unitWidth: 350 };
      case 'quarter': return { startDate: new Date('2024-01-01'), endDate: new Date('2024-12-31'), unitWidth: 400 };
      default: return { startDate: new Date('2024-03-01'), endDate: new Date('2024-10-31'), unitWidth: 220 };
    }
  }, [zoomLevel]);

  const totalDays = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);

  const months = useMemo(() => {
    const result = [];
    let current = new Date(startDate);
    while (current <= endDate) {
      result.push({
        label: current.toLocaleString('default', { month: zoomLevel === 'quarter' ? 'short' : 'long' }),
        year: current.getFullYear(),
        days: new Date(current.getFullYear(), current.getMonth() + 1, 0).getDate()
      });
      current.setMonth(current.getMonth() + (zoomLevel === 'quarter' ? 3 : 1));
    }
    return result;
  }, [zoomLevel, startDate, endDate]);

  const getPosition = (dateStr: string) => {
    const date = new Date(dateStr);
    const diff = (date.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
    return Math.max(0, (diff / totalDays) * 100);
  };

  const getWidth = (start: string, end: string) => {
    const s = new Date(start);
    const e = new Date(end);
    const diff = (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24);
    return Math.max((diff / totalDays) * 100, 0.5);
  };

  const toggleRow = (id: string) => {
    setExpandedRows(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="h-full flex flex-col bg-[#fdfdfd] dark:bg-[#09090b] border border-border/60 rounded-[40px] overflow-hidden shadow-2xl animate-in fade-in duration-700">
      
      {/* Control Bar (High-Density) */}
      <div className="px-8 py-4 border-b border-border/40 flex items-center justify-between bg-muted/5 shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <h2 className="text-lg font-black text-foreground tracking-tighter flex items-center gap-2">
              Strategic Roadmap <span className="text-[10px] text-primary opacity-60 uppercase font-black tracking-widest">v4.2</span>
            </h2>
          </div>
          
          <div className="h-6 w-px bg-border/40" />
          
          {/* Zoom Controls */}
          <div className="flex bg-muted/20 rounded-xl p-1 border border-border/50">
            {(['week', 'month', 'quarter'] as ZoomLevel[]).map((level) => (
              <Button 
                key={level}
                variant="ghost" 
                size="sm" 
                onClick={() => setZoomLevel(level)}
                className={cn(
                  "h-8 rounded-lg font-black text-[9px] uppercase tracking-widest px-4 transition-all",
                  zoomLevel === level ? "bg-background shadow-md text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {level[0]}
              </Button>
            ))}
          </div>

          {/* Density Toggle */}
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setIsCompact(!isCompact)}
            className="h-8 rounded-xl border border-border/40 text-[9px] font-black uppercase tracking-widest gap-2 bg-muted/10"
          >
            {isCompact ? <Maximize2 size={12} /> : <Minimize2 size={12} />}
            {isCompact ? 'Comfort' : 'Compact'}
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Filter missions..." 
              className="h-9 w-40 pl-9 pr-4 bg-muted/20 border border-border/50 rounded-xl text-[11px] font-bold outline-none focus:border-primary transition-all shadow-inner"
            />
          </div>
          <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl border-border/50"><Filter size={14} /></Button>
          <Button variant="outline" size="icon" className="h-9 w-9 rounded-xl border-border/50"><Settings2 size={14} /></Button>
          <Button className="h-9 px-6 rounded-xl bg-primary font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-primary/20">
            <Plus size={16} className="mr-2" strokeWidth={3} /> Epic
          </Button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 overflow-hidden flex flex-col relative">
        
        {/* Header Row (Sticky Top) */}
        <div className="flex sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b-2 border-border/60">
          <div 
            style={{ width: sidebarWidth }}
            className="sticky left-0 z-50 bg-background border-r-2 border-border/60 flex items-center px-6 shrink-0 h-12"
          >
            <div className="flex-1 grid grid-cols-[1fr_80px_80px_50px] gap-4">
              <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em]">Task Name</span>
              <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em] text-center">Start</span>
              <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em] text-center">Deadline</span>
              <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em] text-center">Assign</span>
            </div>
          </div>
          <div className="flex-1 flex overflow-hidden h-12">
            {months.map((m, i) => (
              <div 
                key={i} 
                className="flex-1 border-r border-border/10 flex flex-col items-center justify-center shrink-0"
                style={{ minWidth: unitWidth }}
              >
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">{m.label}</span>
                <span className="text-[8px] font-bold text-muted-foreground/20">{m.year}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scrollable Area */}
        <div ref={scrollRef} className="flex-1 overflow-auto custom-scrollbar relative">
          {/* Dynamic Container Width based on zoom */}
          <div style={{ width: sidebarWidth + (months.length * unitWidth) }} className="flex flex-col min-h-full">
            
            {/* Sprints Band */}
            <div className="h-10 flex border-b border-border/40 bg-primary/5 sticky top-12 z-30">
              <div 
                style={{ width: sidebarWidth }}
                className="sticky left-0 z-40 bg-primary/5 backdrop-blur-md border-r-2 border-border/60 flex items-center px-6 shrink-0"
              >
                <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em] flex items-center gap-2">
                  <Target size={12} /> Sprints
                </span>
              </div>
              <div className="flex-1 relative flex items-center">
                {sprints.filter(s => s.startDate).map(sprint => (
                  <div 
                    key={sprint.id}
                    className={cn(
                      "absolute h-6 rounded-lg flex items-center justify-center px-3 border shadow-sm transition-all hover:brightness-110",
                      sprint.status === 'active' ? "bg-primary text-white border-primary/20" : "bg-muted text-muted-foreground border-border/40"
                    )}
                    style={{
                      left: `${getPosition(sprint.startDate!)}%`,
                      width: `${getWidth(sprint.startDate!, sprint.endDate!)}%`
                    }}
                  >
                    <span className="text-[8px] font-black uppercase tracking-tighter truncate">{sprint.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none z-0" style={{ marginLeft: sidebarWidth }}>
              <div className="flex h-full">
                {months.map((_, i) => (
                  <div key={i} className="flex-1 border-r border-border/10 h-full" style={{ minWidth: unitWidth }} />
                ))}
              </div>
            </div>

            {/* Today Line */}
            <div 
              className="absolute top-0 bottom-0 w-px bg-rose-500 z-40 pointer-events-none opacity-50"
              style={{ left: `calc(${sidebarWidth}px + ${getPosition(new Date().toISOString())}%)` }}
            >
              <div className="sticky top-24 left-0 px-2 py-0.5 bg-rose-500 text-white text-[8px] font-black uppercase rounded shadow-lg">Today</div>
            </div>

            {/* Rows */}
            <div className="relative z-10">
              {epics.map((epic) => {
                const mark = timelineMarks.find(m => m.epicId === epic.id);
                const isExpanded = expandedRows.includes(epic.id);
                const isHovered = hoveredEpic === epic.id;
                
                return (
                  <div 
                    key={epic.id} 
                    className="flex border-b border-border/10 group hover:bg-muted/5 transition-colors"
                    onMouseEnter={() => setHoveredEpic(epic.id)}
                    onMouseLeave={() => setHoveredEpic(null)}
                  >
                    {/* Table Data (Sticky) */}
                    <div 
                      style={{ width: sidebarWidth }}
                      className="sticky left-0 z-40 bg-card border-r-2 border-border/60 shrink-0"
                    >
                      <div className={cn("flex items-center px-6 transition-all", isCompact ? "h-12" : "h-16")}>
                        <div className="flex-1 grid grid-cols-[1fr_80px_80px_50px] gap-4 items-center">
                          <div className="flex items-center gap-3 min-w-0">
                            <button onClick={() => toggleRow(epic.id)} className="text-muted-foreground hover:text-primary transition-colors">
                              <ChevronDown size={14} className={cn("transition-transform", !isExpanded && "-rotate-90")} />
                            </button>
                            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: epic.color }} />
                            <div className="min-w-0">
                              <p className="text-[12px] font-black text-foreground truncate tracking-tight">{epic.title}</p>
                              <p className="text-[8px] font-bold text-muted-foreground/60 uppercase tracking-widest">{epic.key}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-muted-foreground/80 text-center">{mark ? new Date(mark.startDate).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' }) : '-'}</span>
                          <span className="text-[10px] font-bold text-muted-foreground/80 text-center">{mark ? new Date(mark.endDate).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' }) : '-'}</span>
                          <div className="flex justify-center">
                            <div className="w-7 h-7 rounded-full bg-muted/20 flex items-center justify-center overflow-hidden border border-border/40 text-muted-foreground">
                              <Users size={12} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Timeline Data */}
                    <div className={cn("flex-1 relative flex items-center px-1 transition-all", isCompact ? "h-12" : "h-16")}>
                      {mark && (
                        <div 
                          className="absolute flex items-center group/bar" 
                          style={{ left: `${getPosition(mark.startDate)}%`, width: `${getWidth(mark.startDate, mark.endDate)}%` }}
                        >
                          <motion.div
                            className="relative flex-1 h-7 rounded-xl flex items-center px-3 cursor-pointer hover:scale-[1.02] transition-transform shadow-lg border border-white/10 overflow-hidden"
                            style={{ backgroundColor: epic.color }}
                          >
                            <div className="absolute inset-0 bg-black/15" style={{ width: `${100 - mark.progress}%`, left: `${mark.progress}%` }} />
                            <div className="flex items-center justify-between w-full relative z-10">
                              <span className="text-[9px] font-black text-white drop-shadow-md truncate pr-2">{mark.progress}%</span>
                              <div className="flex items-center gap-1 opacity-40 group-hover/bar:opacity-100 transition-opacity">
                                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                              </div>
                            </div>
                          </motion.div>

                          {/* Hover Details Card (Mini) */}
                          <AnimatePresence>
                            {isHovered && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute top-full mt-2 left-0 w-64 p-4 bg-card border border-border/60 shadow-2xl rounded-2xl z-[100] backdrop-blur-xl"
                              >
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-[8px] font-black text-primary uppercase">{epic.key}</span>
                                  <Flag size={10} className="text-rose-500" />
                                </div>
                                <h4 className="text-[11px] font-black text-foreground mb-1">{epic.title}</h4>
                                <div className="grid grid-cols-2 gap-2 mt-3">
                                  <div className="p-2 bg-muted/20 rounded-lg text-center">
                                    <p className="text-[7px] text-muted-foreground uppercase mb-0.5">Status</p>
                                    <p className="text-[9px] font-black text-emerald-500 uppercase">On Track</p>
                                  </div>
                                  <div className="p-2 bg-muted/20 rounded-lg text-center">
                                    <p className="text-[7px] text-muted-foreground uppercase mb-0.5">Health</p>
                                    <p className="text-[9px] font-black text-primary uppercase">Stable</p>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Status Footer */}
      <div className="px-8 py-4 bg-card border-t border-border/40 flex items-center justify-between backdrop-blur-xl shrink-0">
        <div className="flex gap-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
              <Zap size={16} strokeWidth={3} />
            </div>
            <div>
              <p className="text-[12px] font-black text-foreground uppercase tracking-tight">{epics.length} Vectors</p>
              <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Active Orchestration</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-500">
              <Clock size={16} strokeWidth={3} />
            </div>
            <div>
              <p className="text-[12px] font-black text-foreground uppercase tracking-tight">Q4 Target</p>
              <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Timeline Alignment</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" className="rounded-xl h-10 px-6 border-border/60 font-black text-[9px] uppercase tracking-widest gap-2 bg-background hover:bg-muted transition-all">
            <Download size={14} /> Export Plan
          </Button>
          <div className="h-6 w-px bg-border/40 mx-2" />
          <div className="flex -space-x-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted/40 shadow-sm" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
