"use client";

import React, { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Plus, ChevronRight, Star, Settings, MoreHorizontal, Play, FilterIcon,
  SearchIcon, Share2, PanelLeft, Loader2, Search, Filter, Bell,
  History, Activity
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

// Store
import { useAgileStore } from "@/store/agile-store";

// Components
import BoardColumn from "./_components/board-column";
import IssueDetailModal from "./_components/issue-detail-modal";
import CreateIssueModal from "./_components/create-issue-modal";
import CreateProjectModal from "./_components/create-project-modal";
import AgileAvatar from "./_components/agile-avatar";
import ProjectSidebar from "./_components/project-sidebar";
import CodeIntegrationView from "./_components/code-integration-view";
import AdvancedBacklogView from "./_components/advanced-backlog-view";
import AdvancedTimelineView from "./_components/advanced-timeline-view";
import AutomationEngineView from "./_components/automation-engine-view";
import LiveActivitySidebar from "./_components/live-activity-sidebar";

// dnd-kit
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects
} from "@dnd-kit/core";
import { 
  arrayMove, 
  sortableKeyboardCoordinates 
} from "@dnd-kit/sortable";
import IssueCard from "./_components/issue-card";

export default function AgileManagementPage() {
  const { data: session } = useSession();
  
  // Store state and actions
  const { 
    issues, 
    updateIssueStatus, 
    activeTab,
    setActiveTab,
    selectIssue,
    selectedIssueId,
    filteredBoardIssues,
    currentProject,
    notificationCount,
    openCreateIssue
  } = useAgileStore();

  const [loading, setLoading] = useState(true);
  const [showActivity, setShowActivity] = useState(false);
  const project = currentProject();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    if (session?.user?.id) {
      setLoading(false);
    }
  }, [session]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(event.active.id as string);
  };

  const [activeDragId, setActiveDragId] = useState<string | null>(null);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragId(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const columns = filteredBoardIssues();
    const overColumn = columns.find(c => c.id === overId);
    
    if (overColumn) {
      updateIssueStatus(activeId, overColumn.status);
      toast.success(`Moved to ${overColumn.title}`);
    } else {
      const overTask = issues.find(i => i.id === overId);
      if (overTask) {
        updateIssueStatus(activeId, overTask.status);
      }
    }
  };

  const activeDragTask = activeDragId ? issues.find(t => t.id === activeDragId) : null;

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'board':
        return (
          <div className="h-full flex gap-6 overflow-x-auto custom-scrollbar pb-4 pt-4">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCorners}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              {filteredBoardIssues().map((col) => (
                <BoardColumn 
                  key={col.id} 
                  column={{ ...col, label: col.title }} 
                  issues={issues.filter(i => col.issueIds.includes(i.id))} 
                  onIssueClick={selectIssue}
                />
              ))}

              <DragOverlay dropAnimation={{
                sideEffects: defaultDropAnimationSideEffects({
                  styles: { active: { opacity: "0.5" } }
                })
              }}>
                {activeDragTask ? (
                  <div className="scale-105 rotate-3 shadow-2xl">
                    <IssueCard issue={activeDragTask} isOverlay />
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>
          </div>
        );
      case 'backlog':
        return <AdvancedBacklogView />;
      case 'timeline':
        return <AdvancedTimelineView />;
      case 'code':
        return <CodeIntegrationView />;
      case 'automation':
        return <AutomationEngineView />;
      default:
        return (
          <div className="h-full flex flex-col items-center justify-center space-y-4">
            <div className="w-20 h-20 rounded-3xl bg-muted/20 flex items-center justify-center text-muted-foreground/30 border border-border/50">
              <Settings size={40} />
            </div>
            <p className="text-muted-foreground italic font-medium uppercase tracking-widest text-[10px]">
              {activeTab} view is currently under development
            </p>
          </div>
        );
    }
  };

  return (
    <ProtectedRoute requiredRoles={["company", "company_member"]}>
      <div className="flex h-screen bg-background overflow-hidden animate-in fade-in duration-700">
        
        {/* Project Sidebar */}
        <ProjectSidebar />

        <main className="flex-1 flex flex-col min-w-0 bg-[#fafbfc] dark:bg-background">
          {/* Top Navbar */}
          <header className="h-16 border-b border-border/50 bg-card/10 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
            <div className="flex items-center gap-4 text-[12px] font-bold text-muted-foreground">
              <span className="hover:text-foreground cursor-pointer transition-colors">Projects</span>
              <ChevronRight size={14} className="opacity-30" />
              <span className="hover:text-foreground cursor-pointer transition-colors font-black uppercase tracking-widest">{project?.name}</span>
              <ChevronRight size={14} className="opacity-30" />
              <span className="text-foreground capitalize font-black uppercase tracking-widest">{activeTab}</span>
            </div>

            <div className="flex items-center gap-6">
              <div className="relative group hidden md:block">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search project (CMD+K)..." 
                  className="h-10 w-80 pl-10 pr-4 bg-muted/30 border border-border/50 rounded-2xl text-[13px] font-medium outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-inner"
                />
              </div>

              <div className="flex items-center gap-3">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setShowActivity(!showActivity)}
                  className={cn("rounded-xl relative h-10 w-10 transition-all", showActivity && "bg-primary/10 text-primary")}
                >
                  <Activity size={20} />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 relative">
                  <Bell size={20} />
                  {notificationCount > 0 && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-background animate-pulse" />
                  )}
                </Button>
                <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10"><Settings size={20} /></Button>
              </div>

              <div className="h-8 w-px bg-border/50" />

              <div className="flex items-center gap-3 pl-2">
                <div className="text-right hidden sm:block">
                  <p className="text-[12px] font-black text-foreground uppercase tracking-tight">{session?.user?.name || 'Admin User'}</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">Platform Lead</p>
                </div>
                <AgileAvatar user={{ id: session?.user?.id || 'u1', name: session?.user?.name || 'User' }} size="md" />
              </div>
            </div>
          </header>

          {/* View Container */}
          <div className="flex-1 flex flex-col overflow-hidden relative">
            {/* View Header */}
            <div className="px-10 py-10 flex items-end justify-between shrink-0">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h1 className="text-4xl font-black tracking-tighter text-foreground flex items-center gap-3">
                    {activeTab === 'board' ? 'Kanban Board' : activeTab === 'timeline' ? 'Advanced Roadmap' : activeTab === 'automation' ? 'Automation Engine' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                    {activeTab === 'board' && <Star className="text-jira-yellow fill-jira-yellow w-6 h-6" />}
                  </h1>
                </div>
                <p className="text-muted-foreground font-bold text-[15px] max-w-2xl leading-relaxed">
                  {activeTab === 'board' ? 'Orchestrating active mission signals across the platform.' : 
                   activeTab === 'backlog' ? 'Prioritizing upcoming mission vectors for the next iteration cycle.' : 
                   activeTab === 'timeline' ? 'Strategic cross-team synchronization and multi-month epic visualization.' :
                   activeTab === 'automation' ? 'Intelligent signal processing and workflow orchestration rules.' :
                   activeTab === 'code' ? 'Development activity, repository status, and integration signals.' : 
                   'Project insights and configuration.'}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex bg-muted/20 p-1 rounded-2xl border border-border/50 shadow-inner">
                  <Button variant="ghost" className="h-10 px-6 rounded-xl font-black text-[11px] uppercase tracking-widest bg-background shadow-sm">View Mode</Button>
                  <Button variant="ghost" className="h-10 px-6 rounded-xl font-black text-[11px] uppercase tracking-widest text-muted-foreground">Insights</Button>
                </div>
                <Button 
                  onClick={() => openCreateIssue()}
                  className="rounded-2xl h-12 px-10 bg-primary font-black text-[13px] uppercase tracking-[0.2em] shadow-xl shadow-primary/30 hover:scale-[1.02] transition-all active:scale-95 group"
                >
                  <Plus size={18} className="mr-3 group-hover:rotate-90 transition-transform" strokeWidth={3} /> Create
                </Button>
              </div>
            </div>

            {/* Dynamic Viewport */}
            <div className="flex-1 overflow-hidden px-10 pb-10 flex gap-6">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "circOut" }}
                  className="flex-1 min-w-0"
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>

              {/* Activity Sidebar overlay/slide-in */}
              <AnimatePresence>
                {showActivity && (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="shrink-0"
                  >
                    <LiveActivitySidebar />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>

        <IssueDetailModal 
          issueId={selectedIssueId} 
          onClose={() => selectIssue(null)}
        />

        <CreateIssueModal />
        <CreateProjectModal />
      </div>
    </ProtectedRoute>
  );
}
