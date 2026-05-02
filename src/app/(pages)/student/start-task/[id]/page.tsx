'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useSession } from 'next-auth/react';
import {
  ArrowLeft, Clock, AlertCircle, CheckCircle2,
  FileText, Building2, Target, Link as LinkIcon, Zap,
  Code2, Users, BarChart3, Lightbulb, Copy, ExternalLink, MessageSquare
} from '@/lib/icons';
import { apiGetTaskById, apiSubmitTask } from '@/services/task.services';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import Link from 'next/link';

interface Task {
  _id: string;
  title: string;
  description: string;
  scope?: string;
  responsibilities?: string;
  deliverables?: string;
  timeline?: string;
  companyId?: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  deadline?: string;
  submissionStatus?: string;
  submissionUrl?: string;
  submissionNotes?: string;
  feedback?: string;
}

export default function StartTaskPage() {
  const params = useParams();
  const taskId = params.id as string;
  const { resolvedTheme } = useTheme();
  const { data: session } = useSession();

  const [mounted, setMounted] = useState(false);
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submissionUrl, setSubmissionUrl] = useState('');
  const [submissionNotes, setSubmissionNotes] = useState('');

  useEffect(() => {
    setMounted(true);
    fetchTaskDetails();
  }, [taskId]);

  const fetchTaskDetails = async () => {
    try {
      setLoading(true);
      const data = await apiGetTaskById(taskId);
      setTask(data);
      if (data.submissionUrl) setSubmissionUrl(data.submissionUrl);
      if (data.submissionNotes) setSubmissionNotes(data.submissionNotes);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load task details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!submissionUrl.trim()) {
      toast.error('Please provide a submission URL or file link');
      return;
    }

    try {
      setSubmitting(true);

      // Call API to submit task
      await apiSubmitTask(taskId, submissionUrl.trim(), submissionNotes.trim());

      toast.success('Task submitted successfully!');
      setSubmissionUrl('');
      setSubmissionNotes('');

      // Redirect back to applied tasks
      setTimeout(() => {
        window.location.href = '/student/applied-tasks';
      }, 1500);
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit task');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading task details...</p>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-8">
        <AlertCircle size={48} className="text-error" />
        <div className="text-center max-w-md">
          <h1 className="text-h2 font-bold mb-2">Task Not Found</h1>
          <p className="text-muted-foreground mb-8">The task you're looking for doesn't exist or has been removed.</p>
          <Link href="/student/applied-tasks">
            <button className="h-11 px-6 rounded-lg bg-primary text-white font-bold uppercase text-[10px] hover:bg-primary/90 transition-colors">
              <ArrowLeft className="inline mr-2" size={16} /> Back to Tasks
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 font-body pb-20">
      {/* Background Architecture */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className={`absolute inset-0 opacity-[0.03] ${isDark ? 'invert' : ''}`}
          style={{
            backgroundImage: `radial-gradient(var(--primary) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-[1000px] mx-auto px-8 relative z-10">
        {/* Header */}
        <div className="pt-24 pb-16">
          <Link href="/student/applied-tasks">
            <button className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-black text-sm uppercase tracking-wider mb-10 transition-all duration-300 group">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Applications
            </button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-start justify-between gap-8 mb-8">
              <div className="flex-1">
                <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-6 shadow-sm">
                  <Zap size={12} /> Start Task
                </span>
                <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-black tracking-tight leading-[1.05] text-foreground mb-4">
                  {task.title}
                </h1>
                <p className="text-muted-foreground text-body-lg max-w-2xl font-medium leading-relaxed">
                  {task.description || 'Complete this exciting task and showcase your skills to the company.'}
                </p>
              </div>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
                className="hidden lg:flex items-center justify-center w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 flex-shrink-0"
              >
                <Code2 size={48} className="text-primary opacity-50" strokeWidth={1} />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Task Details Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16 space-y-6"
        >
          {/* Company Card - Premium Style */}
          <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/5 border border-primary/20 rounded-2xl p-8">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -mr-20 -mt-20 blur-3xl" />
            <div className="relative flex items-start gap-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 shadow-lg">
                <Building2 size={32} className="text-white" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-black text-primary/60 uppercase tracking-[0.3em] mb-2">Company Partner</p>
                <h2 className="text-h3 font-black text-foreground tracking-tight">
                  {task.companyId?.firstName} {task.companyId?.lastName}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">Enterprise Partner</p>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Technical Scope - Large Card */}
            {task.scope && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2 group relative overflow-hidden bg-card border border-border/50 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:blur-xl transition-all duration-300" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Code2 size={20} className="text-primary" strokeWidth={2} />
                    </div>
                    <h3 className="text-h4 font-black text-foreground">Technical Scope</h3>
                  </div>
                  <div className="prose prose-invert text-sm text-muted-foreground/80 leading-relaxed max-w-none space-y-2">
                    {task.scope.split('\n').map((line, idx) =>
                      line.trim() && <p key={idx}>{line}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Key Metrics Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {task.timeline && (
                <div className="bg-card border border-border/50 rounded-xl p-4 hover:border-primary/30 transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={18} className="text-primary" strokeWidth={2} />
                    <span className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-wider">Timeline</span>
                  </div>
                  <p className="text-sm font-bold text-foreground">{task.timeline}</p>
                </div>
              )}

              {task.deadline && (
                <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap size={18} className="text-amber-600" strokeWidth={2} />
                    <span className="text-[10px] font-black text-amber-700/60 uppercase tracking-wider">Deadline</span>
                  </div>
                  <p className="text-sm font-bold text-amber-900">
                    {new Date(task.deadline).toLocaleDateString('en-GB', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Responsibilities & Deliverables Grid */}
          {(task.responsibilities || task.deliverables) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {task.responsibilities && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden bg-card border border-border/50 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:blur-xl transition-all duration-300" />
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Target size={20} className="text-primary" strokeWidth={2} />
                      </div>
                      <h3 className="text-h4 font-black text-foreground">Your Responsibilities</h3>
                    </div>
                    <div className="space-y-3">
                      {task.responsibilities.split('\n').map((line, idx) =>
                        line.trim() && (
                          <div key={idx} className="flex gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <p className="text-sm text-muted-foreground/80 leading-relaxed">{line.replace(/^[-•]\s*/, '')}</p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {task.deliverables && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden bg-card border border-border/50 rounded-2xl p-8 hover:border-accent/30 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:blur-xl transition-all duration-300" />
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <FileText size={20} className="text-accent" strokeWidth={2} />
                      </div>
                      <h3 className="text-h4 font-black text-foreground">Deliverables</h3>
                    </div>
                    <div className="space-y-3">
                      {task.deliverables.split('\n').map((line, idx) =>
                        line.trim() && (
                          <div key={idx} className="flex gap-3">
                            <CheckCircle2 size={16} className="text-accent mt-0.5 flex-shrink-0" strokeWidth={2} />
                            <p className="text-sm text-muted-foreground/80 leading-relaxed">{line.replace(/^[-•]\s*/, '')}</p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>

        {/* Submission Form - Modern Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 border border-primary/20 rounded-3xl p-10"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full -ml-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mb-32 blur-3xl" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <CheckCircle2 size={28} className="text-primary" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-h3 font-black text-foreground">Submit Your Work</h2>
                <p className="text-sm text-muted-foreground mt-1">Share your solution and get feedback from mentors</p>
              </div>
            </div>
            {task.submissionStatus && task.submissionStatus !== 'Not Started' ? (
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center space-y-6">
                <div className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center mx-auto",
                  task.submissionStatus === 'Submitted' ? "bg-amber-500/10 text-amber-500" :
                    task.submissionStatus === 'Approved' ? "bg-emerald-500/10 text-emerald-500" :
                      "bg-rose-500/10 text-rose-500"
                )}>
                  {task.submissionStatus === 'Submitted' ? <Clock size={32} /> :
                    task.submissionStatus === 'Approved' ? <CheckCircle2 size={32} /> :
                      <AlertCircle size={32} />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {task.submissionStatus === 'Submitted' ? 'Submission Pending' :
                      task.submissionStatus === 'Approved' ? 'Mission Success' :
                        'Mission Failed'}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto leading-relaxed">
                    {task.submissionStatus === 'Submitted' ? "Your work is currently under review by the mentor. You'll be notified once the evaluation is complete." :
                      task.submissionStatus === 'Approved' ? "Congratulations! Your submission has been approved. You've earned your story points and completed the mission." :
                        "Unfortunately, your submission did not meet the required criteria. This task is now closed for revisions."}
                  </p>
                </div>

                {task.feedback && (
                  <div className="max-w-md mx-auto p-5 rounded-2xl bg-white/5 border border-white/10 text-left">
                    <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <MessageSquare size={12} /> Mentor Feedback
                    </p>
                    <p className="text-sm text-slate-300 italic">"{task.feedback}"</p>
                  </div>
                )}

                {task.submissionUrl && (
                  <div className="max-w-md mx-auto p-4 rounded-xl bg-white/5 border border-white/10 text-left mt-6">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <ExternalLink size={12} /> Your Final Submission
                    </p>
                    <a href={task.submissionUrl} target="_blank" className="text-xs text-indigo-400 font-mono truncate block hover:underline">
                      {task.submissionUrl}
                    </a>
                  </div>
                )}

                <Link href="/student/applied-tasks" className="block mt-6">
                  <span className="text-xs text-primary hover:underline cursor-pointer font-bold uppercase tracking-widest">View All Applications</span>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Submission URL */}
                <div>
                  <label htmlFor="submission-url" className="block text-sm font-black text-foreground mb-3 uppercase tracking-wider">
                    📎 Submission Link *
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />
                    <div className="relative flex items-center gap-3 px-4 py-3.5 bg-card border border-border/50 rounded-xl group-hover:border-primary/30 transition-all duration-300 focus-within:ring-2 focus-within:ring-primary/20">
                      <LinkIcon size={18} className="text-muted-foreground/50 flex-shrink-0" strokeWidth={1.5} />
                      <input
                        id="submission-url"
                        type="url"
                        placeholder="https://github.com/yourusername/project"
                        value={submissionUrl}
                        onChange={(e) => setSubmissionUrl(e.target.value)}
                        required
                        className="flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground/40"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-muted-foreground/60 mt-2.5 uppercase tracking-wider font-medium">
                    💡 GitHub repo, Google Drive, Figma file, or any public project link
                  </p>
                </div>

                {/* Submission Notes */}
                <div>
                  <label htmlFor="submission-notes" className="block text-sm font-black text-foreground mb-3 uppercase tracking-wider">
                    📝 Additional Notes (Optional)
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />
                    <textarea
                      id="submission-notes"
                      placeholder="Explain your approach, highlight key features, mention any challenges you overcame..."
                      value={submissionNotes}
                      onChange={(e) => setSubmissionNotes(e.target.value)}
                      rows={5}
                      className="relative w-full px-4 py-3 bg-card border border-border/50 rounded-xl text-sm font-medium outline-none transition-all duration-300 placeholder:text-muted-foreground/40 group-hover:border-primary/30 focus:ring-2 focus:ring-primary/20 resize-none"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={submitting || !submissionUrl.trim()}
                    className="flex-1 relative overflow-hidden h-13 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 disabled:from-emerald-600/50 disabled:to-emerald-500/50 disabled:cursor-not-allowed text-white font-black uppercase text-[10px] tracking-wider flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 disabled:scale-100 disabled:hover:shadow-none group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex items-center gap-2">
                      {submitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={16} strokeWidth={2} /> Submit Task
                        </>
                      )}
                    </div>
                  </button>
                  <Link href="/student/applied-tasks">
                    <button
                      type="button"
                      className="h-13 px-8 rounded-xl bg-card border border-border/50 text-foreground font-black uppercase text-[10px] tracking-wider hover:bg-secondary/50 hover:border-border transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      Cancel
                    </button>
                  </Link>
                </div>
                </form>
            )}
          </div>
        </motion.div>

        {/* Information Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border border-blue-500/20 rounded-2xl p-6 group hover:border-blue-500/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full -mr-8 -mt-8 blur-2xl group-hover:blur-xl transition-all" />
            <div className="relative">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <Lightbulb size={16} className="text-blue-600" strokeWidth={2} />
                </div>
                <p className="font-black text-sm text-blue-900 dark:text-blue-200">Pro Tip</p>
              </div>
              <p className="text-[12px] text-blue-900/70 dark:text-blue-200/70 leading-relaxed">
                Include a clear README and documentation in your submission
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-purple-500/10 to-pink-500/5 border border-purple-500/20 rounded-2xl p-6 group hover:border-purple-500/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full -mr-8 -mt-8 blur-2xl group-hover:blur-xl transition-all" />
            <div className="relative">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <BarChart3 size={16} className="text-purple-600" strokeWidth={2} />
                </div>
                <p className="font-black text-sm text-purple-900 dark:text-purple-200">Quality Matters</p>
              </div>
              <p className="text-[12px] text-purple-900/70 dark:text-purple-200/70 leading-relaxed">
                Code quality & documentation impact mentor evaluation
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 rounded-2xl p-6 group hover:border-amber-500/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full -mr-8 -mt-8 blur-2xl group-hover:blur-xl transition-all" />
            <div className="relative">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <Users size={16} className="text-amber-600" strokeWidth={2} />
                </div>
                <p className="font-black text-sm text-amber-900 dark:text-amber-200">Get Feedback</p>
              </div>
              <p className="text-[12px] text-amber-900/70 dark:text-amber-200/70 leading-relaxed">
                Mentors will review and provide constructive feedback
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
