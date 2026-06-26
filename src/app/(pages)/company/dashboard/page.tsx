"use client";

import React, { useState, useEffect, useRef } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Building2, Users, Briefcase, Plus, LayoutDashboard, BarChart3,
  MessageSquare, Calendar, Settings, MoreVertical, ChevronRight,
  TrendingUp, Clock, ArrowUpRight, Star, FileText, Loader2,
  Shield, Crown, Code2, Palette, UserCheck, BookOpen, Megaphone,
  Wrench, X, CheckCircle2, Sparkles, ChevronDown, Mail, Phone,
  Linkedin, ArrowLeft, UserPlus, Trash2, Globe, ChevronUp, Zap, Radio, Target,
  Search, Activity, History, ArrowRight, ShieldCheck, GraduationCap, Award,
  PencilLine, ExternalLink, FolderKanban, ClipboardList
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import Odometer from "@/components/common/odometer";
import { 
  apiGetTasks, 
  apiGetApplicationsForTask, 
  apiUpdateApplicationStatus, 
  apiGetCompanyApplications,
  apiDeleteTask,
  apiUpdateTask
} from "@/services/task.services";
import { apiGetTeam, apiInviteTeamMember, apiRemoveTeamMember } from "@/services/team.services";
import { getProfile } from "@/services/profile.services";
import { playClick, playTick } from "@/utils/audio";
import { toast } from "sonner";
import EditTaskModal from "../_components/edit-task-modal";

// ── Company Roles Definition ──────────────────────────────────────────────────
const COMPANY_ROLES = [
  {
    id: "ceo",
    title: "CEO / Founder",
    subtitle: "Executive Leadership",
    icon: Crown,
    color: "from-amber-500 to-orange-600",
    glow: "shadow-warning/20",
    border: "border-warning/30 hover:border-warning/60",
    badge: "bg-warning/10 text-warning border-warning/20",
    description: "Full control over all company operations, team management, and strategic decisions.",
    access: ["All Dashboards", "Team Management", "Financial Reports", "Company Settings"],
  },
  {
    id: "recruiter",
    title: "Recruiter",
    subtitle: "Student Hiring",
    icon: UserCheck,
    color: "from-violet-500 to-purple-600",
    glow: "shadow-primary/20",
    border: "border-primary/30 hover:border-primary/60",
    badge: "bg-primary/10 text-primary border-primary/20",
    description: "Source, screen, and onboard top talent. Manage the full candidate pipeline.",
    access: ["Applicant Tracking", "Task Posting", "Candidate Profiles", "Interview Scheduling"],
  },
  {
    id: "mentor",
    title: "Mentor",
    subtitle: "Learning & Development",
    icon: BookOpen,
    color: "from-emerald-500 to-teal-600",
    glow: "shadow-success/20",
    border: "border-success/30 hover:border-success/60",
    badge: "bg-success/10 text-success border-success/20",
    description: "Guide junior students through tasks, review submissions, and provide structured feedback.",
    access: ["Task Reviews", "Student Progress", "Feedback Tools", "Session Scheduling"],
  },
  {
    id: "technical_lead",
    title: "Technical Lead",
    subtitle: "Engineering",
    icon: Code2,
    color: "from-blue-500 to-cyan-600",
    glow: "shadow-blue-500/20",
    border: "border-blue-500/30 hover:border-blue-500/60",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    description: "Define technical standards, review code quality, and manage engineering task assignments.",
    access: ["Technical Tasks", "Code Reviews", "Tech Stack Config", "Engineer Analytics"],
  },
  {
    id: "hr_manager",
    title: "HR Manager",
    subtitle: "Human Resources",
    icon: Shield,
    color: "from-rose-500 to-pink-600",
    glow: "shadow-error/20",
    border: "border-error/30 hover:border-error/60",
    badge: "bg-error/10 text-error border-error/20",
    description: "Oversee policies, team wellbeing, onboarding workflows, and compliance management.",
    access: ["Team Directory", "Onboarding Flows", "Policy Management", "Compliance Reports"],
  },
  {
    id: "product_manager",
    title: "Product Manager",
    subtitle: "Product Strategy",
    icon: Megaphone,
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/20",
    border: "border-indigo-500/30 hover:border-indigo-500/60",
    badge: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    description: "Define product vision, prioritise the task backlog, and align teams around outcomes.",
    access: ["Product Roadmap", "Task Backlog", "Stakeholder Reports", "OKR Tracking"],
  },
  {
    id: "engineering_manager",
    title: "Engineering Manager",
    subtitle: "Team Operations",
    icon: Wrench,
    color: "from-slate-400 to-slate-600",
    glow: "shadow-slate-400/20",
    border: "border-slate-400/30 hover:border-slate-400/60",
    badge: "bg-slate-400/10 text-slate-300 border-slate-400/20",
    description: "Coordinate sprints, remove blockers, and ensure engineering teams deliver on time.",
    access: ["Sprint Planning", "Team Velocity", "Blocker Tracking", "Delivery Reports"],
  },
  {
    id: "designer",
    title: "UX Designer",
    subtitle: "Design & Experience",
    icon: Palette,
    color: "from-fuchsia-500 to-pink-600",
    glow: "shadow-fuchsia-500/20",
    border: "border-fuchsia-500/30 hover:border-fuchsia-500/60",
    badge: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20",
    description: "Craft user experiences, review design-related tasks, and maintain brand consistency.",
    access: ["Design Tasks", "Asset Library", "Brand Guidelines", "UX Analytics"],
  },
];

