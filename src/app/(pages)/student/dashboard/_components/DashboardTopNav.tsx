'use client';

import React from 'react';
import { Settings, Menu } from 'lucide-react';

const navTabs = [
  { label: 'Dashboard', active: true },
  { label: 'Projects', active: false },
  { label: 'Terminal', active: false },
  { label: 'Grades', active: false },
];

export default function DashboardTopNav() {
  return (
    <header className="sticky top-0 z-50 w-full h-16 bg-white border-b border-[#e5e7eb] flex items-center justify-between px-6">
      {/* Left — Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center shadow-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
        <span className="text-[#111827] font-bold text-lg tracking-tight" style={{ fontFamily: 'Sora, sans-serif' }}>
          UNFOLD
        </span>
      </div>

      {/* Center — Nav Tabs */}
      <nav className="hidden md:flex items-center gap-1">
        {navTabs.map((tab) => (
          <button
            key={tab.label}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              tab.active
                ? 'bg-[#7c3aed] text-white shadow-sm'
                : 'text-[#6b7280] hover:text-[#111827] hover:bg-[#f3f4f6]'
            }`}
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Right — Actions */}
      <div className="flex items-center gap-2">
        <button className="w-9 h-9 rounded-lg bg-[#f3f4f6] hover:bg-[#e5e7eb] flex items-center justify-center transition-colors">
          <Settings size={16} className="text-[#374151]" />
        </button>
        <button className="w-9 h-9 rounded-lg bg-[#f3f4f6] hover:bg-[#e5e7eb] flex items-center justify-center transition-colors md:hidden">
          <Menu size={16} className="text-[#374151]" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center text-white text-sm font-bold ml-1">
          A
        </div>
      </div>
    </header>
  );
}
