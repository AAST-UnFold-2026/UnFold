'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Search, Settings, List, Home, LayoutGrid, Calendar, Menu, Bell } from 'lucide-react';
import ValeoLogo from '@/assets/Valeo_Logo.svg';

const appliedTasksData = [
  { id: 1, title: 'AI Data Cleaning & Preprocessing', company: 'Valeo', appliedAt: '20/1/2026', status: 'Accepted' },
  { id: 2, title: 'Design Landing Page Mockup', company: 'TechCorp', appliedAt: '18/1/2026', status: 'Rejected' },
  { id: 3, title: 'Frontend UI Fix & Enhancement', company: 'Vodafone Egypt', appliedAt: '10/1/2026', status: 'Pending' },
  { id: 4, title: 'Backend API Documentation', company: 'Fawry', appliedAt: '11/1/2026', status: 'Accepted' },
  { id: 5, title: 'Mobile App Prototype', company: 'Avelabs', appliedAt: '28/12/2025', status: 'Rejected' },
  { id: 6, title: 'React Component Library', company: 'Orange Egypt', appliedAt: '23/12/2025', status: 'Pending' },
  { id: 7, title: 'Database Schema Design', company: 'Oracle', appliedAt: '19/12/2025', status: 'Accepted' },
  { id: 8, title: 'Social Media Content Calendar', company: 'Talabat', appliedAt: '12/11/2025', status: 'Pending' },
  { id: 9, title: 'Payment Gateway Integration Testing', company: 'Fawry', appliedAt: '17/11/2025', status: 'Accepted' },
  { id: 10, title: 'User Behavior Data Analysis Task', company: 'Vezeeta', appliedAt: '29/10/2025', status: 'Rejected' },
  { id: 11, title: 'Mobile App Bug Fixing & UI Enhancements', company: 'Orange Egypt', appliedAt: '26/10/2025', status: 'Pending' },
  { id: 12, title: 'Landing Page UX Redesign Task', company: 'Jumia', appliedAt: '15/10/2025', status: 'Rejected' },
];

