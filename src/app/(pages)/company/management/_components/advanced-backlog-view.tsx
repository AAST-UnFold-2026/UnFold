"use client";

import React, { useState, useCallback } from "react";
import {
  Plus, ChevronDown, ChevronUp, MoreHorizontal,
  Zap, Tag, ChevronLeft, Calendar, Play,
  BookOpen, BarChart3, CheckCircle2, Clock
} from "@/lib/icons";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useAgileStore } from "@/store/agile-store";
import { Button } from "@/components/ui/button";
import BacklogRow from "./backlog-row";
import BacklogSearchToolbar from "./backlog-search-toolbar";
import VelocityDashboard from "./velocity-dashboard";
import StrategicSummaryPanel from "./strategic-summary-panel";

function SprintSPBar({ done, total }: { done: number; total: number }) {
  if (total === 0) return null;
  const pct = Math.min(100, (done / total) * 100);
  const over = done > total;
  return (
    <div className="flex items-center gap-2 text-[10px]">
      <div className="w-20 h-1.5 bg-muted/30 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: over ? "#EF4444" : "#10B981" }} />
      </div>
      <span className={cn("font-black", over ? "text-red-400" : "text-muted-foreground")}>
        {done}/{total} SP
      </span>
    </div>
  );
}

export default function AdvancedBacklogView() {
  const {
    backlogIssues, getEpicsForProject, getProjectVersions,
    selectIssue, currentSprints, issues,
    startSprint, completeSprint, moveIssueToSprint,
    openCreateUserStory, openCreateSprint, openCreateEpic,
    getVelocityStats, currentProjectId,
  } = useAgileStore();

  const [isEpicSidebarOpen, setIsEpicSidebarOpen] = useState(true);
  const [isVersionSidebarOpen, setIsVersionSidebarOpen] = useState(false);
  const [collapsedSprints, setCollapsedSprints] = useState<Set<string>>(new Set());
  const [showVelocity, setShowVelocity] = useState(true);
  const [showAnalytics, setShowAnalytics] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null); // sprintId or 'backlog'
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const epics = getEpicsForProject();
  const versions = getProjectVersions();
  const sprints = currentSprints();
  const unassignedIssues = backlogIssues();
  const velocityStats = getVelocityStats();

  const toggleCollapse = (id: string) => {
    setCollapsedSprints(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const getSprintSP = (sprintId: string) => {
    const si = issues.filter(i => i.sprintId === sprintId);
    const done = si.filter(i => i.status === "done").reduce((s, i) => s + (i.storyPoints ?? 0), 0);
    const total = si.reduce((s, i) => s + (i.storyPoints ?? 0), 0);
    return { done, total };
  };

  const handleDrop = useCallback((e: React.DragEvent, targetSprintId: string | null) => {
    e.preventDefault();
    const issueId = e.dataTransfer.getData("issueId");
    if (!issueId) return;
    moveIssueToSprint(issueId, targetSprintId);
    setDragOverId(null);
    setDraggingId(null);
  }, [moveIssueToSprint]);

  const handleDragOver = useCallback((e: React.DragEvent, id: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverId(id);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    // Only clear if leaving the drop zone entirely (not just moving over children)
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOverId(null);
    }
  }, []);

  return (
    <div className="h-full flex gap-1 pt-4 relative bg-background/50">

      {/* Sidebars */}
      <div className="flex gap-1 h-full shrink-0">
        {/* Epics Sidebar */}
        <motion.div animate={{ width: isEpicSidebarOpen ? 260 : 40 }}
          className="h-full bg-card/40 border border-border/50 rounded-2xl overflow-hidden flex flex-col relative shadow-sm backdrop-blur-md">
          <button onClick={() => setIsEpicSidebarOpen(!isEpicSidebarOpen)}
            className="absolute top-4 right-3 text-muted-foreground hover:text-primary transition-colors z-10">
            {isEpicSidebarOpen ? <ChevronLeft size={16} /> : <Zap size={16} />}
          </button>

          {isEpicSidebarOpen && (
            <div className="p-5 pt-10 h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Epics</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-lg text-primary hover:bg-primary/10"
                  onClick={openCreateEpic}>
                  <Plus size={14} />
                </Button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-1">
                {epics.length === 0 && (
                  <button onClick={openCreateEpic}
                    className="w-full p-3 rounded-xl border-2 border-dashed border-border/40 text-muted-foreground/40 hover:border-primary/40 hover:text-primary text-[10px] font-black uppercase tracking-widest transition-all">
                    + Create Epic
                  </button>
                )}
                {epics.map(epic => (
                  <div key={epic.id} className="p-3 rounded-xl border border-border/50 bg-muted/10 hover:bg-muted/30 transition-all cursor-pointer">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: epic.color }} />
                      <span className="text-[12px] font-black text-foreground truncate">{epic.title}</span>
                    </div>
                    <div className="flex items-center justify-between text-[9px] font-bold text-muted-foreground/60 mb-1.5">
                      <span>{epic.progress}%</span>
                      <span className={cn("px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider",
                        epic.status === "done" ? "bg-emerald-500/20 text-emerald-400" :
                        epic.status === "in_progress" ? "bg-primary/20 text-primary" : "bg-muted/30 text-muted-foreground/70")}>
                        {epic.status.replace("_", " ")}
                      </span>
                    </div>
                    <div className="w-full bg-muted/50 h-1 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${epic.progress}%` }}
                        className="h-full" style={{ backgroundColor: epic.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Versions Sidebar */}
        <motion.div animate={{ width: isVersionSidebarOpen ? 240 : 40 }}
          className="h-full bg-card/40 border border-border/50 rounded-2xl overflow-hidden flex flex-col relative shadow-sm backdrop-blur-md">
          <button onClick={() => setIsVersionSidebarOpen(!isVersionSidebarOpen)}
            className="absolute top-4 right-3 text-muted-foreground hover:text-primary transition-colors z-10">
            {isVersionSidebarOpen ? <ChevronLeft size={16} /> : <Tag size={16} />}
          </button>

          {isVersionSidebarOpen && (
            <div className="p-5 pt-10 h-full flex flex-col">
              <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-6">Versions</h3>
              <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-1">
                {versions.map(version => (
                  <div key={version.id} className="p-3 rounded-xl border border-border/50 bg-muted/10 hover:bg-muted/30 transition-all cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[12px] font-black text-foreground">{version.name}</span>
                      <span className={cn("text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded border",
                        version.status === "released" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-orange-500/10 text-orange-500 border-orange-500/20")}>
                        {version.status}
                      </span>
                    </div>
                    {version.releaseDate && (
                      <div className="flex items-center gap-1.5 text-[9px] text-muted-foreground/60 mb-2">
                        <Calendar size={10} /><span>{version.releaseDate}</span>
                      </div>
                    )}
                    <div className="w-full bg-muted/50 h-1 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${version.progress}%` }} className="h-full bg-emerald-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col px-5 min-w-0 overflow-y-auto custom-scrollbar pb-20">

        {/* Velocity dashboard (only after 3+ sprints) */}
        <AnimatePresence>
          {velocityStats && showVelocity && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
              <div className="flex items-center justify-between mb-2 pt-1">
                <div className="flex items-center gap-2 text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  <BarChart3 size={12} className="text-primary" /> Team Velocity
                </div>
                <button onClick={() => setShowVelocity(false)} className="text-[10px] text-muted-foreground/40 hover:text-muted-foreground font-bold">Hide</button>
              </div>
              <VelocityDashboard stats={velocityStats} />
            </motion.div>
          )}
          {velocityStats && !showVelocity && (
            <button onClick={() => setShowVelocity(true)}
              className="mb-3 flex items-center gap-2 text-[10px] font-black text-muted-foreground/40 hover:text-primary uppercase tracking-widest transition-colors">
              <BarChart3 size={12} /> Show Velocity Dashboard
            </button>
          )}
        </AnimatePresence>

        {/* Search & filter toolbar */}
        <BacklogSearchToolbar />

        {/* Sprint Groups */}
        <div className="space-y-6">
          {sprints
            .sort((a, b) => (b.status === "active" ? 1 : 0) - (a.status === "active" ? 1 : 0))
            .map(sprint => {
              const sprintIssues = issues.filter(i => i.sprintId === sprint.id && i.type !== "subtask");
              const { done, total } = getSprintSP(sprint.id);
              const isCollapsed = collapsedSprints.has(sprint.id);

              return (
                <div key={sprint.id} className="bg-card/40 border border-border/50 rounded-3xl overflow-hidden shadow-sm backdrop-blur-sm">
                  <div className="flex items-center justify-between p-5 bg-muted/10 border-b border-border/30">
                    <div className="flex items-center gap-3">
                      <button onClick={() => toggleCollapse(sprint.id)} className="text-muted-foreground hover:text-foreground transition-colors">
                        {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                      </button>
                      <div>
                        <h4 className="text-[14px] font-black text-foreground flex items-center gap-2">
                          {sprint.name}
                          {sprint.status === "active" && (
                            <span className="px-2 py-0.5 bg-primary/10 text-primary rounded-lg text-[8px] font-black uppercase tracking-[0.2em] border border-primary/20 animate-pulse">Active</span>
                          )}
                          {sprint.status === "completed" && (
                            <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-lg text-[8px] font-black uppercase border border-emerald-500/20">
                              <CheckCircle2 size={9} /> Done
                            </span>
                          )}
                        </h4>
                        <div className="flex items-center gap-3 mt-0.5">
                          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">
                            {sprintIssues.length} Issues
                            {sprint.startDate && <> · <Clock size={9} className="inline mb-0.5" /> {new Date(sprint.startDate).toLocaleDateString()} → {sprint.endDate ? new Date(sprint.endDate).toLocaleDateString() : "?"}</>}
                            {sprint.durationDays && <> · {sprint.durationDays}d</>}
                          </p>
                          <SprintSPBar done={done} total={total} />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {sprint.status === "planned" && (
                        <>
                          <Button onClick={() => openCreateUserStory(sprint.id)}
                            variant="ghost" className="h-8 px-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary hover:bg-primary/10">
                            <Plus size={12} className="mr-1" /> Story
                          </Button>
                          <Button onClick={() => startSprint(sprint.id)}
                            className="h-8 px-4 rounded-xl bg-primary font-black text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20">
                            <Play size={12} className="mr-1.5 fill-current" /> Start Sprint
                          </Button>
                        </>
                      )}
                      {sprint.status === "active" && (
                        <>
                          <Button onClick={() => setShowAnalytics(prev => prev !== sprint.id ? sprint.id : null)}
                            variant={showAnalytics === sprint.id ? "default" : "outline"} className={cn("h-8 px-4 rounded-xl font-black text-[10px] uppercase tracking-widest border-primary/30", showAnalytics === sprint.id ? "bg-primary text-foreground" : "text-primary bg-primary/5 hover:bg-primary/10")}>
                            <BarChart3 size={12} className="mr-1.5" /> Analytics
                          </Button>
                          <Button onClick={() => openCreateUserStory(sprint.id)}
                            variant="ghost" className="h-8 px-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary hover:bg-primary/10">
                            <Plus size={12} className="mr-1" /> Story
                          </Button>
                          <Button onClick={() => completeSprint(sprint.id)}
                            variant="outline" className="h-8 px-4 rounded-xl border-emerald-500/30 text-emerald-400 bg-emerald-500/5 font-black text-[10px] uppercase tracking-widest hover:bg-emerald-500/10">
                            Complete Sprint
                          </Button>
                        </>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl"><MoreHorizontal size={14} /></Button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {showAnalytics === sprint.id && sprint.status === "active" && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-5 pt-5 pb-2 bg-muted/5 border-b border-border/20">
                        <StrategicSummaryPanel sprintId={sprint.id} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}>
                        <div
                          className={cn(
                            "p-2 space-y-0.5 min-h-[60px] transition-colors duration-150 rounded-b-3xl",
                            dragOverId === sprint.id
                              ? "bg-primary/5 border-2 border-dashed border-primary/40"
                              : "bg-muted/5"
                          )}
                          onDrop={e => handleDrop(e, sprint.id)}
                          onDragOver={e => handleDragOver(e, sprint.id)}
                          onDragLeave={handleDragLeave}
                        >
                          {sprintIssues.length > 0 ? (
                            sprintIssues.map(issue => (
                              <BacklogRow key={issue.id} issue={issue} onClick={() => selectIssue(issue.id)} isDragging={draggingId === issue.id} />
                            ))
                          ) : (
                            <div className={cn(
                              "flex flex-col items-center justify-center py-6 rounded-2xl m-2 transition-all duration-150",
                              dragOverId === sprint.id
                                ? "border-2 border-dashed border-primary/50 bg-primary/5 text-primary"
                                : "border-2 border-dashed border-border/20 text-muted-foreground/30"
                            )}>
                              <BookOpen size={20} className="mb-2 opacity-50" />
                              <p className="text-[10px] font-black uppercase tracking-widest">
                                {dragOverId === sprint.id ? "Drop to add" : "Sprint Empty"}
                              </p>
                              <p className="text-[10px] mt-0.5 font-medium">
                                {dragOverId === sprint.id ? "" : "Drag stories here to plan this sprint"}
                              </p>
                            </div>
                          )}
                          {dragOverId === sprint.id && sprintIssues.length > 0 && (
                            <div className="flex items-center justify-center gap-2 py-2 mt-1 rounded-xl border border-dashed border-primary/40 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest">
                              Drop to add to sprint
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

          {/* Backlog section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1 pt-2">
              <div>
                <h4 className="text-[14px] font-black text-foreground">Product Backlog</h4>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-60 mt-0.5">
                  {unassignedIssues.length} {unassignedIssues.length === 1 ? "item" : "items"} in pool
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" onClick={() => openCreateUserStory()}
                  className="h-9 px-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all">
                  <BookOpen size={13} className="mr-1.5" /> User Story
                </Button>
                <Button variant="outline" onClick={openCreateSprint}
                  className="h-9 px-5 rounded-2xl border-border/50 font-black text-[10px] uppercase tracking-[0.15em] bg-muted/20 hover:bg-muted/40 transition-all shadow-sm">
                  <Plus size={14} className="mr-1.5" /> Sprint
                </Button>
              </div>
            </div>

            <div
              className={cn(
                "space-y-0.5 rounded-3xl p-2 border shadow-inner transition-colors duration-150",
                dragOverId === 'backlog'
                  ? "bg-primary/5 border-primary/30"
                  : "bg-card/20 border-border/30"
              )}
              onDrop={e => handleDrop(e, null)}
              onDragOver={e => handleDragOver(e, 'backlog')}
              onDragLeave={handleDragLeave}
            >
              {unassignedIssues.length === 0 && dragOverId !== 'backlog' && (
                <div className="flex flex-col items-center justify-center py-10 text-muted-foreground/30">
                  <BookOpen size={28} className="mb-3 opacity-40" />
                  <p className="text-[11px] font-black uppercase tracking-widest mb-1">Backlog is clear</p>
                  <p className="text-[10px] font-medium">All issues are assigned to sprints</p>
                </div>
              )}
              {dragOverId === 'backlog' && (
                <div className="flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-primary/40 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest mb-1">
                  Drop to move back to backlog
                </div>
              )}
              {unassignedIssues.map(issue => (
                <BacklogRow key={issue.id} issue={issue} onClick={() => selectIssue(issue.id)} isDragging={draggingId === issue.id} />
              ))}
              <button onClick={() => openCreateUserStory()}
                className="w-full flex items-center gap-3 p-4 rounded-2xl hover:bg-primary/5 text-muted-foreground hover:text-primary transition-all group mt-1">
                <div className="w-6 h-6 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-all">
                  <Plus size={14} className="group-hover:rotate-90 transition-transform" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest">Create User Story</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
