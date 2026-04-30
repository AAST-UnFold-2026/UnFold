"use client";

import React, { useState } from "react";
import { 
  Plus, 
  ChevronRight, 
  ChevronDown, 
  MoreHorizontal, 
  Zap, 
  Tag, 
  History,
  Layout,
  Filter,
  Search,
  ChevronLeft,
  Calendar,
  Play
} from "@/lib/icons";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useAgileStore } from "@/store/agile-store";
import { Button } from "@/components/ui/button";
import BacklogRow from "./backlog-row";

export default function AdvancedBacklogView() {
  const { 
    backlogIssues, 
    getEpicsForProject, 
    getProjectVersions, 
    selectIssue,
    createSprint,
    currentSprints,
    issues,
    startSprint
  } = useAgileStore();

  const [isEpicSidebarOpen, setIsEpicSidebarOpen] = useState(true);
  const [isVersionSidebarOpen, setIsVersionSidebarOpen] = useState(false);
  
  const epics = getEpicsForProject();
  const versions = getProjectVersions();
  const sprints = currentSprints();
  const unassignedIssues = backlogIssues();

  return (
    <div className="h-full flex gap-1 pt-4 relative bg-background/50">
      
      {/* Sidebars Container */}
      <div className="flex gap-1 h-full shrink-0">
        {/* Epics Sidebar */}
        <motion.div 
          animate={{ width: isEpicSidebarOpen ? 260 : 40 }}
          className="h-full bg-card/40 border border-border/50 rounded-2xl overflow-hidden flex flex-col relative group shadow-sm backdrop-blur-md"
        >
          <button 
            onClick={() => setIsEpicSidebarOpen(!isEpicSidebarOpen)}
            className="absolute top-4 right-3 text-muted-foreground hover:text-primary transition-colors z-10"
          >
            {isEpicSidebarOpen ? <ChevronLeft size={16} /> : <Zap size={16} />}
          </button>

          {isEpicSidebarOpen && (
            <div className="p-6 pt-10 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em]">Epics</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-lg text-primary hover:bg-primary/10"><Plus size={14} /></Button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-1">
                {epics.map(epic => (
                  <div key={epic.id} className="p-4 rounded-2xl border border-border/50 bg-muted/10 hover:bg-muted/30 transition-all cursor-pointer group/epic shadow-inner">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: epic.color }} />
                      <span className="text-[13px] font-black text-foreground truncate">{epic.title}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground/60 mb-2">
                      <span>{epic.progress}% Complete</span>
                      <span>{epic.key}</span>
                    </div>
                    <div className="w-full bg-muted/50 h-1.5 rounded-full overflow-hidden shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${epic.progress}%` }}
                        className="h-full bg-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Versions Sidebar */}
        <motion.div 
          animate={{ width: isVersionSidebarOpen ? 260 : 40 }}
          className="h-full bg-card/40 border border-border/50 rounded-2xl overflow-hidden flex flex-col relative group shadow-sm backdrop-blur-md"
        >
          <button 
            onClick={() => setIsVersionSidebarOpen(!isVersionSidebarOpen)}
            className="absolute top-4 right-3 text-muted-foreground hover:text-primary transition-colors z-10"
          >
            {isVersionSidebarOpen ? <ChevronLeft size={16} /> : <Tag size={16} />}
          </button>

          {isVersionSidebarOpen && (
            <div className="p-6 pt-10 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em]">Versions</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-lg text-primary hover:bg-primary/10"><Plus size={14} /></Button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-1">
                {versions.map(version => (
                  <div key={version.id} className="p-4 rounded-2xl border border-border/50 bg-muted/10 hover:bg-muted/30 transition-all cursor-pointer shadow-inner">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[13px] font-black text-foreground">{version.name}</span>
                      <span className={cn(
                        "text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded border",
                        version.status === 'released' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-orange-500/10 text-orange-500 border-orange-500/20"
                      )}>{version.status}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground/60 mb-2">
                      <Calendar size={12} />
                      <span>{version.releaseDate || 'Unscheduled'}</span>
                    </div>
                    <div className="w-full bg-muted/50 h-1.5 rounded-full overflow-hidden shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${version.progress}%` }}
                        className="h-full bg-emerald-500" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Main Backlog Orchestration Area */}
      <div className="flex-1 flex flex-col px-6 min-w-0 overflow-y-auto custom-scrollbar pb-20">
        
        {/* Sprint Groups */}
        <div className="space-y-8">
          {sprints.sort((a, b) => b.status === 'active' ? 1 : -1).map(sprint => {
            const sprintIssues = issues.filter(i => i.sprintId === sprint.id);
            return (
              <div key={sprint.id} className="bg-card/40 border border-border/50 rounded-3xl overflow-hidden shadow-sm backdrop-blur-sm">
                <div className="flex items-center justify-between p-5 bg-muted/10 border-b border-border/30">
                  <div className="flex items-center gap-4">
                    <ChevronDown size={18} className="text-muted-foreground" />
                    <div className="flex flex-col">
                      <h4 className="text-[15px] font-black text-foreground flex items-center gap-2">
                        {sprint.name}
                        {sprint.status === 'active' && (
                          <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-lg text-[9px] font-black uppercase tracking-[0.2em] border border-primary/20 animate-pulse">Active</span>
                        )}
                      </h4>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">
                        {sprintIssues.length} Issues • {sprint.startDate ? `${new Date(sprint.startDate).toLocaleDateString()} - ${new Date(sprint.endDate!).toLocaleDateString()}` : 'Not scheduled'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {sprint.status === 'future' ? (
                      <Button 
                        onClick={() => startSprint(sprint.id)}
                        className="h-9 px-6 rounded-xl bg-primary font-black text-[11px] uppercase tracking-widest shadow-lg shadow-primary/20"
                      >
                        <Play size={14} className="mr-2 fill-current" /> Start Sprint
                      </Button>
                    ) : (
                      <Button variant="outline" className="h-9 px-6 rounded-xl border-emerald-500/20 text-emerald-500 bg-emerald-500/5 font-black text-[11px] uppercase tracking-widest">
                        Complete Sprint
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl"><MoreHorizontal size={16} /></Button>
                  </div>
                </div>
                <div className="p-3 space-y-1 bg-muted/5 min-h-[60px]">
                  {sprintIssues.length > 0 ? (
                    sprintIssues.map(issue => (
                      <BacklogRow key={issue.id} issue={issue} onClick={() => selectIssue(issue.id)} />
                    ))
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground/30 border-2 border-dashed border-border/30 rounded-2xl m-2">
                      <p className="text-[11px] font-black uppercase tracking-widest mb-1">Sprint Empty</p>
                      <p className="text-[10px] font-medium">Drag issues here from the backlog</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Backlog Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2 pt-6">
              <div className="flex items-center gap-4">
                <ChevronDown size={18} className="text-muted-foreground" />
                <div className="flex flex-col">
                  <h4 className="text-[15px] font-black text-foreground">Backlog</h4>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">
                    {unassignedIssues.length} Issues in pool
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                onClick={() => createSprint('proj1')}
                className="h-10 px-6 rounded-2xl border-border/50 font-black text-[11px] uppercase tracking-[0.2em] bg-muted/20 hover:bg-muted/40 transition-all shadow-sm"
              >
                <Plus size={16} className="mr-2" /> Create Sprint
              </Button>
            </div>

            <div className="space-y-[2px] bg-card/20 rounded-3xl p-2 border border-border/30 shadow-inner">
              {unassignedIssues.map(issue => (
                <BacklogRow key={issue.id} issue={issue} onClick={() => selectIssue(issue.id)} />
              ))}
              
              <button className="w-full flex items-center gap-3 p-4 rounded-2xl hover:bg-primary/5 text-muted-foreground hover:text-primary transition-all group mt-2">
                <div className="w-6 h-6 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-all">
                  <Plus size={14} className="group-hover:rotate-90 transition-transform" />
                </div>
                <span className="text-[12px] font-black uppercase tracking-widest">Create Issue</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
