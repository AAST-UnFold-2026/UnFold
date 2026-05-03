"use client";

import React, { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Building2, Users, Briefcase, Search, Activity, Loader2, X, Zap,
  GraduationCap, Award, History, Mail, Globe, ArrowLeft, ArrowRight,
  ShieldCheck, FileText, Linkedin, Github, ChevronRight, LayoutDashboard, Plus,
  Radio, UserCheck, User, ArrowUpRight, PlusCircle, LayoutGrid, FileQuestion, ChevronLeft, Target,
  MessageCircle
} from '@/lib/icons';
import { useRouter } from "next/navigation";
import { apiCreateConversation } from "@/services/messaging.services";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { apiGetCompanyApplications, apiUpdateApplicationStatus } from "@/services/task.services";
import { apiGetBigProjects, apiReviewApplication } from "@/services/bigproject.services";
import { resolveAvatarUrl } from "@/services/profile.services";
import { toast } from "sonner";
import { playClick, playTick } from "@/utils/audio";

export default function CompanyApplicantsPage() {
  const { data: session } = useSession();
  const [applicants, setApplicants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [projectTypeFilter, setProjectTypeFilter] = useState<'all' | 'task' | 'big_project'>('all');
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'cv'>('overview');
  const router = useRouter();
  const [aiChecking, setAiChecking] = useState(false);
  const [aiResult, setAiResult] = useState<{ aiPercentage: number; label: string; method: string; checkedAt: string } | null>(null);

  useEffect(() => {
    if (session?.user?.id) {
      fetchApplicants();
    }
  }, [session]);

  const fetchApplicants = async () => {
    setLoading(true);
    try {
      const [tasksData, bigProjectsData] = await Promise.all([
        apiGetCompanyApplications().catch(() => []),
        apiGetBigProjects().catch(() => [])
      ]);

      const normalizedTasks = tasksData.map((app: any) => ({
        ...app,
        type: 'task',
        displayTitle: app.taskId?.title || 'Unknown Task'
      }));

      const normalizedBigProjects = bigProjectsData.flatMap((bp: any) => 
        bp.applications.map((app: any) => ({
          ...app,
          type: 'big_project',
          projectId: bp._id,
          displayTitle: bp.title,
          studentId: app.studentId,
          createdAt: app.appliedAt || new Date().toISOString()
        }))
      );

      setApplicants([...normalizedTasks, ...normalizedBigProjects].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } catch (err: any) {
      toast.error(err.message || "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (status: 'Accepted' | 'Rejected') => {
    if (!selectedApp) return;
    setUpdatingStatus(true);
    try {
      if (selectedApp.type === 'big_project') {
        const bpStatus = status === 'Accepted' ? 'accepted' : 'rejected';
        await apiReviewApplication(selectedApp.projectId, selectedApp._id, { status: bpStatus });
      } else {
        await apiUpdateApplicationStatus(selectedApp._id, status);
      }
      toast.success(`Candidate ${status === 'Accepted' ? 'approved' : 'rejected'}`);
      setSelectedApp(null); // Close the drawer on decision
      await apiUpdateApplicationStatus(selectedApp._id, status);
      toast.success(`Application ${status === 'Accepted' ? 'accepted' : 'rejected'}`);
      fetchApplicants();
    } catch (err: any) {
      toast.error(err.message || "Failed to update status.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleMessageCandidate = async () => {
    if (!selectedApp) return;
    const studentId = selectedApp.studentId?._id || selectedApp.studentId;
    try {
      await apiCreateConversation({
        type: 'direct',
        participantIds: [studentId]
      });
      router.push('/company/messages');
    } catch (err: any) {
      toast.error("Failed to initiate secure link.");
  const handleStartTask = async () => {
    if (!selectedApp) return;
    playClick();
    toast.success(`Task started for ${selectedApp.firstName}! They've been notified.`);
    // TODO: Add API call to start task and notify student
  };

  const handleCheckAI = async () => {
    if (!selectedApp) return;
    setAiChecking(true);
    try {
      const result = await apiCheckAI(selectedApp._id);
      setAiResult(result);
      // Sync the cached result back into the applicant list so it persists if panel stays open
      setApplicants(prev => prev.map(a => a._id === selectedApp._id
        ? { ...a, aiCheckResult: { percentage: result.aiPercentage, checkedAt: result.checkedAt }, submissionStatus: 'reviewed' }
        : a
      ));
    } catch (err: any) {
      toast.error(err.message || 'AI check failed.');
    } finally {
      setAiChecking(false);
    }
  };

  const categories = [
    { name: "All", icon: Activity },
    { name: "Pending", icon: History },
    { name: "Accepted", icon: UserCheck },
    { name: "Rejected", icon: X }
  ];

  const filteredApps = applicants.filter(app => {
    const student = app.studentId && typeof app.studentId === 'object' ? app.studentId : app;
    const name = `${student.firstName || ''} ${student.lastName || ''}`.toLowerCase();
    const taskTitle = app.displayTitle?.toLowerCase() || "";
    const matchesSearch = name.includes(searchQuery.toLowerCase()) || taskTitle.includes(searchQuery.toLowerCase());
    
    // For big projects, status might be lowercase 'pending'/'accepted', for tasks it's capitalized 'Pending'
    const normalizedStatus = app.status ? app.status.toLowerCase() : '';
    const matchesStatusFilter = activeFilter === "All" || normalizedStatus === activeFilter.toLowerCase();
    
    const matchesType = projectTypeFilter === 'all' || app.type === projectTypeFilter;
    
    return matchesSearch && matchesStatusFilter && matchesType;
  });

  return (
    <ProtectedRoute requiredRoles={['company', 'company_member']}>
      <div className="h-screen bg-background text-muted-foreground selection:bg-primary/30 selection:text-foreground flex flex-col overflow-hidden font-sans">
        {/* Subtle background grid */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
             style={{ backgroundImage: `radial-gradient(circle at 2px 2px, #6366f1 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
        <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.05)_0%,transparent_50%)]" />

        {/* Page header */}
        <nav className="h-20 border-b border-border/40 bg-background/90 backdrop-blur-3xl flex items-center justify-between px-8 shrink-0 z-[100] relative">
           <div className="flex items-center gap-8">
              <Link href="/company/dashboard">
                 <motion.div whileHover={{ scale: 1.05 }} className="w-10 h-10 rounded-2xl bg-foreground/5 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-500">
                    <ArrowLeft size={18} />
                 </motion.div>
              </Link>
              <div className="h-8 w-px bg-border/40" />
              <h1 className="text-[11px] font-black text-foreground uppercase tracking-[0.4em]">Applications</h1>
           </div>

           <div className="flex items-center gap-6">
           </div>
        </nav>

        <div className="flex flex-1 overflow-hidden">
          {/* Filter sidebar */}
          <aside className="w-64 border-r border-border bg-background flex flex-col shrink-0">
             <div className="p-8 space-y-8">
                
                {/* Pipeline Type Segmented Control */}
                <div className="p-1 bg-slate-900 rounded-xl border border-slate-800 flex flex-col gap-1">
                  {[
                    { id: 'all', label: 'All Pipelines', icon: Globe },
                    { id: 'big_project', label: 'Enterprise Projects', icon: Target },
                    { id: 'task', label: 'Micro-Tasks', icon: Briefcase }
                  ].map(type => (
                    <button
                      key={type.id}
                      onClick={() => { setProjectTypeFilter(type.id as any); playTick(); }}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                        projectTypeFilter === type.id ? "bg-slate-800 text-indigo-400 shadow-sm border border-slate-700" : "text-slate-500 hover:text-slate-300"
                      )}
                    >
                      <type.icon size={14} /> {type.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                   <p className="px-2 text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Filter</p>
                   <nav className="space-y-1">
                      {categories.map(cat => (
                        <button
                          key={cat.name}
                          onClick={() => { setActiveFilter(cat.name); playTick(); }}
                          className={cn(
                            "w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-all group",
                            activeFilter === cat.name ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                          )}
                        >
                           <div className="flex items-center gap-3">
                              <cat.icon size={16} className={cn(activeFilter === cat.name ? "text-primary" : "text-muted-foreground")} />
                              <span className="font-medium">{cat.name}</span>
                           </div>
                           <span className={cn("text-xs font-mono", activeFilter === cat.name ? "text-primary/70" : "text-muted-foreground/70")}>
                              {applicants.filter(a => cat.name === "All" || a.status === cat.name).length}
                           </span>
                        </button>
                      ))}
                   </nav>
                </div>
             </div>

             <div className="mt-auto p-6 border-t border-border">
                <Link href="/company/post-task">
                   <Button className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold text-sm shadow-sm transition-all">
                      <Plus size={18} className="mr-2" />
                      Post task
                   </Button>
                </Link>
             </div>
          </aside>

          {/* Application list */}
          <section className={cn(
            "flex flex-col bg-background transition-all duration-500 ease-in-out",
            selectedApp ? "flex-[0.4] border-r border-border" : "flex-1"
          )}>
             <div className="h-16 px-8 border-b border-border bg-background flex items-center justify-between shrink-0">
                <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                  {activeFilter === "All" ? "All applications" : `${activeFilter} applications`}
                </h2>
                <div className="flex items-center gap-4">
                   <div className="relative group">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by name or task..."
                        className="bg-muted/20 border border-border rounded-md pl-9 pr-4 py-1.5 text-xs text-foreground outline-none focus:border-primary/50 transition-all w-64"
                      />
                   </div>
                </div>
             </div>

             <div className="flex-1 overflow-auto">
                <table className="w-full border-collapse text-left">
                   <thead className="sticky top-0 bg-background z-10">
                      <tr className="border-b border-border">
                         <th className="px-8 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em]">Student</th>
                         {!selectedApp && <th className="px-4 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em]">Task</th>}
                         {!selectedApp && <th className="px-4 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em]">Status</th>}
                         {!selectedApp && <th className="px-4 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em] text-right">Date</th>}
                         <th className="w-10"></th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-border/30">
                      {loading ? (
                         <tr><td colSpan={5} className="py-20 text-center"><Loader2 className="animate-spin text-muted-foreground/50 mx-auto" size={32} /></td></tr>
                      ) : filteredApps.length === 0 ? (
                         <tr><td colSpan={5} className="py-20 text-center text-muted-foreground/70 text-xs font-black uppercase tracking-[0.4em]">No applications found.</td></tr>
                      ) : filteredApps.map((app) => {
                         const isSelected = selectedApp?._id === app._id;
                         const student = app.studentId && typeof app.studentId === 'object' ? app.studentId : app;
                         return (
                           <tr
                             key={app._id}
                             onClick={() => { setSelectedApp(app); setAiResult(null); playClick(); }}
                             className={cn(
                               "group cursor-pointer transition-colors",
                               isSelected ? "bg-muted/30" : "hover:bg-muted/20"
                             )}
                           >
                              <td className="px-8 py-5">
                                 <div className="flex items-center gap-4">
                                    <div className="w-9 h-9 rounded-full bg-muted border border-border flex items-center justify-center text-xs font-bold text-foreground shrink-0">
                                       {(student.firstName?.[0] || 'U')}{(student.lastName?.[0] || '')}
                                    </div>
                                    <div className="min-w-0">
                                       <p className="text-sm font-semibold text-foreground truncate">{student.firstName} {student.lastName}</p>
                                       {selectedApp && <p className="text-[10px] text-muted-foreground truncate mt-0.5">{app.taskId?.title}</p>}
                                    </div>
                                 </div>
                              </td>
                              {!selectedApp && (
                                <td className="px-4 py-5">
                                   <p className="text-xs text-muted-foreground font-medium truncate max-w-[200px]">{app.taskId?.title}</p>
                                </td>
                              )}
                              {!selectedApp && (
                                <td className="px-4 py-5">
                                   <div className={cn("inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border",
                                      app.status === 'Accepted' ? "border-success/20 text-success bg-success/5" :
                                      app.status === 'Rejected' ? "border-error/20 text-error bg-error/5" :
                                      "border-border text-muted-foreground bg-muted/30"
                                   )}>
                                      {app.status}
                                   </div>
                                </td>
                              )}
                              {!selectedApp && (
                                <td className="px-4 py-5 text-right">
                                   <p className="text-[11px] text-muted-foreground/70 font-mono">{new Date(app.createdAt).toLocaleDateString()}</p>
                                </td>
                              )}
                              <td className="px-4 py-5 text-right">
                                 <ChevronRight size={14} className={cn("text-muted-foreground/50 transition-opacity", isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
                              </td>
                           </tr>
                         );
                      })}
                   </tbody>
                </table>
             </div>
          </section>

          {/* Student profile detail panel */}
          <AnimatePresence>
             {selectedApp && (
               <motion.main
                 initial={{ x: 20, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 exit={{ x: 20, opacity: 0 }}
                 transition={{ duration: 0.2 }}
                 className="flex-1 bg-background flex flex-col overflow-hidden"
               >
                  <header className="h-16 px-8 border-b border-border bg-background flex items-center justify-between shrink-0">
                     <div className="flex items-center gap-6">
                        <button
                          onClick={() => setSelectedApp(null)}
                          className="p-2 -ml-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
                        >
                           <X size={18} />
                        </button>
                        <div className="flex border border-border rounded-md p-0.5 bg-muted/20">
                           {['overview', 'cv'].map((tab) => (
                             <button
                               key={tab}
                               onClick={() => { setActiveTab(tab as any); playTick(); }}
                               className={cn(
                                 "px-4 py-1.5 rounded text-[11px] font-semibold uppercase tracking-wider transition-all",
                                 activeTab === tab ? "bg-muted text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                               )}
                             >
                                {tab === 'overview' ? 'Profile' : 'Resume'}
                             </button>
                           ))}
                        </div>
                     </div>
                     <Link href={`/student/profile/${(selectedApp.studentId?._id || selectedApp.studentId)}`} target="_blank">
                        <Button variant="outline" className="h-9 px-4 border-border text-xs font-semibold hover:bg-muted/50 text-muted-foreground">
                           View full profile <ArrowUpRight size={14} className="ml-2" />
                        </Button>
                     </Link>
                  </header>

                  <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
                     {activeTab === 'overview' ? (
                       <div className="max-w-4xl mx-auto space-y-12">
                          {/* Student header */}
                          <div className="flex items-start justify-between">
                             <div className="flex items-center gap-8">
                                <div className="w-24 h-24 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold shadow-lg overflow-hidden">
                                   {selectedApp.studentId?.avatarUrl ? (
                                      <img src={resolveAvatarUrl(selectedApp.studentId.avatarUrl)!} className="w-full h-full object-cover" />
                                   ) : (
                                      <span>{(selectedApp.firstName?.[0] || selectedApp.studentId?.firstName?.[0] || 'U')}{(selectedApp.lastName?.[0] || selectedApp.studentId?.lastName?.[0] || '')}</span>
                                   )}
                                </div>
                                <div className="space-y-2">
                                   <h2 className="text-4xl font-bold text-foreground tracking-tight">
                                      {selectedApp.firstName || selectedApp.studentId?.firstName} {selectedApp.lastName || selectedApp.studentId?.lastName}
                                   </h2>
                                   <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                                      <span className="flex items-center gap-2"><Mail size={14} /> {selectedApp.email || selectedApp.studentId?.email}</span>
                                      {(selectedApp.phone || selectedApp.studentId?.phone) && (
                                        <span className="flex items-center gap-2"><Radio size={14} /> {selectedApp.phone || selectedApp.studentId?.phone}</span>
                                      )}
                                   </div>
                                </div>
                             </div>
                             <div className="pt-2">
                                <span className={cn("px-4 py-1 rounded-full text-xs font-bold border uppercase tracking-wider",
                                   selectedApp.status === 'Accepted' ? "border-success/20 text-success bg-success/5" :
                                   selectedApp.status === 'Rejected' ? "border-error/20 text-error bg-error/5" :
                                   "border-border text-muted-foreground bg-muted/30"
                                )}>
                                   {selectedApp.status}
                                </span>
                             </div>
                          </div>

                          {/* Key Application Metadata */}
                          <div className="grid grid-cols-3 gap-8 p-8 rounded-2xl bg-slate-900/40 border border-slate-800">
                             {selectedApp.type === 'big_project' ? (
                               <>
                                 <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Enterprise Role</p>
                                    <p className="text-xl font-semibold text-emerald-400 capitalize">{selectedApp.desiredRole}</p>
                                 </div>
                                 <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Project</p>
                                    <p className="text-xl font-semibold text-white truncate max-w-[150px]">{selectedApp.displayTitle}</p>
                                 </div>
                               </>
                             ) : (
                               <>
                                 <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Experience</p>
                                    <p className="text-xl font-semibold text-white">{selectedApp.yearsOfExperience ?? 0} Years</p>
                                 </div>
                                 <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Availability</p>
                                    <p className="text-xl font-semibold text-white">{selectedApp.availability ?? "Immediate"}</p>
                                 </div>
                               </>
                             )}
                          {/* Key details */}
                          <div className="grid grid-cols-3 gap-8 p-8 rounded-2xl bg-muted/20 border border-border">
                             <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Experience</p>
                                <p className="text-xl font-semibold text-foreground">{selectedApp.yearsOfExperience ?? 0} years</p>
                             </div>
                             <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Availability</p>
                                <p className="text-xl font-semibold text-foreground">{selectedApp.availability ?? "Immediate"}</p>
                             </div>
                             <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Application ID</p>
                                <p className="text-xl font-mono text-muted-foreground">#{selectedApp._id.slice(-6).toUpperCase()}</p>
                             </div>
                          </div>

                          {/* Candidate Brief / Cover Letter */}
                          <section className="space-y-4">
                             <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                               {selectedApp.type === 'big_project' ? 'Enterprise Cover Letter' : 'About Candidate'}
                             </h4>
                             <p className="text-lg text-slate-300 leading-relaxed font-serif italic">
                               "{selectedApp.type === 'big_project' ? (selectedApp.coverLetter || "No cover letter provided.") : (selectedApp.bio || selectedApp.studentId?.bio || "No candidate statement provided.")}"
                          {/* About */}
                          <section className="space-y-4">
                             <h4 className="text-xs font-black text-muted-foreground uppercase tracking-[0.4em]">About</h4>
                             <p className="text-lg text-foreground/80 leading-relaxed font-medium">
                                "{selectedApp.bio || selectedApp.studentId?.bio || "No bio provided."}"
                             </p>
                          </section>

                          {/* Application answers */}
                          <section className="space-y-6 pt-6 border-t border-border">
                             <h4 className="text-xs font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-2">
                                <Zap size={14} className="text-primary" /> Application answers
                             </h4>
                             <div className="grid grid-cols-1 gap-6">
                                {selectedApp.customResponses && Object.entries(selectedApp.customResponses).length > 0 ? (
                                  Object.entries(selectedApp.customResponses).map(([label, response]: any) => (
                                    <div key={label} className="p-6 rounded-xl bg-muted/10 border border-border/60 hover:border-border space-y-3 group transition-all">
                                       <p className="text-[10px] font-black text-primary uppercase tracking-wider">{label}</p>
                                       <p className="text-base text-foreground/80 leading-relaxed">"{response}"</p>
                                    </div>
                                  ))
                                ) : (
                                  <div className="p-12 text-center border border-dashed border-border/40 rounded-2xl">
                                     <FileQuestion size={32} className="text-muted-foreground/30 mx-auto mb-4" />
                                     <p className="text-xs text-muted-foreground/70 font-black uppercase tracking-[0.4em]">No custom questions for this task.</p>
                                  </div>
                                )}
                             </div>
                          </section>

                          {/* AI Integrity Check */}
                          {selectedApp.status === 'Accepted' && selectedApp.submissionStatus !== 'not_submitted' && (
                            <section className="space-y-5 pt-6 border-t border-slate-800">
                              <div className="flex items-center justify-between">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                  <ShieldCheck size={14} className="text-indigo-400" /> AI Integrity Check
                                </h4>
                                <span className="text-[10px] text-slate-600 font-medium">
                                  {selectedApp.submissionUrl
                                    ? <a href={selectedApp.submissionUrl} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline flex items-center gap-1"><Globe size={11} /> View Submission</a>
                                    : <span className="text-slate-500">Code pasted inline</span>
                                  }
                                </span>
                              </div>

                              {/* Result display */}
                              {(aiResult || selectedApp.aiCheckResult?.percentage != null) && (() => {
                                const pct = aiResult?.aiPercentage ?? selectedApp.aiCheckResult?.percentage ?? 0;
                                const label = pct < 30 ? 'Low' : pct < 60 ? 'Medium' : 'High';
                                const color = pct < 30 ? '#22c55e' : pct < 60 ? '#f59e0b' : '#ef4444';
                                const checkedAt = aiResult?.checkedAt || selectedApp.aiCheckResult?.checkedAt;
                                const method = aiResult?.method;
                                return (
                                  <div className="p-6 rounded-xl bg-slate-900/40 border border-slate-800 space-y-4">
                                    <div className="flex items-center justify-between">
                                      <div>
                                        <p className="text-3xl font-bold text-white">{pct}% <span className="text-base font-semibold" style={{ color }}>AI ({label})</span></p>
                                        {checkedAt && (
                                          <p className="text-[10px] text-slate-600 mt-1">Checked {new Date(checkedAt).toLocaleString()}</p>
                                        )}
                                        {method === 'statistical' && (
                                          <p className="text-[10px] text-amber-500/70 mt-1">Statistical estimate — add GROQ_API_KEY for ML accuracy</p>
                                        )}
                                      </div>
                                      <div className="w-16 h-16 rounded-full border-4 flex items-center justify-center text-sm font-black text-white" style={{ borderColor: color, color }}>
                                        {pct}%
                                      </div>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: color }} />
                                    </div>
                                    <p className="text-[11px] text-slate-500">
                                      {pct < 30 ? 'Submission appears predominantly human-written.' : pct < 60 ? 'Moderate AI signals detected — manual review recommended.' : 'High probability of AI-generated content.'}
                                    </p>
                                  </div>
                                );
                              })()}

                              <button
                                onClick={handleCheckAI}
                                disabled={aiChecking}
                                className="w-full h-11 rounded-xl border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all text-[11px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {aiChecking
                                  ? <><Loader2 size={14} className="animate-spin" /> Analyzing...</>
                                  : <><ShieldCheck size={14} /> {(aiResult || selectedApp.aiCheckResult?.percentage != null) ? 'Re-run AI Check' : 'Check for AI'}</>
                                }
                              </button>
                            </section>
                          )}

                          {/* Professional History */}
                          <div className="grid grid-cols-2 gap-12 pt-6 border-t border-slate-800">
                             <section className="space-y-8">
                                <h4 className="text-xs font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-2">
                                   <Briefcase size={14} /> Experience
                                </h4>
                                <div className="space-y-6">
                                   {selectedApp.experiences?.length > 0 ? selectedApp.experiences.map((exp: any, i: number) => (
                                     <div key={i} className="flex gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-muted/20 border border-border flex items-center justify-center text-muted-foreground">
                                           <History size={18} />
                                         </div>
                                        <div>
                                           <p className="text-sm font-bold text-foreground">{exp.role}</p>
                                           <p className="text-xs text-primary font-semibold">{exp.company}</p>
                                         </div>
                                      </div>
                                   )) : <p className="text-xs text-muted-foreground/70">No experience listed.</p>}
                                </div>
                             </section>
                             <section className="space-y-8">
                                <h4 className="text-xs font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-2">
                                   <GraduationCap size={14} /> Education
                                </h4>
                                <div className="p-6 rounded-xl bg-muted/10 border border-border">
                                   <p className="text-sm font-bold text-foreground mb-1">{selectedApp.education || "Not specified."}</p>
                                </div>
                                <div className="space-y-4 pt-4">
                                   <h5 className="text-[10px] font-black text-muted-foreground/70 uppercase tracking-[0.4em]">Links</h5>
                                   <div className="flex flex-col gap-2">
                                      {[
                                        { icon: Linkedin, val: selectedApp.linkedin || selectedApp.studentId?.linkedin, label: 'LinkedIn' },
                                        { icon: Github, val: selectedApp.github || selectedApp.studentId?.github, label: 'GitHub' },
                                        { icon: Globe, val: selectedApp.portfolio, label: 'Portfolio' }
                                      ].filter(l => l.val).map((l, i) => {
                                        const href = l.val!.startsWith('http') ? l.val! : `https://${l.val!}`;
                                        return (
                                          <Link key={i} href={href} target="_blank" className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-muted/10 border border-border hover:border-border/80 hover:bg-muted/20 transition-all text-xs font-medium text-muted-foreground hover:text-foreground">
                                             <div className="flex items-center gap-3">
                                                <l.icon size={14} /> {l.label}
                                             </div>
                                             <ArrowUpRight size={12} />
                                          </Link>
                                        );
                                      })}
                                   </div>
                                </div>
                             </section>
                          </div>
                       </div>
                     ) : (
                       <div className="h-full bg-muted/10 border border-border rounded-2xl overflow-hidden relative shadow-2xl">
                          {(selectedApp.cvUrl || selectedApp.studentId?.cvUrl) ? (
                             <iframe
                               src={resolveAvatarUrl(selectedApp.cvUrl || selectedApp.studentId?.cvUrl)!}
                               className="w-full h-full border-none"
                               title="Resume"
                             />
                          ) : (
                             <div className="h-full flex flex-col items-center justify-center text-center p-20">
                                <FileText size={64} className="text-muted-foreground/30 mb-6" />
                                <h3 className="text-xl font-bold text-muted-foreground/50 uppercase tracking-[0.4em]">No resume uploaded</h3>
                                <p className="text-xs text-muted-foreground/70 mt-2">This student hasn't uploaded a resume yet.</p>
                             </div>
                          )}
                       </div>
                     )}
                  </div>

                  {/* Profile Action Bar */}
                  <footer className="h-20 px-8 border-t border-slate-800 bg-slate-950 flex items-center justify-end gap-6 shrink-0">
                      <button 
                        disabled={updatingStatus}
                        onClick={() => handleUpdateStatus('Rejected')} 
                        className="px-6 py-2 rounded-lg text-sm font-semibold text-slate-500 hover:text-rose-500 hover:bg-rose-500/5 transition-all"
                      >
                        Decline
                      </button>
                      <Button 
                        variant="outline"
                        onClick={handleMessageCandidate}
                        className="h-11 px-6 border-white/10 bg-white/5 text-white hover:bg-white/10 rounded-lg font-bold text-sm flex items-center gap-2"
                      >
                        <MessageCircle size={16} /> Message
                      </Button>
                     <Button 
                       disabled={updatingStatus}
                       onClick={() => handleUpdateStatus('Accepted')} 
                       className="h-11 px-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-sm shadow-lg shadow-indigo-500/10 active:scale-95 transition-all flex items-center gap-3"
                     >
                       {updatingStatus ? <Loader2 className="animate-spin" /> : <>Hire Candidate <ArrowRight size={16} /></>}
                     </Button>
                  <footer className="h-20 px-8 border-t border-border bg-background flex items-center justify-between gap-6 shrink-0">
                     <button
                       onClick={() => setSelectedApp(null)}
                       className="px-6 py-2 rounded-lg text-sm font-semibold text-muted-foreground hover:text-foreground transition-all"
                     >
                       Close
                     </button>
                     {selectedApp?.status === 'Accepted' ? (
                       <div className="flex items-center gap-4">
                         <Button
                           className="h-11 px-8 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-bold text-sm transition-all flex items-center gap-2"
                         >
                           <FileQuestion size={16} /> Details
                         </Button>
                         <Button
                           onClick={handleStartTask}
                           className="h-11 px-10 bg-success hover:bg-success/90 text-white rounded-lg font-bold text-sm shadow-lg shadow-success/10 active:scale-95 transition-all flex items-center gap-3"
                         >
                           <Zap size={16} /> Start Task
                         </Button>
                       </div>
                     ) : (
                       <div className="flex items-center gap-4">
                         <button
                           disabled={updatingStatus}
                           onClick={() => handleUpdateStatus('Rejected')}
                           className="px-6 py-2 rounded-lg text-sm font-semibold text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all disabled:opacity-50"
                         >
                           Decline
                         </button>
                         <Button
                           disabled={updatingStatus}
                           onClick={() => handleUpdateStatus('Accepted')}
                           className="h-11 px-10 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-bold text-sm shadow-lg shadow-primary/10 active:scale-95 transition-all flex items-center gap-3 disabled:opacity-50"
                         >
                           {updatingStatus ? <Loader2 className="animate-spin" /> : <>Hire Candidate <ArrowRight size={16} /></>}
                         </Button>
                       </div>
                     )}
                  </footer>
               </motion.main>
             )}
          </AnimatePresence>
        </div>
      </div>
    </ProtectedRoute>
  );
}
