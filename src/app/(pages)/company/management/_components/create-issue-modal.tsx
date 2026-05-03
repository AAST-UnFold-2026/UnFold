"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  ChevronDown, 
  Plus, 
  Info,
  Bookmark,
  CheckCircle2,
  Bug,
  Zap,
  ChevronsUp,
  ArrowUp,
  GripHorizontal,
  ArrowDown,
  ChevronsDown,
  Loader2,
  Calendar,
  Layers,
  Tag,
  Box,
  Share2,
  Maximize2,
  Layout
} from "@/lib/icons";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAgileStore } from "@/store/agile-store";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import AgileAvatar from "./agile-avatar";

const ISSUE_TYPES = [
  { id: 'story', label: 'Story', icon: Bookmark, color: 'text-emerald-500', bgColor: 'bg-emerald-500' },
  { id: 'task', label: 'Task', icon: CheckCircle2, color: 'text-blue-500', bgColor: 'bg-blue-500' },
  { id: 'bug', label: 'Bug', icon: Bug, color: 'text-rose-500', bgColor: 'bg-rose-500' },
  { id: 'epic', label: 'Epic', icon: Zap, color: 'text-purple-600', bgColor: 'bg-purple-600' },
];

const PRIORITIES = [
  { id: 'highest', label: 'Highest', icon: ChevronsUp, color: 'text-rose-600' },
  { id: 'high', label: 'High', icon: ArrowUp, color: 'text-rose-500' },
  { id: 'medium', label: 'Medium', icon: GripHorizontal, color: 'text-orange-500' },
  { id: 'low', label: 'Low', icon: ArrowDown, color: 'text-blue-500' },
  { id: 'lowest', label: 'Lowest', icon: ChevronsDown, color: 'text-blue-400' },
];

