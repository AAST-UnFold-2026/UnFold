import React, { useState, useEffect } from 'react';
import { BaseModal } from './BaseModal';
import { Task } from './types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface EditTaskModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedTask: Task) => void;
}

export function EditTaskModal({ task, isOpen, onClose, onSave }: EditTaskModalProps) {
  const [formData, setFormData] = useState<Partial<Task>>({});

  useEffect(() => {
    if (task) {
      setFormData(task);
    }
  }, [task]);

  if (!task) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const skillsArray = e.target.value.split(',').map(s => s.trim()).filter(s => s);
    setFormData(prev => ({ ...prev, skills: skillsArray }));
  };

  const handleSave = () => {
    onSave(formData as Task);
    onClose();
  };

  const footer = (
    <>
      <Button variant="ghost" onClick={onClose}>Cancel</Button>
      <Button onClick={handleSave}>Save Changes</Button>
    </>
  );

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Edit Task" footer={footer}>
      <div className="space-y-4">
        <div>
          <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground block mb-1.5">Task Title</label>
          <Input 
            name="title" 
            value={formData.title || ''} 
            onChange={handleChange} 
            className="bg-surface-sunken"
          />
        </div>

        <div>
          <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground block mb-1.5">Description</label>
          <textarea 
            name="description" 
            value={formData.description || ''} 
            onChange={handleChange} 
            className="w-full rounded-xl border border-border bg-surface-sunken p-3 text-sm min-h-[100px] focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground block mb-1.5">Skills (comma separated)</label>
          <Input 
            name="skills" 
            value={formData.skills?.join(', ') || ''} 
            onChange={handleSkillsChange} 
            className="bg-surface-sunken"
            placeholder="e.g. React, Node.js, CSS"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground block mb-1.5">Difficulty</label>
            <select 
              name="difficulty" 
              value={formData.difficulty || ''} 
              onChange={handleChange}
              className="w-full h-11 px-3 rounded-xl border border-border bg-surface-sunken text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground block mb-1.5">Deadline</label>
            <Input 
              name="deadline" 
              value={formData.deadline || ''} 
              onChange={handleChange} 
              className="bg-surface-sunken"
              placeholder="e.g. May 15, 2025"
            />
          </div>
        </div>
      </div>
    </BaseModal>
  );
}
