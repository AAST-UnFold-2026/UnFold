"use client";

import React, { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Plus, ChevronRight, Search, Bell, Settings, Activity, Zap, Loader2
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
import MissionControlHUD from "./_components/mission-control-hud";
import CodeIntegrationView from "./_components/code-integration-view";
import AdvancedBacklogView from "./_components/advanced-backlog-view";
import AdvancedTimelineView from "./_components/advanced-timeline-view";
import AutomationEngineView from "./_components/automation-engine-view";
import LiveActivitySidebar from "./_components/live-activity-sidebar";
import StrategicSummaryPanel from "./_components/strategic-summary-panel";
import CreateUserStoryModal from "./_components/create-user-story-modal";
import CreateSprintModal from "./_components/create-sprint-modal";
import CreateEpicModal from "./_components/create-epic-modal";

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
  DragEndEvent,
  defaultDropAnimationSideEffects
} from "@dnd-kit/core";
import {
  sortableKeyboardCoordinates
} from "@dnd-kit/sortable";
import IssueCard from "./_components/issue-card";

export default function AgileManagementPage() {
  const { data: session } = useSession();

  // Store state and actions
  const {
    issues,
    reorderIssue,
    activeTab,
    setActiveTab,
    selectIssue,
    selectedIssueId,
    filteredBoardIssues,
    currentProject,
    activeSprintId,
    notificationCount,
    openCreateIssue,
    addBoardColumn,
    setBoardFilter,
    orchestrationMode,
    hydrateFromBackend
  } = useAgileStore();

  const [loading, setLoading] = useState(true);
  const [showActivity, setShowActivity] = useState(false);
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [newStatusTitle, setNewStatusTitle] = useState("");

  const handleAddStatus = () => {
    if (!newStatusTitle.trim()) return;
    addBoardColumn(newStatusTitle);
    setNewStatusTitle("");
    setIsAddingStatus(false);
    toast.success(`Created status: ${newStatusTitle}`);
  };

  const project = currentProject();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    if (session?.user?.id) {
      hydrateFromBackend().then(() => setLoading(false));
    }
  }, [session]);

  const [activeDragId, setActiveDragId] = useState<string | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveDragId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragId(null);

    if (!over) return;
    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId !== overId) {
      reorderIssue(activeId, overId);
    }
  };

  const activeDragTask = activeDragId ? issues.find(t => t.id === activeDragId) : null;

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#06030F]">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <div className="absolute inset-0 bg-primary/20 blur-xl animate-pulse" />
          </div>
          <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] animate-pulse">Initialising Atlas Mesh...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'board':
        return (
          <div className="h-full flex gap-8 overflow-x-auto custom-scrollbar pb-4 pt-4 px-2">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCorners}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              <AnimatePresence mode="popLayout">
                {filteredBoardIssues().map((col, idx) => (
                  <motion.div
                    key={col.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: idx * 0.05, duration: 0.5, ease: "circOut" }}
                    className="h-full"
                  >
                    <BoardColumn
                      column={{ ...col, label: col.title }}
                      issues={issues.filter(i => col.issueIds.includes(i.id))}
                      onIssueClick={selectIssue}
                    />
                  </motion.div>
                ))}

                <motion.div layout className="h-full flex items-start pt-4">
                  {isAddingStatus ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-[320px] p-6 rounded-[24px] bg-white/[0.03] backdrop-blur-3xl shadow-2xl border border-white/5"
                    >
                      <input
                        autoFocus
                        type="text"
                        placeholder="Status title..."
                        className="w-full bg-white/5 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/40 transition-all mb-4 text-white"
                        value={newStatusTitle}
                        onChange={(e) => setNewStatusTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddStatus();
                          if (e.key === 'Escape') setIsAddingStatus(false);
                        }}
                      />
                      <div className="flex gap-2">
                        <Button
                          onClick={handleAddStatus}
                          className="flex-1 bg-primary font-black text-[10px] uppercase tracking-widest rounded-xl h-10"
                        >
                          Add Status
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => setIsAddingStatus(false)}
                          className="bg-white/5 font-black text-[10px] uppercase tracking-widest rounded-xl h-10 text-white hover:bg-white/10"
                        >
                          Cancel
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <Button
                      onClick={() => setIsAddingStatus(true)}
                      variant="ghost"
                      className="min-w-[320px] h-24 rounded-[24px] bg-white/[0.02] hover:bg-white/[0.04] text-muted-foreground/40 font-black text-[11px] uppercase tracking-[0.2em] transition-all group border border-dashed border-white/5"
                    >
                      <Plus size={18} className="mr-3 group-hover:rotate-90 transition-transform" />
                      Add Status
                    </Button>
                  )}
                </motion.div>
              </AnimatePresence>

              <DragOverlay dropAnimation={{
                sideEffects: defaultDropAnimationSideEffects({
                  styles: { active: { opacity: "0.4" } }
                })
              }}>
                {activeDragTask ? (
                  <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.08, rotate: 2 }}
                    className="z-50 pointer-events-none"
                  >
                    <IssueCard issue={activeDragTask} isOverlay />
                    <div className="absolute inset-0 bg-primary/20 blur-3xl -z-10 rounded-full opacity-30" />
                  </motion.div>
                ) : null}
              </DragOverlay>
            </DndContext>
          </div>
        );
      case 'summary':
      case 'reports':
        return (
          <div className="h-full overflow-y-auto custom-scrollbar p-6">
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="flex flex-col gap-1 mb-8">
                <h2 className="text-2xl font-black text-white tracking-tight uppercase">Project Analytics</h2>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Live Mission Control Telemetry</p>
              </div>
              <StrategicSummaryPanel sprintId={activeSprintId} />
              {/* Could add velocity dashboard here too if needed */}
            </div>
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
            <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-muted-foreground/30 border border-white/10 shadow-2xl">
              <Settings size={40} className="animate-spin-slow" />
            </div>
            <p className="text-muted-foreground italic font-medium uppercase tracking-[0.4em] text-[10px]">
              {activeTab} view is currently under development
            </p>
          </div>
        );
    }
  };

  return (
    <ProtectedRoute requiredRoles={["company", "company_member"]}>
      <div className="flex h-screen bg-[#06030F] overflow-hidden animate-in fade-in duration-1000 relative">

        {/* Cinematic Texture Overlays */}
        <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.035] mix-blend-overlay grain-overlay" />
        <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(155,77,255,0.08)_0%,transparent_50%)]" />

        <ProjectSidebar />

        <main className="flex-1 flex flex-col min-w-0 relative z-10">
          <MissionControlHUD
            project={project}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onSearch={(term) => setBoardFilter({ searchText: term })}
            onActivityClick={() => setShowActivity(!showActivity)}
            onCreateClick={openCreateIssue}
            notificationCount={notificationCount}
            showActivity={showActivity}
          />

          <div className="flex-1 flex flex-col overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-linear-to-b from-primary/5 via-transparent to-transparent pointer-events-none -z-10" />
            <div className={cn(
                "absolute inset-0 transition-opacity duration-1000 pointer-events-none -z-10",
                orchestrationMode === 'signals' ? "opacity-100" : "opacity-0"
              )}>
                 <div className="absolute top-0 left-0 right-0 h-px bg-emerald-500/20 animate-scan" />
                 <div className="absolute inset-0 bg-emerald-500/[0.02] mix-blend-overlay" />
            </div>
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10" />

            <div className="flex-1 overflow-hidden px-8 pb-10 flex gap-8 mt-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "circOut" }}
                  className="flex-1 min-w-0 h-full"
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>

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
        <CreateUserStoryModal />
        <CreateSprintModal />
        <CreateEpicModal />
      </div>
    </ProtectedRoute>
  );
}
