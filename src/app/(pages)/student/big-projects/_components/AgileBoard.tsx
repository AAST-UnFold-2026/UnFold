'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { apiGetAgileTasks, apiUpdateAgileTask } from '@/services/agile.services';
import { 
  MoreHorizontal, Plus, MessageSquare, AlertCircle, 
  CheckCircle2, Clock, PlayCircle 
} from 'lucide-react';

const COLUMNS = [
  { id: 'todo', label: 'To Do', icon: Clock, color: 'text-blue-400' },
  { id: 'in_progress', label: 'In Progress', icon: PlayCircle, color: 'text-amber-400' },
  { id: 'review', label: 'In Review', icon: AlertCircle, color: 'text-purple-400' },
  { id: 'done', label: 'Done', icon: CheckCircle2, color: 'text-emerald-400' }
];

export default function AgileBoard({ bigProjectId }: { bigProjectId: string }) {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, [bigProjectId]);

  const fetchTasks = async () => {
    try {
      const res = await apiGetAgileTasks({ bigProjectId });
      setTasks(res.tasks || []);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const moveTask = async (taskId: string, newStatus: string) => {
    try {
      // Optimistic update
      setTasks(prev => prev.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
      await apiUpdateAgileTask(taskId, { status: newStatus });
    } catch (err) {
      fetchTasks(); // Revert on error
    }
  };

  if (loading) return <div className="h-64 flex items-center justify-center text-xs font-black uppercase tracking-widest text-muted-foreground">Syncing Board...</div>;

  const projectInfo = tasks[0]?.projectId;

  return (
    <div className="space-y-6">
      {projectInfo && (
        <div className="flex items-center gap-4 px-4 py-3 rounded-2xl bg-muted/10 border border-border/20 max-w-fit">
           <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black">
              {projectInfo.name?.[0]}
           </div>
           <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Enterprise Partner</p>
              <p className="text-xs font-bold text-foreground">{projectInfo.name}</p>
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-4">
      {COLUMNS.map(col => (
        <div key={col.id} className="flex flex-col gap-4 min-w-[280px]">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <col.icon size={16} className={col.color} />
              <h3 className="text-[11px] font-black uppercase tracking-widest text-foreground">{col.label}</h3>
              <span className="px-1.5 py-0.5 rounded-md bg-muted/20 text-[10px] font-bold text-muted-foreground">
                {tasks.filter(t => t.status === col.id).length}
              </span>
            </div>
            <button className="p-1 hover:bg-muted/20 rounded-md transition-colors">
              <MoreHorizontal size={14} className="text-muted-foreground" />
            </button>
          </div>

          <div className="flex flex-col gap-3 min-h-[400px] p-2 rounded-2xl bg-muted/5 border border-border/20">
            {tasks.filter(t => t.status === col.id).map((task, idx) => (
              <motion.div
                key={task._id}
                layoutId={task._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-4 rounded-xl bg-card border border-border/40 shadow-sm hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-[10px] font-black text-primary/60 uppercase tracking-widest">{task.key}</span>
                  <div className="h-6 w-6 rounded-lg bg-muted flex items-center justify-center text-[10px] font-bold">
                    {task.assignee?.firstName?.[0] || '?'}
                  </div>
                </div>
                <h4 className="text-sm font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
                  {task.title}
                </h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    <span className="flex items-center gap-1"><MessageSquare size={12} /> {task.comments?.length || 0}</span>
                  </div>
                  <div className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-tighter ${
                    task.priority === 'high' ? 'bg-red-500/10 text-red-400' : 
                    task.priority === 'medium' ? 'bg-amber-500/10 text-amber-400' : 
                    'bg-blue-500/10 text-blue-400'
                  }`}>
                    {task.priority}
                  </div>
                </div>
              </motion.div>
            ))}
            
            <button className="mt-2 w-full py-2 flex items-center justify-center gap-2 rounded-xl border border-dashed border-border/40 text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all">
              <Plus size={14} /> Add Task
            </button>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
