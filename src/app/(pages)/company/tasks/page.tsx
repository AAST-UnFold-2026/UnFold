"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Briefcase, Plus, Loader2, Trash2, PencilLine,
  ArrowUpRight, Activity, History, Target, ArrowLeft,
  ChevronRight, Search, LayoutDashboard, Users,
  MessageSquare, Calendar, FileText, Sparkles, DollarSign,
  TrendingUp, Zap, Clock, ShieldCheck, Filter, ChevronDown,
  BarChart3, Globe
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { apiGetTasks, apiDeleteTask } from "@/services/task.services";
import { toast } from "sonner";
import { playClick, playTick } from "@/utils/audio";
import EditTaskModal from "../_components/edit-task-modal";

export default function CompanyTasksPage() {
  const { data: session } = useSession();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [careerFilter, setCareerFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchTasks = async () => {
    try {
      const cid = session?.user?.companyId || session?.user?.id;
      if (!cid) return;
      setLoading(true);
      const data = await apiGetTasks({
        companyId: cid,
        search: debouncedSearch,
        careerField: careerFilter,
        sort: sortBy
      });
      setTasks(data.tasks || []);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.id) {
      fetchTasks();
    }
  }, [session, debouncedSearch, careerFilter, sortBy]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(t =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.careerField.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tasks, searchQuery]);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      totalApplicants: tasks.reduce((acc, t) => acc + (t.applicationsCount || 0), 0),
      avgPoints: tasks.length ? (tasks.reduce((acc, t) => acc + (t.storyPoints || 0), 0) / tasks.length).toFixed(1) : 0,
      activeFields: new Set(tasks.map(t => t.careerField)).size
    };
  }, [tasks]);

  return (
    <ProtectedRoute requiredRoles={["company", "company_member"]}>
      <div className="min-h-screen bg-background selection:bg-primary/30 text-foreground overflow-x-hidden">

        {/* Background atmosphere */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
           <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
           <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
           <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        </div>

        <div className="relative pt-32 pb-20 px-8 max-w-[1600px] mx-auto flex flex-col gap-12">

          {/* Stats overview */}
          <header className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             <StatCard
               label="Tasks posted"
               value={stats.total}
               icon={<Briefcase size={20} />}
               trend="+2 this week"
               color="indigo"
             />
             <StatCard
               label="Total applicants"
               value={stats.totalApplicants}
               icon={<Users size={20} />}
               trend="Active"
               color="emerald"
             />
             <StatCard
               label="Avg points"
               value={stats.avgPoints}
               icon={<Target size={20} />}
               trend="Complexity"
               color="amber"
             />
             <StatCard
               label="Career areas"
               value={stats.activeFields}
               icon={<Activity size={20} />}
               trend="Diverse"
               color="blue"
             />
          </header>

          {/* Filters & search */}
          <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-foreground/[0.02] border border-border/30 backdrop-blur-3xl rounded-[2.5rem] p-8 shadow-2xl">
             <div className="flex flex-col md:flex-row items-center gap-6 flex-1">
                <div className="relative flex-1 max-w-md w-full">
                   <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                   <input
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     placeholder="Search by title or field..."
                     className="w-full h-14 pl-14 pr-6 rounded-2xl bg-foreground/5 border border-border focus:border-primary/50 outline-none transition-all text-sm font-bold text-foreground placeholder:text-muted-foreground/50"
                   />
                </div>
                <div className="flex items-center gap-4">
                   <div className="relative group">
                      <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-primary group-hover:scale-110 transition-transform" size={16} />
                      <select
                        value={careerFilter}
                        onChange={(e) => setCareerFilter(e.target.value)}
                        className="h-14 pl-12 pr-10 rounded-2xl bg-foreground/5 border border-border text-muted-foreground hover:text-foreground text-[10px] font-black uppercase tracking-[0.4em] outline-none appearance-none cursor-pointer hover:bg-foreground/10 transition-all"
                      >
                         <option value="All" className="bg-background">All fields</option>
                         {[
                           "Frontend Development", "Backend Development", "Full Stack Development",
                           "AI & Machine Learning", "Data Analysis", "Cloud Engineering",
                           "Mobile Development", "UI/UX Design"
                         ].map(f => <option key={f} value={f} className="bg-background">{f}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/70 pointer-events-none" />
                   </div>

                   <div className="relative group">
                      <BarChart3 className="absolute left-4 top-1/2 -translate-y-1/2 text-warning group-hover:scale-110 transition-transform" size={16} />
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="h-14 pl-12 pr-10 rounded-2xl bg-foreground/5 border border-border text-muted-foreground hover:text-foreground text-[10px] font-black uppercase tracking-[0.4em] outline-none appearance-none cursor-pointer hover:bg-foreground/10 transition-all"
                      >
                         <option value="newest" className="bg-background">Newest first</option>
                         <option value="oldest" className="bg-background">Oldest first</option>
                         <option value="impact" className="bg-background">Sort by impact</option>
                         <option value="difficulty_high" className="bg-background">Highest complexity</option>
                         <option value="difficulty_low" className="bg-background">Lowest complexity</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/70 pointer-events-none" />
                   </div>
                </div>
             </div>

             <div className="flex items-center gap-4">
                <div className="h-10 w-px bg-foreground/10 hidden lg:block mx-2" />
                <Link href="/company/post-task">
                   <Button className="h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-[12px] uppercase tracking-[0.4em] px-10 rounded-2xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] flex items-center gap-3">
                      <Plus size={20} strokeWidth={3} /> Post task
                   </Button>
                </Link>
             </div>
          </section>

          {/* Task list */}
          <div className="space-y-6">
             <div className="flex items-center justify-between px-6">
                <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground">Your tasks — {filteredTasks.length} total</h2>
                <div className="flex items-center gap-4">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                      <span className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground">Live</span>
                   </div>
                </div>
             </div>

             <div className="grid grid-cols-1 gap-6">
                {loading ? (
                  <div className="py-40 text-center flex flex-col items-center">
                    <div className="relative">
                       <Loader2 className="animate-spin text-primary/20" size={80} />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <Zap size={24} className="text-primary animate-pulse" />
                       </div>
                    </div>
                    <p className="mt-8 text-[11px] font-black uppercase tracking-[0.6em] text-muted-foreground/50">Fetching your tasks...</p>
                  </div>
                ) : filteredTasks.length === 0 ? (
                  <div className="py-40 text-center border-2 border-dashed border-border/30 rounded-[4rem] bg-foreground/[0.01]">
                     <div className="w-32 h-32 rounded-full bg-foreground/5 flex items-center justify-center mx-auto mb-10 border border-border shadow-inner">
                        <Radio size={48} className="text-muted-foreground/50" />
                     </div>
                     <h3 className="text-3xl font-black text-foreground uppercase tracking-tight">No tasks yet</h3>
                     <p className="text-muted-foreground mt-4 mb-12 max-w-md mx-auto font-medium leading-relaxed">Post your first task to start receiving applications from students.</p>
                     <Link href="/company/post-task">
                        <Button className="h-16 px-12 rounded-[2rem] bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-[0.4em] shadow-xl shadow-primary/20">Post your first task</Button>
                     </Link>
                  </div>
                ) : filteredTasks.map((task, i) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    index={i}
                    onEdit={() => {
                      setEditingTask(task);
                      setIsEditModalOpen(true);
                      playClick();
                    }}
                    onDelete={async () => {
                      if(confirm('Delete this task? This cannot be undone.')) {
                        try {
                          await apiDeleteTask(task._id);
                          toast.success("Task deleted");
                          fetchTasks();
                        } catch (err: any) {
                          toast.error(err.message);
                        }
                      }
                    }}
                  />
                ))}
             </div>
          </div>
        </div>
      </div>

      <EditTaskModal
        task={editingTask}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={() => fetchTasks()}
      />
    </ProtectedRoute>
  );
}

// ── Subcomponents ─────────────────────────────────────────────────────────────

function StatCard({ label, value, icon, trend, color }: any) {
  const colors: any = {
    indigo: "from-indigo-600/20 text-indigo-400 border-indigo-500/20",
    emerald: "from-success/20 text-success border-success/20",
    amber: "from-warning/20 text-warning border-warning/20",
    blue: "from-blue-600/20 text-blue-400 border-blue-500/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "relative overflow-hidden bg-foreground/[0.02] border backdrop-blur-3xl rounded-[2.5rem] p-8 shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-border/60",
        colors[color].split(' ')[2]
      )}
    >
       <div className={cn("absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-50 blur-3xl rounded-full -mr-16 -mt-16", colors[color].split(' ')[0])} />
       <div className="relative flex justify-between items-start mb-6">
          <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center border", colors[color].split(' ')[2], colors[color].split(' ')[1])}>
             {icon}
          </div>
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-2">
                <span className={cn("text-[10px] font-black uppercase tracking-[0.4em]", colors[color].split(' ')[1])}>{trend}</span>
                <TrendingUp size={12} className={colors[color].split(' ')[1]} />
             </div>
          </div>
       </div>
       <div className="relative">
          <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-2">{label}</h4>
          <p className="text-4xl font-black text-foreground tracking-tighter">{value}</p>
       </div>
    </motion.div>
  );
}

