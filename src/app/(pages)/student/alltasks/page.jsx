'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Search, MapPin, Users, AlertCircle, Zap, Home, LayoutGrid, Menu, Calendar, Settings, Bell } from 'lucide-react';

export default function AllTasksPage() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Website Design',
      category: 'Design',
      level: 'Easy',
      deadline: '2024-Mar-15',
      description: 'Create a modern, responsive website design for an e-commerce platform...',
      skills: ['UI Design', 'Figma', 'Responsive Design'],
      applicants: '15 Applicants',
      color: 'bg-red-500',
    },
    {
      id: 2,
      title: 'Mobile App Development',
      category: 'Unpaid',
      level: 'Hard',
      deadline: '2024-Apr-20',
      description: 'Develop a cross-platform mobile application with React Native...',
      skills: ['React Native', 'JavaScript', 'Mobile Dev'],
      applicants: '23 Applicants',
      color: 'bg-green-500',
    },
    {
      id: 3,
      title: 'Backend API Development',
      category: 'Paid',
      level: 'Medium',
      deadline: '2024-Mar-28',
      description: 'Build REST APIs for a fintech application using Node.js and MongoDB...',
      skills: ['Node.js', 'MongoDB', 'REST API'],
      applicants: '18 Applicants',
      color: 'bg-yellow-500',
    },
    {
      id: 4,
      title: 'Graphic Design Project',
      category: 'Design',
      level: 'Easy',
      deadline: '2024-Apr-05',
      description: 'Design marketing materials and social media graphics for a startup...',
      skills: ['Adobe Creative Suite', 'Branding', 'Social Media'],
      applicants: '12 Applicants',
      color: 'bg-orange-500',
    },
    {
      id: 5,
      title: 'Database Optimization',
      category: 'Paid',
      level: 'Hard',
      deadline: '2024-Apr-10',
      description: 'Optimize database queries and improve application performance...',
      skills: ['SQL', 'Database Optimization', 'Performance Tuning'],
      applicants: '8 Applicants',
      color: 'bg-blue-500',
    },
    {
      id: 6,
      title: 'UI/UX Research',
      category: 'Unpaid',
      level: 'Medium',
      deadline: '2024-Mar-25',
      description: 'Conduct user research and create wireframes for a new product...',
      skills: ['User Research', 'Wireframing', 'UX Analysis'],
      applicants: '10 Applicants',
      color: 'bg-purple-500',
    },
    {
      id: 7,
      title: 'Content Management System',
      category: 'Paid',
      level: 'Medium',
      deadline: '2024-Apr-15',
      description: 'Build a headless CMS for content management and delivery...',
      skills: ['CMS Development', 'Node.js', 'Database Design'],
      applicants: '14 Applicants',
      color: 'bg-pink-500',
    },
    {
      id: 8,
      title: 'Cloud Migration Project',
      category: 'Paid',
      level: 'Hard',
      deadline: '2024-Apr-30',
      description: 'Migrate legacy applications to cloud infrastructure (AWS)...',
      skills: ['AWS', 'DevOps', 'Cloud Architecture'],
      applicants: '9 Applicants',
      color: 'bg-cyan-500',
    },
  ]);

  const [filters, setFilters] = useState({
    categories: [],
    levels: [],
    sortBy: 'Most Recent',
  });

  const [isLevelDropdownOpen, setIsLevelDropdownOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState('All Levels');

  const categories = [
    { name: 'All Categories', count: 0 },
    { name: 'Website', count: 28 },
    { name: 'Back-End', count: 18 },
    { name: 'Graphic', count: 12 },
  ];

  const taskLevels = ['Easy', 'Medium', 'Hard'];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Easy':
        return 'bg-green-100 text-green-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryBadgeColor = (category) => {
    switch (category) {
      case 'Design':
        return 'bg-blue-100 text-blue-700';
      case 'Paid':
        return 'bg-green-100 text-green-700';
      case 'Unpaid':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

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
                src="/assets/graduatePerson.jpg"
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
      <div className="max-w-7xl mx-auto px-4 py-12 pt-48 mt-4">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className="w-64 shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
              <h3 className="font-bold text-lg mb-6">Filters</h3>

              {/* Categories */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-800 mb-4">Categories</h4>
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <label key={cat.name} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-purple-600 rounded"
                      />
                      <span className="ml-3 text-gray-700 text-sm">
                        {cat.name} <span className="text-gray-500">{cat.count}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Task Level */}
              <div className="mb-8">
                <h4 className="font-semibold text-gray-800 mb-4">Task Level</h4>
                <div className="space-y-3">
                  {taskLevels.map((level) => (
                    <label key={level} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-purple-600 rounded"
                      />
                      <span className="ml-3 text-gray-700 text-sm">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sort By */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-4">Sort By</h4>
                <div className="relative">
                  <select className="w-full px-4 py-2 border border-gray-300 rounded bg-white text-gray-700 text-sm appearance-none cursor-pointer focus:outline-none focus:border-purple-600">
                    <option>Most Recent</option>
                    <option>Oldest First</option>
                    <option>Highest Pay</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-3 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Task Cards */}
          <div className="flex-1">
            <div className="border-2 border-blue-500 rounded-lg p-6 bg-white">
              <div className="space-y-6">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0 flex gap-6"
                  >
                    {/* Task Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold text-gray-800">{task.title}</h3>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryBadgeColor(
                                task.category
                              )}`}
                            >
                              {task.category}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm mb-4">{task.description}</p>

                          {/* Metadata */}
                          <div className="flex gap-6 mb-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <AlertCircle size={16} className="text-orange-500" />
                              <span>Deadline: {task.deadline}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Zap size={16} className="text-yellow-500" />
                              <span
                                className={`px-2 py-0.5 rounded text-xs font-semibold ${getLevelColor(
                                  task.level
                                )}`}
                              >
                                {task.level}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users size={16} className="text-blue-500" />
                              <span>{task.applicants}</span>
                            </div>
                          </div>

                          {/* Skills */}
                          <div className="flex gap-2 flex-wrap">
                            {task.skills.map((skill, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Colored Circle Icon */}
                        <div className={`w-12 h-12 rounded-full ${task.color} shrink-0`} />
                      </div>

                      {/* Action Button */}
                      <div className="mt-4">
                        <button className="w-full md:w-auto px-6 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition">
                          View Details & Apply
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-8">
              <button className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100 transition">
                &lt;
              </button>
              <button className="px-4 py-2 bg-purple-600 text-white rounded font-semibold">1</button>
              <button className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100 transition">
                2
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100 transition">
                3
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100 transition">
                ...
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100 transition">
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-600 to-purple-500 text-white mt-16 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-8">
          {/* Header Section */}
          <div className="text-center mb-8 pb-8 border-b border-white/30">
            <h2 className="text-5xl font-black mb-4">UNFOLD</h2>
            <p className="text-lg">
              <span className="font-semibold">Bridging</span> <span className="font-light">Education and</span> <span className="font-semibold">Industry</span> <span className="font-light">through real-world experience</span>
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* For Students */}
            <div>
              <h3 className="font-bold text-lg mb-6">For Students</h3>
              <ul className="space-y-3 text-sm text-purple-100">
                <li><a href="#" className="hover:text-white transition">Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition">Career Roadmap</a></li>
                <li><a href="#" className="hover:text-white transition">Browse Tasks</a></li>
                <li><a href="#" className="hover:text-white transition">Create CV</a></li>
              </ul>
            </div>

            {/* For Companies */}
            <div>
              <h3 className="font-bold text-lg mb-6">For Companies</h3>
              <ul className="space-y-3 text-sm text-purple-100">
                <li><a href="#" className="hover:text-white transition">Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition">Post a Task</a></li>
                <li><a href="#" className="hover:text-white transition">Find Talent</a></li>
                <li><a href="#" className="hover:text-white transition">Conducts Interviews</a></li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-bold text-lg mb-6">Links</h3>
              <ul className="space-y-3 text-sm text-purple-100">
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Career Reviews</a></li>
                <li><a href="#" className="hover:text-white transition">Partners</a></li>
                <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 items-start">
            {/* Social Icons */}
            <div className="flex justify-center lg:justify-start gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition">
                <span>📷</span>
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition">
                <span>▶️</span>
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition">
                <span>f</span>
              </a>
            </div>

            {/* Empty space for spacing */}
            <div></div>

            {/* Newsletter */}
            <div className="text-right">
              <h3 className="font-bold text-lg mb-3">Never Miss an Opportunity!</h3>
              <p className="text-sm text-purple-100 mb-4">Be the first to know when new tasks and internships are available on Unfold.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-800 placeholder-gray-500 text-sm focus:outline-none"
                />
                <button className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-900 transition">
                  Submit
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/30 pt-8 text-center text-sm text-purple-100">
            <p>© 2026 UNFOLD. All Right Reserved <span className="mx-2">|</span> <a href="#" className="hover:text-white">Privacy Policy</a> <span className="mx-2">|</span> <a href="#" className="hover:text-white">Terms and Conditions</a> <span className="mx-2">|</span> <a href="#" className="hover:text-white">Site Index</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