export default function CreateIssueModal() {
  const { 
    isCreateIssueModalOpen, 
    closeCreateIssue, 
    projects, 
    currentProjectId,
    createIssue,
    getEpicsForProject,
    getProjectVersions,
    getProjectComponents,
  } = useAgileStore();

  const [projectId, setProjectId] = useState(currentProjectId);
  const [type, setType] = useState('task');
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState('medium');
  const [assigneeId, setAssigneeId] = useState<string | null>(null);
  const [epicId, setEpicId] = useState<string | null>(null);
  const [selectedVersions, setSelectedVersions] = useState<string[]>([]);
  const [selectedComponents, setSelectedComponents] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    console.log("CreateIssueModal: isCreateIssueModalOpen =", isCreateIssueModalOpen);
    if (isCreateIssueModalOpen) {
      setProjectId(currentProjectId);
    }
  }, [isCreateIssueModalOpen, currentProjectId]);

  if (!isCreateIssueModalOpen) return null;

  const project = projects.find(p => p.id === projectId);
  const epics = getEpicsForProject();
  const versions = getProjectVersions();
  const components = getProjectComponents();

  const handleCreate = async () => {
    if (!summary.trim()) {
      toast.error("Summary is required");
      return;
    }
    setIsSubmitting(true);
    try {
      createIssue({
        projectId,
        title: summary,
        description,
        type: type as any,
        priority: priority as any,
        epicId: epicId || undefined,
        fixVersions: selectedVersions,
        components: selectedComponents,
        assignee: assigneeId ? { id: assigneeId, name: 'Assigned User', role: 'member', email: '' } : undefined
      });
      toast.success("Issue created successfully");
      resetForm();
      closeCreateIssue();
    } catch (error) {
      toast.error("Failed to create issue");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSummary("");
    setDescription("");
    setType("task");
    setPriority("medium");
    setEpicId(null);
    setSelectedVersions([]);
    setSelectedComponents([]);
  };

  const toggleSelection = (id: string, list: string[], setter: (v: string[]) => void) => {
    if (list.includes(id)) {
      setter(list.filter(i => i !== id));
    } else {
      setter([...list, id]);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/40 backdrop-blur-3xl" 
          onClick={closeCreateIssue} 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 30 }}
          className="relative z-10 w-full max-w-5xl bg-card border border-border/60 shadow-modal rounded-[40px] overflow-hidden flex flex-col max-h-[90vh] backdrop-blur-xl"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-border/40 bg-muted/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                <Box size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-foreground">Create Issue</h2>
                <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em] opacity-60">System Orchestration Modal</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-xl h-11 w-11"><Maximize2 size={20} /></Button>
              <Button variant="ghost" size="icon" onClick={closeCreateIssue} className="rounded-xl h-11 w-11 hover:bg-rose-500/10 hover:text-rose-500">
                <X size={24} />
              </Button>
            </div>
          </div>

          {/* Form Body */}
          <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 max-w-6xl mx-auto">
              
              {/* Main Content Area */}
              <div className="space-y-10">
                {/* Project & Type */}
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] flex items-center gap-2">
                      <Layout size={12} /> Project
                    </label>
                    <div className="relative">
                      <select 
                        value={projectId}
                        onChange={(e) => setProjectId(e.target.value)}
                        className="w-full h-12 pl-4 pr-10 bg-muted/10 border-2 border-border/50 rounded-2xl text-[14px] font-bold outline-none focus:border-primary transition-all appearance-none cursor-pointer hover:bg-muted/20"
                      >
                        {projects.map(p => (
                          <option key={p.id} value={p.id}>{p.name} ({p.key})</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] flex items-center gap-2">
                      <Bookmark size={12} /> Issue Type
                    </label>
                    <div className="relative">
                      <select 
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full h-12 pl-12 pr-10 bg-muted/10 border-2 border-border/50 rounded-2xl text-[14px] font-bold outline-none focus:border-primary transition-all appearance-none cursor-pointer hover:bg-muted/20"
                      >
                        {ISSUE_TYPES.map(t => (
                          <option key={t.id} value={t.id}>{t.label}</option>
                        ))}
                      </select>
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        {React.createElement(ISSUE_TYPES.find(t => t.id === type)?.icon || Bookmark, { 
                          size: 18, 
                          className: ISSUE_TYPES.find(t => t.id === type)?.color 
                        })}
                      </div>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/40" />

                {/* Summary */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Summary <span className="text-rose-500">*</span></label>
                  <input 
                    type="text" 
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Enter mission summary..."
                    className="w-full h-14 px-6 bg-muted/10 border-2 border-border/50 rounded-2xl text-[18px] font-black outline-none focus:border-primary focus:bg-background transition-all shadow-inner placeholder:text-muted-foreground/30"
                  />
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Description</label>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg"><Share2 size={12} /></Button>
                    </div>
                  </div>
                  <div className="relative">
                    <textarea 
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Define the mission objectives and acceptance criteria..."
                      className="w-full h-56 p-6 bg-muted/10 border-2 border-border/50 rounded-[32px] text-[15px] leading-relaxed outline-none focus:border-primary focus:bg-background transition-all resize-none shadow-inner"
                    />
                  </div>
                </div>
              </div>

              {/* Sidebar Attributes Area */}
              <div className="space-y-10 py-2">
                {/* Priority */}
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Priority</label>
                  <div className="grid grid-cols-5 gap-2">
                    {PRIORITIES.map(p => (
                      <button
                        key={p.id}
                        onClick={() => setPriority(p.id)}
                        title={p.label}
                        className={cn(
                          "h-12 rounded-xl border-2 flex items-center justify-center transition-all",
                          priority === p.id 
                            ? "bg-primary/10 border-primary shadow-sm" 
                            : "bg-muted/10 border-border/40 hover:bg-muted/30"
                        )}
                      >
                        <p.icon size={20} className={p.color} strokeWidth={3} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Assignee */}
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Assignee</label>
                  <div className="p-4 bg-muted/10 border-2 border-border/50 rounded-2xl group hover:border-primary transition-all cursor-pointer flex items-center gap-4 shadow-inner">
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center border border-border shadow-sm">
                      <AgileAvatar user={{ id: 'u2', name: 'Sam Rivera' }} size="sm" />
                    </div>
                    <div>
                      <p className="text-[14px] font-black text-foreground">Sam Rivera</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">Senior Developer</p>
                    </div>
                  </div>
                </div>

                {/* Epic Link */}
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Epic Link</label>
                  <div className="relative">
                    <select 
                      value={epicId || ""}
                      onChange={(e) => setEpicId(e.target.value || null)}
                      className="w-full h-12 pl-12 pr-10 bg-muted/10 border-2 border-border/50 rounded-2xl text-[14px] font-bold outline-none focus:border-primary transition-all appearance-none cursor-pointer"
                    >
                      <option value="">None</option>
                      {epics.map(e => (
                        <option key={e.id} value={e.id}>{e.title}</option>
                      ))}
                    </select>
                    <Zap size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500" />
                    <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </div>

                {/* Multi-Select Attributes */}
                <div className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Components</label>
                    <div className="flex flex-wrap gap-2">
                      {components.map(c => (
                        <button 
                          key={c.id} 
                          onClick={() => toggleSelection(c.name, selectedComponents, setSelectedComponents)}
                          className={cn(
                            "px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border-2 transition-all shadow-sm",
                            selectedComponents.includes(c.name) ? "bg-primary text-foreground border-primary" : "bg-muted/10 border-border/50 text-muted-foreground hover:border-primary/40"
                          )}
                        >
                          {c.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Fix Versions</label>
                    <div className="flex flex-wrap gap-2">
                      {versions.map(v => (
                        <button 
                          key={v.id} 
                          onClick={() => toggleSelection(v.name, selectedVersions, setSelectedVersions)}
                          className={cn(
                            "px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest border-2 transition-all shadow-sm",
                            selectedVersions.includes(v.name) ? "bg-emerald-500 text-foreground border-emerald-500" : "bg-muted/10 border-border/50 text-muted-foreground hover:border-primary/40"
                          )}
                        >
                          {v.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-8 border-t border-border/40 bg-muted/5 flex justify-end gap-4">
            <Button variant="ghost" onClick={closeCreateIssue} className="rounded-2xl h-12 px-8 font-black uppercase tracking-widest text-muted-foreground hover:text-foreground">Cancel</Button>
            <Button 
              onClick={handleCreate} 
              disabled={isSubmitting || !summary.trim()}
              className="rounded-[24px] h-14 px-12 bg-primary font-black text-[13px] uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : "Create Mission"}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