function TaskCard({ task, onEdit, onDelete, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative overflow-hidden bg-foreground/[0.02] border border-border/30 hover:border-primary/40 rounded-[3rem] p-8 transition-all duration-700 hover:shadow-[0_40px_120px_rgba(0,0,0,0.4)]"
    >
       <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

       <div className="relative flex flex-col xl:flex-row xl:items-center justify-between gap-12">
          {/* Task info */}
          <div className="flex items-center gap-10 flex-1 min-w-0">
             <div className="w-24 h-24 rounded-[2rem] bg-foreground/[0.03] border border-border flex flex-col items-center justify-center group-hover:scale-105 group-hover:border-primary/30 transition-all duration-700 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Briefcase size={32} className="text-primary relative z-10" />
             </div>

             <div className="min-w-0 space-y-4">
                <div className="space-y-1">
                   <div className="flex items-center gap-4 mb-2">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 border border-success/20">
                         <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                         <span className="text-[9px] font-black text-success uppercase tracking-[0.4em]">Live</span>
                      </div>
                      <span className="text-[10px] font-black text-muted-foreground/70 uppercase tracking-[0.4em] flex items-center gap-2">
                         <History size={14} /> Posted {new Date(task.createdAt).toLocaleDateString()}
                      </span>
                   </div>
                   <h3 className="text-4xl font-black text-foreground truncate tracking-tighter leading-tight group-hover:text-primary transition-colors duration-700">{task.title}</h3>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                   <TaskBadge icon={<Activity size={12} className="text-primary" />} label={task.careerField} />
                   <TaskBadge icon={<Target size={12} className="text-warning" />} label={`${task.storyPoints} pts`} />
                   {task.compensation && <TaskBadge icon={<DollarSign size={12} className="text-success" />} label={task.compensation} />}
                </div>
             </div>
          </div>

          {/* Application count & actions */}
          <div className="flex items-center justify-between xl:justify-end gap-16 shrink-0 border-t xl:border-t-0 xl:border-l border-border/30 pt-10 xl:pt-0 xl:pl-16">
             <div className="flex flex-col items-center xl:items-end">
                <div className="flex items-baseline gap-3">
                   <motion.span
                     initial={{ scale: 0.8 }}
                     animate={{ scale: 1 }}
                     className="text-7xl font-black text-foreground tracking-tighter leading-none"
                   >
                     {task.applicationsCount || 0}
                   </motion.span>
                   <div className="flex flex-col">
                      <Sparkles size={24} className="text-primary mb-1" />
                      <div className="h-1 w-8 bg-primary/20 rounded-full overflow-hidden">
                         <motion.div
                           initial={{ width: 0 }}
                           animate={{ width: "70%" }}
                           className="h-full bg-primary"
                         />
                      </div>
                   </div>
                </div>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.5em] mt-4 ml-2">Applications</p>
             </div>

             <div className="flex items-center gap-4">
                <Link href={`/student/tasks-details?id=${task._id}`} target="_blank">
                   <Button variant="ghost" className="h-16 px-8 rounded-3xl bg-foreground/[0.03] hover:bg-foreground/10 text-muted-foreground hover:text-foreground border border-border/30 transition-all group/btn flex items-center gap-4">
                      <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] hidden sm:block">View</span>
                   </Button>
                </Link>
                <Button
                  onClick={onEdit}
                  className="h-16 px-10 rounded-3xl bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-[0.1em] shadow-lg shadow-primary/20 transition-all hover:scale-[1.05] active:scale-[0.95] flex items-center gap-3"
                >
                   <PencilLine size={20} />
                   <span className="hidden sm:block">Edit</span>
                </Button>
                <Button
                  variant="ghost"
                  onClick={onDelete}
                  className="h-16 w-16 rounded-3xl hover:bg-error/10 text-muted-foreground/50 hover:text-error transition-all border border-transparent hover:border-error/20"
                >
                   <Trash2 size={24} />
                </Button>
             </div>
          </div>
       </div>

       {/* Tags */}
       <div className="mt-8 pt-8 border-t border-border/30 flex flex-wrap gap-2">
          {(task.tags || []).slice(0, 8).map((tag: string) => (
            <span key={tag} className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground/70 px-3 py-1 rounded-md bg-foreground/[0.01] border border-border/20">
               {tag}
            </span>
          ))}
          {(task.tags || []).length > 8 && (
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-primary/60 px-3 py-1">
               +{(task.tags || []).length - 8} more
            </span>
          )}
       </div>
    </motion.div>
  );
}

function TaskBadge({ icon, label }: any) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-foreground/[0.02] border border-border/30 text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em] transition-all hover:bg-foreground/[0.05] hover:border-border/60 cursor-default">
       {icon}
       {label}
    </div>
  );
}

function Radio(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"/>
    </svg>
  );
}
