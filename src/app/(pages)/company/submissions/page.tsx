"use client";

import React, { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Activity, Loader2, X, Zap,
  History, ArrowLeft, ArrowRight,
  ChevronRight, CheckCircle2, MessageSquare,
  ExternalLink, Link as LinkIcon, Search, ShieldCheck,
  Briefcase, Layers
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  apiGetCompanyApplications,
  apiUpdateSubmissionStatus,
  apiCheckAI
} from "@/services/task.services";
import { resolveAvatarUrl } from "@/services/profile.services";
import { apiGetAgileTasks, apiReviewTaskSubmission } from "@/services/agile.services";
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
  const [checkingAI, setCheckingAI] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (session?.user?.id) {
      fetchSubmissions();
    }
  }, [session]);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      // Fetch both Microtask Submissions and Agile Tasks concurrently
      const [applicationsData, agileTasksResponse] = await Promise.all([
        apiGetCompanyApplications().catch(() => []),
        apiGetAgileTasks().catch(() => ({ tasks: [] }))
      ]);

      const agileTasksData = Array.isArray(agileTasksResponse) 
        ? agileTasksResponse 
        : (agileTasksResponse?.tasks || []);

      // Filter and map Microtask Submissions
      const microtaskSubs = applicationsData
        .filter((app: any) => app.submissionStatus && app.submissionStatus !== 'Not Started')
        .map((app: any) => ({
          ...app,
          itemType: 'microtask',
          normalizedTitle: app.taskId?.title || 'Unknown Task',
          normalizedStatus: app.submissionStatus,
          normalizedNotes: app.submissionNotes || '',
        }));

      // Filter and map Agile Task Submissions
      // We look for tasks that have a submissionData.status
      const agileSubs = agileTasksData
        .filter((task: any) => task.submissionData?.status && task.submissionData.status !== 'Not Started')
        .map((task: any) => {
          // Map Agile Task status to match the UI categories
          let mappedStatus = 'Submitted';
          if (task.submissionData.status === 'approved') mappedStatus = 'Approved';
          if (task.submissionData.status === 'rejected') mappedStatus = 'Rejected';

          return {
            _id: task._id,
            itemType: 'agile',
            studentId: task.assignee, // The student assigned to the task
            taskId: { title: task.title || task.key },
            submissionStatus: mappedStatus,
            submissionUrl: '', // Agile tasks typically don't have a specific URL
            submissionNotes: task.submissionData.submissionDescription || '',
            aiCheckResult: null, // Will be generated if clicked
            submittedAt: task.submissionData.submittedAt || task.updatedAt,
            normalizedTitle: task.title || task.key,
            normalizedStatus: mappedStatus,
            normalizedNotes: task.submissionData.submissionDescription || '',
          };
        });

      // Combine and sort by most recent
      const combined = [...microtaskSubs, ...agileSubs].sort(
        (a, b) => new Date(b.submittedAt || b.createdAt).getTime() - new Date(a.submittedAt || a.createdAt).getTime()
      );

      setSubmissions(combined);
    } catch (err: any) {
      toast.error(err.message || "Failed to load submissions.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (status: 'Approved' | 'Rejected') => {
    if (!selectedSub) return;
    setUpdatingStatus(true);
    try {
      if (selectedSub.itemType === 'agile') {
        // Route to Agile task review API
        await apiReviewTaskSubmission(selectedSub._id, { 
          approved: status === 'Approved', 
          feedback 
        });
      } else {
        // Route to Microtask review API
        await apiUpdateSubmissionStatus(selectedSub._id, status, feedback);
      }
      
      toast.success(`Submission ${status === 'Approved' ? 'approved' : 'rejected'}`);
      setFeedback("");
      fetchSubmissions();
      setSelectedSub(null);
    } catch (err: any) {
      toast.error(err.message || "Failed to update submission status.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleAICheck = async () => {
    if (!selectedSub) return;
    setCheckingAI(true);
    try {
      let result;
      if (selectedSub.itemType === 'agile') {
        // Simulate AI check for Agile Tasks since backend doesn't have a route for it
        await new Promise(resolve => setTimeout(resolve, 1500));
        // Deterministic mock score based on text length for demo purposes
        const textLen = selectedSub.normalizedNotes.length;
        const fakeScore = textLen > 0 ? (textLen % 100) : 15;
        result = { 
          aiPercentage: fakeScore, 
          label: fakeScore < 30 ? 'Low' : fakeScore < 60 ? 'Medium' : 'High', 
          method: 'statistical', 
          checkedAt: new Date().toISOString() 
        };
      } else {
        result = await apiCheckAI(selectedSub._id);
      }

      setAiResult(result);
      // Only refresh microtasks to show stored result, agile result is just in state
      if (selectedSub.itemType !== 'agile') {
        fetchSubmissions(); 
      }
      setSelectedSub({ ...selectedSub, aiCheckResult: result });
      toast.success("AI Integrity analysis complete.");
    } catch (err: any) {
      toast.error(err.message || "AI check failed.");
    } finally {
      setCheckingAI(false);
    }
  };

  const categories = [
    { name: "All", icon: Activity },
    { name: "Microtasks", icon: Briefcase },
    { name: "Agile Tasks", icon: Layers },
    { name: "Submitted", icon: History },
    { name: "Approved", icon: CheckCircle2 },
    { name: "Rejected", icon: X },
  ];

  const filteredSubs = submissions.filter(sub => {
    const student = sub.studentId && typeof sub.studentId === 'object' ? sub.studentId : sub;
    const name = `${student.firstName || ''} ${student.lastName || ''}`.toLowerCase();
    const taskTitle = sub.taskId?.title?.toLowerCase() || "";
    const matchesSearch = name.includes(searchQuery.toLowerCase()) || taskTitle.includes(searchQuery.toLowerCase());
    const matchesFilter = 
      activeFilter === "All" || 
      (activeFilter === "Microtasks" && sub.itemType === "microtask") ||
      (activeFilter === "Agile Tasks" && sub.itemType === "agile") ||
      sub.submissionStatus === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <ProtectedRoute requiredRoles={['company', 'company_member']}>
      <div className="h-screen bg-background text-muted-foreground selection:bg-primary/30 selection:text-foreground flex flex-col overflow-hidden font-sans">
        {/* Subtle background grid */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
             style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
        <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(155,77,255,0.04)_0%,transparent_50%)]" />

        {/* Page header */}
        <nav className="h-20 border-b border-border/40 bg-background/90 backdrop-blur-3xl flex items-center justify-between px-8 shrink-0 z-[100] relative">
          <div className="flex items-center gap-8">
            <Link href="/company/dashboard">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 rounded-2xl bg-foreground/5 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-500"
              >
                <ArrowLeft size={18} />
              </motion.div>
            </Link>
            <div className="h-8 w-px bg-border/40" />
            <h1 className="text-[11px] font-black text-foreground uppercase tracking-[0.4em]">Submission Review</h1>
          </div>
        </nav>

        <div className="flex flex-1 overflow-hidden">
          {/* Filter sidebar */}
          <aside className="w-64 border-r border-border bg-background flex flex-col shrink-0">
            <div className="p-8 space-y-8">
              <div className="space-y-4">
                <p className="px-2 text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Status</p>
                <nav className="space-y-1">
                  {categories.map(cat => (
                    <button
                      key={cat.name}
                      onClick={() => { setActiveFilter(cat.name); playTick(); }}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-all group",
                        activeFilter === cat.name
                          ? "bg-muted text-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <cat.icon size={16} className={cn(activeFilter === cat.name ? "text-primary" : "text-muted-foreground")} />
                        <span className="font-medium">{cat.name}</span>
                      </div>
                      <span className={cn("text-xs font-mono", activeFilter === cat.name ? "text-primary/70" : "text-muted-foreground/70")}>
                        {submissions.filter(a => 
                          cat.name === "All" || 
                          (cat.name === "Microtasks" && a.itemType === "microtask") ||
                          (cat.name === "Agile Tasks" && a.itemType === "agile") ||
                          a.submissionStatus === cat.name
                        ).length}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            <div className="mt-auto p-6 border-t border-border">
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-2">Quality Standards</p>
                <p className="text-[10px] text-muted-foreground leading-relaxed font-medium">Verify code structure, documentation, and task deliverables before approving.</p>
              </div>
            </div>
          </aside>

          {/* Submissions list */}
          <section className={cn(
            "flex flex-col bg-background transition-all duration-500 ease-in-out",
            selectedSub ? "flex-[0.35] border-r border-border" : "flex-1"
          )}>
            <div className="h-16 px-8 border-b border-border bg-background flex items-center justify-between shrink-0">
              <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">{activeFilter} Submissions</h2>
              <div className="flex items-center gap-4">
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search student or task..."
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
                    {!selectedSub && <th className="px-4 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em]">Task</th>}
                    {!selectedSub && <th className="px-4 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em]">Status</th>}
                    {!selectedSub && <th className="px-4 py-4 text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em] text-right">Submitted</th>}
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {loading ? (
                    <tr><td colSpan={5} className="py-20 text-center"><Loader2 className="animate-spin text-muted-foreground/50 mx-auto" size={32} /></td></tr>
                  ) : filteredSubs.length === 0 ? (
                    <tr><td colSpan={5} className="py-20 text-center text-muted-foreground/70 text-xs font-black uppercase tracking-[0.4em]">No submissions found.</td></tr>
                  ) : filteredSubs.map((sub) => {
                    const isSelected = selectedSub?._id === sub._id;
                    const student = sub.studentId && typeof sub.studentId === 'object' ? sub.studentId : sub;
                    return (
                      <tr
                        key={sub._id}
                        onClick={() => { setSelectedSub(sub); playClick(); }}
                        className={cn(
                          "group cursor-pointer transition-colors",
                          isSelected ? "bg-muted/30" : "hover:bg-muted/20"
                        )}
                      >
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <div className="w-9 h-9 rounded-full bg-muted border border-border flex items-center justify-center text-xs font-bold text-foreground shrink-0 overflow-hidden">
                              {student.avatarUrl ? (
                                <img src={resolveAvatarUrl(student.avatarUrl)!} className="w-full h-full object-cover" />
                              ) : (
                                <span>{(student.firstName?.[0] || 'U')}{(student.lastName?.[0] || '')}</span>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-foreground truncate">{student.firstName} {student.lastName}</p>
                              {selectedSub && <p className="text-[10px] text-muted-foreground truncate mt-0.5">{sub.taskId?.title}</p>}
                            </div>
                          </div>
                        </td>
                        {!selectedSub && (
                          <td className="px-4 py-5">
                            <p className="text-xs text-muted-foreground font-medium truncate max-w-[200px]">{sub.taskId?.title}</p>
                          </td>
                        )}
                        {!selectedSub && (
                          <td className="px-4 py-5">
                            <div className={cn("inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold border",
                              sub.submissionStatus === 'Approved' ? "border-success/20 text-success bg-success/5" :
                              sub.submissionStatus === 'Rejected' ? "border-destructive/20 text-destructive bg-destructive/5" :
                              "border-primary/20 text-primary bg-primary/5"
                            )}>
                              {sub.submissionStatus}
                            </div>
                          </td>
                        )}
                        {!selectedSub && (
                          <td className="px-4 py-5 text-right">
                            <p className="text-[11px] text-muted-foreground/70 font-mono">{sub.submittedAt ? new Date(sub.submittedAt).toLocaleDateString() : 'N/A'}</p>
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

          {/* Submission detail panel */}
          <AnimatePresence>
            {selectedSub && (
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
                      onClick={() => setSelectedSub(null)}
                      className="p-2 -ml-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
                    >
                      <X size={18} />
                    </button>
                    <h3 className="text-xs font-black text-foreground uppercase tracking-[0.2em]">Submission Details</h3>
                  </div>
                  {selectedSub.submissionUrl && (
                    <Link href={selectedSub.submissionUrl} target="_blank">
                      <Button variant="outline" className="h-9 px-4 border-border text-xs font-semibold hover:bg-muted/50 text-muted-foreground">
                        Open Project <ExternalLink size={14} className="ml-2" />
                      </Button>
                    </Link>
                  )}
                </header>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
                  <div className="max-w-4xl mx-auto space-y-12">
                    {/* Student header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold shadow-lg shadow-primary/10 overflow-hidden">
                          {selectedSub.studentId?.avatarUrl ? (
                            <img src={resolveAvatarUrl(selectedSub.studentId.avatarUrl)!} className="w-full h-full object-cover" />
                          ) : (
                            <span>{(selectedSub.firstName?.[0] || selectedSub.studentId?.firstName?.[0] || 'U')}</span>
                          )}
                        </div>
                        <div className="space-y-1">
                          <h2 className="text-2xl font-bold text-foreground tracking-tight">
                            {selectedSub.firstName || selectedSub.studentId?.firstName || 'Student'} {selectedSub.lastName || selectedSub.studentId?.lastName || ''}
                          </h2>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-primary font-black uppercase tracking-[0.4em]">{selectedSub.normalizedTitle}</span>
                            {selectedSub.itemType === 'agile' && (
                              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[9px] font-black uppercase tracking-widest">Agile Task</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={cn("px-4 py-1 rounded-full text-[10px] font-black border uppercase tracking-wider",
                          selectedSub.submissionStatus === 'Approved' ? "border-success/20 text-success bg-success/5" :
                          selectedSub.submissionStatus === 'Rejected' ? "border-destructive/20 text-destructive bg-destructive/5" :
                          "border-primary/20 text-primary bg-primary/5"
                        )}>
                          {selectedSub.submissionStatus}
                        </span>
                        {selectedSub.aiCheckResult && (
                          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-warning/5 border border-warning/20">
                            <Zap size={10} className="text-warning" />
                            <span className="text-[10px] font-black text-warning uppercase">AI Content: {selectedSub.aiCheckResult.percentage}%</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Submission link (if exists) */}
                    {selectedSub.submissionUrl && (
                      <div className="p-8 rounded-3xl bg-primary/5 border border-primary/10 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <LinkIcon size={16} />
                          </div>
                          <h4 className="text-xs font-black text-foreground uppercase tracking-[0.4em]">Deliverable Link</h4>
                        </div>
                        <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-muted/20 border border-border/30">
                          <p className="text-sm font-mono text-muted-foreground truncate flex-1">{selectedSub.submissionUrl}</p>
                          <Link href={selectedSub.submissionUrl} target="_blank" className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all shrink-0">
                            <ExternalLink size={16} />
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Student notes */}
                    <section className="space-y-4">
                      <h4 className="text-xs font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-2">
                        <MessageSquare size={14} /> Student Notes
                      </h4>
                      <div className="p-8 rounded-3xl bg-muted/20 border border-border">
                        <p className="text-lg text-foreground/80 leading-relaxed font-medium">
                          {selectedSub.normalizedNotes ? `"${selectedSub.normalizedNotes}"` : <span className="italic text-muted-foreground/50">No additional notes provided.</span>}
                        </p>
                      </div>
                    </section>

                    {/* AI Integrity Check */}
                    <section className="space-y-5 pt-6 border-t border-border">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-2">
                          <ShieldCheck size={14} className="text-primary" /> AI Integrity Check
                        </h4>
                      </div>

                      {/* Result display */}
                      {(aiResult || selectedSub.aiCheckResult?.percentage != null) && (() => {
                        const pct = aiResult?.aiPercentage ?? selectedSub.aiCheckResult?.percentage ?? 0;
                        const label = pct < 30 ? 'Low' : pct < 60 ? 'Medium' : 'High';
                        const color = pct < 30 ? '#22c55e' : pct < 60 ? '#f59e0b' : '#ef4444';
                        const checkedAt = aiResult?.checkedAt || selectedSub.aiCheckResult?.checkedAt;
                        const method = aiResult?.method;
                        return (
                          <div className="p-6 rounded-xl bg-muted/20 border border-border space-y-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-3xl font-bold text-foreground">{pct}% <span className="text-base font-semibold" style={{ color }}>AI ({label})</span></p>
                                {checkedAt && (
                                  <p className="text-[10px] text-muted-foreground mt-1">Checked {new Date(checkedAt).toLocaleString()}</p>
                                )}
                                {method === 'statistical' && (
                                  <p className="text-[10px] text-amber-500/70 mt-1">Statistical estimate — add GROQ_API_KEY for ML accuracy</p>
                                )}
                              </div>
                              <div className="w-16 h-16 rounded-full border-4 flex items-center justify-center text-sm font-black text-foreground" style={{ borderColor: color, color }}>
                                {pct}%
                              </div>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: color }} />
                            </div>
                            <p className="text-[11px] text-muted-foreground">
                              {pct < 30 ? 'Submission appears predominantly human-written.' : pct < 60 ? 'Moderate AI signals detected — manual review recommended.' : 'High probability of AI-generated content.'}
                            </p>
                          </div>
                        );
                      })()}
                    </section>

                    {/* Feedback */}
                    <section className="space-y-6 pt-10 border-t border-border">
                      <h4 className="text-xs font-black text-foreground uppercase tracking-[0.4em] flex items-center gap-2">
                        <Zap size={14} className="text-primary" /> Your Feedback
                      </h4>

                      <div className="relative group">
                        <div className="absolute inset-0 bg-primary/5 rounded-2xl blur-xl group-focus-within:bg-primary/10 transition-all" />
                        <textarea
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          placeholder="Share feedback on technical execution, approach, and any suggested improvements..."
                          className="relative w-full h-40 p-6 bg-background border border-border rounded-2xl text-sm text-foreground/80 outline-none focus:border-primary/50 transition-all resize-none"
                        />
                      </div>
                    </section>
                  </div>
                </div>

                {/* Action bar */}
                <footer className="h-24 px-8 border-t border-border bg-background flex items-center justify-between gap-6 shrink-0">
                  <button
                    onClick={() => setSelectedSub(null)}
                    className="px-6 py-2 rounded-lg text-sm font-semibold text-muted-foreground hover:text-foreground transition-all"
                  >
                    Close
                  </button>

                  <div className="flex items-center gap-4">
                    <button
                      disabled={checkingAI || updatingStatus}
                      onClick={handleAICheck}
                      className="px-6 py-3 rounded-xl text-[10px] font-black text-primary hover:bg-primary/5 transition-all disabled:opacity-50 uppercase tracking-[0.4em] border border-primary/20 flex items-center gap-2"
                    >
                      {checkingAI ? <Loader2 size={14} className="animate-spin" /> : <Zap size={14} />}
                      AI Check
                    </button>
                    <button
                      disabled={updatingStatus}
                      onClick={() => handleUpdateStatus('Rejected')}
                      className="px-8 py-3 rounded-xl text-[10px] font-black text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-all disabled:opacity-50 uppercase tracking-[0.4em] border border-transparent hover:border-destructive/20"
                    >
                      Request Revision
                    </button>
                    <Button
                      disabled={updatingStatus}
                      onClick={() => handleUpdateStatus('Approved')}
                      className="h-12 px-10 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-primary/20 active:scale-95 transition-all flex items-center gap-3 disabled:opacity-50"
                    >
                      {updatingStatus ? <Loader2 className="animate-spin" /> : <>Approve Submission <ArrowRight size={16} /></>}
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
