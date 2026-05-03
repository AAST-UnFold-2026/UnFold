"use client";

import { cn } from "@/lib/utils";
import AgileAvatar from "./agile-avatar";
import { 
  Bookmark, 
  CheckCircle2, 
  Bug, 
  Zap, 
  GripVertical,
  Clock,
  ArrowUp,
  ArrowDown,
  ChevronsUp,
  ChevronsDown,
  GripHorizontal
} from "@/lib/icons";

interface BacklogRowProps {
  issue: any;
  onClick?: () => void;
}

const ISSUE_TYPE_ICONS: Record<string, any> = {
  story: { icon: Bookmark, color: "text-emerald-500", bgColor: "bg-emerald-500" },
  task: { icon: CheckCircle2, color: "text-blue-500", bgColor: "bg-blue-500" },
  bug: { icon: Bug, color: "text-rose-500", bgColor: "bg-rose-500" },
  epic: { icon: Zap, color: "text-purple-600", bgColor: "bg-purple-600" },
};

const PRIORITY_META: Record<string, any> = {
  critical: { icon: ChevronsUp, color: "text-rose-600" },
  high: { icon: ArrowUp, color: "text-rose-500" },
  medium: { icon: GripHorizontal, color: "text-orange-500" },
  low: { icon: ArrowDown, color: "text-blue-500" },
  lowest: { icon: ChevronsDown, color: "text-blue-400" },
};

const STATUS_LABELS: Record<string, string> = {
  todo: "To Do",
  in_progress: "In Progress",
  review: "Review",
  done: "Done",
};

export default function BacklogRow({ issue, onClick }: BacklogRowProps) {
  const typeInfo = ISSUE_TYPE_ICONS[issue.type] || ISSUE_TYPE_ICONS.task;
  const prioInfo = PRIORITY_META[issue.priority] || PRIORITY_META.medium;

  return (
    <div 
      onClick={onClick}
      className="flex items-center gap-4 px-4 py-2.5 rounded-lg border border-transparent hover:border-border hover:bg-muted/30 cursor-pointer transition-all group group/row bg-card shadow-sm mb-1"
    >
      <GripVertical size={14} className="text-muted-foreground/30 cursor-grab opacity-0 group-hover/row:opacity-100 transition-opacity" />
      
      <div className={cn("p-1 rounded-[2px] text-foreground shrink-0", typeInfo.bgColor)}>
        <typeInfo.icon size={10} strokeWidth={3} />
      </div>
      
      <span className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter min-w-[60px]">
        UN-{issue.id.slice(-4).toUpperCase()}
      </span>

      <span className="flex-1 text-[13px] font-semibold text-foreground truncate group-hover/row:text-primary transition-colors">
        {issue.title}
      </span>

      <div className="flex items-center gap-4 pr-2">
        {issue.epic && (
          <div className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[2px] bg-purple-500/10 text-purple-600 border border-purple-500/20">
            {issue.epic}
          </div>
        )}

        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-full bg-muted/50 text-[10px] font-black uppercase tracking-wider text-muted-foreground">
          {STATUS_LABELS[issue.status] || issue.status}
        </div>

        <AgileAvatar user={issue.assignee} size="xs" />

        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-muted text-[10px] font-black text-foreground border border-border/50">
          {issue.storyPoints || "-"}
        </div>

        <div className={cn("flex items-center", prioInfo.color)}>
          <prioInfo.icon size={14} strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}
