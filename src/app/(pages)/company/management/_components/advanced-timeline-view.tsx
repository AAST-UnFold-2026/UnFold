"use client";

import React, { useMemo, useState, useRef, useEffect } from "react";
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
  Download,
  Activity,
  Rocket,
  LayoutGrid,
  List
} from "@/lib/icons";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAgileStore } from "@/store/agile-store";
import { Button } from "@/components/ui/button";
import StrategicSummaryPanel from "./strategic-summary-panel";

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
  const containerRef = useRef<HTMLDivElement>(null);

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

  // Dependency calculation for SVG lines
  const dependencyLines = useMemo(() => {
    const lines: any[] = [];
    timelineMarks.forEach(mark => {
      if (mark.dependencies) {
        mark.dependencies.forEach(depEpicId => {
          const targetEpic = epics.find(e => e.id === mark.epicId);
          const sourceEpic = epics.find(e => e.id === depEpicId);
          const sourceMark = timelineMarks.find(m => m.epicId === depEpicId);
          
          if (targetEpic && sourceEpic && sourceMark) {
            const sourceIndex = epics.indexOf(sourceEpic);
            const targetIndex = epics.indexOf(targetEpic);
            
            const startX = getPosition(sourceMark.endDate);
            const startY = sourceIndex * (isCompact ? 48 : 64) + (isCompact ? 24 : 32) + 48 + 40; // adjusting for header/sprints
            const endX = getPosition(mark.startDate);
            const endY = targetIndex * (isCompact ? 48 : 64) + (isCompact ? 24 : 32) + 48 + 40;

            lines.push({ startX, startY, endX, endY, color: sourceEpic.color });
          }
        });
      }
    });
    return lines;
  }, [epics, timelineMarks, isCompact, zoomLevel]);

  return (
    <div className="h-full flex flex-col bg-transparent overflow-hidden relative">
      
      <div className="flex-1 flex flex-col z-10 overflow-hidden">
        
        {/* Workspace Top Toolbar */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-border/30 bg-muted/10 shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-[10px] font-black text-foreground uppercase tracking-[0.2em]">Live Orchestration</span>
            </div>
            <div className="h-4 w-px bg-muted/30" />
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Time Vector:</span>
              <div className="flex bg-muted/10 p-1 rounded-xl border border-border/50">
                {(['week', 'month', 'quarter'] as ZoomLevel[]).map((level) => (
                  <button 
                    key={level}
                    onClick={() => setZoomLevel(level)}
                    className={cn(
                      "px-5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
                      zoomLevel === level ? "bg-primary shadow-xl text-foreground scale-105" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" className="h-10 rounded-xl border border-border/30 hover:bg-muted/10 text-[9px] font-black uppercase tracking-widest gap-2">
              <LayoutGrid size={14} /> Grid
            </Button>
            <Button variant="ghost" className="h-10 rounded-xl border border-border/30 hover:bg-muted/10 text-[9px] font-black uppercase tracking-widest gap-2">
              <List size={14} /> List
            </Button>
            <div className="h-6 w-px bg-muted/30 mx-1" />
            <Button className="h-10 px-6 rounded-xl bg-muted/10 border border-border/50 hover:bg-muted/30 font-black text-[10px] uppercase tracking-widest shadow-2xl">
              <Plus size={16} className="mr-2" /> Unit
            </Button>
          </div>
        </div>

        {/* Global Orchestration Workspace */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
            
            {/* Header Row (Sticky) */}
            <div className="flex sticky top-0 z-50 bg-card/80 backdrop-blur-2xl border-b border-border/40">
              <div 
                style={{ width: sidebarWidth }}
                className="sticky left-0 z-50 bg-muted/20 backdrop-blur-3xl border-r border-border/40 flex items-center px-8 shrink-0 h-16"
              >
                <div className="flex-1 grid grid-cols-[1fr_80px_80px_60px] gap-6 items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                      <Target size={12} />
                    </div>
                    <span className="text-[11px] font-black text-foreground uppercase tracking-wider">Orchestration Unit</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Calendar size={12} className="text-muted-foreground/60" />
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Inception</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Clock size={12} className="text-muted-foreground/60" />
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Target</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Users size={12} className="text-muted-foreground/60" />
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Units</span>
                  </div>
                </div>
              </div>
              <div className="flex-1 flex overflow-hidden h-16">
                {months.map((m, i) => (
                  <div 
                    key={i} 
                    className="flex-1 border-r border-border/10 flex flex-col items-center justify-center shrink-0 group hover:bg-primary/[0.02] transition-colors"
                    style={{ minWidth: unitWidth }}
                  >
                    <span className="text-[11px] font-black text-foreground/80 uppercase tracking-widest group-hover:text-primary transition-colors">{m.label}</span>
                    <span className="text-[8px] font-bold text-muted-foreground/30">{m.year}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scrollable Timeline Canvas */}
            <div ref={scrollRef} className="flex-1 overflow-auto custom-scrollbar relative bg-[#fafafa]/50 dark:bg-black/20">
              <div style={{ width: sidebarWidth + (months.length * unitWidth) }} className="flex flex-col min-h-full relative">
                
                {/* Sprints Visual Layer */}
                <div className="h-14 flex border-b border-border/20 bg-muted/5 sticky top-0 z-30">
                  <div 
                    style={{ width: sidebarWidth }}
                    className="sticky left-0 z-40 bg-muted/10 backdrop-blur-3xl border-r border-border/40 flex items-center px-8 shrink-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary border border-primary/30 animate-pulse">
                        <Zap size={14} className="fill-primary" />
                      </div>
                      <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em]">Delivery Cadence</span>
                    </div>
                  </div>
                  <div className="flex-1 relative flex items-center">
                    {sprints.map(sprint => (
                      <div 
                        key={sprint.id}
                        className={cn(
                          "absolute h-9 rounded-2xl flex flex-col items-center justify-center px-6 border shadow-2xl transition-all hover:scale-[1.02] cursor-help overflow-hidden group/sprint",
                          sprint.status === 'active' ? "bg-primary text-foreground border-primary/20 shadow-primary/30 z-10" : "bg-card/50 text-muted-foreground border-border/40 backdrop-blur-md"
                        )}
                        style={{
                          left: `${getPosition(sprint.startDate!)}%`,
                          width: `${getWidth(sprint.startDate!, sprint.endDate!)}%`
                        }}
                      >
                        {sprint.status === 'active' && <div className="absolute inset-0 bg-muted/30 animate-pulse pointer-events-none" />}
                        <span className="text-[10px] font-black uppercase tracking-widest relative z-10">{sprint.name}</span>
                        {sprint.status === 'active' && <span className="text-[7px] font-black uppercase tracking-[0.2em] opacity-60 relative z-10">Live Execution</span>}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Vertical Grid Lines Overlay */}
                <div className="absolute inset-0 pointer-events-none z-0" style={{ marginLeft: sidebarWidth }}>
                  <div className="flex h-full">
                    {months.map((_, i) => (
                      <div key={i} className="flex-1 border-r border-border/[0.05] h-full" style={{ minWidth: unitWidth }} />
                    ))}
                  </div>
                </div>

                {/* Today Projection Line */}
                <div 
                  className="absolute top-0 bottom-0 w-[2px] bg-primary/40 z-40 pointer-events-none shadow-[0_0_15px_rgba(124,34,255,0.5)]"
                  style={{ left: `calc(${sidebarWidth}px + ${getPosition(new Date().toISOString())}%)` }}
                >
                  <div className="sticky top-12 left-0 px-3 py-1 bg-primary text-foreground text-[9px] font-black uppercase rounded-lg shadow-2xl shadow-primary/40 border border-border/80">Now</div>
                </div>

                {/* Dependency Connector Layer (SVG) */}
                <svg className="absolute inset-0 pointer-events-none z-20" style={{ width: '100%', height: '100%' }}>
                  <defs>
                    <linearGradient id="dep-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="currentColor" stopOpacity="0.8" />
                    </linearGradient>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
                    </marker>
                  </defs>
                  {dependencyLines.map((line, i) => {
                    const startX = (line.startX / 100) * (months.length * unitWidth) + sidebarWidth;
                    const endX = (line.endX / 100) * (months.length * unitWidth) + sidebarWidth;
                    const cp1X = startX + (endX - startX) / 2;
                    const cp2X = startX + (endX - startX) / 2;
                    
                    return (
                      <motion.path
                        key={i}
                        d={`M ${startX} ${line.startY} C ${cp1X} ${line.startY}, ${cp2X} ${line.endY}, ${endX} ${line.endY}`}
                        fill="none"
                        stroke={line.color}
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.3 }}
                        transition={{ duration: 2, delay: i * 0.2 }}
                        className="transition-all hover:opacity-100 hover:stroke-[3px]"
                        markerEnd="url(#arrowhead)"
                      />
                    );
                  })}
                </svg>

                {/* Orchestration Units (Rows) */}
                <div className="relative z-10">
                  {epics.map((epic, index) => {
                    const mark = timelineMarks.find(m => m.epicId === epic.id);
                    const isExpanded = expandedRows.includes(epic.id);
                    const isHovered = hoveredEpic === epic.id;
                    
                    return (
                      <div 
                        key={epic.id} 
                        className="flex border-b border-border/5 group hover:bg-primary/[0.01] transition-all duration-300"
                        onMouseEnter={() => setHoveredEpic(epic.id)}
                        onMouseLeave={() => setHoveredEpic(null)}
                      >
                        {/* High-Density Task Metadata (Sticky) */}
                        <div 
                          style={{ width: sidebarWidth }}
                          className="sticky left-0 z-40 bg-card/60 backdrop-blur-3xl border-r border-border/40 shrink-0 shadow-2xl"
                        >
                          <div className={cn("flex items-center px-8 transition-all", isCompact ? "h-12" : "h-16")}>
                            <div className="flex-1 grid grid-cols-[1fr_80px_80px_60px] gap-6 items-center">
                              <div className="flex items-center gap-4 min-w-0">
                                <button onClick={() => toggleRow(epic.id)} className="w-6 h-6 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all">
                                  <ChevronDown size={14} className={cn("transition-transform duration-500", !isExpanded && "-rotate-90")} />
                                </button>
                                <div className="w-3 h-3 rounded-full shrink-0 shadow-lg" style={{ backgroundColor: epic.color, boxShadow: `0 0 10px ${epic.color}60` }} />
                                <div className="min-w-0">
                                  <p className="text-[13px] font-black text-foreground truncate tracking-tight group-hover:text-primary transition-colors">{epic.title}</p>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[8px] font-black text-muted-foreground/60 uppercase tracking-widest">{epic.key}</span>
                                    <div className="h-1 w-1 rounded-full bg-border" />
                                    <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest">{epic.status}</span>
                                  </div>
                                </div>
                              </div>
                              <span className="text-[11px] font-bold text-muted-foreground/80 text-center">{mark ? new Date(mark.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '-'}</span>
                              <span className="text-[11px] font-bold text-muted-foreground/80 text-center">{mark ? new Date(mark.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '-'}</span>
                              <div className="flex justify-center">
                                <div className="flex -space-x-2">
                                  {[1,2].map(i => (
                                    <div key={i} className="w-7 h-7 rounded-full border-2 border-card bg-muted/40 flex items-center justify-center overflow-hidden">
                                      <Users size={12} className="text-muted-foreground" />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Visual Gantt Projection */}
                        <div className={cn("flex-1 relative flex items-center px-4 transition-all", isCompact ? "h-12" : "h-16")}>
                          {mark && (
                            <div 
                              className="absolute flex items-center group/bar z-10" 
                              style={{ left: `${getPosition(mark.startDate)}%`, width: `${getWidth(mark.startDate, mark.endDate)}%` }}
                            >
                              <motion.div
                                initial={{ scaleX: 0, opacity: 0 }}
                                animate={{ scaleX: 1, opacity: 1 }}
                                className="relative flex-1 h-9 rounded-2xl flex items-center px-4 cursor-pointer hover:scale-[1.03] active:scale-[0.98] transition-all shadow-2xl border border-border/80 overflow-hidden group/epic"
                                style={{ 
                                  backgroundColor: epic.color,
                                  boxShadow: isHovered ? `0 12px 30px ${epic.color}40, inset 0 2px 4px rgba(255,255,255,0.3)` : `0 4px 12px rgba(0,0,0,0.1)`
                                }}
                              >
                                {/* Progress Filling Overlay */}
                                <div className="absolute inset-0 bg-black/20" style={{ width: `${100 - mark.progress}%`, left: `${mark.progress}%` }} />
                                
                                {/* Inner Glass Sheen */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
                                
                                <div className="flex items-center justify-between w-full relative z-10">
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-black text-foreground drop-shadow-md">{mark.progress}%</span>
                                    {mark.progress > 80 && <Zap size={10} className="text-amber-300 fill-amber-300" />}
                                  </div>
                                  <div className="flex items-center gap-2 opacity-0 group-hover/epic:opacity-100 transition-all translate-x-4 group-hover/epic:translate-x-0">
                                    <div className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
                                    <div className="h-4 w-px bg-muted/50" />
                                    <MoreHorizontal size={14} className="text-foreground" />
                                  </div>
                                </div>
                              </motion.div>

                              {/* Cinematic Hover Oracle (Card) */}
                              <AnimatePresence>
                                {isHovered && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                    className="absolute top-full mt-4 left-0 w-72 p-6 bg-card/95 backdrop-blur-3xl border border-border/50 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] rounded-[28px] z-[100]"
                                  >
                                    <div className="flex justify-between items-center mb-4">
                                      <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary border border-primary/20">
                                          <Rocket size={14} />
                                        </div>
                                        <span className="text-[10px] font-black text-primary uppercase tracking-widest">{epic.key}</span>
                                      </div>
                                      <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[8px] font-black uppercase border border-emerald-500/20">Active Unit</div>
                                    </div>
                                    <h4 className="text-base font-black text-foreground mb-2 tracking-tight leading-tight">{epic.title}</h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">{epic.description}</p>
                                    
                                    <div className="space-y-3 pt-4 border-t border-border/40">
                                      <div className="flex justify-between items-center text-[9px] uppercase font-black tracking-widest text-muted-foreground">
                                        <span>Unit Health</span>
                                        <span className="text-emerald-500">Stable</span>
                                      </div>
                                      <div className="h-1.5 w-full bg-muted/40 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 w-[88%] shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                      </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-3 mt-6">
                                      <Button variant="outline" className="h-9 rounded-xl border-border/40 text-[9px] font-black uppercase tracking-widest">Details</Button>
                                      <Button className="h-9 rounded-xl bg-primary text-[9px] font-black uppercase tracking-widest">Orchestrate</Button>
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

        {/* Global Orchestration Footer */}
        <div className="mt-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-muted/20 flex items-center justify-center border border-border/40 text-muted-foreground">
                <Target size={20} />
              </div>
              <div>
                <p className="text-sm font-black text-foreground uppercase tracking-tight">{epics.length} Active Epics</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Global Orchestration</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-500">
                <Activity size={20} />
              </div>
              <div>
                <p className="text-sm font-black text-foreground uppercase tracking-tight">On Track</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Deployment Integrity</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="w-10 h-10 rounded-2xl border-4 border-card bg-muted/40 shadow-xl overflow-hidden ring-1 ring-border/20">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted-foreground/20 text-muted-foreground font-black text-[10px]">U{i}</div>
                </div>
              ))}
              <div className="w-10 h-10 rounded-2xl border-4 border-card bg-primary text-foreground flex items-center justify-center shadow-xl ring-1 ring-primary/20 font-black text-[10px]">+12</div>
            </div>
            <div className="h-10 w-px bg-border/40 mx-2" />
            <Button variant="outline" className="h-12 px-8 rounded-2xl border-border/40 bg-card font-black text-[10px] uppercase tracking-[0.3em] gap-3 hover:bg-muted transition-all shadow-xl">
              <Download size={16} /> Export Strategy
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
