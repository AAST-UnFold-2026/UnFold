"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import IssueCard from "./issue-card";
import { MoreHorizontal, Plus } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface BoardColumnProps {
  column: {
    id: string;
    label: string;
    limit?: number;
  };
  issues: any[];
  onIssueClick?: (id: string) => void;
}

export default function BoardColumn({ column, issues, onIssueClick }: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const isWipExceeded = column.limit ? issues.length > column.limit : false;

  return (
    <div 
      ref={setNodeRef}
      className={cn(
        "jira-column flex flex-col transition-all duration-200",
        isOver && "bg-primary/5 ring-2 ring-primary/20"
      )}
    >
      <div className="flex items-center justify-between p-3 pb-4">
        <div className="flex items-center gap-2">
          <span className={cn(
            "text-[11px] font-black uppercase tracking-[0.1em] text-muted-foreground transition-colors",
            isWipExceeded && "text-error font-bold"
          )}>
            {column.label}
          </span>
          <span className={cn(
            "px-2 py-0.5 rounded-full bg-muted text-[10px] font-bold text-muted-foreground transition-all",
            isWipExceeded && "bg-error text-error-foreground"
          )}>
            {issues.length}
            {column.limit && ` / ${column.limit}`}
          </span>
        </div>
        <button className="p-1 hover:bg-muted rounded transition-colors text-muted-foreground">
          <MoreHorizontal size={14} />
        </button>
      </div>

      <div className="flex flex-col gap-3 min-h-[100px]">
        <SortableContext items={issues.map(i => i.id)} strategy={verticalListSortingStrategy}>
          {issues.map((issue) => (
            <IssueCard 
              key={issue.id} 
              issue={issue} 
              onClick={onIssueClick}
            />
          ))}
        </SortableContext>
        
        {isOver && (
          <div className="h-20 rounded-xl border-2 border-dashed border-primary/20 bg-primary/5 animate-pulse" />
        )}
      </div>
        
      <button className="flex items-center gap-2 p-3 rounded-lg hover:bg-muted text-muted-foreground text-[11px] font-bold uppercase tracking-wider transition-all mt-1 group">
        <Plus size={14} className="group-hover:text-primary transition-colors" />
        Create issue
      </button>
    </div>
  );
}
