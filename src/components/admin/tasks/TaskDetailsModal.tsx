import React from 'react';
import { BaseModal } from './BaseModal';
import { Task } from './types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface TaskDetailsModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onApprove: (task: Task) => void;
  onReject: (task: Task) => void;
}

export function TaskDetailsModal({ task, isOpen, onClose, onApprove, onReject }: TaskDetailsModalProps) {
  if (!task) return null;

  const footer = (
    <>
      <Button variant="ghost" onClick={onClose}>Close</Button>
      {task.status === 'Pending' && (
        <>
          <Button variant="outline" className="text-yellow-600 border-yellow-500/20 hover:bg-yellow-500/10" onClick={() => { onReject(task); onClose(); }}>
            Reject Task
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => { onApprove(task); onClose(); }}>
            Approve Task
          </Button>
        </>
      )}
    </>
  );

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Task Details" footer={footer} maxWidth="max-w-2xl">
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-black shrink-0" style={{ backgroundColor: task.companyColor }}>
            {task.companyInitials}
          </div>
          <div>
            <h3 className="text-2xl font-display font-black text-foreground">{task.title}</h3>
            <p className="text-sm text-muted-foreground font-medium mt-1">
              Posted by <span className="font-bold text-foreground">{task.company}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-surface-sunken border border-border">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</p>
            <p className="font-bold text-sm mt-1">{task.status}</p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Difficulty</p>
            <p className="font-bold text-sm mt-1">{task.difficulty}</p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Deadline</p>
            <p className="font-bold text-sm mt-1">{task.deadline}</p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Applicants</p>
            <p className="font-bold text-sm mt-1">{task.applicants}</p>
          </div>
        </div>

        <div>
          <h4 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-3">Description</h4>
          <p className="text-sm leading-relaxed text-foreground/80">{task.description}</p>
        </div>

        <div>
          <h4 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-3">Required Skills</h4>
          <div className="flex flex-wrap gap-2">
            {task.skills.map(skill => (
              <Badge key={skill} variant="outline" className="px-3 py-1 bg-primary/5 text-primary border-primary/20">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </BaseModal>
  );
}
