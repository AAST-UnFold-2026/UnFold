'use client';

import React from 'react';
import { PlusCircle, Check } from 'lucide-react';

const tasks = [
  { name: 'Pathfinding Algorithm', tag: 'Algo', completed: true },
  { name: 'Sorting Visualizer', tag: 'System', completed: true },
  { name: 'URL Shortener', tag: 'Security', completed: true },
  { name: 'CPU Scheduling Simulator', tag: 'ML', completed: false },
  { name: 'Network Packet Sniffer', tag: 'DevOps', completed: false },
  { name: 'Routing Algorithm Simulation', tag: 'Algo', completed: false },
];

const completedCount = tasks.filter((t) => t.completed).length;

export default function TaskList() {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Tasks</h3>
        <button className="text-muted-foreground hover:text-foreground transition-colors"><PlusCircle size={18} /></button>
      </div>
      <div className="flex flex-col divide-y divide-border/60">
        {tasks.map((task) => (
          <div key={task.name} className="flex items-center gap-3 py-2.5">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${task.completed ? 'bg-primary border-primary' : 'border-border bg-background'}`}>
              {task.completed && <Check size={11} className="text-white" strokeWidth={3} />}
            </div>
            <span className="flex-1 text-sm text-foreground">{task.name}</span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-muted text-muted-foreground">{task.tag}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-border/60">
        <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">{completedCount}/{tasks.length} Completed</span>
      </div>
    </div>
  );
}
