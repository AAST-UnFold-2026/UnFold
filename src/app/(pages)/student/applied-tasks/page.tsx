'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import {
  Search, ChevronDown, CheckCircle2, Clock, XCircle,
  ExternalLink, Calendar, Building2, Target, Filter,
  ChevronRight, ArrowRight, ArrowUpRight, Upload, X, Loader2,
  Link as LinkIcon, Code
} from '@/lib/icons';
import { apiGetAppliedTasks, apiSubmitWork } from '@/services/task.services';
import { resolveAvatarUrl } from '@/services/profile.services';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { toast } from 'sonner';

type ApplicationStatus = 'Accepted' | 'Pending' | 'Rejected';

interface AppliedTask {
  id: string;
  applicationId: string;
  title: string;
  company: string;
  companyInitials: string;
  companyLogoUrl?: string;
  appliedAt: string;
  status: ApplicationStatus;
  stage: number;
  submissionStatus: string;
}

const STATUS_CFG: Record<ApplicationStatus, { color: string; icon: any; label: string }> = {
  Accepted: { color: 'var(--success)', icon: CheckCircle2, label: 'Accepted' },
  Pending: { color: 'var(--warning)', icon: Clock, label: 'Pending' },
  Rejected: { color: 'var(--error)', icon: XCircle, label: 'Rejected' },
};