// ── Email Validation Helpers ────────────────────────────────────────────────
const PUBLIC_DOMAINS = [
  'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'live.com',
  'icloud.com', 'me.com', 'msn.com', 'aol.com', 'protonmail.com', 'zoho.com',
  'yandex.com', 'mail.ru', 'gmx.com'
];

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isCompanyEmail = (email: string) => {
  if (!isValidEmail(email)) return false;
  const domain = email.split('@')[1]?.toLowerCase();
  return !PUBLIC_DOMAINS.includes(domain);
};

export default function CompanyDashboard() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ── Modal / Onboarding State ──────────────────────────────────────────────
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [modalStep, setModalStep]         = useState<1|2|3>(1);
  const [pickedRoleId, setPickedRoleId]   = useState<string>('');
  const [isSubmitting, setIsSubmitting]   = useState(false);
  const [submitError, setSubmitError]     = useState('');

  const userRole = session?.user?.role;
  const companyRole = session?.user?.companyRole;
  const userEmail = session?.user?.email;
  const myRoleId = userRole === 'company_member' ? companyRole : null;
  const currentRole = COMPANY_ROLES.find(r => r.id === (myRoleId || 'ceo'));
  const isMentor = companyRole === 'mentor';
  const mentorHubRef = useRef<HTMLElement | null>(null);

  // RBAC Access Flags
  const isRootAdmin = userRole === 'company';
  const canManageApplicants = isRootAdmin || ['recruiter', 'hr_manager', 'engineering_manager', 'mentor', 'technical_lead'].includes(companyRole || '');
  const canManageTasks = isRootAdmin || ['recruiter', 'technical_lead', 'mentor', 'designer', 'product_manager'].includes(companyRole || '');
  const canInviteTeam = isRootAdmin;

  // ── Team Members State ───────────────────────────────────────────────────
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [teamLoading, setTeamLoading] = useState(false);

  const EMPTY_FORM = { email:'', contactEmail:'' };
  const [form, setForm] = useState(EMPTY_FORM);
  const [inviteLink, setInviteLink] = useState('');
  const [targetDomain, setTargetDomain] = useState<string>('');

  // ── Applicant Pipeline Snapshot ─────────────────────────────────────────
  const [applicants, setApplicants] = useState<any[]>([]);
  const [loadingApps, setLoadingApps] = useState(false);

  const pendingReviews = applicants.filter((applicant) => applicant.status === 'pending').length;
  const mentorMetrics = [
    { label: 'Active Mentees', value: teamMembers.length, icon: <Users className="text-primary" /> },
    { label: 'Pending Reviews', value: pendingReviews, icon: <Clock className="text-warning" /> },
    { label: 'Open Tasks', value: tasks.length, icon: <Target className="text-success" /> },
  ];

  // ── Task Management State ───────────────────────────────────────────────
  // Note: Detailed task management has been moved to /company/tasks

  useEffect(() => {
    // 1. Try to get domain from owner's email first as a quick start
    const ownerEmailDomain = session?.user?.email?.split('@')[1]?.toLowerCase();
    if (ownerEmailDomain && !PUBLIC_DOMAINS.includes(ownerEmailDomain)) {
      setTargetDomain(ownerEmailDomain);
    }

    // 2. Fetch profile to get official website domain
    getProfile().then(p => {
      if (p.website && !p.website.includes('microsoft.com')) {
        const domain = p.website.replace(/https?:\/\/(www\.)?/, '').split('/')[0].split('?')[0].toLowerCase();
        if (domain) {
          setTargetDomain(domain);
          return;
        }
      }
      
      // 3. Fallback to company name (firstName) from session
      if (session?.user?.firstName && session.user.firstName.toLowerCase() !== 'microsoft') {
        const nameDomain = session.user.firstName.toLowerCase().replace(/\s+/g, '') + ".com";
        setTargetDomain(nameDomain);
      }
    }).catch(() => {
      if (!targetDomain && session?.user?.firstName && session.user.firstName.toLowerCase() !== 'microsoft') {
        const nameDomain = session.user.firstName.toLowerCase().replace(/\s+/g, '') + ".com";
        setTargetDomain(nameDomain);
      }
    });
  }, [session?.user?.id]);

  function openModal() {
    setPickedRoleId('');
    setForm(EMPTY_FORM);
    setSubmitError('');
    setModalStep(1);
    setTeamModalOpen(true);
  }

  function closeModal() {
    setTeamModalOpen(false);
    setTimeout(() => { setModalStep(1); setPickedRoleId(''); setForm(EMPTY_FORM); setSubmitError(''); setInviteLink(''); }, 300);
  }

  async function fetchTeam() {
    const cid = session?.user?.companyId || session?.user?.id;
    if (!cid) return;
    setTeamLoading(true);
    try { setTeamMembers(await apiGetTeam(cid)); }
    catch { setTeamMembers([]); }
    finally { setTeamLoading(false); }
  }

  async function handleAddMember() {
    if (!form.email.trim()) { setSubmitError('Email is required.'); return; }
    
    const emailDomain = form.email.split('@')[1]?.toLowerCase();
    
    // If we have a target company domain (from website or owner email)
    if (targetDomain) {
      if (emailDomain !== targetDomain) {
        setSubmitError(`Only @${targetDomain} emails are allowed for this company.`);
        return;
      }
    } else {
      // Fallback: strictly block public domains if no specific company domain is found
      if (!isCompanyEmail(form.email)) {
        setSubmitError('Please use a corporate email address (not a public provider like Gmail).');
        return;
      }
    }

    setIsSubmitting(true); setSubmitError('');
    try {
      const result = await apiInviteTeamMember({ 
        email: form.email, 
        role: pickedRoleId,
        contactEmail: form.contactEmail
      });
      setTeamMembers(prev => [result.member, ...prev]);
      setInviteLink(result.inviteLink);
      setModalStep(3);
      toast.success("Invite generated");
    } catch (err: any) {
      setSubmitError(err.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleRemoveMember(id: string) {
    try { 
      await apiRemoveTeamMember(id); 
      setTeamMembers(prev => prev.filter(m => m._id !== id)); 
      toast.success("Member removed");
    }
    catch { toast.error("Failed to remove member"); }
  }

  useEffect(() => {
    if (session?.user?.id) { 
      fetchTasks(); 
      fetchTeam(); 
      fetchAllApplications();
    }
  }, [session?.user?.id]);

  const fetchAllApplications = async () => {
    setLoadingApps(true);
    try {
      const data = await apiGetCompanyApplications();
      setApplicants(data);
    } catch (err: any) {
      console.error("Failed to fetch all applicants", err);
      toast.error(err.message || "Failed to load student profiles.");
    } finally {
      setLoadingApps(false);
    }
  };

  const fetchTasks = async () => {
    try {
      const cid = session?.user?.companyId || session?.user?.id;
      if (!cid) return;
      const data = await apiGetTasks({ companyId: cid });
      setTasks(data.tasks || []);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <ProtectedRoute requiredRoles={["company", "company_member"]}>
      <div className="selection:bg-primary/30 selection:text-primary">

        {/* ══════════════════════════════════════════════════════════
            3-STEP TEAM MEMBER ONBOARDING MODAL
        ══════════════════════════════════════════════════════════ */}
        <AnimatePresence>
          {teamModalOpen && (() => {
            const pickedRole = COMPANY_ROLES.find(r => r.id === pickedRoleId);
            const STEPS = ['Select Role', 'Details', 'Done'];
            return (
              <motion.div key="team-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={closeModal} />
                <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="relative z-10 w-full max-w-2xl rounded-3xl border border-border bg-card p-8 shadow-2xl overflow-hidden">
                  
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black text-foreground uppercase tracking-tight">{STEPS[modalStep - 1]}</h2>
                    <button onClick={closeModal} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
                  </div>

                  <div className="max-h-[50vh] overflow-y-auto custom-scrollbar pr-2">
                    {modalStep === 1 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {COMPANY_ROLES.map((role) => (
                          <button key={role.id} onClick={() => setPickedRoleId(role.id)}
                            className={cn("text-left p-4 rounded-2xl border transition-all", pickedRoleId === role.id ? "bg-primary/5 border-primary" : "bg-muted/20 border-transparent hover:border-border")}>
                            <div className="flex items-center gap-3 mb-2">
                              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-primary-foreground bg-gradient-to-br", role.color)}><role.icon size={16} /></div>
                              <p className="text-sm font-bold text-foreground">{role.title}</p>
                            </div>
                            <p className="text-[10px] text-muted-foreground leading-relaxed">{role.description}</p>
                          </button>
                        ))}
                      </div>
                    )}

                    {modalStep === 2 && (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Colleague's Personal Email (To receive the invite)</label>
                          <input autoFocus value={form.contactEmail} 
                            onChange={e => {
                              setForm({ ...form, contactEmail: e.target.value });
                              if (submitError) setSubmitError('');
                            }}
                            placeholder="colleague@gmail.com" 
                            className="w-full h-12 px-4 rounded-xl bg-muted/20 border border-border outline-none focus:border-primary transition-all text-sm font-bold" 
                          />
                          <p className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-[0.4em]">The invitation link will be sent here.</p>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Corporate / Company Email (For their profile)</label>
                          <input value={form.email} 
                            onChange={e => {
                              setForm({ ...form, email: e.target.value });
                              if (submitError) setSubmitError('');
                            }}
                            placeholder={targetDomain ? `colleague@${targetDomain}` : "colleague@company.com"} 
                            className={cn(
                              "w-full h-12 px-4 rounded-xl bg-muted/20 border outline-none transition-all text-sm font-bold",
                              form.email && (
                                (targetDomain && form.email.split('@')[1]?.toLowerCase() !== targetDomain) ||
                                (!targetDomain && !isCompanyEmail(form.email))
                              ) ? "border-destructive/50 focus:border-destructive" : "border-border focus:border-primary"
                            )} 
                          />
                          {targetDomain && (
                            <p className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-[0.4em] mt-1">
                              Domain Required: <span className="text-primary">@{targetDomain}</span>
                            </p>
                          )}
                        </div>
                        {submitError && <p className="text-destructive text-xs font-bold">{submitError}</p>}
                      </div>
                    )}

                    {modalStep === 3 && (
                      <div className="text-center py-6">
                        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4"><CheckCircle2 className="text-success" size={32} /></div>
                        <h3 className="text-xl font-black text-foreground mb-2">Invite Ready!</h3>
                        <p className="text-muted-foreground text-sm mb-6">Send this link to your colleague to finalize onboarding.</p>
                        <div className="bg-muted/30 p-4 rounded-xl border border-border flex items-center gap-3">
                          <p className="flex-1 text-xs font-mono truncate">{inviteLink}</p>
                          <Button onClick={() => { navigator.clipboard.writeText(inviteLink); toast.success("Copied!"); }} size="sm">Copy</Button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 flex justify-end gap-3 border-t border-border pt-6">
                    {modalStep < 3 ? (
                      <>
                        <Button variant="ghost" onClick={closeModal} className="font-bold">Cancel</Button>
                        <Button onClick={modalStep === 1 ? () => setModalStep(2) : handleAddMember} 
                          disabled={modalStep === 1 ? !pickedRoleId : (
                            !form.email.trim() || 
                            !form.contactEmail.trim() ||
                            isSubmitting ||
                            (targetDomain && form.email.split('@')[1]?.toLowerCase() !== targetDomain) ||
                            (!targetDomain && !isCompanyEmail(form.email))
                          )} 
                          className="font-black px-8">
                          {isSubmitting ? <Loader2 className="animate-spin" /> : (modalStep === 1 ? "Next Step" : "Invite Now")}
                        </Button>
                      </>
                    ) : (
                      <Button onClick={closeModal} className="w-full font-black py-6">Done</Button>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })()}
        </AnimatePresence>

        <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-8">

          {/* Left Sidebar */}
          <aside className="hidden lg:flex flex-col gap-6">
            <Card className="bg-card/40 border-border backdrop-blur-xl rounded-3xl p-4 h-fit sticky top-28 shadow-2xl overflow-hidden group/sidebar">
              {/* Sidebar Background Glow */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/10 rounded-full blur-[80px] pointer-events-none group-hover/sidebar:bg-primary/20 transition-colors duration-500" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 px-4 pb-2">Main Menu</p>
                <NavButton
                  isActive={activeTab === "dashboard"}
                  onClick={() => setActiveTab("dashboard")}
                  icon={<LayoutDashboard size={18} />}
                  label="Dashboard"
                />
                <NavButton
                  isActive={activeTab === "analytics"}
                  onClick={() => setActiveTab("analytics")}
                  icon={<BarChart3 size={18} />}
                  label="Analytics"
                  suffix={<ChevronRight size={14} className="ml-auto opacity-40" />}
                />
              </div>

              <div className="my-6 h-px bg-border/40 mx-2" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 px-4 pb-2">Management</p>
                {canManageApplicants && (
                  <Link href="/company/applicants">
                    <SubNavButton isActive={false} icon={<Users size={16} />} label="Applicants" count={applicants.length} />
                  </Link>
                )}
                {canManageTasks && (
                  <>
                    <Link href="/company/management">
                      <SubNavButton
                        icon={<FolderKanban size={16} />}
                        label="Agile Board"
                        isActive={pathname === '/company/management'}
                      />
                    </Link>
                    {isMentor && (
                      <SubNavButton
                        icon={<BookOpen size={16} />}
                        label="Mentor Hub"
                        isActive={false}
                        onClick={() => mentorHubRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      />
                    )}
                    <Link href="/company/tasks">
                      <SubNavButton isActive={false} icon={<Briefcase size={16} />} label="Tasks" count={tasks.length} />
                    </Link>
                    <Link href="/company/submissions">
                      <SubNavButton 
                        isActive={activeTab === "submissions"}
                        icon={<ClipboardList size={16} />} 
                        label="Submissions"
                        count={applicants.filter(a => a.submissionStatus === 'Submitted').length} 
                      />
                    </Link>
                  </>
                )}
                {(isRootAdmin || ['product_manager', 'engineering_manager'].includes(companyRole || '')) && (
                  <Link href="/company/management">
                    <SubNavButton isActive={false} icon={<FolderKanban size={16} />} label="Agile Board" />
                  </Link>
                )}
                {isRootAdmin && <SubNavButton isActive={activeTab === "reports"} onClick={() => setActiveTab("reports")} icon={<FileText size={16} />} label="Reports" />}
              </div>

              <div className="my-6 h-px bg-border/40 mx-2" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 px-4 pb-2">Community</p>
                <SubNavButton icon={<MessageSquare size={16} />} label="Messages" />
                <SubNavButton icon={<Calendar size={16} />} label="Events" />
              </div>

              <div className="my-6 h-px bg-border/40 mx-2" />

              {/* Identity Token Section */}
              <div className="relative">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 px-4 pb-2">Auth Token</p>
                {currentRole && (
                  <div className={cn("flex items-center gap-3 p-3 rounded-2xl border bg-muted/10", currentRole.border)}>
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-primary-foreground bg-gradient-to-br flex-shrink-0", currentRole.color)}>
                      <currentRole.icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12px] font-black text-foreground truncate">{currentRole.title}</p>
                      <p className="text-[8px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">{currentRole.subtitle}</p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </aside>

          {/* Main Content Area */}
          <main className="space-y-8">
            {/* ── Executive Command Header ── */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-3xl border border-border bg-card/30 p-8 shadow-2xl backdrop-blur-xl group"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--primary-foreground),transparent)] opacity-[0.03] pointer-events-none" />
              <div className="absolute top-0 right-0 h-full w-1/2 bg-linear-to-l from-primary/5 to-transparent pointer-events-none" />
              
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                      <Building2 size={16} className="text-primary" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
                      Operational Status: <span className="text-success">Active</span>
                    </span>
                  </div>
                  
                  <div>
                    <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight text-foreground leading-tight">
                      Welcome Back, <span className="text-primary">{session?.user?.firstName || "Disha"}</span>
                    </h1>
                    <p className="mt-2 text-sm font-medium text-muted-foreground max-w-xl leading-relaxed">
                      {isMentor ? (
                        <>Your mentorship workspace is live, with review queues, team conversations, and student progress ready for action.</>
                      ) : (
                        <>Your student hiring pipeline is operating at <span className="text-foreground font-bold">90% efficiency</span>. New candidate surges detected in the technical segment.</>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="hidden xl:flex items-center gap-6 px-6 py-3 rounded-2xl bg-muted/20 border border-border/40 mr-2">
                    <div className="text-center">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-0.5">{isMentor ? 'Mentor flow' : 'Pipeline'}</p>
                      <p className="text-lg font-display font-black text-foreground">{isMentor ? '93.0%' : '12.5%'} <span className="text-[10px] text-success">↑</span></p>
                    </div>
                    <div className="h-8 w-px bg-border/40" />
                    <div className="text-center">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-0.5">{isMentor ? 'Active Students' : 'Active Tasks'}</p>
                      <p className="text-lg font-display font-black text-foreground">{isMentor ? teamMembers.length : tasks.length}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link href="/company/post-task">
                      <Button 
                        onClick={() => playClick()}
                        onMouseEnter={() => playTick()}
                        className="h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 shadow-lg shadow-primary/20 transition-all active:scale-95"
                      >
                        <Plus size={18} className="mr-2" strokeWidth={3} />
                        Post Task
                      </Button>
                    </Link>
                    <Button 
                      variant="outline"
                      onClick={() => playClick()}
                      onMouseEnter={() => playTick()}
                      className="h-12 rounded-xl border-border/40 px-6 font-bold shadow-sm transition-all active:scale-95"
                    >
                      Insights
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {isMentor && (
              <motion.section
                ref={mentorHubRef}
                id="mentor-hub"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-linear-to-br from-emerald-500/10 via-card/40 to-card/20 p-8 shadow-2xl backdrop-blur-xl"
              >
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_35%)]" />
                <div className="relative z-10 flex flex-col gap-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500">
                        Mentor only workspace
                      </div>
                      <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight text-foreground uppercase">
                        Mentor Command Center
                      </h2>
                      <p className="text-sm font-medium text-muted-foreground leading-relaxed max-w-2xl">
                        Everything a mentor needs is consolidated here: student guidance, review throughput, and direct access to the shared conversation space without exposing a separate product surface.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link href="/company/messages">
                        <Button className="h-12 rounded-xl bg-emerald-500 hover:bg-emerald-500/90 text-white font-black px-5 shadow-lg shadow-emerald-500/20">
                          <MessageSquare size={16} className="mr-2" />
                          Open Mentor Chat
                        </Button>
                      </Link>
                      <Link href="/company/management">
                        <Button variant="outline" className="h-12 rounded-xl border-border/40 px-5 font-bold shadow-sm">
                          <FolderKanban size={16} className="mr-2" />
                          Review Board
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {mentorMetrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl border border-border/50 bg-background/70 p-5 backdrop-blur-sm">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-muted/20 flex items-center justify-center border border-border/40">
                            {metric.icon}
                          </div>
                          <ArrowRight size={16} className="text-muted-foreground/40" />
                        </div>
                        <p className="text-3xl font-display font-black tracking-tight text-foreground">
                          <Odometer value={metric.value} />
                        </p>
                        <p className="mt-1 text-[10px] font-black uppercase tracking-[0.35em] text-muted-foreground/60">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.section>
            )}

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {isMentor ? (
                <>
                  <MetricCard
                    label="Mentor Sessions"
                    value={teamMembers.length}
                    icon={<Users className="text-primary" />}
                  />
                  <MetricCard
                    label="Reviews Awaiting"
                    value={pendingReviews}
                    icon={<Clock className="text-warning" />}
                  />
                  <MetricCard
                    label="Guidance Threads"
                    value={tasks.length}
                    icon={<MessageSquare className="text-success" />}
                  />
                </>
              ) : (
                <>
                  <MetricCard
                    label="Tasks Completed"
                    value={20}
                    total={25}
                    progress={80}
                    icon={<Briefcase className="text-primary" />}
                  />
                  <MetricCard
                    label="Pending Review"
                    value={12}
                    icon={<Clock className="text-warning" />}
                  />
                  <MetricCard
                    label="Badges Awarded"
                    value={156}
                    icon={<Star className="text-success" />}
                  />
                </>
              )}
            </div>

            {/* Main Analytics Chart Section */}
            {activeTab === "dashboard" && (
              <Card className="bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-8">
                <div className="flex items-center justify-between mb-10">
                  <div className="space-y-1">
                    <CardTitle className="text-2xl font-display font-black tracking-tight text-foreground uppercase">Task Completion Rates</CardTitle>
                    <CardDescription className="text-muted-foreground font-medium">Performance metrics across the current year</CardDescription>
                  </div>
                  <Button variant="outline" className="bg-muted/20 border-border hover:bg-muted/40 text-foreground rounded-full px-6 h-10 text-[10px] font-black uppercase tracking-[0.4em]">
                    Monthly <ChevronRight size={14} className="ml-2 rotate-90" />
                  </Button>
                </div>

                <div className="h-[300px] flex items-end justify-between gap-1 group/chart">
                  {[149, 219, 94, 131, 202, 298, 181, 149, 68, 195, 259, 184].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-3">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: height }}
                        transition={{ duration: 1, delay: i * 0.05, ease: "circOut" }}
                        className={cn(
                          "w-full max-w-[40px] rounded-t-xl transition-all duration-300 relative group/bar mt-auto",
                          i === 5 ? "bg-primary shadow-[0_0_20px_rgba(var(--primary),0.3)]" : "bg-muted/40 group-hover/chart:bg-muted/60"
                        )}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity bg-foreground text-background text-[10px] font-bold px-2 py-1 rounded pointer-events-none">
                          {Math.round(height / 3)}%
                        </div>
                      </motion.div>
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-[0.4em]",
                        i === 5 ? "text-primary" : "text-muted-foreground/60"
                      )}>
                        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </main>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Team Management Panel */}
            <Card className="bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-black text-foreground uppercase tracking-[0.4em]">Your team</h3>
                  <p className="text-[9px] text-muted-foreground/60 font-bold uppercase tracking-[0.4em] mt-1">{teamMembers.length} members</p>
                </div>
                {canInviteTeam && (
                  <button onClick={openModal} className="w-9 h-9 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                    <UserPlus size={16} />
                  </button>
                )}
              </div>

              {teamLoading ? (
                <div className="flex justify-center py-4"><Loader2 size={20} className="animate-spin text-muted-foreground/20" /></div>
              ) : (
                <div className="space-y-3">
                  {teamMembers.map((m: any) => {
                    const role = COMPANY_ROLES.find(r => r.id === m.role);
                    const Icon = role?.icon || Users;
                    return (
                      <div key={m._id} className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-muted/20 border border-transparent hover:border-border transition-all group/member">
                        <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center text-primary-foreground text-xs font-bold bg-gradient-to-br flex-shrink-0", role?.color || "from-slate-500 to-slate-700")}>
                          {m.fullName?.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-bold text-foreground truncate leading-none mb-1">{m.fullName}</p>
                          <div className="flex items-center gap-1.5 opacity-60">
                             <Icon size={10} />
                             <p className="text-[9px] font-black uppercase tracking-[0.4em] truncate">{m.role}</p>
                          </div>
                        </div>
                        {canInviteTeam && (
                          <button onClick={() => handleRemoveMember(m._id)} className="opacity-0 group-hover/member:opacity-100 text-muted-foreground hover:text-destructive transition-all">
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            <Card className="bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-display font-black text-foreground uppercase tracking-tight">Performers</h3>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-muted/20 rounded-full h-8 w-8">
                  <MoreVertical size={18} />
                </Button>
              </div>

              <div className="space-y-4">
                <PerformerItem name="Omar Khalid" score={98} />
                <PerformerItem name="Sarah Smith" score={95} />
                <PerformerItem name="Ahmed Ali" score={92} />
              </div>

              <div className="mt-8 pt-6 border-t border-border/40">
                <h3 className="text-lg font-display font-black text-foreground mb-6 uppercase tracking-tight">Recent Tasks</h3>
                <div className="space-y-3">
                  {loading ? (
                    <div className="flex justify-center py-4">
                      <Loader2 size={20} className="animate-spin text-muted-foreground/20" />
                    </div>
                  ) : tasks.length > 0 ? (
                    tasks.slice(0, 4).map((task) => (
                      <TaskItem key={task._id} title={task.title} status="review" />
                    ))
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-[0.4em]">No tasks yet</p>
                    </div>
                  )}
                </div>
                <Button variant="ghost" onClick={() => playClick()} className="w-full mt-6 text-primary hover:text-primary/80 hover:bg-primary/5 font-black text-[10px] uppercase tracking-[0.4em] rounded-xl py-6 border border-primary/10">
                  View all
                </Button>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </ProtectedRoute>
  );
}

// Sub-components

function NavButton({ icon, label, isActive, onClick, suffix }: any) {
  return (
    <button
      onClick={() => { onClick?.(); playClick(); }}
      onMouseEnter={() => playTick()}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-bold text-[14px]",
        isActive
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 translate-x-1"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
      )}
    >
      {icon}
      <span className="text-[10px] font-black uppercase tracking-[0.4em]">{label}</span>
      {suffix}
    </button>
  );
}

function SubNavButton({ icon, label, count, isActive, onClick }: any) {
  return (
    <button
      onClick={() => { onClick?.(); playClick(); }}
      onMouseEnter={() => playTick()}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-2 rounded-xl text-muted-foreground transition-all duration-200 group",
        isActive ? "bg-primary/10 text-primary" : "hover:text-primary hover:bg-primary/5"
      )}
    >
      <span className={cn("group-hover:scale-110 transition-transform", isActive ? "scale-110" : "")}>{icon}</span>
      <span className="text-[10px] font-black uppercase tracking-[0.4em]">{label}</span>
      {count !== undefined && (
        <span className={cn(
          "ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors",
          isActive ? "bg-primary text-primary-foreground" : "bg-muted/20 text-muted-foreground group-hover:text-primary group-hover:bg-primary/10"
        )}>
          {count}
        </span>
      )}
    </button>
  );
}

function MetricCard({ label, value, icon, progress, total }: any) {
  return (
    <Card className="bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-6 group hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-muted/20 rounded-2xl border border-border/40 group-hover:scale-110 transition-transform duration-500 group-hover:bg-primary/10 group-hover:border-primary/20">
          {icon}
        </div>
        <Button variant="ghost" size="icon" onClick={() => playClick()} className="h-8 w-8 text-muted-foreground rounded-full transition-all">
          <ArrowUpRight size={18} />
        </Button>
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-display font-black tracking-tight text-foreground flex items-baseline gap-1">
          <Odometer value={value} />
          {total && <span className="text-sm font-bold text-muted-foreground/40">/{total}</span>}
        </p>
        <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">{label}</p>
      </div>
      {progress && (
        <div className="mt-6 h-1.5 w-full bg-muted/20 rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} className="h-full bg-primary" />
        </div>
      )}
    </Card>
  );
}

function PerformerItem({ name, score }: any) {
  return (
    <div className="flex items-center gap-3 group cursor-pointer" onMouseEnter={() => playTick()}>
      <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-indigo-600 border border-border/40 flex items-center justify-center font-black text-xs text-primary-foreground ring-0 group-hover:ring-4 ring-primary/20 transition-all">
        {name.split(' ').map((n: string) => n[0]).join('')}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm text-foreground truncate group-hover:text-primary transition-colors">{name}</p>
        <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mt-0.5">Engagement</p>
      </div>
      <div className="text-right">
        <span className="text-sm font-black text-success"><Odometer value={score} />%</span>
      </div>
    </div>
  );
}

function TaskItem({ title, status }: any) {
  const statusColors: any = {
    completed: "text-success bg-success/10 border-success/20",
    "in-progress": "text-primary bg-primary/10 border-primary/20",
    review: "text-warning bg-warning/10 border-warning/20"
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-muted/20 border border-transparent hover:border-border/40 transition-all group" onMouseEnter={() => playTick()}>
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform" />
        <span className="text-xs font-bold text-muted-foreground group-hover:text-foreground transition-colors truncate max-w-[120px]">{title}</span>
      </div>
      <span className={cn("text-[9px] font-black uppercase tracking-[0.4em] px-2 py-1 rounded-lg border", statusColors[status])}>
        {status}
      </span>
    </div>
  );
}
