"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { 
  SortableContext, 
  verticalListSortingStrategy 
} from "@dnd-kit/sortable";
import { cn } from "@/lib/utils";
import IssueCard from "./issue-card";
import { MoreHorizontal, Plus } from "@/lib/icons";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useAgileStore } from "@/store/agile-store";

interface BoardColumnProps {
  column: any;
  issues: any[];
  onIssueClick?: (id: string) => void;
  onCreateIssue?: (status: string) => void;
}

export default function BoardColumn({ 
  column, 
  issues, 
  onIssueClick,
  onCreateIssue
}: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const { orchestrationMode } = useAgileStore();

  return (
    <motion.div
      ref={setNodeRef}
      layout
      className={cn(
        "flex flex-col w-80 min-h-[500px] rounded-[32px] transition-all duration-700 relative group/col overflow-hidden",
        "bg-background/40 backdrop-blur-3xl border border-white/[0.04]",
        isOver && "bg-[#0A071A]/60 border-primary/20 shadow-[0_0_40px_rgba(var(--primary),0.05)]",
        orchestrationMode === 'signals' && "border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.05)]"
      )}
    >
      {/* Signals Mode Holographic Data Overlay */}
      {orchestrationMode === 'signals' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.1),transparent_70%)]" />
           <div className="absolute top-0 left-0 right-0 h-px bg-emerald-500/10 animate-scan" />
           <div className="absolute inset-0 flex flex-col gap-4 p-8 opacity-10">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-px bg-emerald-500/50 w-full" style={{ opacity: Math.random() }} />
              ))}
           </div>
        </div>
      )}

      {/* Column Header Glow */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-linear-to-b from-primary/5 to-transparent pointer-events-none" />

      <div className="p-5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <h2 className="text-[10px] font-black text-muted-foreground/70 uppercase tracking-[0.2em]">
            {column.title}
          </h2>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-full bg-muted/10 border border-white/[0.05] text-[10px] font-black text-muted-foreground/40" title="Issue count">
              {issues.length}
            </span>
            {issues.reduce((acc, issue) => acc + (issue.storyPoints || 0), 0) > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-black text-primary/60" title="Total story points">
                {issues.reduce((acc, issue) => acc + (issue.storyPoints || 0), 0)} SP
              </span>
            )}
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground/40 hover:text-muted-foreground">
          <MoreHorizontal size={14} />
        </Button>
      </div>

      <div className="flex-1 px-3 pb-4 relative z-10 overflow-y-auto custom-scrollbar">
        <SortableContext
          items={issues.map(i => i.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-3 min-h-[100px]">
            {issues.map((issue) => (
              <IssueCard 
                key={issue.id} 
                issue={issue} 
                onClick={onIssueClick}
              />
            ))}
            
            <button
              onClick={() => onCreateIssue?.(column.status)}
              className="group/btn flex items-center gap-3 w-full p-4 rounded-[20px] border border-dashed border-white/[0.04] hover:border-primary/40 hover:bg-primary/[0.02] transition-all duration-300"
            >
              <div className="w-6 h-6 rounded-lg bg-muted/10 flex items-center justify-center text-muted-foreground/30 group-hover/btn:text-primary group-hover/btn:bg-primary/10 transition-all">
                <Plus size={14} />
              </div>
              <span className="text-[11px] font-black text-muted-foreground/30 uppercase tracking-widest group-hover/btn:text-muted-foreground/70 transition-all">
                Create Mission
              </span>
            </button>
          </div>
        </SortableContext>
      </div>
    </motion.div>
  );
}