export default function AppliedTasksPage() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [tasks, setTasks] = useState<AppliedTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus | 'All Status'>('All Status');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [submitModal, setSubmitModal] = useState<{ applicationId: string; taskTitle: string } | null>(null);
  const [submitUrl, setSubmitUrl] = useState('');
  const [submitText, setSubmitText] = useState('');
  const [submitMode, setSubmitMode] = useState<'url' | 'paste'>('url');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await apiGetAppliedTasks();
      // Map backend data to frontend interface
      const mapped = data.map((app: any) => {
        const companyName = app.taskId?.companyId?.firstName || 'Company';
        const rawAvatarUrl = app.taskId?.companyId?.avatarUrl;
        const companyLogoUrl = resolveAvatarUrl(rawAvatarUrl) || undefined;
        const companyInitials = companyName.split(' ').slice(0, 2).map((w: string) => w[0]).join('').toUpperCase();
        return {
          id: app.taskId?._id || app._id,
          applicationId: app._id,
          title: app.taskId?.title || 'Untitled Task',
          company: companyName,
          companyInitials,
          companyLogoUrl,
          appliedAt: new Date(app.appliedAt).toLocaleDateString('en-GB'),
          status: app.status,
          submissionStatus: app.submissionStatus || 'Not Started',
          stage: app.submissionStatus === 'Approved' || app.submissionStatus === 'Rejected' ? 4 :
                 app.submissionStatus === 'Submitted' ? 3 :
                 app.status === 'Accepted' ? 2 : 1
        };
      });
      setTasks(mapped);
    } catch (err) {
      console.error("Failed to fetch applications", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitWork = async () => {
    if (!submitModal) return;
    if (submitMode === 'url' && !submitUrl.trim()) {
      toast.error('Please enter a GitHub URL.');
      return;
    }
    if (submitMode === 'paste' && !submitText.trim()) {
      toast.error('Please paste your code.');
      return;
    }
    setSubmitting(true);
    try {
      await apiSubmitWork(submitModal.applicationId, {
        submissionUrl: submitMode === 'url' ? submitUrl.trim() : undefined,
        submissionNotes: submitMode === 'paste' ? submitText.trim() : undefined,
      });
      toast.success('Work submitted successfully!');
      setSubmitModal(null);
      setSubmitUrl('');
      setSubmitText('');
      fetchApplications();
    } catch (err: any) {
      toast.error(err.message || 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted) return <div className="min-h-screen bg-background" />;

  const isDark = resolvedTheme === 'dark';

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = selectedStatus === 'All Status' || task.status === selectedStatus;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.company.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = {
    total: tasks.length,
    accepted: tasks.filter(t => t.status === 'Accepted').length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    rate: tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'Accepted').length / tasks.length) * 100) : 0
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 font-body pb-20">

      {/* ── Submit Work Modal ── */}
      <AnimatePresence>
        {submitModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSubmitModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              transition={{ ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-overlay p-8 space-y-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Submit Work</span>
                  <h2 className="text-xl font-black text-foreground mt-1 tracking-tight">{submitModal.taskTitle}</h2>
                </div>
                <button onClick={() => setSubmitModal(null)} className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
                  <X size={18} />
                </button>
              </div>

              {/* Mode toggle */}
              <div className="flex gap-2 p-1 bg-secondary rounded-xl">
                {(['url', 'paste'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setSubmitMode(mode)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-[0.3em] transition-all ${
                      submitMode === mode ? 'bg-card text-foreground shadow-raised' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {mode === 'url' ? <><LinkIcon size={13} /> GitHub URL</> : <><Code size={13} /> Paste Code</>}
                  </button>
                ))}
              </div>

              {submitMode === 'url' ? (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Repository or File URL</label>
                  <input
                    type="url"
                    value={submitUrl}
                    onChange={(e) => setSubmitUrl(e.target.value)}
                    placeholder="https://github.com/you/repo or a raw file URL"
                    className="w-full h-11 px-4 bg-secondary border border-border rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary/50 outline-none transition-all placeholder:text-muted-foreground/30"
                  />
                  <p className="text-[10px] text-muted-foreground/50">GitHub repo, file, or Gist links are all supported.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Paste Your Code</label>
                  <textarea
                    value={submitText}
                    onChange={(e) => setSubmitText(e.target.value)}
                    placeholder="Paste your code or solution here..."
                    rows={10}
                    className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm font-mono focus:ring-2 focus:ring-primary/20 focus:border-primary/50 outline-none transition-all placeholder:text-muted-foreground/30 resize-none"
                  />
                </div>
              )}

              <button
                onClick={handleSubmitWork}
                disabled={submitting}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl text-[11px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                {submitting ? 'Submitting...' : 'Submit Work'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Architecture */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute inset-0 opacity-[0.03] ${isDark ? 'invert' : ''}`}
          style={{ backgroundImage: `radial-gradient(var(--primary) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">

        {/* ── Precision Header ── */}
        <div className="pt-24 pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-secondary border border-border text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em] mb-8 shadow-sm">
                <Target size={12} className="text-primary" /> Applied Tasks
              </span>
              <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-black tracking-tight leading-[1.05] mb-8 text-foreground">
                Track your <br />
                <span className="bg-gradient-to-r from-primary via-violet-500 to-accent bg-clip-text text-transparent tracking-tighter">Applications</span>
              </h1>
              <p className="text-muted-foreground text-body-lg max-w-md font-medium leading-relaxed">
                A high-precision overview of your active applications and career milestones.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="grid grid-cols-2 gap-3 w-full lg:w-auto">
              <StatCard label="Submissions" value={stats.total} />
              <StatCard label="Success Rate" value={`${stats.rate}%`} />
            </motion.div>
          </div>
        </div>

        {/* ── Advanced Filter Bar ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 border-y border-border/40 mb-12 sticky top-0 z-40 bg-background/80 backdrop-blur-xl">
          <div className="relative flex-1 max-w-lg">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/40" />
            <input
              type="text"
              placeholder="Search by company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 bg-secondary/50 border border-border rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary/50 outline-none transition-all placeholder:text-muted-foreground/30"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.4em] mr-2">Filter</span>
            <div className="relative">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="h-12 px-6 rounded-xl bg-card border border-border flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-secondary transition-all shadow-raised"
              >
                {selectedStatus}
                <ChevronDown size={14} className={`transition-transform duration-normal ease-default ${isFilterOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isFilterOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-card border border-border shadow-2xl z-50 rounded-xl overflow-hidden backdrop-blur-md"
                  >
                    {(['All Status', 'Accepted', 'Pending', 'Rejected'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => {
                          setSelectedStatus(status);
                          setIsFilterOpen(false);
                        }}
                        className={`w-full px-5 py-3.5 text-left text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:bg-primary/10 ${selectedStatus === status ? 'text-primary bg-primary/5' : 'text-foreground/60'
                          }`}
                      >
                        {status}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── Density Feed ── */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task, i) => (
                <FeedApplicationCard
                  key={task.id}
                  task={task}
                  index={i}
                  isDark={isDark}
                  onSubmit={() => setSubmitModal({ applicationId: task.applicationId, taskTitle: task.title })}
                />
              ))
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="py-24 text-center border border-dashed border-border/60 rounded-2xl">
                <p className="text-[10px] font-black text-muted-foreground/30 uppercase tracking-[0.4em]">No matching entries found.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-card border border-border rounded-xl px-8 py-5 flex flex-col min-w-[160px] shadow-raised group hover:shadow-floating transition-all duration-normal">
      <span className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.4em] mb-2">{label}</span>
      <span className="font-display text-3xl font-black tracking-tight text-foreground group-hover:text-primary transition-colors">{value}</span>
    </div>
  );
}

function FeedApplicationCard({ task, index, isDark, onSubmit }: { task: AppliedTask; index: number; isDark: boolean; onSubmit: () => void }) {
  const cfg = task.submissionStatus === 'Rejected' ? STATUS_CFG['Rejected'] : STATUS_CFG[task.status];
  const Icon = cfg.icon;
  const [isStarting, setIsStarting] = React.useState(false);
  const router = useRouter();

  const playTick = () => import('@/utils/audio').then(m => m.playTick());
  const playClick = () => import('@/utils/audio').then(m => m.playClick());

  const handleStartTask = async () => {
    playClick();
    setIsStarting(true);
    // Navigate to start task page
    router.push(`/student/submit-task/${task.id}`);
  };
  const canSubmit = task.status === 'Accepted' && task.submissionStatus === 'not_submitted';
  const alreadySubmitted = task.submissionStatus === 'submitted' || task.submissionStatus === 'reviewed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={playTick}
      className="group relative w-full rounded-xl bg-card border border-border/50 hover:bg-secondary/40 hover:border-border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col md:flex-row md:items-center justify-between p-5 gap-6"
    >
      {/* Dynamic Accent Line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 opacity-0 group-hover:opacity-100 transition-all duration-300"
        style={{ backgroundColor: cfg.color }}
      />

      {/* Left: Company & Title */}
      <div className="flex items-center gap-6 md:w-1/3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center relative shrink-0 border border-border/40 bg-secondary overflow-hidden"
          style={{ color: cfg.color }}
        >
          {task.companyLogoUrl ? (
            <img src={task.companyLogoUrl} alt={task.company} className="w-full h-full object-cover" />
          ) : task.companyInitials ? (
            <span className="text-sm font-black" style={{ color: cfg.color }}>{task.companyInitials}</span>
          ) : (
            <Building2 size={24} strokeWidth={1.5} />
          )}
        </div>
        <div>
          <h3 className="text-h4 font-bold text-foreground tracking-tight mb-1.5 group-hover:text-primary transition-colors">{task.title}</h3>
          <div className="flex items-center gap-3 text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.2em]">
            <span>{task.company}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="flex items-center gap-1"><Calendar size={12} /> {task.appliedAt}</span>
          </div>
        </div>
      </div>

      {/* Center: Progress & Status */}
      <div className="hidden md:flex flex-col gap-2 md:w-1/3">
        <div className="flex justify-between items-center mb-1 px-1">
          <span className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">
            {task.submissionStatus !== 'Not Started' ? `Task: ${task.submissionStatus}` : cfg.label}
          </span>
          <span className="text-[10px] font-bold text-primary tracking-widest">STAGE {task.stage}/4</span>
        </div>
        <div className="flex gap-1.5 h-1">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`flex-1 rounded-full transition-all duration-700 ${s <= task.stage
                ? (task.status === 'Rejected' || task.submissionStatus === 'Rejected') && s === task.stage ? 'bg-error' : 'bg-primary'
                : 'bg-secondary'
              }`} />
          ))}
        </div>
        {alreadySubmitted && (
          <span className="inline-flex items-center gap-1.5 mt-1 text-[10px] font-black uppercase tracking-widest" style={{ color: 'var(--success)' }}>
            <CheckCircle2 size={11} /> Work Submitted
          </span>
        )}
      </div>

      {/* Right: Actions & CTA */}
      <div className="flex items-center justify-between md:justify-end gap-12 md:w-1/3 relative">
        <div className="flex flex-col items-start md:items-end gap-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/30">Status</span>
          <span className="text-lg font-bold text-foreground tracking-tight">
            {task.submissionStatus === 'Submitted' ? 'Pending Review' :
             task.submissionStatus === 'Approved' ? 'Task Approved' :
             task.submissionStatus === 'Rejected' ? 'Not Approved' :
             task.status === 'Accepted' ? 'Task Active' :
             task.status === 'Rejected' ? 'Application Rejected' : 'Application Pending'}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="relative w-32 h-10 flex items-center justify-end">
          {task.status === 'Accepted' ? (
            <button
              onClick={(e) => { e.stopPropagation(); handleStartTask(); }}
              disabled={isStarting}
              className={cn(
                "absolute right-0 h-10 px-4 rounded-lg text-white text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hover:scale-105 active:scale-95 z-10 disabled:opacity-50",
                task.submissionStatus === 'Rejected' ? "bg-destructive hover:bg-destructive/90" :
                task.submissionStatus === 'Submitted' ? "bg-warning hover:bg-warning/90" :
                "bg-success hover:bg-success/90"
              )}
            >
              {isStarting ? '...' : (['Submitted', 'Approved', 'Rejected'].includes(task.submissionStatus) ? 'Review Feedback' : 'Start Task')} 
            </button>
          ) : (
            <Link href={`/student/tasks-details?id=${task.id}`}>
              <button
                onClick={(e) => { e.stopPropagation(); playClick(); }}
                className="absolute right-0 h-10 px-4 rounded-lg bg-primary text-white text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hover:scale-105 active:scale-95 z-10"
              >
                Details <ArrowUpRight size={14} />
              </button>
            </Link>
          )}

          {/* Fallback chevron */}
          <div className="absolute right-0 opacity-100 group-hover:opacity-0 group-hover:-translate-x-4 transition-all duration-300 text-muted-foreground/20">
            <ChevronRight size={20} />
          </div>
        </div>
      </div>

      {/* Subtle hover glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 blur-[120px] opacity-0 group-hover:opacity-[0.08] pointer-events-none transition-opacity duration-700"
        style={{ backgroundColor: cfg.color }}
      />
    </motion.div>
  );
}
