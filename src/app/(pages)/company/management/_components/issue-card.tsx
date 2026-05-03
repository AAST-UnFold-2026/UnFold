"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import AgileAvatar from "./agile-avatar";
import {
  Bookmark,
  CheckCircle2,
  Bug,
  Zap,
  Paperclip,
  ChevronsUp,
  ArrowUp,
  GripHorizontal,
  ArrowDown,
  ChevronsDown
} from "@/lib/icons";
import { useAgileStore } from "@/store/agile-store";

interface IssueCardProps {
  issue: any;
  isOverlay?: boolean;
  onClick?: (id: string) => void;
}

const ISSUE_TYPE_ICONS: Record<string, any> = {
  story: { icon: Bookmark, color: "text-emerald-500", bgColor: "bg-emerald-500" },
  task: { icon: CheckCircle2, color: "text-blue-500", bgColor: "bg-blue-500" },
  bug: { icon: Bug, color: "text-rose-500", bgColor: "bg-rose-500" },
  epic: { icon: Zap, color: "text-purple-600", bgColor: "bg-purple-600" },
};

const PRIORITY_META: Record<string, any> = {
  critical: { icon: ChevronsUp, color: "text-rose-600", label: "Highest" },
  high: { icon: ArrowUp, color: "text-rose-500", label: "High" },
  medium: { icon: GripHorizontal, color: "text-orange-500", label: "Medium" },
  low: { icon: ArrowDown, color: "text-blue-500", label: "Low" },
  lowest: { icon: ChevronsDown, color: "text-blue-400", label: "Lowest" },
};

export default function IssueCard({ issue, isOverlay, onClick }: IssueCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: issue.id,
    disabled: isOverlay
  });

  const style = transform ? {
    transform: CSS.Translate.toString(transform),
    transition,
  } : undefined;

  const { orchestrationMode, getEpicsForProject } = useAgileStore();
  const typeInfo = ISSUE_TYPE_ICONS[issue.type] || ISSUE_TYPE_ICONS.task;
  const prioInfo = PRIORITY_META[issue.priority] || PRIORITY_META.medium;
  const epics = getEpicsForProject();
  const epic = issue.epicId ? epics.find(e => e.id === issue.epicId) : null;

  const MOSCOW_COLORS: Record<string, string> = {
    must: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    should: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    could: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    wont: "text-gray-500 bg-gray-500/10 border-gray-500/20",
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6, transition: { duration: 0.3, ease: "circOut" } }}
      {...attributes}
      {...listeners}
      className={cn(
        "jira-card group relative p-6 rounded-[24px] transition-all duration-500",
        "bg-[#17102B]/40 backdrop-blur-2xl",
        "shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)]",
        isDragging && !isOverlay ? "opacity-20 grayscale scale-95" : "opacity-100",
        isOverlay ? "cursor-grabbing ring-2 ring-primary/40 shadow-[0_20px_50px_rgba(var(--primary),0.2)] scale-105 bg-[#1C1530]/80" : "cursor-grab active:cursor-grabbing hover:bg-[#1C1530]/60 hover:shadow-[0_15px_40px_-10px_rgba(0,0,0,0.6)]"
      )}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(issue.id);
      }}
    >
      {/* Decorative Gradient Glow */}
      <div className={cn(
        "absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
        orchestrationMode === 'signals' 
          ? "bg-linear-to-br from-emerald-500/10 via-transparent to-transparent"
          : "bg-linear-to-br from-primary/10 via-transparent to-transparent"
      )} />

      {/* Priority Indicator - Side Line */}
      <div className={cn(
        "absolute left-0 top-8 bottom-8 w-1 rounded-r-full transition-all duration-300",
        orchestrationMode === 'signals' ? "bg-emerald-500" : prioInfo.color.replace('text-', 'bg-')
      )} />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn("p-1.5 rounded-lg text-foreground shadow-lg", typeInfo.bgColor)}>
              <typeInfo.icon size={11} strokeWidth={3} />
            </div>
            <span className="text-[10px] text-muted-foreground/70 font-mono font-black uppercase tracking-[0.2em]">
              {issue.key || `UN-${issue.id.slice(-4).toUpperCase()}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {orchestrationMode === 'signals' && (
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[6px] font-black text-emerald-500 uppercase tracking-widest">Locked</span>
              </div>
            )}
            {issue.storyPoints && (
              <div className="px-2 py-1 rounded-md bg-muted/10 border border-border/30 text-[9px] font-black text-primary font-mono shadow-inner">
                {issue.storyPoints} SP
              </div>
            )}
          </div>
        </div>

        {/* Epic Tag */}
        {epic && (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/10 border border-border/30 mb-2">
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: epic.color }} />
            <span className="text-[8px] font-black uppercase tracking-widest" style={{ color: epic.color }}>
              {epic.title}
            </span>
          </div>
        )}

        <h3 className="text-[14px] font-bold text-foreground/90 leading-snug mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300">
          {issue.title}
        </h3>

        {/* Labels & MoSCoW */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {issue.moscowPriority && (
            <span className={cn(
              "px-2 py-0.5 rounded-md border text-[8px] font-black uppercase tracking-widest",
              MOSCOW_COLORS[issue.moscowPriority]
            )}>
              {issue.moscowPriority}
            </span>
          )}
          {issue.labels && issue.labels.slice(0, 2).map((label: string) => (
            <span key={label} className="px-2 py-0.5 rounded-full bg-muted/10 border border-white/[0.05] text-[8px] font-black text-muted-foreground/70 uppercase tracking-widest">
              {label}
            </span>
          ))}
          {issue.labels && issue.labels.length > 2 && (
            <span className="text-[8px] font-black text-muted-foreground/40 px-1">+{issue.labels.length - 2}</span>
          )}
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex -space-x-2">
            <AgileAvatar user={issue.assignee} size="xs" className="ring-2 ring-[#0F0A1E]" />
            {issue.commentCount > 0 && (
              <div className="w-5 h-5 rounded-full bg-muted/10 flex items-center justify-center text-[8px] font-black text-muted-foreground/70 border-2 border-[#0F0A1E] backdrop-blur-md">
                +{issue.commentCount}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {issue.attachmentCount > 0 && (
              <div className="flex items-center gap-1 text-muted-foreground/40 text-[10px] font-bold">
                <Paperclip size={10} />
                {issue.attachmentCount}
              </div>
            )}
            <div className={cn(
              "p-1.5 rounded-lg bg-muted/10 text-muted-foreground/60 shadow-inner",
              prioInfo.color
            )} title={prioInfo.label}>
              <prioInfo.icon size={13} strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