export default function AppliedTasksPage() {
  const [isLevelDropdownOpen, setIsLevelDropdownOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState('All Statuses');
  const [activeTab, setActiveTab] = useState('applied');

  const filteredTasks = appliedTasksData.filter(task => {
    if (selectedLevel === 'All Statuses') return true;
    return task.status === selectedLevel;
  });

  const getStatusColor = (status) => {
    if (status === 'Accepted') return '#BAFFC8';
    if (status === 'Pending') return '#FFE066';
    return '#FF777A';
  };

  const getStatusTextColor = (status) => {
    return status === 'Applied' ? '#3B1473' : '#3B1473';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Primary Navbar */}
      <nav className="fixed top-0 w-full h-20 bg-gradient-to-r from-[#842DFF] to-[#842DFF] text-white z-50 shadow-md">
        <div className="h-full flex items-center px-8">
          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-xl border border-white/30 hover:bg-white/30 transition-all duration-200">
              ⚡
            </div>
            <span className="font-bold text-lg tracking-tight">UNFOLD</span>
          </div>

          {/* Center: Navigation Icons */}
          <div className="flex items-center gap-3 absolute left-1/2 transform -translate-x-1/2">
            <button className="w-10 h-10 border-2 border-white rounded-full hover:bg-white/10 transition-all duration-200 flex items-center justify-center group" title="Home">
              <Home className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            </button>
            <button className="w-10 h-10 border-2 border-white rounded-full hover:bg-white/10 transition-all duration-200 flex items-center justify-center group" title="Building">
              <LayoutGrid className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            </button>
            <button className="w-10 h-10 border-2 border-white rounded-full hover:bg-white/10 transition-all duration-200 flex items-center justify-center group" title="Browse">
              <ChevronDown className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            </button>
            <button className="w-10 h-10 border-2 border-white rounded-full hover:bg-white/10 transition-all duration-200 flex items-center justify-center group" title="Calendar">
              <Calendar className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 ml-auto">
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200 hover:scale-110 transform" title="Settings">
              <Settings className="w-5 h-5 text-white" />
            </button>
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200 hover:scale-110 transform" title="Menu">
              <Menu className="w-5 h-5 text-white" />
            </button>
            <div className="w-10 h-10 rounded-full bg-white/90 overflow-hidden flex-shrink-0 hover:shadow-lg transition-all duration-200">
              <Image
                src="https://via.placeholder.com/40x40"
                alt="Profile"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Secondary Navbar */}
      <nav className="fixed top-20 w-full bg-white border-b border-gray-200 z-40 shadow-sm">
        <div className="px-8 py-3 flex items-center justify-between gap-8">
          {/* Left: Filter Dropdown */}
          <div className="relative flex-shrink-0">
            <button 
              onClick={() => setIsLevelDropdownOpen(!isLevelDropdownOpen)}
              className="border-2 border-purple-300/60 px-4 py-2 rounded-full text-purple-600 font-semibold text-sm hover:bg-purple-50 transition flex items-center gap-2"
            >
              {selectedLevel}
              <ChevronDown className="w-4 h-4" />
            </button>
            {isLevelDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 bg-white border-2 border-purple-300/60 rounded-lg shadow-lg overflow-hidden z-50">
                {['All Statuses', 'Accepted', 'Pending', 'Rejected'].map((level) => (
                  <button
                    key={level}
                    onClick={() => {
                      setSelectedLevel(level);
                      setIsLevelDropdownOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-left hover:bg-purple-50 ${
                      selectedLevel === level ? 'bg-gradient-to-r from-purple-100 to-purple-50 text-purple-700 font-semibold' : 'text-gray-700'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            )}
          </div>

           {/* Center: Navigation Tabs */}
                    <div className="flex items-center gap-10 absolute left-1/2 transform -translate-x-1/2">
                      <button className="text-sm font-semibold text-purple-600 pb-0.5 border-b-2 border-purple-600 transition-all duration-200">
                        All Tasks
                      </button>
                      <button className="text-sm font-semibold text-gray-600 pb-0.5 border-b-2 border-transparent hover:text-purple-600 hover:border-purple-400 transition-all duration-200">
                        Recommended Tasks
                      </button>
                      <button className="text-sm font-semibold text-gray-600 pb-0.5 border-b-2 border-transparent hover:text-purple-600 hover:border-purple-400 transition-all duration-200">
                        Applied Tasks
                      </button>
                    </div>
          
                    {/* Right: Search */}
                    <div className="max-w-xs flex-shrink-0">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search for Tasks..."
                          className="w-full pl-9 pr-4 py-2 border-2 border-purple-400 rounded-full text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-500 hover:border-purple-400 transition-all duration-200"
                        />
            </div>
          </div>
        </div>
        <div className="border-b border-purple-300/60" />
      </nav>

      {/* Main Content */}
      <div className="pt-32 px-8 pb-8 flex justify-center">
        {/* Table Container */}
        <div className="w-full max-w-6xl">
          {/* Table Header */}
          <div className="grid grid-cols-5 gap-8 px-8 py-5 mb-3">
            <div className="font-bold text-purple-600 text-xs uppercase tracking-wider">Task Title</div>
            <div className="font-bold text-purple-600 text-xs uppercase tracking-wider">Company Name</div>
            <div className="font-bold text-purple-600 text-xs uppercase tracking-wider">Status</div>
            <div className="font-bold text-purple-600 text-xs uppercase tracking-wider">Applied At</div>
            <div className="font-bold text-purple-600 text-xs uppercase tracking-wider">Apply Link</div>
          </div>

          {/* Table Rows */}
          <div className="space-y-2">
            {filteredTasks.map((task, index) => (
              <div 
                key={task.id} 
                className="grid grid-cols-5 gap-8 px-8 py-5 bg-white rounded-2xl border border-purple-200/60 items-center transition-all duration-300 hover:shadow-lg hover:border-purple-300 hover:scale-102 hover:-translate-y-1 group cursor-pointer"
              >
                {/* Task Title */}
                <div className="text-gray-900 font-semibold text-sm group-hover:text-purple-600 transition-colors">
                  {task.title}
                </div>

                {/* Company Name */}
                <div className="text-gray-700 font-medium text-sm group-hover:text-gray-900 transition-colors">
                  {task.company}
                </div>

                {/* Status Badge */}
                <div className="flex justify-start">
                  <button
                    style={{
                      backgroundColor: getStatusColor(task.status),
                      color: getStatusTextColor(task.status),
                    }}
                    className="px-3 py-1.5 rounded-lg font-semibold text-xs hover:shadow-md transition-all hover:scale-105 duration-300"
                  >
                    {task.status}
                  </button>
                </div>

                {/* Applied At */}
                <div className="text-gray-700 font-medium text-sm group-hover:text-gray-900 transition-colors">
                  {task.appliedAt}
                </div>

                {/* Apply Link */}
                <div className="flex justify-start">
                  <button className="text-purple-600 font-bold text-sm hover:text-purple-700 hover:underline transition-all duration-300 hover:scale-110 group/btn">
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-4xl mb-4">📋</div>
            <p className="text-gray-600 font-semibold text-lg">No tasks found</p>
            <p className="text-gray-500 text-sm">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
