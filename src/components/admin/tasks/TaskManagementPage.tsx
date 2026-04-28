"use client";

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Plus, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { Task, TaskStatus } from './types';
import { FiltersBar } from './FiltersBar';
import { Tabs } from './Tabs';
import { TasksTable } from './TasksTable';
import { TaskDetailsModal } from './TaskDetailsModal';
import { EditTaskModal } from './EditTaskModal';
import { ConfirmModal } from './ConfirmModal';

const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Build Login UI',
    company: 'Microsoft',
    companyInitials: 'M',
    companyColor: '#0078D4',
    skills: ['React', 'CSS', 'TypeScript'],
    status: 'Pending',
    difficulty: 'Low',
    deadline: 'May 15, 2025',
    applicants: 18,
    description: 'We need a modern, responsive login UI built with React and TailwindCSS. It should include social login buttons and a clean aesthetic.'
  },
  {
    id: '2',
    title: 'Fix API Endpoints',
    company: 'Amazon',
    companyInitials: 'A',
    companyColor: '#FF9900',
    skills: ['Node.js', 'Express', 'SQL'],
    status: 'Pending',
    difficulty: 'Medium',
    deadline: 'May 18, 2025',
    applicants: 11,
    description: 'Optimize existing Express.js API endpoints for better performance and fix occasional timeout issues.'
  },
  {
    id: '3',
    title: 'ML Recommendation Engine',
    company: 'Google',
    companyInitials: 'G',
    companyColor: '#DB4437',
    skills: ['Python', 'Machine Learning'],
    status: 'Pending',
    difficulty: 'High',
    deadline: 'May 20, 2025',
    applicants: 25,
    description: 'Develop a proof-of-concept recommendation engine using collaborative filtering.'
  },
  {
    id: '4',
    title: 'Admin Dashboard Redesign',
    company: 'TechNova',
    companyInitials: 'T',
    companyColor: '#8B5CF6',
    skills: ['UI/UX', 'Figma', 'React'],
    status: 'Pending',
    difficulty: 'Medium',
    deadline: 'May 22, 2025',
    applicants: 9,
    description: 'Redesign the internal admin dashboard to improve usability and add new data visualization widgets.'
  },
  {
    id: '5',
    title: 'Mobile App — Auth Flow',
    company: 'CloudSoft',
    companyInitials: 'C',
    companyColor: '#06B6D4',
    skills: ['Flutter', 'Dart'],
    status: 'Pending',
    difficulty: 'Low',
    deadline: 'May 25, 2025',
    applicants: 7,
    description: 'Implement the authentication flow (Login/Register/Forgot Password) in our existing Flutter app.'
  },
  {
    id: '6',
    title: 'Optimize Database Queries',
    company: 'Meta',
    companyInitials: 'M',
    companyColor: '#0668E1',
    skills: ['PostgreSQL', 'Performance'],
    status: 'Active',
    difficulty: 'High',
    deadline: 'Jun 01, 2025',
    applicants: 5,
    description: 'Analyze and optimize slow running queries in our main PostgreSQL database.'
  },
  {
    id: '7',
    title: 'Landing Page Copywriting',
    company: 'Stripe',
    companyInitials: 'S',
    companyColor: '#635BFF',
    skills: ['Copywriting', 'Marketing'],
    status: 'Completed',
    difficulty: 'Low',
    deadline: 'Apr 10, 2025',
    applicants: 12,
    description: 'Write engaging copy for our new product landing page aimed at developers.'
  },
  {
    id: '8',
    title: 'Security Audit',
    company: 'CyberGuard',
    companyInitials: 'C',
    companyColor: '#10B981',
    skills: ['Security', 'Pen Testing'],
    status: 'Rejected',
    difficulty: 'High',
    deadline: 'Apr 15, 2025',
    applicants: 3,
    description: 'Perform a comprehensive security audit of our web platform.'
  }
];

