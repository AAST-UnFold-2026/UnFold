'use client';

import React from 'react';
import { PlusCircle, Check } from 'lucide-react';

const tasks = [
  { name: 'Pathfinding Algorithm', tag: 'Algo', tagBg: '#f3f0ff', tagText: '#6d28d9', completed: true },
  { name: 'Sorting Visualizer', tag: 'System', tagBg: '#ecfeff', tagText: '#0e7490', completed: true },
  { name: 'URL Shortener', tag: 'Security', tagBg: '#f0fdf4', tagText: '#15803d', completed: true },
  { name: 'CPU Scheduling Simulator', tag: 'ML', tagBg: '#fffbeb', tagText: '#b45309', completed: false },
  { name: 'Network Packet Sniffer', tag: 'DevOps', tagBg: '#fef2f2', tagText: '#dc2626', completed: false },
  { name: 'Routing Algorithm Simulation', tag: 'Algo', tagBg: '#eff6ff', tagText: '#2563eb', completed: false },
];

const completedCount = tasks.filter((t) => t.completed).length;

export default function TaskList() {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-[#111827]" style={{ fontFamily: 'Sora, sans-serif' }}>Tasks</h3>
        <button className="text-[#9ca3af] hover:text-[#6b7280] transition-colors"><PlusCircle size={18} /></button>
      </div>
      <div className="flex flex-col divide-y divide-[#f3f4f6]">
        {tasks.map((task) => (
          <div key={task.name} className="flex items-center gap-3 py-2.5">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${task.completed ? 'bg-[#7c3aed] border-[#7c3aed]' : 'border-[#d1d5db] bg-white'}`}>
              {task.completed && <Check size={11} className="text-white" strokeWidth={3} />}
            </div>
            <span className="flex-1 text-sm text-[#374151]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{task.name}</span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold" style={{ backgroundColor: task.tagBg, color: task.tagText, fontFamily: 'Sora, sans-serif' }}>{task.tag}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-[#f3f4f6]">
        <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-[#f3f0ff] text-[#7c3aed]" style={{ fontFamily: 'Sora, sans-serif' }}>{completedCount}/{tasks.length} Completed</span>
      </div>
    </div>
  );
}
