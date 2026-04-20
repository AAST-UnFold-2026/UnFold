'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Search, Settings, List, Info, Clock, Users, AlertCircle, Home, LayoutGrid, Bell, Menu, Calendar, Share2, Bookmark } from 'lucide-react';
import ValeoLogo from '@/assets/Valeo_Logo.svg';

interface Task {
  id: number;
  title: string;
  company: string;
  logo: string;
  badge: string;
  isNew?: boolean;
  logoImage?: any;
}

const tasksData: Task[] = [
  { id: 1, title: 'AI Data Cleaning & Preprocessing', company: 'Valeo Company', logo: '🟢', badge: 'Internship', isNew: true, logoImage: ValeoLogo },
  { id: 2, title: 'Design Landing Page Mockup', company: 'TechCorp', logo: '🟠', badge: 'Internship' },
  { id: 3, title: 'Frontend UI Fix & Enhancement', company: 'Vodafone Egypt', logo: '🔴', badge: 'Internship' },
  { id: 4, title: 'Backend API Documentation', company: 'Fawry', logo: '⭐', badge: 'Internship' },
  { id: 5, title: 'Mobile App Prototype', company: 'Avelabs', logo: '🟡', badge: 'Internship' },
  { id: 6, title: 'React Component Library', company: 'Orange Egypt', logo: '🟠', badge: 'Internship' },
  { id: 7, title: 'Database Schema Design', company: 'Oracle', logo: '🔵', badge: 'Internship' },
  { id: 8, title: 'Social Media Content Calendar', company: 'Talabat Egypt', logo: '🟠', badge: 'Internship' },
  { id: 9, title: 'Website Accessibility & UX Review', company: 'ITWorx', logo: '🟢', badge: 'Internship' },
  { id: 10, title: 'User Behavior Data Analysis Task', company: 'Vezeeta', logo: '🔵', badge: 'Internship' },
  { id: 11, title: 'Payment Gateway Integration Testing', company: 'Fawry', logo: '⭐', badge: 'Internship' },
  { id: 12, title: 'Mobile App Bug Fixing & UI Enhancements', company: 'Orange Egypt', logo: '🟠', badge: 'Internship' },
  { id: 13, title: 'Landing Page UX Redesign Task', company: 'Jumia Egypt', logo: '🔴', badge: 'Internship' },
  { id: 14, title: 'AI Model Evaluation & Perform...', company: 'Siemens Egypt', logo: '🟡', badge: 'Internship' },
  { id: 15, title: 'Microservice Logging & Error Han...', company: 'Raya Information Technology', logo: '🟠', badge: 'Internship' },
];

