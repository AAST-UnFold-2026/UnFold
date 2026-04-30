"use client";

import React, { useState } from "react";
import { 
  X, 
  Database, 
  ChevronDown, 
  Box, 
  Layout, 
  Columns,
  Loader2,
  Rocket
} from "@/lib/icons";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAgileStore } from "@/store/agile-store";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function CreateProjectModal() {
  const { isCreateProjectModalOpen, toggleCreateProjectModal, createProject, setCurrentProject } = useAgileStore();
  
  const [name, setName] = useState("");
  const [key, setKey] = useState("");
  const [type, setType] = useState<'scrum' | 'kanban'>('scrum');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCreateProjectModalOpen) return null;

  const handleCreate = async () => {
    if (!name.trim() || !key.trim()) {
      toast.error("Name and Key are required");
      return;
    }
    setIsSubmitting(true);
    try {
      const project = createProject({ name, key: key.toUpperCase(), type });
      toast.success("Project created successfully");
      setCurrentProject(project.id);
      toggleCreateProjectModal(false);
      setName("");
      setKey("");
    } catch (error) {
      toast.error("Failed to create project");
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateKey = (name: string) => {
    setName(name);
    if (!key || key === name.slice(0, 3).toUpperCase()) {
      setKey(name.slice(0, 3).toUpperCase());
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-xl" 
          onClick={() => toggleCreateProjectModal(false)} 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-2xl bg-card border border-border shadow-modal rounded-3xl overflow-hidden flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  <Rocket size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-foreground">Create Project</h2>
                  <p className="text-sm text-muted-foreground font-medium">Define your project template and key.</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => toggleCreateProjectModal(false)} className="rounded-xl">
                <X size={20} />
              </Button>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Project Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => generateKey(e.target.value)}
                    placeholder="e.g. Apollo Mission"
                    className="w-full h-12 px-4 bg-muted/10 border-2 border-border/50 rounded-xl text-[15px] font-bold outline-none focus:border-primary transition-all shadow-inner"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Project Key</label>
                  <input 
                    type="text" 
                    value={key}
                    onChange={(e) => setKey(e.target.value.toUpperCase())}
                    maxLength={10}
                    placeholder="e.g. APO"
                    className="w-full h-12 px-4 bg-muted/10 border-2 border-border/50 rounded-xl text-[15px] font-bold outline-none focus:border-primary transition-all shadow-inner uppercase"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Select Template</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setType('scrum')}
                    className={cn(
                      "p-6 rounded-2xl border-2 transition-all text-left group",
                      type === 'scrum' ? "bg-primary/5 border-primary shadow-sm" : "bg-muted/10 border-border/50 hover:bg-muted/20"
                    )}
                  >
                    <Box size={24} className={cn("mb-4 transition-colors", type === 'scrum' ? "text-primary" : "text-muted-foreground")} />
                    <h4 className="text-[14px] font-black text-foreground mb-1">Scrum</h4>
                    <p className="text-[11px] font-bold text-muted-foreground/60 leading-tight">Iterative development with sprints and backlogs.</p>
                  </button>

                  <button
                    onClick={() => setType('kanban')}
                    className={cn(
                      "p-6 rounded-2xl border-2 transition-all text-left group",
                      type === 'kanban' ? "bg-primary/5 border-primary shadow-sm" : "bg-muted/10 border-border/50 hover:bg-muted/20"
                    )}
                  >
                    <Layout size={24} className={cn("mb-4 transition-colors", type === 'kanban' ? "text-primary" : "text-muted-foreground")} />
                    <h4 className="text-[14px] font-black text-foreground mb-1">Kanban</h4>
                    <p className="text-[11px] font-bold text-muted-foreground/60 leading-tight">Continuous flow management with WIP limits.</p>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 border-t border-border/50 bg-muted/10 flex justify-end gap-4">
            <Button variant="ghost" onClick={() => toggleCreateProjectModal(false)} className="rounded-xl font-bold">Cancel</Button>
            <Button 
              onClick={handleCreate} 
              disabled={isSubmitting || !name.trim() || !key.trim()}
              className="rounded-2xl h-12 px-10 bg-primary font-black text-[12px] uppercase tracking-[0.2em] shadow-lg shadow-primary/20"
            >
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : "Create Project"}
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
