"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/lib/utils";
import AgileAvatar from "./agile-avatar";
import { 
  Bookmark, 
  CheckCircle2, 
  Bug, 
  Zap, 
  MessageSquare, 
  Paperclip, 
  Flag,
  ChevronsUp,
  ArrowUp,
  GripHorizontal,
  ArrowDown,
  ChevronsDown
} from "@/lib/icons";

interface IssueCardProps {
  issue: any;
  isOverlay?: boolean;
  onClick?: () => void;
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

  const typeInfo = ISSUE_TYPE_ICONS[issue.type] || ISSUE_TYPE_ICONS.task;
  const prioInfo = PRIORITY_META[issue.priority] || PRIORITY_META.medium;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "jira-card group relative bg-card p-4 rounded-xl border border-border/50 transition-all duration-300",
        isDragging && !isOverlay ? "opacity-0" : "opacity-100",
        isOverlay ? "cursor-grabbing ring-2 ring-primary/50 shadow-2xl" : "cursor-grab active:cursor-grabbing hover:border-primary/50"
      )}
      onClick={() => onClick?.(issue.id)}
    >
      {/* Selection handle */}
      <div 
        {...attributes} 
        {...listeners}
        className="absolute top-3 right-3 p-1 rounded-lg opacity-0 group-hover:opacity-100 bg-muted/50 text-muted-foreground hover:text-foreground transition-all"
      >
        <GripHorizontal size={14} />
      </div>

      <p className="text-[14px] font-bold text-foreground leading-snug mb-4 line-clamp-2 group-hover:text-primary transition-colors">
        {issue.title}
      </p>

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/10">
        <div className="flex items-center gap-3">
          <div className={cn("p-1 rounded-md text-white shadow-sm", typeInfo.bgColor)}>
            <typeInfo.icon size={10} strokeWidth={3} />
          </div>
          <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
            {issue.key || `UN-${issue.id.slice(-4).toUpperCase()}`}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className={cn("priority-icon", prioInfo.color)} title={prioInfo.label}>
            <prioInfo.icon size={14} strokeWidth={2.5} />
          </div>

          {/* Assignee */}
          <AgileAvatar user={issue.assignee} size="xs" />
        </div>
      </div>
    </div>
  );
}
