"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle2, Hourglass, Circle, CheckSquare, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { Task, TaskStatus } from './types';
import { FiltersBar } from './FiltersBar';
import { Tabs } from './Tabs';
import { TasksTable } from './TasksTable';
import { TaskDetailsModal } from './TaskDetailsModal';
import { EditTaskModal } from './EditTaskModal';
import { ConfirmModal } from './ConfirmModal';
import { apiGetAdminTasks, apiUpdateTaskStatusAdmin, apiDeleteTask, apiUpdateTask } from '@/services/task.services';
import { toast } from 'sonner';
import { exportToPdf } from '@/lib/exportPdf';

const statusMap: Record<string, TaskStatus> = {
  pending: 'Pending',
  open: 'Active',
  completed: 'Completed',
  rejected: 'Rejected',
};

const revStatusMap: Record<TaskStatus, string> = {
  Pending: 'pending',
  Active: 'open',
  Completed: 'completed',
  Rejected: 'rejected',
};



export function TaskManagementPage() {
  const [tasks, setTasks] = React.useState<Task[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<TaskStatus>('Pending');
  
  // Filters
  const [searchQuery, setSearchQuery] = React.useState('');
  const [companyFilter, setCompanyFilter] = React.useState('');
  const [skillFilter, setSkillFilter] = React.useState('');
  const [difficultyFilter, setDifficultyFilter] = React.useState('');

  React.useEffect(() => {
    if (typeof window !== "undefined" && tasks.length > 0) {
      const params = new URLSearchParams(window.location.search);
      const query = params.get("search");
      if (query) {
        setSearchQuery(query);
        const matchedTask = tasks.find(t => t.title.toLowerCase().includes(query.toLowerCase()));
        if (matchedTask) {
          setActiveTab(matchedTask.status);
        }
      }
    }
  }, [tasks]);

  // Modals state
  const [selectedTask, setSelectedTask] = React.useState<Task | null>(null);
  const [detailsModalOpen, setDetailsModalOpen] = React.useState(false);
  const [editModalOpen, setEditModalOpen] = React.useState(false);
  
  // Confirm Modal state
  const [confirmModalOpen, setConfirmModalOpen] = React.useState(false);
  const [confirmAction, setConfirmAction] = React.useState<{type: 'approve' | 'reject' | 'delete', task: Task | null}>({ type: 'approve', task: null });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await apiGetAdminTasks();
      
      const mappedTasks: Task[] = data.map((t: any) => ({
        id: t._id,
        title: t.title,
        company: t.companyId?.firstName || 'Unknown',
        companyInitials: (t.companyId?.firstName?.[0] || 'U').toUpperCase(),
        companyColor: '#8B5CF6', // Default or pick from theme
        skills: t.tags || [],
        status: statusMap[t.status] || 'Pending',
        difficulty: t.storyPoints >= 5 ? 'High' : t.storyPoints >= 3 ? 'Medium' : 'Low',
        deadline: new Date(t.deadline).toLocaleDateString(),
        applicants: t.applicationsCount || 0,
        description: t.description,
      }));
      
      setTasks(mappedTasks);
    } catch (err: any) {
      toast.error(err.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchTasks();
  }, []);

  // Filtered Tasks
  const filteredTasks = React.useMemo(() => {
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
  const companies = React.useMemo(() => Array.from(new Set(tasks.map(t => t.company))), [tasks]);
  const skills = React.useMemo(() => Array.from(new Set(tasks.flatMap(t => t.skills))), [tasks]);
  
  const counts = React.useMemo(() => {
    return tasks.reduce((acc, task) => {
      acc[task.status] = (acc[task.status] || 0) + 1;
      return acc;
    }, {} as Record<TaskStatus, number>);
  }, [tasks]);

  // Actions
  const handleApprove = async (task: Task) => {
    try {
      await apiUpdateTaskStatusAdmin(task.id, 'open');
      toast.success('Task approved successfully');
      fetchTasks();
    } catch (err: any) {
      toast.error(err.message || 'Failed to approve task');
    }
  };

  const handleReject = async (task: Task) => {
    try {
      await apiUpdateTaskStatusAdmin(task.id, 'rejected');
      toast.success('Task rejected successfully');
      fetchTasks();
    } catch (err: any) {
      toast.error(err.message || 'Failed to reject task');
    }
  };

  const handleDelete = async (task: Task) => {
    try {
      await apiDeleteTask(task.id);
      toast.success('Task deleted successfully');
      fetchTasks();
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete task');
    }
  };

  const handleEditSave = async (updatedTask: Task) => {
    try {
      await apiUpdateTask(updatedTask.id, {
        title: updatedTask.title,
        description: updatedTask.description,
        tags: updatedTask.skills,
        deadline: new Date(updatedTask.deadline).toISOString(),
      });
      toast.success('Task updated successfully');
      fetchTasks();
    } catch (err: any) {
      toast.error(err.message || 'Failed to update task');
    }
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
          <h1 className="text-2xl font-display font-black text-foreground tracking-tight">
            Task Management
          </h1>
          <p className="text-[10px] font-black text-muted-foreground mt-1 uppercase tracking-[0.4em]">Review, approve and manage tasks posted by companies</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => exportToPdf('task-management-table', 'tasks-export.pdf')}
            className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-11 border-border bg-transparent hover:bg-surface-raised flex items-center"
          >
            <Download size={14} className="mr-1" /> Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-600"><Hourglass size={22} /></div>
          <div>
            <p className="text-2xl font-display font-black">{counts['Pending'] || 0}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-0.5">Pending Review</p>
            <span className="inline-block px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-600 text-[9px] font-bold mt-1">Needs action</span>
          </div>
        </div>
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-600"><Circle size={22} className="fill-green-500" /></div>
          <div>
            <p className="text-2xl font-display font-black">{counts['Active'] || 0}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-0.5">Active Tasks</p>
            <span className="inline-block px-2 py-0.5 rounded bg-green-500/20 text-green-600 text-[9px] font-bold mt-1">↑ 2 this week</span>
          </div>
        </div>
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600"><CheckSquare size={22} /></div>
          <div>
            <p className="text-2xl font-display font-black">{counts['Completed'] || 0}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-0.5">Completed</p>
            <span className="inline-block px-2 py-0.5 rounded bg-green-500/20 text-green-600 text-[9px] font-bold mt-1">↑ 8% this month</span>
          </div>
        </div>
        <div className="p-5 rounded-2xl border border-border bg-card shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500"><XCircle size={22} /></div>
          <div>
            <p className="text-2xl font-display font-black">{counts['Rejected'] || 0}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-0.5">Rejected</p>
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

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          key={activeTab}
          transition={{ duration: 0.3 }}
        >
          <div id="task-management-table">
            <TasksTable 
              tasks={filteredTasks}
            onView={(task) => { setSelectedTask(task); setDetailsModalOpen(true); }}
            onEdit={(task) => { setSelectedTask(task); setEditModalOpen(true); }}
            onApprove={(task) => { handleApprove(task); }} // Direct approve, or use confirm modal if desired
            onReject={(task) => { setConfirmAction({ type: 'reject', task }); setConfirmModalOpen(true); }}
            onDelete={(task) => { setConfirmAction({ type: 'delete', task }); setConfirmModalOpen(true); }}
            />
          </div>
        </motion.div>
      )}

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
