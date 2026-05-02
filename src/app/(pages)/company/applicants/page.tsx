"use client";

import React, { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Building2, Users, Briefcase, Search, Activity, Loader2, X, Zap, 
  GraduationCap, Award, History, Mail, Globe, ArrowLeft, ArrowRight,
  ShieldCheck, FileText, Linkedin, Github, ChevronRight, LayoutDashboard, Plus,
  Radio, UserCheck, User, ArrowUpRight, PlusCircle, LayoutGrid, FileQuestion, ChevronLeft, Target
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { apiGetCompanyApplications, apiUpdateApplicationStatus, apiCheckAI } from "@/services/task.services";
import { resolveAvatarUrl } from "@/services/profile.services";
import { toast } from "sonner";
import { playClick, playTick } from "@/utils/audio";

export default function CompanyApplicantsPage() {
  const { data: session } = useSession();
  const [applicants, setApplicants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'cv'>('overview');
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
      const data = await apiGetCompanyApplications();
      setApplicants(data);
    } catch (err: any) {
      toast.error(err.message || "Failed to sync talent signals.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (status: 'Accepted' | 'Rejected') => {
    if (!selectedApp) return;
    setUpdatingStatus(true);
    try {
      await apiUpdateApplicationStatus(selectedApp._id, status);
      toast.success(`Candidate ${status === 'Accepted' ? 'approved' : 'rejected'}`);
      fetchApplicants();
    } catch (err: any) {
      toast.error(err.message || "Failed to update status.");
    } finally {
      setUpdatingStatus(false);
    }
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
    const taskTitle = app.taskId?.title?.toLowerCase() || "";
    const matchesSearch = name.includes(searchQuery.toLowerCase()) || taskTitle.includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "All" || app.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <ProtectedRoute requiredRoles={['company', 'company_member']}>
      <div className="h-screen bg-[#020617] text-slate-400 selection:bg-indigo-500/30 selection:text-white flex flex-col overflow-hidden font-sans">
        {/* Holographic Background */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]" 
             style={{ backgroundImage: `radial-gradient(circle at 2px 2px, #6366f1 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
        <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.05)_0%,transparent_50%)]" />

        {/* Unified Workstation Header */}
        <nav className="h-20 border-b border-white/[0.04] bg-[#020617]/90 backdrop-blur-3xl flex items-center justify-between px-8 shrink-0 z-[100] relative">
           <div className="flex items-center gap-8">
              <Link href="/company/dashboard">
                 <motion.div whileHover={{ scale: 1.05 }} className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-indigo-600 transition-all duration-500">
                    <ArrowLeft size={18} />
                 </motion.div>
              </Link>
              <div className="h-8 w-px bg-white/5" />
              <div className="flex flex-col">
                 <h1 className="text-[11px] font-black text-white uppercase tracking-[0.4em]">Recruitment Console</h1>
                 <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mt-1">v5.3.0 Optimized Deployment</p>
              </div>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-500/5 border border-emerald-500/20">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Active Connection</span>
              </div>
              <div className="w-10 h-10 rounded-2xl border border-white/10 bg-white/5 p-[2px] overflow-hidden group shadow-2xl">
                 {session?.user?.image ? (
                    <img src={session.user.image} className="w-full h-full object-cover rounded-[14px] group-hover:scale-110 transition-transform duration-500" />
                 ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/20"><User size={20} /></div>
                 )}
              </div>
           </div>
        </nav>

        <div className="flex flex-1 overflow-hidden">
          {/* Section 1: Navigation Sidebar (Minimalist) */}
          <aside className="w-64 border-r border-slate-800 bg-slate-950 flex flex-col shrink-0">
             <div className="p-8 space-y-8">
                <div className="space-y-4">
                   <p className="px-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Pipeline Registry</p>
                   <nav className="space-y-1">
                      {categories.map(cat => (
                        <button
                          key={cat.name}
                          onClick={() => { setActiveFilter(cat.name); playTick(); }}
                          className={cn(
                            "w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-all group",
                            activeFilter === cat.name ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white hover:bg-slate-900"
                          )}
                        >
                           <div className="flex items-center gap-3">
                              <cat.icon size={16} className={cn(activeFilter === cat.name ? "text-indigo-400" : "text-slate-500")} />
                              <span className="font-medium">{cat.name}</span>
                           </div>
                           <span className={cn("text-xs font-mono", activeFilter === cat.name ? "text-indigo-300" : "text-slate-600")}>
                              {applicants.filter(a => cat.name === "All" || a.status === cat.name).length}
                           </span>
                        </button>
                      ))}
                   </nav>
                </div>
             </div>
             
             <div className="mt-auto p-6 border-t border-slate-900">
                <Link href="/company/post-task">
                   <Button className="w-full h-11 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold text-sm shadow-sm transition-all">
                      <Plus size={18} className="mr-2" />
                      Create Mission
                   </Button>
                </Link>
             </div>
          </aside>

          {/* Section 2: Data Grid Registry */}
          <section className={cn(
            "flex flex-col bg-slate-950 transition-all duration-500 ease-in-out",
            selectedApp ? "flex-[0.4] border-r border-slate-800" : "flex-1"
          )}>
             <div className="h-16 px-8 border-b border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
                <h2 className="text-sm font-semibold text-white uppercase tracking-wider">{activeFilter} Candidates</h2>
                <div className="flex items-center gap-4">
                   <div className="relative group">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search candidates..." 
                        className="bg-slate-900 border border-slate-800 rounded-md pl-9 pr-4 py-1.5 text-xs text-white outline-none focus:border-indigo-500/50 transition-all w-64" 
                      />
                   </div>
                </div>
             </div>

             <div className="flex-1 overflow-auto">
                <table className="w-full border-collapse text-left">
                   <thead className="sticky top-0 bg-slate-950 z-10">
                      <tr className="border-b border-slate-800">
                         <th className="px-8 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Candidate</th>
                         {!selectedApp && <th className="px-4 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Mission Context</th>}
                         {!selectedApp && <th className="px-4 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Status</th>}
                         {!selectedApp && <th className="px-4 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest text-right">Timestamp</th>}
                         <th className="w-10"></th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-900">
                      {loading ? (
                         <tr><td colSpan={5} className="py-20 text-center"><Loader2 className="animate-spin text-slate-700 mx-auto" size={32} /></td></tr>
                      ) : filteredApps.length === 0 ? (
                         <tr><td colSpan={5} className="py-20 text-center text-slate-600 text-xs font-bold uppercase tracking-widest">No candidates detected in this sector.</td></tr>
                      ) : filteredApps.map((app) => {
                         const isSelected = selectedApp?._id === app._id;
                         const student = app.studentId && typeof app.studentId === 'object' ? app.studentId : app;
                         return (
                           <tr 
                             key={app._id}
                             onClick={() => { setSelectedApp(app); setAiResult(null); playClick(); }}
                             className={cn(
                               "group cursor-pointer transition-colors",
                               isSelected ? "bg-slate-800/50" : "hover:bg-slate-900/40"
                             )}
                           >
                              <td className="px-8 py-5">
                                 <div className="flex items-center gap-4">
                                    <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-white shrink-0">
                                       {(student.firstName?.[0] || 'U')}{(student.lastName?.[0] || '')}
                                    </div>
                                    <div className="min-w-0">
                                       <p className="text-sm font-semibold text-white truncate">{student.firstName} {student.lastName}</p>
                                       {selectedApp && <p className="text-[10px] text-slate-500 truncate mt-0.5">{app.taskId?.title}</p>}
                                    </div>
                                 </div>
                              </td>
                              {!selectedApp && (
                                <td className="px-4 py-5">
                                   <p className="text-xs text-slate-400 font-medium truncate max-w-[200px]">{app.taskId?.title}</p>
                                </td>
                              )}
                              {!selectedApp && (
                                <td className="px-4 py-5">
                                   <div className={cn("inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border",
                                      app.status === 'Accepted' ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" : 
                                      app.status === 'Rejected' ? "border-rose-500/20 text-rose-400 bg-rose-500/5" : 
                                      "border-slate-700 text-slate-400 bg-slate-800/50"
                                   )}>
                                      {app.status}
                                   </div>
                                </td>
                              )}
                              {!selectedApp && (
                                <td className="px-4 py-5 text-right">
                                   <p className="text-[11px] text-slate-600 font-mono">{new Date(app.createdAt).toLocaleDateString()}</p>
                                </td>
                              )}
                              <td className="px-4 py-5 text-right">
                                 <ChevronRight size={14} className={cn("text-slate-700 transition-opacity", isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
                              </td>
                           </tr>
                         );
                      })}
                   </tbody>
                </table>
             </div>
          </section>

          {/* Section 3: Candidate Profile Detail View */}
          <AnimatePresence>
             {selectedApp && (
               <motion.main 
                 initial={{ x: 20, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 exit={{ x: 20, opacity: 0 }}
                 transition={{ duration: 0.2 }}
                 className="flex-1 bg-slate-950 flex flex-col overflow-hidden"
               >
                  <header className="h-16 px-8 border-b border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
                     <div className="flex items-center gap-6">
                        <button 
                          onClick={() => setSelectedApp(null)}
                          className="p-2 -ml-2 rounded-lg text-slate-500 hover:text-white hover:bg-slate-900 transition-all"
                        >
                           <X size={18} />
                        </button>
                        <div className="flex border border-slate-800 rounded-md p-0.5 bg-slate-900">
                           {['overview', 'cv'].map((tab) => (
                             <button
                               key={tab}
                               onClick={() => { setActiveTab(tab as any); playTick(); }}
                               className={cn(
                                 "px-4 py-1.5 rounded text-[11px] font-semibold uppercase tracking-wider transition-all",
                                 activeTab === tab ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"
                               )}
                             >
                                {tab === 'overview' ? 'Profile' : 'Resume'}
                             </button>
                           ))}
                        </div>
                     </div>
                     <Link href={`/student/profile/${(selectedApp.studentId?._id || selectedApp.studentId)}`} target="_blank">
                        <Button variant="outline" className="h-9 px-4 border-slate-800 text-xs font-semibold hover:bg-slate-900 text-slate-300">
                           Full Profile <ArrowUpRight size={14} className="ml-2" />
                        </Button>
                     </Link>
                  </header>

                  <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
                     {activeTab === 'overview' ? (
                       <div className="max-w-4xl mx-auto space-y-12">
                          {/* Candidate Bio Header */}
                          <div className="flex items-start justify-between">
                             <div className="flex items-center gap-8">
                                <div className="w-24 h-24 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-indigo-500/10 overflow-hidden">
                                   {selectedApp.studentId?.avatarUrl ? (
                                      <img src={resolveAvatarUrl(selectedApp.studentId.avatarUrl)!} className="w-full h-full object-cover" />
                                   ) : (
                                      <span>{(selectedApp.firstName?.[0] || selectedApp.studentId?.firstName?.[0] || 'U')}{(selectedApp.lastName?.[0] || selectedApp.studentId?.lastName?.[0] || '')}</span>
                                   )}
                                </div>
                                <div className="space-y-2">
                                   <h2 className="text-4xl font-bold text-white tracking-tight">
                                      {selectedApp.firstName || selectedApp.studentId?.firstName} {selectedApp.lastName || selectedApp.studentId?.lastName}
                                   </h2>
                                   <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
                                      <span className="flex items-center gap-2"><Mail size={14} /> {selectedApp.email || selectedApp.studentId?.email}</span>
                                      {(selectedApp.phone || selectedApp.studentId?.phone) && (
                                        <span className="flex items-center gap-2"><Radio size={14} /> {selectedApp.phone || selectedApp.studentId?.phone}</span>
                                      )}
                                   </div>
                                </div>
                             </div>
                             <div className="pt-2">
                                <span className={cn("px-4 py-1 rounded-full text-xs font-bold border uppercase tracking-wider",
                                   selectedApp.status === 'Accepted' ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" : 
                                   selectedApp.status === 'Rejected' ? "border-rose-500/20 text-rose-400 bg-rose-500/5" : 
                                   "border-slate-700 text-slate-400 bg-slate-800/50"
                                )}>
                                   {selectedApp.status}
                                </span>
                             </div>
                          </div>

                          {/* Key Application Metadata */}
                          <div className="grid grid-cols-3 gap-8 p-8 rounded-2xl bg-slate-900/40 border border-slate-800">
                             <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Experience</p>
                                <p className="text-xl font-semibold text-white">{selectedApp.yearsOfExperience ?? 0} Years</p>
                             </div>
                             <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Availability</p>
                                <p className="text-xl font-semibold text-white">{selectedApp.availability ?? "Immediate"}</p>
                             </div>
                             <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Application ID</p>
                                <p className="text-xl font-mono text-slate-400">#{selectedApp._id.slice(-6).toUpperCase()}</p>
                             </div>
                          </div>

                          {/* Candidate Brief */}
                          <section className="space-y-4">
                             <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">About Candidate</h4>
                             <p className="text-lg text-slate-300 leading-relaxed font-serif italic">
                                "{selectedApp.bio || selectedApp.studentId?.bio || "No candidate statement provided."}"
                             </p>
                          </section>

                          {/* Application Form Intelligence (Custom Responses) */}
                          <section className="space-y-6 pt-6 border-t border-slate-800">
                             <div className="flex items-center justify-between">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                   <Zap size={14} className="text-indigo-400" /> Form Question Responses
                                </h4>
                                <span className="text-[10px] text-slate-600 font-medium">Captured from Submission</span>
                             </div>
                             <div className="grid grid-cols-1 gap-6">
                                {selectedApp.customResponses && Object.entries(selectedApp.customResponses).length > 0 ? (
                                  Object.entries(selectedApp.customResponses).map(([label, response]: any) => (
                                    <div key={label} className="p-6 rounded-xl bg-slate-900/30 border border-slate-800/60 space-y-3 group hover:border-slate-700 transition-all">
                                       <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">{label}</p>
                                       <p className="text-base text-slate-300 leading-relaxed">"{response}"</p>
                                    </div>
                                  ))
                                ) : (
                                  <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
                                     <FileQuestion size={32} className="text-slate-800 mx-auto mb-4" />
                                     <p className="text-xs text-slate-600 font-medium uppercase tracking-widest">No custom questions for this role.</p>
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
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                   <Briefcase size={14} /> Relevant Experience
                                </h4>
                                <div className="space-y-6">
                                   {selectedApp.experiences?.length > 0 ? selectedApp.experiences.map((exp: any, i: number) => (
                                     <div key={i} className="flex gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
                                           <History size={18} />
                                         </div>
                                        <div>
                                           <p className="text-sm font-bold text-white">{exp.role}</p>
                                           <p className="text-xs text-indigo-400 font-semibold">{exp.company}</p>
                                         </div>
                                      </div>
                                   )) : <p className="text-xs text-slate-600 italic">No historical records.</p>}
                                </div>
                             </section>
                             <section className="space-y-8">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                   <GraduationCap size={14} /> Education
                                </h4>
                                <div className="p-6 rounded-xl bg-slate-900/30 border border-slate-800">
                                   <p className="text-sm font-bold text-white mb-1">{selectedApp.education || "Not specified."}</p>
                                   <p className="text-[10px] text-slate-600 uppercase font-bold tracking-widest">Academic Background</p>
                                </div>
                                <div className="space-y-4 pt-4">
                                   <h5 className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">External Links</h5>
                                   <div className="flex flex-col gap-2">
                                      {[
                                        { icon: Linkedin, val: selectedApp.linkedin || selectedApp.studentId?.linkedin, label: 'LinkedIn' },
                                        { icon: Github, val: selectedApp.github || selectedApp.studentId?.github, label: 'GitHub' },
                                        { icon: Globe, val: selectedApp.portfolio, label: 'Portfolio' }
                                      ].filter(l => l.val).map((l, i) => {
                                        const href = l.val!.startsWith('http') ? l.val! : `https://${l.val!}`;
                                        return (
                                          <Link key={i} href={href} target="_blank" className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 transition-all text-xs font-medium text-slate-400 hover:text-white">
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
                       <div className="h-full bg-slate-900/20 border border-slate-800 rounded-2xl overflow-hidden relative shadow-2xl">
                          { (selectedApp.cvUrl || selectedApp.studentId?.cvUrl) ? (
                             <iframe 
                               src={resolveAvatarUrl(selectedApp.cvUrl || selectedApp.studentId?.cvUrl)!} 
                               className="w-full h-full border-none"
                               title="Resume Artifact"
                             />
                          ) : (
                             <div className="h-full flex flex-col items-center justify-center text-center p-20">
                                <FileText size={64} className="text-slate-800 mb-6" />
                                <h3 className="text-xl font-bold text-slate-700 uppercase tracking-widest">Resume Missing</h3>
                                <p className="text-xs text-slate-600 mt-2">No CV payload detected for this candidate.</p>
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
                       disabled={updatingStatus}
                       onClick={() => handleUpdateStatus('Accepted')} 
                       className="h-11 px-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-sm shadow-lg shadow-indigo-500/10 active:scale-95 transition-all flex items-center gap-3"
                     >
                       {updatingStatus ? <Loader2 className="animate-spin" /> : <>Hire Candidate <ArrowRight size={16} /></>}
                     </Button>
                  </footer>
               </motion.main>
             )}
          </AnimatePresence>
        </div>
      </div>
    </ProtectedRoute>
  );
}
