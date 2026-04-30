"use client";

import React from "react";
import { 
  LayoutDashboard, 
  Columns, 
  Layers, 
  Code2, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Database,
  ShieldCheck,
  Zap,
  Plus,
  Rocket,
  Check,
  Calendar,
  Cpu
} from "@/lib/icons";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useAgileStore } from "@/store/agile-store";

interface SidebarItemProps {
  icon: any;
  label: string;
  active: boolean;
  onClick: () => void;
  collapsed: boolean;
}

function SidebarItem({ icon: Icon, label, active, onClick, collapsed }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative",
        active 
          ? "bg-primary/10 text-primary shadow-[inset_0_0_0_1px_rgba(var(--primary-rgb),0.2)]" 
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <Icon size={20} strokeWidth={active ? 2.5 : 2} className={cn("shrink-0", active && "animate-pulse-subtle")} />
      {!collapsed && (
        <span className={cn("text-[13px] font-bold tracking-tight", active ? "text-primary" : "text-muted-foreground")}>
          {label}
        </span>
      )}
      {active && (
        <motion.div 
          layoutId="sidebar-active"
          className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
        />
      )}
    </button>
  );
}

export default function ProjectSidebar() {
  const { 
    activeTab, 
    setActiveTab, 
    isSidebarCollapsed, 
    toggleSidebar,
    currentProject,
    projects,
    setCurrentProject,
    toggleCreateProjectModal
  } = useAgileStore();

  const project = currentProject();
  const [isProjectSelectorOpen, setIsProjectSelectorOpen] = React.useState(false);

  const menuItems = [
    { id: 'summary', label: 'Summary', icon: LayoutDashboard },
    { id: 'board', label: 'Kanban Board', icon: Columns },
    { id: 'backlog', label: 'Backlog', icon: Layers },
    { id: 'timeline', label: 'Roadmap', icon: Calendar },
    { id: 'code', label: 'Code', icon: Code2 },
    { id: 'automation', label: 'Automation', icon: Cpu },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  return (
    <motion.aside
      animate={{ width: isSidebarCollapsed ? 80 : 260 }}
      className="h-full border-r border-border bg-card/30 backdrop-blur-xl flex flex-col relative z-40 group/sidebar shadow-2xl"
    >
      {/* Project Header / Switcher */}
      <div className="p-4 border-b border-border/50 relative">
        <button 
          onClick={() => setIsProjectSelectorOpen(!isProjectSelectorOpen)}
          className={cn(
            "w-full flex items-center gap-3 p-2 rounded-xl transition-all hover:bg-muted/50",
            isSidebarCollapsed && "justify-center"
          )}
        >
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 shrink-0"
            style={{ backgroundColor: project?.avatarColor || '#0052CC' }}
          >
            <Database size={20} />
          </div>
          {!isSidebarCollapsed && (
            <div className="min-w-0 flex-1 text-left">
              <h3 className="text-[14px] font-black text-foreground truncate uppercase tracking-widest">{project?.name || "Project"}</h3>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">Software Project</p>
            </div>
          )}
          {!isSidebarCollapsed && <ChevronRight size={14} className={cn("text-muted-foreground transition-transform", isProjectSelectorOpen && "rotate-90")} />}
        </button>

        {/* Project Selector Dropdown */}
        <AnimatePresence>
          {isProjectSelectorOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute left-4 right-4 top-full mt-2 bg-card border border-border shadow-overlay rounded-2xl p-2 z-50"
            >
              <p className="px-3 py-2 text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest">Recent Projects</p>
              <div className="space-y-1 max-h-60 overflow-y-auto custom-scrollbar">
                {projects.map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setCurrentProject(p.id);
                      setIsProjectSelectorOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 p-2 rounded-xl transition-all hover:bg-muted",
                      project?.id === p.id && "bg-primary/5"
                    )}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[12px] font-black" style={{ backgroundColor: p.avatarColor }}>
                      {p.key[0]}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-[12px] font-bold text-foreground truncate">{p.name}</p>
                      <p className="text-[9px] text-muted-foreground uppercase">{p.key}</p>
                    </div>
                    {project?.id === p.id && <Check size={14} className="text-primary" />}
                  </button>
                ))}
              </div>
              <div className="h-px bg-border/50 my-2" />
              <button 
                onClick={() => {
                  toggleCreateProjectModal(true);
                  setIsProjectSelectorOpen(false);
                }}
                className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-muted text-primary transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Plus size={16} />
                </div>
                <span className="text-[12px] font-black uppercase tracking-widest">Create Project</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-8 custom-scrollbar">
        <div className="space-y-1">
          {!isSidebarCollapsed && (
            <p className="px-3 text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.3em] mb-4">Planning</p>
          )}
          {menuItems.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeTab === item.id}
              onClick={() => setActiveTab(item.id as any)}
              collapsed={isSidebarCollapsed}
            />
          ))}
        </div>

        <div className="space-y-1">
          {!isSidebarCollapsed && (
            <p className="px-3 text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.3em] mb-4">Operations</p>
          )}
          <SidebarItem
            icon={ShieldCheck}
            label="Compliance"
            active={false}
            onClick={() => {}}
            collapsed={isSidebarCollapsed}
          />
          <SidebarItem
            icon={Zap}
            label="Deployments"
            active={false}
            onClick={() => {}}
            collapsed={isSidebarCollapsed}
          />
        </div>
      </div>

      {/* Footer / Settings */}
      <div className="p-3 border-t border-border/50">
        <SidebarItem
          icon={Settings}
          label="Project Settings"
          active={activeTab === 'settings'}
          onClick={() => setActiveTab('settings')}
          collapsed={isSidebarCollapsed}
        />
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 w-6 h-6 bg-background border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all shadow-sm z-50 opacity-0 group-hover/sidebar:opacity-100"
      >
        {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </motion.aside>
  );
}
