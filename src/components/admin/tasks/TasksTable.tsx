import React from 'react';
import { TaskRow } from './TaskRow';
import { Task } from './types';

interface TasksTableProps {
  tasks: Task[];
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onApprove: (task: Task) => void;
  onReject: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TasksTable({ tasks, onView, onEdit, onApprove, onReject, onDelete }: TasksTableProps) {
  if (tasks.length === 0) {
    return (
      <div className="p-12 text-center text-muted-foreground bg-card border border-border rounded-2xl">
        <p className="text-sm font-medium uppercase tracking-widest">No tasks found matching your criteria</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-surface-sunken/50">
              <th className="py-4 pr-4 pl-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground w-[40px]">
                <input type="checkbox" className="rounded border-border bg-transparent text-primary focus:ring-primary/20" />
              </th>
              <th className="py-4 pr-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground">Task Title</th>
              <th className="py-4 pr-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground">Company</th>
              <th className="py-4 pr-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground">Skills</th>
              <th className="py-4 pr-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground">Difficulty</th>
              <th className="py-4 pr-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground">Deadline</th>
              <th className="py-4 pr-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground">Status</th>
              <th className="py-4 pr-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground text-right w-[80px]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <TaskRow
                key={task.id}
                task={task}
                onView={onView}
                onEdit={onEdit}
                onApprove={onApprove}
                onReject={onReject}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex items-center justify-between p-4 border-t border-border bg-surface-sunken/50">
        <span className="text-[11px] font-bold text-muted-foreground">
          Showing 1–{tasks.length} of {tasks.length} tasks
        </span>
        <div className="flex gap-1">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-background transition-colors disabled:opacity-50 text-xs" disabled>&lsaquo;</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xs">1</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-border hover:bg-background transition-colors text-xs font-bold">2</button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-foreground hover:bg-background transition-colors text-xs">&rsaquo;</button>
        </div>
      </div>
    </div>
  );
}
