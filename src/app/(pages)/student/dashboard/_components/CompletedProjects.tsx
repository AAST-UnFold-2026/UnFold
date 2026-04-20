'use client';

import React from 'react';

const projects = [
  { emoji: '🧮', name: 'LeetCode 150', domain: 'Algorithms & Data Structures', progress: 92, color: '#7c3aed', bgTint: '#ede9fe' },
  { emoji: '🌐', name: 'Distributed Chat App', domain: 'System Design', progress: 85, color: '#0ea5e9', bgTint: '#ecfeff' },
  { emoji: '🔒', name: 'Pen Testing Project', domain: 'Cybersecurity', progress: 78, color: '#22c55e', bgTint: '#f0fdf4' },
];

export default function CompletedProjects() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-[#111827]" style={{ fontFamily: 'Sora, sans-serif' }}>Completed Projects</h3>
        <button className="px-3 py-1 rounded-full bg-[#f3f4f6] text-xs font-medium text-[#6b7280] hover:bg-[#e5e7eb] transition-colors" style={{ fontFamily: 'Sora, sans-serif' }}>All Time ▾</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div key={project.name} className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3" style={{ backgroundColor: project.bgTint }}>{project.emoji}</div>
            <h4 className="text-sm font-bold text-[#111827] mb-0.5" style={{ fontFamily: 'Sora, sans-serif' }}>{project.name}</h4>
            <p className="text-xs text-[#6b7280] mb-3" style={{ fontFamily: 'Sora, sans-serif' }}>{project.domain}</p>
            <div className="w-full h-1 rounded-full bg-[#f3f4f6] overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${project.progress}%`, backgroundColor: project.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