export function TaskManagementPage() {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [activeTab, setActiveTab] = useState<TaskStatus>('Pending');
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');

  // Modals state
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  
  // Confirm Modal state
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{type: 'approve' | 'reject' | 'delete', task: Task | null}>({ type: 'approve', task: null });

  // Filtered Tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesTab = task.status === activeTab;
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            task.company.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCompany = companyFilter ? task.company === companyFilter : true;
      const matchesSkill = skillFilter ? task.skills.includes(skillFilter) : true;
      const matchesDifficulty = difficultyFilter ? task.difficulty === difficultyFilter : true;

      return matchesTab && matchesSearch && matchesCompany && matchesSkill && matchesDifficulty;
    });
  }, [tasks, activeTab, searchQuery, companyFilter, skillFilter, difficultyFilter]);

  // Derived Filter Options
  const companies = useMemo(() => Array.from(new Set(tasks.map(t => t.company))), [tasks]);
  const skills = useMemo(() => Array.from(new Set(tasks.flatMap(t => t.skills))), [tasks]);
  
  const counts = useMemo(() => {
    return tasks.reduce((acc, task) => {
      acc[task.status] = (acc[task.status] || 0) + 1;
      return acc;
    }, {} as Record<TaskStatus, number>);
  }, [tasks]);

  // Actions
  const handleApprove = (task: Task) => {
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'Active' } : t));
  };

  const handleReject = (task: Task) => {
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'Rejected' } : t));
  };

  const handleDelete = (task: Task) => {
    setTasks(prev => prev.filter(t => t.id !== task.id));
  };

  const handleEditSave = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const executeConfirmAction = () => {
    if (!confirmAction.task) return;
    
    switch (confirmAction.type) {
      case 'approve':
        handleApprove(confirmAction.task);
        break;
      case 'reject':
        handleReject(confirmAction.task);
        break;
      case 'delete':
        handleDelete(confirmAction.task);
        break;
    }
  };

  return (
    <div className="admin-dash p-6 space-y-6 max-w-[1400px] mx-auto min-h-screen">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap mb-8">
        <div>
          <h1 className="text-2xl font-display font-black text-foreground flex items-center gap-2 tracking-tight">
            Task Management <span className="text-green-500">✅</span>
          </h1>
          <p className="text-[10px] font-black text-muted-foreground mt-1 uppercase tracking-[0.4em]">Review, approve and manage tasks posted by companies</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Button variant="outline" size="sm" className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-11 border-border bg-transparent hover:bg-surface-raised">
            <Upload size={14} className="mr-1" /> Export
          </Button>
          <Button size="sm" className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-11 bg-primary shadow-shadow-primary hover:scale-[1.02] active:scale-[0.98]">
            <Plus size={14} className="mr-1" /> Add Task
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-6 rounded-3xl border border-border bg-card shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-2xl">⏳</div>
          <div>
            <p className="text-2xl font-display font-black">{counts['Pending'] || 0}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-0.5">Pending Review</p>
            <span className="inline-block px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-600 text-[9px] font-bold mt-1">Needs action</span>
          </div>
        </div>
        <div className="p-6 rounded-3xl border border-border bg-card shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-2xl">🟢</div>
          <div>
            <p className="text-2xl font-display font-black">{counts['Active'] || 0}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-0.5">Active Tasks</p>
            <span className="inline-block px-2 py-0.5 rounded bg-green-500/20 text-green-600 text-[9px] font-bold mt-1">↑ 2 this week</span>
          </div>
        </div>
        <div className="p-6 rounded-3xl border border-border bg-card shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-2xl">☑️</div>
          <div>
            <p className="text-2xl font-display font-black">{counts['Completed'] || 0}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-0.5">Completed</p>
            <span className="inline-block px-2 py-0.5 rounded bg-green-500/20 text-green-600 text-[9px] font-bold mt-1">↑ 8% this month</span>
          </div>
        </div>
        <div className="p-6 rounded-3xl border border-border bg-card shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-2xl">❌</div>
          <div>
            <p className="text-2xl font-display font-black">{counts['Rejected'] || 0}</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-0.5">Rejected</p>
            <span className="inline-block px-2 py-0.5 rounded bg-red-500/20 text-red-500 text-[9px] font-bold mt-1">2 this week</span>
          </div>
        </div>
      </div>

      <FiltersBar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        companyFilter={companyFilter}
        setCompanyFilter={setCompanyFilter}
        skillFilter={skillFilter}
        setSkillFilter={setSkillFilter}
        difficultyFilter={difficultyFilter}
        setDifficultyFilter={setDifficultyFilter}
        companies={companies}
        skills={skills}
      />

      <Tabs 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        counts={counts as Record<TaskStatus, number>} 
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        key={activeTab}
        transition={{ duration: 0.3 }}
      >
        <TasksTable 
          tasks={filteredTasks}
          onView={(task) => { setSelectedTask(task); setDetailsModalOpen(true); }}
          onEdit={(task) => { setSelectedTask(task); setEditModalOpen(true); }}
          onApprove={(task) => { handleApprove(task); }} // Direct approve, or use confirm modal if desired
          onReject={(task) => { setConfirmAction({ type: 'reject', task }); setConfirmModalOpen(true); }}
          onDelete={(task) => { setConfirmAction({ type: 'delete', task }); setConfirmModalOpen(true); }}
        />
      </motion.div>

      {/* Modals */}
      <TaskDetailsModal 
        task={selectedTask}
        isOpen={detailsModalOpen}
        onClose={() => { setDetailsModalOpen(false); setTimeout(() => setSelectedTask(null), 300); }}
        onApprove={(task) => handleApprove(task)}
        onReject={(task) => {
          setDetailsModalOpen(false);
          setTimeout(() => {
            setConfirmAction({ type: 'reject', task });
            setConfirmModalOpen(true);
          }, 300);
        }}
      />

      <EditTaskModal
        task={selectedTask}
        isOpen={editModalOpen}
        onClose={() => { setEditModalOpen(false); setTimeout(() => setSelectedTask(null), 300); }}
        onSave={handleEditSave}
      />

      <ConfirmModal
        isOpen={confirmModalOpen}
        onClose={() => { setConfirmModalOpen(false); setTimeout(() => setConfirmAction({ type: 'approve', task: null }), 300); }}
        onConfirm={executeConfirmAction}
        title={confirmAction.type === 'reject' ? 'Reject Task' : 'Delete Task'}
        message={
          confirmAction.type === 'reject' 
            ? `Are you sure you want to reject the task "${confirmAction.task?.title}"?`
            : `Are you sure you want to permanently delete the task "${confirmAction.task?.title}"? This action cannot be undone.`
        }
        confirmText={confirmAction.type === 'reject' ? 'Yes, Reject' : 'Yes, Delete'}
        confirmVariant="destructive"
      />

    </div>
  );
}
