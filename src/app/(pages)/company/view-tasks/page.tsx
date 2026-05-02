"use client";

import React, { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Building2, Users, Briefcase, Search, Activity, Loader2, X, Zap, 
  GraduationCap, Award, History, Mail, Globe, ArrowLeft, ArrowRight,
  ShieldCheck, FileText, Linkedin, Github, ChevronRight, LayoutDashboard, Plus,
  Radio, UserCheck, User, ArrowUpRight, PlusCircle, LayoutGrid, FileQuestion, ChevronLeft, Target,
  ClipboardList, CheckCircle2, MessageSquare, ExternalLink, Link as LinkIcon
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { 
  apiGetCompanyApplications, 
  apiUpdateSubmissionStatus 
} from "@/services/task.services";
import { resolveAvatarUrl } from "@/services/profile.services";
import { toast } from "sonner";
import { playClick, playTick } from "@/utils/audio";

export default function ViewTasksPage() {
  const { data: session } = useSession();
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedSub, setSelectedSub] = useState<any>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (session?.user?.id) {
      fetchSubmissions();
    }
  }, [session]);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const data = await apiGetCompanyApplications();
      // Filter for applications that have a submission
      const onlySubmissions = data.filter((app: any) => app.submissionStatus && app.submissionStatus !== 'Not Started');
      setSubmissions(onlySubmissions);
    } catch (err: any) {
      toast.error(err.message || "Failed to sync submission signals.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (status: 'Approved' | 'Rejected') => {
    if (!selectedSub) return;
    setUpdatingStatus(true);
    try {
      await apiUpdateSubmissionStatus(selectedSub._id, status, feedback);
      toast.success(`Submission ${status === 'Approved' ? 'approved' : 'rejected'}`);
      setFeedback("");
      fetchSubmissions();
      // Update local state for immediate feedback if needed, or just clear selection
      setSelectedSub(null);
    } catch (err: any) {
      toast.error(err.message || "Failed to update submission status.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const categories = [
    { name: "All", icon: Activity },
    { name: "Submitted", icon: History },
    { name: "Approved", icon: CheckCircle2 },
    { name: "Rejected", icon: X }
  ];
  
  const filteredSubs = submissions.filter(sub => {
    const student = sub.studentId && typeof sub.studentId === 'object' ? sub.studentId : sub;
    const name = `${student.firstName || ''} ${student.lastName || ''}`.toLowerCase();
    const taskTitle = sub.taskId?.title?.toLowerCase() || "";
    const matchesSearch = name.includes(searchQuery.toLowerCase()) || taskTitle.includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "All" || sub.submissionStatus === activeFilter;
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
                 <h1 className="text-[11px] font-black text-white uppercase tracking-[0.4em]">Submission Review</h1>
                 <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mt-1">Mentor Evaluation Console</p>
              </div>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-indigo-500/5 border border-indigo-500/20">
                 <ClipboardList size={14} className="text-indigo-400" />
                 <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">{submissions.length} Total Submissions</span>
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
          {/* Section 1: Navigation Sidebar */}
          <aside className="w-64 border-r border-slate-800 bg-slate-950 flex flex-col shrink-0">
             <div className="p-8 space-y-8">
                <div className="space-y-4">
                   <p className="px-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Submission Status</p>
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
                              {submissions.filter(a => cat.name === "All" || a.submissionStatus === cat.name).length}
                           </span>
                        </button>
                      ))}
                   </nav>
                </div>
             </div>
             
             <div className="mt-auto p-6 border-t border-slate-900">
                <div className="p-4 rounded-xl bg-indigo-600/5 border border-indigo-600/10">
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Quality Standards</p>
                   <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Verify code structure, documentation, and specific task deliverables before approval.</p>
                </div>
             </div>
          </aside>

          {/* Section 2: Submissions Grid */}
          <section className={cn(
            "flex flex-col bg-slate-950 transition-all duration-500 ease-in-out",
            selectedSub ? "flex-[0.35] border-r border-slate-800" : "flex-1"
          )}>
             <div className="h-16 px-8 border-b border-slate-800 bg-slate-950 flex items-center justify-between shrink-0">
                <h2 className="text-sm font-semibold text-white uppercase tracking-wider">{activeFilter} Submissions</h2>
                <div className="flex items-center gap-4">
                   <div className="relative group">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search student or task..." 
                        className="bg-slate-900 border border-slate-800 rounded-md pl-9 pr-4 py-1.5 text-xs text-white outline-none focus:border-indigo-500/50 transition-all w-64" 
                      />
                   </div>
                </div>
             </div>

             <div className="flex-1 overflow-auto">
                <table className="w-full border-collapse text-left">
                   <thead className="sticky top-0 bg-slate-950 z-10">
                      <tr className="border-b border-slate-800">
                         <th className="px-8 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Student</th>
                         {!selectedSub && <th className="px-4 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Task Title</th>}
                         {!selectedSub && <th className="px-4 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Status</th>}
                         {!selectedSub && <th className="px-4 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest text-right">Submitted</th>}
                         <th className="w-10"></th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-900">
                      {loading ? (
                         <tr><td colSpan={5} className="py-20 text-center"><Loader2 className="animate-spin text-slate-700 mx-auto" size={32} /></td></tr>
                      ) : filteredSubs.length === 0 ? (
                         <tr><td colSpan={5} className="py-20 text-center text-slate-600 text-xs font-bold uppercase tracking-widest">No submissions found.</td></tr>
                      ) : filteredSubs.map((sub) => {
                         const isSelected = selectedSub?._id === sub._id;
                         const student = sub.studentId && typeof sub.studentId === 'object' ? sub.studentId : sub;
                         return (
                           <tr 
                             key={sub._id}
                             onClick={() => { setSelectedSub(sub); playClick(); }}
                             className={cn(
                               "group cursor-pointer transition-colors",
                               isSelected ? "bg-slate-800/50" : "hover:bg-slate-900/40"
                             )}
                           >
                              <td className="px-8 py-5">
                                 <div className="flex items-center gap-4">
                                    <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-white shrink-0 overflow-hidden">
                                       {student.avatarUrl ? (
                                          <img src={resolveAvatarUrl(student.avatarUrl)!} className="w-full h-full object-cover" />
                                       ) : (
                                          <span>{(student.firstName?.[0] || 'U')}{(student.lastName?.[0] || '')}</span>
                                       )}
                                    </div>
                                    <div className="min-w-0">
                                       <p className="text-sm font-semibold text-white truncate">{student.firstName} {student.lastName}</p>
                                       {selectedSub && <p className="text-[10px] text-slate-500 truncate mt-0.5">{sub.taskId?.title}</p>}
                                    </div>
                                 </div>
                              </td>
                              {!selectedSub && (
                                <td className="px-4 py-5">
                                   <p className="text-xs text-slate-400 font-medium truncate max-w-[200px]">{sub.taskId?.title}</p>
                                </td>
                              )}
                              {!selectedSub && (
                                <td className="px-4 py-5">
                                   <div className={cn("inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border",
                                      sub.submissionStatus === 'Approved' ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" : 
                                      sub.submissionStatus === 'Rejected' ? "border-rose-500/20 text-rose-400 bg-rose-500/5" : 
                                      "border-indigo-500/20 text-indigo-400 bg-indigo-500/5"
                                   )}>
                                      {sub.submissionStatus}
                                   </div>
                                </td>
                              )}
                              {!selectedSub && (
                                <td className="px-4 py-5 text-right">
                                   <p className="text-[11px] text-slate-600 font-mono">{sub.submittedAt ? new Date(sub.submittedAt).toLocaleDateString() : 'N/A'}</p>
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

          {/* Section 3: Detailed Submission Review */}
          <AnimatePresence>
             {selectedSub && (
               <motion.main 
                 initial={{ x: 20, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 exit={{ x: 20, opacity: 0 }}
                 transition={{ duration: 0.2 }}
                 className="flex-1 bg-[#020617] flex flex-col overflow-hidden"
               >
                  <header className="h-16 px-8 border-b border-slate-800 bg-[#020617] flex items-center justify-between shrink-0">
                     <div className="flex items-center gap-6">
                        <button 
                          onClick={() => setSelectedSub(null)}
                          className="p-2 -ml-2 rounded-lg text-slate-500 hover:text-white hover:bg-slate-900 transition-all"
                        >
                           <X size={18} />
                        </button>
                        <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">Submission Details</h3>
                     </div>
                     <Link href={selectedSub.submissionUrl} target="_blank">
                        <Button variant="outline" className="h-9 px-4 border-indigo-500/30 text-indigo-400 text-xs font-semibold hover:bg-indigo-500/10">
                           Open Project <ExternalLink size={14} className="ml-2" />
                        </Button>
                     </Link>
                  </header>

                  <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
                     <div className="max-w-4xl mx-auto space-y-12">
                        {/* Student Info Header */}
                        <div className="flex items-start justify-between">
                           <div className="flex items-center gap-6">
                              <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-indigo-500/10 overflow-hidden">
                                 {selectedSub.studentId?.avatarUrl ? (
                                    <img src={resolveAvatarUrl(selectedSub.studentId.avatarUrl)!} className="w-full h-full object-cover" />
                                 ) : (
                                    <span>{(selectedSub.firstName?.[0] || selectedSub.studentId?.firstName?.[0] || 'U')}</span>
                                 )}
                              </div>
                              <div className="space-y-1">
                                 <h2 className="text-2xl font-bold text-white tracking-tight">
                                    {selectedSub.firstName || selectedSub.studentId?.firstName} {selectedSub.lastName || selectedSub.studentId?.lastName}
                                 </h2>
                                 <p className="text-xs text-indigo-400 font-black uppercase tracking-widest">{selectedSub.taskId?.title}</p>
                              </div>
                           </div>
                           <div className="pt-1">
                              <span className={cn("px-4 py-1 rounded-full text-[10px] font-black border uppercase tracking-widest",
                                 selectedSub.submissionStatus === 'Approved' ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" : 
                                 selectedSub.submissionStatus === 'Rejected' ? "border-rose-500/20 text-rose-400 bg-rose-500/5" : 
                                 "border-indigo-500/20 text-indigo-400 bg-indigo-500/5"
                              )}>
                                 {selectedSub.submissionStatus}
                              </span>
                           </div>
                        </div>

                        {/* Submission Link Card */}
                        <div className="p-8 rounded-3xl bg-indigo-500/5 border border-indigo-500/10 space-y-4">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                 <LinkIcon size={16} />
                              </div>
                              <h4 className="text-xs font-black text-white uppercase tracking-widest">Deliverable Link</h4>
                           </div>
                           <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-black/40 border border-white/5">
                              <p className="text-sm font-mono text-slate-400 truncate flex-1">{selectedSub.submissionUrl}</p>
                              <Link href={selectedSub.submissionUrl} target="_blank" className="p-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-all shrink-0">
                                 <ExternalLink size={16} />
                              </Link>
                           </div>
                        </div>

                        {/* Student Notes */}
                        <section className="space-y-4">
                           <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                              <MessageSquare size={14} /> Student Narrative
                           </h4>
                           <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800">
                              <p className="text-lg text-slate-300 leading-relaxed font-serif italic">
                                 "{selectedSub.submissionNotes || "No additional context provided by the student."}"
                              </p>
                           </div>
                        </section>

                        {/* Mentor Feedback Area */}
                        <section className="space-y-6 pt-10 border-t border-white/5">
                           <div className="flex items-center justify-between">
                              <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                                 <Zap size={14} className="text-indigo-400" /> Professional Feedback
                              </h4>
                              <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Mentor Assessment</span>
                           </div>
                           
                           <div className="relative group">
                              <div className="absolute inset-0 bg-indigo-500/5 rounded-2xl blur-xl group-focus-within:bg-indigo-500/10 transition-all" />
                              <textarea 
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                placeholder="Provide constructive feedback on technical execution, creativity, and potential improvements..."
                                className="relative w-full h-40 p-6 bg-[#020617] border border-slate-800 rounded-2xl text-sm text-slate-300 outline-none focus:border-indigo-500/50 transition-all resize-none shadow-2xl"
                              />
                           </div>
                        </section>
                     </div>
                  </div>

                  {/* Action Bar */}
                  <footer className="h-24 px-8 border-t border-slate-800 bg-[#020617] flex items-center justify-between gap-6 shrink-0">
                     <button 
                       onClick={() => setSelectedSub(null)}
                       className="px-6 py-2 rounded-lg text-sm font-bold text-slate-500 hover:text-slate-400 transition-all uppercase tracking-widest"
                     >
                       Close Review
                     </button>
                     
                     <div className="flex items-center gap-4">
                        <button 
                          disabled={updatingStatus}
                          onClick={() => handleUpdateStatus('Rejected')} 
                          className="px-8 py-3 rounded-xl text-[10px] font-black text-slate-500 hover:text-rose-500 hover:bg-rose-500/5 transition-all disabled:opacity-50 uppercase tracking-widest border border-transparent hover:border-rose-500/20"
                        >
                          Request Revision
                        </button>
                        <Button 
                          disabled={updatingStatus}
                          onClick={() => handleUpdateStatus('Approved')} 
                          className="h-12 px-10 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-indigo-500/20 active:scale-95 transition-all flex items-center gap-3 disabled:opacity-50"
                        >
                          {updatingStatus ? <Loader2 className="animate-spin" /> : <>Approve Mission <ArrowRight size={16} /></>}
                        </Button>
                     </div>
                  </footer>
               </motion.main>
             )}
          </AnimatePresence>
        </div>
      </div>
    </ProtectedRoute>
  );
}
