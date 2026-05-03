'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  Rocket, Lock, CheckCircle2, Target, Users, Code2, Briefcase,
  Clock, ChevronRight, Star, Zap, Shield, Send, ArrowRight, Trophy
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  apiGetPhase2Status, apiGetBigProjects, apiApplyToBigProject,
  type BigProject, type Phase2Status
} from '@/services/bigproject.services';
import AgileBoard from './_components/AgileBoard';

const ROLE_ICONS: Record<string, any> = {
  frontend: Code2, backend: Shield, devops: Zap, fullstack: Star,
  mobile: Briefcase, data: Target, qa: CheckCircle2, design: Rocket, other: Users
};

const ROLE_COLORS: Record<string, string> = {
  frontend: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  backend: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  devops: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  fullstack: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  mobile: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  data: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  qa: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  design: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  other: 'text-gray-400 bg-gray-500/10 border-gray-500/20',
};

const DIFFICULTY_MAP: Record<string, { label: string; color: string }> = {
  beginner: { label: 'Beginner', color: 'text-emerald-400' },
  intermediate: { label: 'Intermediate', color: 'text-amber-400' },
  advanced: { label: 'Advanced', color: 'text-orange-400' },
  expert: { label: 'Expert', color: 'text-red-400' },
};

export default function EnterpriseProjectsPage() {
  const { data: session } = useSession();
  const [phase2, setPhase2] = useState<Phase2Status | null>(null);
  const [projects, setProjects] = useState<BigProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<BigProject | null>(null);
  const [applyRole, setApplyRole] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  useEffect(() => {
    Promise.all([
      apiGetPhase2Status(),
      apiGetBigProjects({ status: 'recruiting' }).catch(() => []),
    ]).then(([status, projs]) => {
      setPhase2(status);
      setProjects(projs);
    }).finally(() => setLoading(false));
  }, []);

  const handleApply = async () => {
    if (!selectedProject || !applyRole) return;
    setApplying(true);
    try {
      await apiApplyToBigProject(selectedProject._id, { desiredRole: applyRole, coverLetter });
      setShowApplyModal(false);
      setApplyRole('');
      setCoverLetter('');
      // Refresh
      const projs = await apiGetBigProjects({ status: 'recruiting' });
      setProjects(projs);
    } catch (err: any) {
      alert(err.message);
    }
    setApplying(false);
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Loading Phase 2...</p>
        </div>
      </div>
    );
  }

  // Phase 2 locked view
  if (phase2 && !phase2.unlocked) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-8"
        >
          <div className="w-24 h-24 rounded-3xl bg-muted/10 border border-border/30 flex items-center justify-center mx-auto">
            <Lock size={40} className="text-muted-foreground/40" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-foreground tracking-tight mb-2">Phase 2: Big Projects</h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Complete <span className="text-primary font-bold">{phase2.threshold}</span> microtasks to unlock access to collaborative projects.
            </p>
          </div>

          {/* Progress Ring */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-40 h-40">
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/20" />
                <circle
                  cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="8"
                  className="text-primary"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - phase2.progress / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-foreground">{phase2.completedTasks}</span>
                <span className="text-xs font-bold text-muted-foreground">/ {phase2.threshold}</span>
              </div>
            </div>
            <p className="text-sm font-bold text-muted-foreground">
              {phase2.threshold - phase2.completedTasks} more tasks to go!
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // Phase 2 unlocked view
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
            <CheckCircle2 size={12} /> Phase 2 Unlocked
          </div>
        </div>
        <h1 className="text-3xl font-black text-foreground tracking-tight">Enterprise Projects</h1>
        <p className="text-sm text-muted-foreground mt-1">Apply for collaborative projects and work with a team.</p>
      </motion.div>

      {/* Agile Board for Active Project */}
      {projects.find(p => p.teamMembers.some(m => m.userId?._id === (session?.user as any)?.id)) && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-black text-foreground tracking-tight">Your Active Project Board</h2>
          </div>
          <AgileBoard bigProjectId={projects.find(p => p.teamMembers.some(m => m.userId?._id === (session?.user as any)?.id))?._id || ''} />
        </section>
      )}

      {/* Project Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4">
            <Rocket size={48} className="text-muted-foreground/20" />
            <p className="text-lg font-bold text-muted-foreground/40">No projects available right now</p>
            <p className="text-sm text-muted-foreground/30">Check back soon for new opportunities!</p>
          </div>
        ) : (
          projects.map((project, idx) => {
            const totalSlots = project.requiredRoles.reduce((s, r) => s + r.count, 0);
            const filledSlots = project.teamMembers.length;
            const hasApplied = project.applications?.some(a => a.studentId?._id === (session?.user as any)?.id);

            return (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-6 rounded-3xl bg-card/30 border border-border/40 backdrop-blur-sm hover:border-primary/20 transition-all group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-black text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-xs font-bold text-muted-foreground mt-1 flex items-center gap-2">
                      <Briefcase size={12} /> {project.companyId?.firstName} {project.companyId?.lastName}
                      <span className={cn("font-black", DIFFICULTY_MAP[project.difficulty]?.color)}>
                        · {DIFFICULTY_MAP[project.difficulty]?.label}
                      </span>
                    </p>
                  </div>
                  {hasApplied && (
                    <span className="px-2 py-1 rounded-lg bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">Applied</span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack?.slice(0, 5).map(tech => (
                    <span key={tech} className="px-2 py-0.5 rounded-lg bg-muted/20 text-[10px] font-bold text-muted-foreground border border-border/30">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Role Slots */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.requiredRoles.map((slot, i) => {
                    const Icon = ROLE_ICONS[slot.role] || Users;
                    return (
                      <div key={i} className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold border", ROLE_COLORS[slot.role] || ROLE_COLORS.other)}>
                        <Icon size={12} />
                        {slot.count}x {slot.role}
                      </div>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border/20">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Users size={12} /> {filledSlots}/{totalSlots} filled</span>
                    {project.applicationDeadline && (
                      <span className="flex items-center gap-1"><Clock size={12} /> {new Date(project.applicationDeadline).toLocaleDateString()}</span>
                    )}
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground/30 group-hover:text-primary transition-colors" />
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setShowApplyModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-lg bg-card rounded-3xl border border-border/40 p-8 shadow-2xl"
            >
              <h2 className="text-xl font-black text-foreground mb-1">Apply for {selectedProject.title}</h2>
              <p className="text-sm text-muted-foreground mb-6">Select your desired role and write a brief cover letter.</p>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2 block">Desired Role</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.requiredRoles.map((slot, i) => (
                      <button
                        key={i}
                        onClick={() => setApplyRole(slot.role)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-sm font-bold border transition-all",
                          applyRole === slot.role
                            ? "bg-primary text-white border-primary"
                            : "bg-muted/10 text-muted-foreground border-border/40 hover:border-primary/30"
                        )}
                      >
                        {slot.role}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2 block">Cover Letter (optional)</label>
                  <textarea
                    value={coverLetter}
                    onChange={e => setCoverLetter(e.target.value)}
                    placeholder="Tell the mentor why you'd be great for this role..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-muted/10 border border-border/40 text-sm outline-none focus:border-primary/40 resize-none placeholder:text-muted-foreground/30"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setShowApplyModal(false)}
                    className="flex-1 h-12 rounded-xl bg-muted/10 text-muted-foreground font-bold text-sm border border-border/40 hover:bg-muted/20 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApply}
                    disabled={!applyRole || applying}
                    className="flex-1 h-12 rounded-xl bg-primary text-white font-black text-sm shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {applying ? 'Submitting...' : <><Send size={16} /> Apply</>}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Detail Drawer */}
      <AnimatePresence>
        {selectedProject && !showApplyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-end bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-xl h-full bg-card border-l border-border/40 p-8 overflow-y-auto"
            >
              <h2 className="text-2xl font-black text-foreground mb-2">{selectedProject.title}</h2>
              <p className="text-sm text-muted-foreground mb-6">{selectedProject.description}</p>

              <div className="space-y-6">
                {/* Partner Company Card */}
                <div className="p-5 rounded-2xl border border-border/40 bg-muted/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black text-lg">
                      {selectedProject.companyId?.firstName?.[0]}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Partner Company</p>
                      <h4 className="font-bold text-foreground">{selectedProject.companyId?.firstName} {selectedProject.companyId?.lastName}</h4>
                    </div>
                  </div>
                  <Link 
                    href={`/student/company/${selectedProject.companyId?._id}`}
                    className="h-10 px-4 rounded-xl bg-card border border-border/40 flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                  >
                    View Profile
                  </Link>
                </div>

                {/* Project Matrix */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center text-center">
                    <Trophy size={24} className="text-primary mb-2" />
                    <span className="text-xl font-black text-white">{selectedProject.scoreReward || 500} XP</span>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest mt-1">Completion Reward</span>
                  </div>
                  {selectedProject.certificateReward && (
                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center justify-center text-center">
                      <Shield size={24} className="text-emerald-400 mb-2" />
                      <span className="text-sm font-black text-white">Project Cert</span>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mt-1">Blockchain Verified</span>
                    </div>
                  )}
                </div>

                {selectedProject.projectTarget && (
                  <div>
                    <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Business Target</h3>
                    <div className="px-4 py-3 rounded-xl bg-muted/10 border border-border/20 text-sm font-medium text-foreground">
                      <Target size={14} className="inline mr-2 text-primary" /> {selectedProject.projectTarget}
                    </div>
                  </div>
                )}

                {selectedProject.benefits && selectedProject.benefits.length > 0 && (
                  <div>
                    <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3">Project Benefits</h3>
                    <div className="space-y-2">
                      {selectedProject.benefits.map((b, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Zap size={14} className="text-amber-400 shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack?.map(t => (
                      <span key={t} className="px-3 py-1 rounded-lg bg-primary/5 text-primary text-xs font-bold border border-primary/10">{t}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3">Open Roles & Responsibilities</h3>
                  <div className="space-y-4">
                    {selectedProject.requiredRoles.map((slot, i) => (
                      <div key={i} className="p-4 rounded-xl bg-muted/5 border border-border/20 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {React.createElement(ROLE_ICONS[slot.role] || Users, { size: 16, className: ROLE_COLORS[slot.role]?.split(' ')[0] })}
                            <span className="text-sm font-black text-foreground capitalize">{slot.role}</span>
                          </div>
                          <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded-lg">{slot.count} needed</span>
                        </div>

                        {slot.responsibilities && (
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {slot.responsibilities}
                          </p>
                        )}

                        {slot.tasks && slot.tasks.length > 0 && (
                          <div className="mt-2 pt-2 border-t border-white/5">
                            <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest block mb-1">Key Tasks</span>
                            <ul className="space-y-1">
                              {slot.tasks.map((task: string, tIdx: number) => (
                                <li key={tIdx} className="text-xs text-muted-foreground flex items-center gap-2">
                                  <div className="w-1 h-1 rounded-full bg-primary" /> {task}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3">Team ({selectedProject.teamMembers.length})</h3>
                  {selectedProject.teamMembers.length === 0 ? (
                    <p className="text-sm text-muted-foreground/40 italic">No team members yet</p>
                  ) : (
                    <div className="space-y-2">
                      {selectedProject.teamMembers.map((member, i) => (
                        <div key={i} className="flex items-center gap-3 p-2 rounded-xl bg-muted/5">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-black">
                            {member.userId?.firstName?.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-foreground">{member.userId?.firstName} {member.userId?.lastName}</p>
                            <p className="text-[10px] text-muted-foreground uppercase">{member.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setShowApplyModal(true)}
                  className="w-full h-14 rounded-2xl bg-primary text-white font-black text-sm shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowRight size={18} /> Apply for this Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