export default function StudentTasksPage() {
  const [selectedTaskId, setSelectedTaskId] = useState(tasksData[0].id);
  const [isAboutFlipped, setIsAboutFlipped] = useState(false);
  const [isLevelDropdownOpen, setIsLevelDropdownOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const selectedTask = tasksData.find(task => task.id === selectedTaskId) || tasksData[0];

  return (
    <div className="min-h-screen bg-white">
      {/* Primary Navbar */}
      <nav className="fixed top-0 w-full h-20 bg-gradient-to-r from-[#842DFF] to-[#842DFF] text-white z-50 shadow-md">
        <div className="h-full flex items-center px-8">
          {/* Left: Logo */}
          <div className="flex items-center gap-3 mr-auto">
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
              className="flex items-center gap-2 px-4 py-2 border-2 border-purple-400 rounded-full text-sm text-purple-600 font-medium hover:bg-purple-50 hover:border-purple-500 transition-all duration-200 hover:shadow-md"
            >
              <span>{selectedLevel}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isLevelDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Dropdown Menu */}
            {isLevelDropdownOpen && (
              <div className="absolute top-full mt-2 left-0 bg-white border-2 border-purple-300 rounded-xl shadow-2xl z-50 min-w-max overflow-hidden">
                {['All Levels', 'Beginner', 'Intermediate', 'Professional'].map((level, index) => (
                  <button
                    key={level}
                    onClick={() => {
                      setSelectedLevel(level);
                      setIsLevelDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-medium transition-all duration-300 ${
                      selectedLevel === level
                        ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white'
                        : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                    } ${index !== 0 ? 'border-t border-gray-100' : ''}`}
                  >
                    <span className="flex items-center gap-2">
                      {level === 'All Levels' && '🎯'}
                      {level === 'Beginner' && '🌱'}
                      {level === 'Intermediate' && '⚡'}
                      {level === 'Professional' && '🏆'}
                      {level}
                    </span>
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
      </nav>

      {/* Main Content */}
      <div className="pt-32 px-4 pb-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - More Tasks */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-bold text-gray-900 mb-4">More Tasks</h2>
            <div className="space-y-3 max-h-[800px] overflow-y-auto pr-2">
              {tasksData.map((task) => (
                <div
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`rounded-xl p-3 border transition cursor-pointer ${
                    selectedTaskId === task.id
                      ? 'bg-purple-50 border-purple-400 shadow-md border-2'
                      : 'bg-white border-gray-200 hover:shadow-md hover:border-purple-400 hover:border-2'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 overflow-hidden bg-white border-2 border-gray-200 shadow-sm">
                      {task.logoImage ? (
                        <Image
                          src={task.logoImage}
                          alt={task.company}
                          width={40}
                          height={40}
                          className="w-full h-full object-contain p-1"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white">
                          {task.logo}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-xs text-gray-800 line-clamp-2">{task.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">{task.company}</p>
                      <button className="mt-2 w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white text-xs font-semibold py-1.5 rounded-full hover:shadow-md transition">
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center - Featured Task */}
          <div className="lg:col-span-2 space-y-4">
            {/* Main Featured Task Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
              {/* Status Badges */}
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block bg-gradient-to-r from-purple-600 to-purple-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                  FEATURED
                </span>
                <span className="inline-block bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">
                  Internship
                </span>
                <button className="ml-auto p-1.5 hover:bg-gray-100 rounded-lg transition">
                  <Info className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {/* Task Title */}
              <h1 className="text-2xl font-bold text-gray-900 mb-4">{selectedTask.title}</h1>
              
              {/* Company Info */}
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-white border-2 border-gray-200 shadow-md flex items-center justify-center">
                  {selectedTask.logoImage ? (
                    <Image
                      src={selectedTask.logoImage}
                      alt={selectedTask.company}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-2xl text-white">
                      {selectedTask.logo}
                    </div>
                  )}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{selectedTask.company}</p>
                  <p className="text-sm text-gray-600">Cairo, Egypt</p>
                </div>
              </div>

              {/* Task Overview Grid */}
              <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="text-center">
                  <p className="text-xs text-gray-600">Duration</p>
                  <p className="font-bold text-gray-900 mt-1">1 Week</p>
                </div>
                <div className="text-center border-l border-r border-gray-200">
                  <p className="text-xs text-gray-600">Applicants</p>
                  <p className="font-bold text-gray-900 mt-1">105</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600">Deadline</p>
                  <p className="font-bold text-gray-900 mt-1">27/1/2026</p>
                </div>
              </div>

              {/* Apply Button */}
              <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white font-bold py-3 rounded-xl hover:shadow-lg transition mb-4">
                Apply For Task
              </button>

              {/* Task Description */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3">Task Description</h3>
                <ul className="text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Prepare automotive sensor datasets for machine learning models</li>
                  <li>Clean, preprocess, and structure raw sensor data</li>
                  <li>Handle missing values, outliers, and noisy data</li>
                  <li>Follow Valeo's internal data standards and guidelines</li>
                  <li>Document preprocessing steps and data quality improvements</li>
                </ul>
              </div>

              {/* Skills Required */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3">Skills Required</h3>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'Data Analysis', 'Machine Learning', 'Problem-Solving', 'Data Visualization'].map((skill) => (
                    <span key={skill} className="px-3 py-1 border border-purple-300 text-purple-700 text-xs font-semibold rounded-full hover:bg-purple-50 transition">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="font-bold text-gray-900 mb-3">📦 Deliverables</h3>
                <ul className="text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Cleaned and well-structured dataset</li>
                  <li>Python preprocessing scripts</li>
                  <li>Data quality report with analysis</li>
                  <li>Documentation of preprocessing steps</li>
                </ul>
              </div>

              {/* Mentorship */}
              <div className="mb-6 pb-6 border-b border-gray-200 bg-purple-50 p-4 rounded-lg">
                <h3 className="font-bold text-gray-900 mb-2">👤 Mentorship</h3>
                <p className="text-sm text-gray-700">Assigned Mentor: Junior AI Engineer – Valeo Egypt</p>
                <p className="text-sm text-gray-700">Weekly feedback and revision support</p>
              </div>

              {/* Payment */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-bold text-gray-900 mb-2">💳 Payment</h3>
                <p className="text-sm text-gray-700">Compensation: $400-$600 based on quality</p>
                <p className="text-sm text-gray-700">Payment processed upon task approval</p>
              </div>
            </div>
          </div>

          {/* Right Sidebar - About Company */}
          <div className="lg:col-span-1">
            <div className="relative h-fit sticky top-48" style={{ perspective: '1000px' }}>
              <div
                className="transition-transform duration-500 ease-in-out"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isAboutFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Front of card */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-bold text-gray-900">About Valeo</h3>
                    <button
                      onClick={() => setIsAboutFlipped(true)}
                      className="p-2 hover:bg-purple-100 rounded-lg transition-all duration-200 hover:scale-110"
                      title="View Location"
                    >
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Valeo is a global automotive supplier providing innovative technologies for a sustainable future in automotive mobility.
                  </p>
                  <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="font-semibold">Company Size:</span>
                      <span>50,000+ employees</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="font-semibold">Industry:</span>
                      <span>Automotive</span>
                    </div>
                  </div>
                  <button className="w-full border-2 border-purple-600 text-purple-600 font-bold py-2 rounded-lg hover:bg-purple-50 transition">
                    View Company Profile →
                  </button>
                </div>

                {/* Back of card - Map */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm absolute top-0 left-0 right-0"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-bold text-gray-900">Location</h3>
                    <button
                      onClick={() => setIsAboutFlipped(false)}
                      className="p-2 hover:bg-purple-100 rounded-lg transition-all duration-200 hover:scale-110"
                      title="Back to Info"
                    >
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="w-full h-64 rounded-xl overflow-hidden mb-4">
                    <iframe
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.1234567890123!2d30.0444!3d31.2357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sValeo%20Egypt!2sEgypt!5e0!3m2!1sen!2s!4v1234567890"
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-xl"
                    ></iframe>
                  </div>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p className="font-semibold">Valeo Egypt</p>
                    <p>Cairo, Egypt</p>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-semibold hover:underline">
                      Open in Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
