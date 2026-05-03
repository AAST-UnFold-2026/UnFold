'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useSession } from 'next-auth/react';
import {
  ArrowLeft, Clock, AlertCircle, CheckCircle2,
  FileText, Building2, Target, Link as LinkIcon, Zap,
  Users, BarChart3, Lightbulb, ExternalLink, MessageSquare, Calendar,
} from '@/lib/icons';
import { apiGetTaskById, apiSubmitTask } from '@/services/task.services';
import { resolveAvatarUrl } from '@/services/profile.services';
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
    avatarUrl?: string;
  };
  companyLogoUrl?: string;
  companyInitials?: string;
  createdAt: string;
  deadline?: string;
  submissionStatus?: string;
  submissionUrl?: string;
  submissionNotes?: string;
  feedback?: string;
}

export default function SubmitTaskPage() {
  const params = useParams();
  const taskId = params.id as string;
  const { resolvedTheme } = useTheme();
  useSession();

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
      const companyName = data.companyId?.firstName || '';
      const companyInitials = companyName.split(' ').slice(0, 2).map((w: string) => w[0]).join('').toUpperCase();
      const companyLogoUrl = resolveAvatarUrl(data.companyId?.avatarUrl) || undefined;
      setTask({ ...data, companyLogoUrl, companyInitials });
      if (data.submissionUrl) setSubmissionUrl(data.submissionUrl);
      if (data.submissionNotes) setSubmissionNotes(data.submissionNotes);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load task details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!submissionUrl.trim()) {
      toast.error('Please provide a submission URL or file link');
      return;
    }
    try {
      setSubmitting(true);
      await apiSubmitTask(taskId, submissionUrl.trim(), submissionNotes.trim());
      toast.success('Task submitted successfully!');
      setSubmissionUrl('');
      setSubmissionNotes('');
      setTimeout(() => { window.location.href = '/student/applied-tasks'; }, 1500);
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
        <div className="text-center space-y-4">
          <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto" />
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Loading</p>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-6">
        <AlertCircle size={40} className="text-error" />
        <div className="text-center max-w-md">
          <h1 className="font-display text-h2 font-black tracking-tight mb-2">Task Not Found</h1>
          <p className="text-muted-foreground font-medium mb-8">The task you're looking for doesn't exist or has been removed.</p>
          <Link href="/student/applied-tasks">
            <button className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-primary text-primary-foreground font-black uppercase text-[10px] tracking-[0.3em] hover:bg-primary/90 transition-colors">
              <ArrowLeft size={14} /> Back to Tasks
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const isDark = resolvedTheme === 'dark';
  const companyDisplayName = [task.companyId?.firstName, task.companyId?.lastName].filter(Boolean).join(' ');

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 font-body pb-24">

      {/* Dot-grid background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className={`absolute inset-0 opacity-[0.03] ${isDark ? 'invert' : ''}`}
          style={{ backgroundImage: `radial-gradient(var(--primary) 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="max-w-[1000px] mx-auto px-8 relative z-10">

        {/* ── Header ── */}
        <div className="pt-24 pb-12">
          <Link href="/student/applied-tasks">
            <button className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-black text-[10px] uppercase tracking-[0.4em] mb-12 transition-colors group">
              <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" /> Applications
            </button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >


            {/* Company + meta row */}
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <div className="w-7 h-7 rounded-lg border border-border/60 bg-secondary overflow-hidden flex items-center justify-center flex-shrink-0">
                {task.companyLogoUrl ? (
                  <img src={task.companyLogoUrl} alt={companyDisplayName} className="w-full h-full object-cover" />
                ) : task.companyInitials ? (
                  <span className="text-[9px] font-black text-primary">{task.companyInitials}</span>
                ) : (
                  <Building2 size={12} className="text-muted-foreground" />
                )}
              </div>
              <span className="text-[10px] font-black text-muted-foreground/70 uppercase tracking-[0.3em]">
                {companyDisplayName || 'Company'}
              </span>
              {task.deadline && (
                <>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span className="flex items-center gap-1.5 text-[10px] font-black text-muted-foreground/50 uppercase tracking-[0.3em]">
                    <Calendar size={10} />
                    Due {new Date(task.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </>
              )}
              {task.timeline && (
                <>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span className="flex items-center gap-1.5 text-[10px] font-black text-muted-foreground/50 uppercase tracking-[0.3em]">
                    <Clock size={10} /> {task.timeline}
                  </span>
                </>
              )}
            </div>

            {/* Title */}
            <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-black tracking-tight leading-[1.05] text-foreground mb-5">
              {task.title}
            </h1>
            <p className="text-muted-foreground max-w-2xl font-medium leading-relaxed">
              {task.description || 'Complete this task and showcase your skills to the company.'}
            </p>
          </motion.div>
        </div>

        {/* ── Task Detail Cards ── */}
        {(task.scope || task.timeline || task.deadline || task.responsibilities || task.deliverables) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 space-y-4"
          >
            {/* Scope + metrics sidebar */}
            {(task.scope || task.timeline || task.deadline) && (
              <div className={cn(
                "grid gap-4",
                task.scope && (task.timeline || task.deadline) ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1"
              )}>
                {task.scope && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={cn(
                      "group bg-card border border-border/50 rounded-2xl p-7 hover:border-primary/30 transition-all duration-300",
                      (task.timeline || task.deadline) && "lg:col-span-2"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/10 flex items-center justify-center">
                        <Target size={15} className="text-primary" />
                      </div>
                      <h3 className="text-[10px] font-black text-foreground uppercase tracking-[0.4em]">Technical Scope</h3>
                    </div>
                    <div className="space-y-2">
                      {task.scope.split('\n').map((line, idx) =>
                        line.trim() && <p key={idx} className="text-sm text-muted-foreground leading-relaxed">{line}</p>
                      )}
                    </div>
                  </motion.div>
                )}

                {(task.timeline || task.deadline) && (
                  <div className="space-y-3">
                    {task.timeline && (
                      <div className="bg-card border border-border/50 rounded-xl p-5 hover:border-primary/30 transition-all">
                        <p className="text-[9px] font-black text-muted-foreground/50 uppercase tracking-[0.4em] mb-2 flex items-center gap-1.5">
                          <Clock size={9} className="text-primary" /> Timeline
                        </p>
                        <p className="text-sm font-bold text-foreground">{task.timeline}</p>
                      </div>
                    )}
                    {task.deadline && (
                      <div className="bg-warning/5 border border-warning/20 rounded-xl p-5">
                        <p className="text-[9px] font-black text-warning/70 uppercase tracking-[0.4em] mb-2 flex items-center gap-1.5">
                          <Zap size={9} /> Deadline
                        </p>
                        <p className="text-sm font-bold text-foreground">
                          {new Date(task.deadline).toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Responsibilities & Deliverables */}
            {(task.responsibilities || task.deliverables) && (
              <div className={cn(
                "grid gap-4",
                task.responsibilities && task.deliverables ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
              )}>
                {task.responsibilities && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="group bg-card border border-border/50 rounded-2xl p-7 hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/10 flex items-center justify-center">
                        <Target size={15} className="text-primary" />
                      </div>
                      <h3 className="text-[10px] font-black text-foreground uppercase tracking-[0.4em]">Responsibilities</h3>
                    </div>
                    <div className="space-y-2.5">
                      {task.responsibilities.split('\n').map((line, idx) =>
                        line.trim() && (
                          <div key={idx} className="flex gap-3 items-start">
                            <div className="w-1 h-1 rounded-full bg-primary mt-[9px] flex-shrink-0" />
                            <p className="text-sm text-muted-foreground leading-relaxed">{line.replace(/^[-•]\s*/, '')}</p>
                          </div>
                        )
                      )}
                    </div>
                  </motion.div>
                )}

                {task.deliverables && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="group bg-card border border-border/50 rounded-2xl p-7 hover:border-accent/30 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/10 flex items-center justify-center">
                        <FileText size={15} className="text-accent" />
                      </div>
                      <h3 className="text-[10px] font-black text-foreground uppercase tracking-[0.4em]">Deliverables</h3>
                    </div>
                    <div className="space-y-2.5">
                      {task.deliverables.split('\n').map((line, idx) =>
                        line.trim() && (
                          <div key={idx} className="flex gap-3 items-start">
                            <CheckCircle2 size={13} className="text-accent mt-[3px] flex-shrink-0" strokeWidth={2} />
                            <p className="text-sm text-muted-foreground leading-relaxed">{line.replace(/^[-•]\s*/, '')}</p>
                          </div>
                        )
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* Section divider */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.4em] whitespace-nowrap">Submit Work</span>
          <div className="flex-1 h-px bg-border/40" />
        </div>

        {/* ── Submission Form ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="bg-card border border-border/50 rounded-2xl p-8">
            {task.submissionStatus && !['Not Started', 'not_submitted'].includes(task.submissionStatus) ? (
              <div className="space-y-5">
                {/* Status banner */}
                <div className={cn(
                  "flex items-center gap-4 p-5 rounded-xl border",
                  task.submissionStatus === 'Submitted' ? "bg-warning/5 border-warning/20" :
                  task.submissionStatus === 'Approved'  ? "bg-success/5 border-success/20" :
                                                          "bg-error/5 border-error/20"
                )}>
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    task.submissionStatus === 'Submitted' ? "bg-warning/10 text-warning" :
                    task.submissionStatus === 'Approved'  ? "bg-success/10 text-success" :
                                                            "bg-error/10 text-error"
                  )}>
                    {task.submissionStatus === 'Submitted' ? <Clock size={18} /> :
                     task.submissionStatus === 'Approved'  ? <CheckCircle2 size={18} /> :
                                                             <AlertCircle size={18} />}
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground mb-0.5">
                      {task.submissionStatus === 'Submitted' ? 'Pending Review' :
                       task.submissionStatus === 'Approved'  ? 'Task Approved'  : 'Not Approved'}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {task.submissionStatus === 'Submitted'
                        ? 'Your work is under review. You can still update your submission below.'
                        : task.submissionStatus === 'Approved'
                        ? 'Your submission was approved. Well done.'
                        : "Your submission didn't meet the criteria. Review the feedback below."}
                    </p>
                  </div>
                </div>

                {/* Feedback */}
                {task.feedback && (
                  <div className="p-5 rounded-xl bg-secondary border border-border/50 space-y-2">
                    <p className="text-[9px] font-black text-muted-foreground/50 uppercase tracking-[0.4em] flex items-center gap-1.5">
                      <MessageSquare size={10} /> Mentor Feedback
                    </p>
                    <p className="text-sm text-foreground font-medium leading-relaxed">"{task.feedback}"</p>
                  </div>
                )}

                {/* Current submission link */}
                {task.submissionUrl && (
                  <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-secondary border border-border/50">
                    <div className="min-w-0">
                      <p className="text-[9px] font-black text-muted-foreground/50 uppercase tracking-[0.4em] mb-1">Current Submission</p>
                      <p className="text-xs text-primary font-mono truncate">{task.submissionUrl}</p>
                    </div>
                    <a href={task.submissionUrl} target="_blank" rel="noreferrer"
                      className="shrink-0 w-8 h-8 rounded-lg bg-card border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors">
                      <ExternalLink size={13} />
                    </a>
                  </div>
                )}

                {/* Update form (Submitted state only) */}
                {task.submissionStatus === 'Submitted' && (
                  <form onSubmit={handleSubmit} className="space-y-5 pt-5 border-t border-border/40">
                    <p className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-[0.4em]">Update Submission</p>
                    <div>
                      <label htmlFor="submission-url" className="block text-[9px] font-black text-muted-foreground/60 uppercase tracking-[0.3em] mb-2">
                        Submission Link
                      </label>
                      <div className="flex items-center gap-3 h-11 px-4 bg-secondary border border-border/50 rounded-xl hover:border-primary/30 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                        <LinkIcon size={13} className="text-muted-foreground/40 shrink-0" />
                        <input id="submission-url" type="url"
                          placeholder="https://github.com/you/project"
                          value={submissionUrl} onChange={(e) => setSubmissionUrl(e.target.value)}
                          className="flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground/30" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="submission-notes" className="block text-[9px] font-black text-muted-foreground/60 uppercase tracking-[0.3em] mb-2">
                        Notes (optional)
                      </label>
                      <textarea id="submission-notes" rows={3}
                        placeholder="Explain your approach or highlight what changed…"
                        value={submissionNotes} onChange={(e) => setSubmissionNotes(e.target.value)}
                        className="w-full px-4 py-3 bg-secondary border border-border/50 rounded-xl text-sm font-medium outline-none transition-all placeholder:text-muted-foreground/30 hover:border-primary/30 focus:ring-2 focus:ring-primary/20 resize-none" />
                    </div>
                    <button type="submit"
                      disabled={submitting || !submissionUrl.trim()}
                      className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-primary-foreground font-black uppercase text-[10px] tracking-[0.3em] flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                      {submitting
                        ? <><div className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" /> Updating…</>
                        : <><CheckCircle2 size={14} /> Update Submission</>}
                    </button>
                  </form>
                )}

                <Link href="/student/applied-tasks">
                  <span className="text-[10px] text-primary hover:underline font-black uppercase tracking-[0.3em] cursor-pointer">
                    View all applications
                  </span>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="submission-url" className="block text-[9px] font-black text-muted-foreground/60 uppercase tracking-[0.3em] mb-2">
                    Submission Link <span className="text-error normal-case">*</span>
                  </label>
                  <div className="flex items-center gap-3 h-11 px-4 bg-secondary border border-border/50 rounded-xl hover:border-primary/30 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                    <LinkIcon size={13} className="text-muted-foreground/40 shrink-0" />
                    <input id="submission-url" type="url" required
                      placeholder="https://github.com/you/project"
                      value={submissionUrl} onChange={(e) => setSubmissionUrl(e.target.value)}
                      className="flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground/30" />
                  </div>
                  <p className="text-[10px] text-muted-foreground/40 mt-2 font-medium">
                    GitHub, Google Drive, Figma, or any public link
                  </p>
                </div>

                <div>
                  <label htmlFor="submission-notes" className="block text-[9px] font-black text-muted-foreground/60 uppercase tracking-[0.3em] mb-2">
                    Additional Notes <span className="normal-case text-muted-foreground/30 font-medium">(optional)</span>
                  </label>
                  <textarea id="submission-notes" rows={5}
                    placeholder="Explain your approach, highlight key features, mention challenges you overcame…"
                    value={submissionNotes} onChange={(e) => setSubmissionNotes(e.target.value)}
                    className="w-full px-4 py-3 bg-secondary border border-border/50 rounded-xl text-sm font-medium outline-none transition-all placeholder:text-muted-foreground/30 hover:border-primary/30 focus:ring-2 focus:ring-primary/20 resize-none" />
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit"
                    disabled={submitting || !submissionUrl.trim()}
                    className="flex-1 h-12 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-primary-foreground font-black uppercase text-[10px] tracking-[0.3em] flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                    {submitting
                      ? <><div className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" /> Submitting…</>
                      : <><CheckCircle2 size={14} /> Submit Work</>}
                  </button>
                  <Link href="/student/applied-tasks">
                    <button type="button"
                      className="h-12 px-8 rounded-xl bg-secondary border border-border/50 text-muted-foreground font-black uppercase text-[10px] tracking-[0.3em] hover:text-foreground hover:border-border transition-all active:scale-[0.98]">
                      Cancel
                    </button>
                  </Link>
                </div>
              </form>
            )}
          </div>
        </motion.div>

        {/* ── Tips ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 pb-4"
        >
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-2.5 mb-2">
              <Lightbulb size={13} className="text-primary" />
              <p className="text-[10px] font-black text-foreground uppercase tracking-[0.3em]">Pro Tip</p>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Include a clear README and documentation in your submission.
            </p>
          </div>

          <div className="bg-accent/5 border border-accent/20 rounded-xl p-5 hover:border-accent/40 transition-colors">
            <div className="flex items-center gap-2.5 mb-2">
              <BarChart3 size={13} className="text-accent" />
              <p className="text-[10px] font-black text-foreground uppercase tracking-[0.3em]">Quality Matters</p>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Code quality and documentation directly impact mentor evaluation.
            </p>
          </div>

          <div className="bg-warning/5 border border-warning/20 rounded-xl p-5 hover:border-warning/40 transition-colors">
            <div className="flex items-center gap-2.5 mb-2">
              <Users size={13} className="text-warning" />
              <p className="text-[10px] font-black text-foreground uppercase tracking-[0.3em]">Get Feedback</p>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Reviewers will provide constructive feedback on every submission.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
