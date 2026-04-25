'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, ListChecks } from 'lucide-react';
import { playTick, playClick } from '@/utils/audio';

type Task = { name: string; tag: string; completed: boolean };

const initialTasks: Task[] = [
  { name: 'Pathfinding Algorithm', tag: 'Algo', completed: true },
  { name: 'Sorting Visualizer', tag: 'System', completed: true },
  { name: 'URL Shortener', tag: 'Security', completed: true },
  { name: 'CPU Scheduling Simulator', tag: 'ML', completed: false },
  { name: 'Network Packet Sniffer', tag: 'DevOps', completed: false },
  { name: 'Routing Algorithm Simulation', tag: 'Algo', completed: false },
];

const TAG_STYLES: Record<string, string> = {
  Algo: 'bg-primary/10 text-primary',
  System: 'bg-blue-500/10 text-blue-500 dark:text-blue-400',
  Security: 'bg-error/10 text-error',
  ML: 'bg-warning/10 text-warning',
  DevOps: 'bg-success/10 text-success',
};

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const completedCount = tasks.filter((t) => t.completed).length;

  const toggle = (idx: number) =>
    setTasks((prev) =>
      prev.map((t, i) => (i === idx ? { ...t, completed: !t.completed } : t))
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col rounded-[24px] border border-border bg-card/40 p-6 shadow-sm backdrop-blur-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ListChecks size={18} strokeWidth={2.25} />
          </div>
          <h3 className="text-[15px] font-bold tracking-tight text-foreground">Critical Tasks</h3>
        </div>
        <button
          className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Add task"
        >
          <Plus size={16} strokeWidth={2.25} />
        </button>
      </div>

      <div className="flex flex-col">
        {tasks.map((task, idx) => {
          const tagClass = TAG_STYLES[task.tag] ?? 'bg-muted text-muted-foreground';
          return (
            <motion.button
              key={task.name}
              type="button"
              onClick={() => { toggle(idx); playClick(); }}
              onMouseEnter={() => playTick()}
              whileTap={{ scale: 0.98 }}
              className="group relative -mx-2 flex items-center gap-4 rounded-xl px-3 py-2.5 text-left transition-all duration-200 hover:bg-muted/40"
            >
              {/* Active Accent */}
              <div className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-full opacity-0 transition-opacity group-hover:opacity-100 ${tagClass.split(' ')[0]}`} />
              <span
                className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  task.completed
                    ? 'border-primary bg-primary'
                    : 'border-border bg-background group-hover:border-primary/40'
                }`}
              >
                <AnimatePresence>
                  {task.completed && (
                    <motion.span
                      key="check"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                      className="flex"
                    >
                      <Check
                        size={11}
                        strokeWidth={3}
                        className="text-primary-foreground"
                      />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span
                className={`flex-1 text-sm transition-colors ${
                  task.completed
                    ? 'text-muted-foreground line-through decoration-muted-foreground/40'
                    : 'text-foreground'
                }`}
              >
                {task.name}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${tagClass}`}
              >
                {task.tag}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
        <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary tabular-nums">
          {completedCount}/{tasks.length} Completed
        </span>
        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={false}
            animate={{ width: `${(completedCount / tasks.length) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
