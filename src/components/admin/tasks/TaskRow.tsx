import React from 'react';
import { MoreVertical, Eye, Check, X, Edit, Trash2, Wrench } from 'lucide-react';
import { Task, TaskStatus } from './types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface TaskRowProps {
  task: Task;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onApprove: (task: Task) => void;
  onReject: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const statusColors: Record<TaskStatus, { bg: string; text: string; dot: string }> = {
  Pending: { bg: 'bg-yellow-500/10', text: 'text-yellow-600', dot: 'bg-yellow-500' },
  Active: { bg: 'bg-green-500/10', text: 'text-green-600', dot: 'bg-green-500' },
  Completed: { bg: 'bg-blue-500/10', text: 'text-blue-600', dot: 'bg-blue-500' },
  Rejected: { bg: 'bg-red-500/10', text: 'text-red-600', dot: 'bg-red-500' },
};

const diffColors: Record<string, string> = {
  Low: 'text-green-500',
  Medium: 'text-yellow-500',
  High: 'text-red-500',
};

export function TaskRow({ task, onView, onEdit, onApprove, onReject, onDelete }: TaskRowProps) {
  const statusColor = statusColors[task.status];
  
  return (
    <tr className="hover:bg-surface-sunken transition-colors border-b border-border group">
      <td className="py-4 pr-4 pl-4">
        <input type="checkbox" className="rounded border-border bg-transparent text-primary focus:ring-primary/20" />
      </td>
      <td className="py-4 pr-4 min-w-[200px]">
        <div className="flex items-start gap-3">
          <div className="mt-1 bg-surface-sunken w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border border-border text-lg">
            <Wrench size={16} className="text-muted-foreground" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-foreground line-clamp-1">{task.title}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{task.applicants} applicants</p>
          </div>
        </div>
      </td>
      <td className="py-4 pr-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md flex items-center justify-center text-white text-[10px] font-black shrink-0" style={{ backgroundColor: task.companyColor }}>
            {task.companyInitials}
          </div>
          <span className="text-[12px] font-bold text-foreground">{task.company}</span>
        </div>
      </td>
      <td className="py-4 pr-4">
        <div className="flex flex-wrap gap-1.5">
          {task.skills.slice(0, 3).map(skill => (
            <Badge key={skill} variant="outline" className="text-[9px] px-1.5 py-0 border-border/50 bg-primary/5 text-primary">
              {skill}
            </Badge>
          ))}
          {task.skills.length > 3 && (
            <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-border/50 bg-surface-sunken text-muted-foreground">
              +{task.skills.length - 3}
            </Badge>
          )}
        </div>
      </td>
      <td className="py-4 pr-4">
        <span className={`text-[11px] font-bold ${diffColors[task.difficulty]}`}>
          {task.difficulty}
        </span>
      </td>
      <td className="py-4 pr-4 text-[12px] font-medium text-muted-foreground">
        {task.deadline}
      </td>
      <td className="py-4 pr-4">
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${statusColor.bg} ${statusColor.text}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${statusColor.dot}`} />
          {task.status}
        </div>
      </td>
      <td className="py-4 pr-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={() => onView(task)}>
              <Eye className="w-4 h-4 mr-2" /> View Details
            </DropdownMenuItem>
            
            {task.status === 'Pending' && (
              <DropdownMenuItem onClick={() => onApprove(task)} className="text-green-600 focus:text-green-600 focus:bg-green-500/10">
                <Check className="w-4 h-4 mr-2" /> Approve
              </DropdownMenuItem>
            )}
            
            {(task.status === 'Pending' || task.status === 'Active') && (
              <DropdownMenuItem onClick={() => onReject(task)} className="text-yellow-600 focus:text-yellow-600 focus:bg-yellow-500/10">
                <X className="w-4 h-4 mr-2" /> Reject
              </DropdownMenuItem>
            )}

            <DropdownMenuSeparator />
            
            <DropdownMenuItem onClick={() => onEdit(task)}>
              <Edit className="w-4 h-4 mr-2" /> Edit Task
            </DropdownMenuItem>
            
            <DropdownMenuItem onClick={() => onDelete(task)} className="text-red-600 focus:text-red-600 focus:bg-red-500/10" variant="destructive">
              <Trash2 className="w-4 h-4 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </tr>
  );
}
