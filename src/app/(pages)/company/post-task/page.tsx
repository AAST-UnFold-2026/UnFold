"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";
import {
  ChevronLeft,
  X,
  Plus,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  Compass,
  DollarSign,
  Trophy,
  Settings2,
  Trash2,
  User,
  FileSearch,
  Mail,
  Link2,
  Github,
  Linkedin,
  Globe2,
  Upload,
  Building2,
  MapPin,
  Calendar,
  ExternalLink,
  GraduationCap,
  Award,
  History,
  PhoneCall,
  Layout,
  BriefcaseIcon,
  PlusCircle,
  PencilLine
} from '@/lib/icons';
import { apiCreateTask } from "@/services/task.services";
import { ProtectedRoute } from "@/components/layout/protected-route";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const CAREER_FIELDS = [
  "Frontend Development",
  "Backend Development",
  "Full Stack Development",
  "AI & Machine Learning",
  "Data Analysis",
  "Cloud Engineering",
  "Mobile Development",
  "UI/UX Design"
];

const EXPERIENCE_LEVELS = ["Internship", "Junior", "Mid-Level", "Senior", "Lead / Principal"];
const WORK_ARRANGEMENTS = ["Remote", "Hybrid", "On-site"];
const MENTORSHIP_LEVELS = ["Direct Guidance", "Regular Check-ins", "Self-Directed", "Peer Review"];

const STORY_POINTS = [
  { value: 1, label: "Core", time: "~1h" },
  { value: 2, label: "Standard", time: "1-2h" },
  { value: 3, label: "Advanced", time: "Half day" },
  { value: 5, label: "Complex", time: "Full day" },
  { value: 8, label: "Architect", time: "Multi-day" }
];

const MagneticButton = ({ children, className, onClick, disabled, maxOffset = 12 }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offsetX = clamp((e.clientX - centerX) * 0.3, -maxOffset, maxOffset);
    const offsetY = clamp((e.clientY - centerY) * 0.3, -maxOffset, maxOffset);
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.button
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </motion.button>
  );
};

export default function PostTaskPage() {
  return (
    <ProtectedRoute requiredRoles={["company", "company_member"]}>
      <PostTaskContent />
    </ProtectedRoute>
  );
}

function PostTaskContent() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { data: session, status } = useSession();
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [simStep, setSimStep] = useState(1);

  const role = session?.user?.role;
  const companyRole = session?.user?.companyRole;
  const isRootAdmin = role === 'company';
  const canManageTasks = isRootAdmin || ['recruiter', 'technical_lead', 'mentor', 'designer', 'product_manager'].includes(companyRole || '');

  useEffect(() => {
    if (status !== 'loading' && !canManageTasks) {
      router.replace('/company/dashboard');
    }
  }, [status, canManageTasks, router]);

  const [formData, setFormData] = useState<any>({
    title: "Software Engineer II - AI & Search (Platform)",
    description: "At Microsoft AI, we are building a platform to provide Large Language Models (LLMs) with up-to-date information from the web to reduce hallucinations. Responsibilities: Work on the delivery of high-quality services that power AI and Search experiences; Ensure quality, scalability, reliability, security, and maintainability; Participate in design/code reviews; Stay current with LLM developments. Requirements: Bachelor's in CS, 2+ years coding in C#, C++, or Python. Experience in front-end technologies and API platform development preferred.",
    careerField: "AI & Machine Learning",
    experienceLevel: "Mid-Level",
    workArrangement: "Remote",
    compensation: "$6,000 - $8,500 / month",
    duration: "6 Months",
    mentorship: "Regular Check-ins",
    storyPoints: 8,
    tags: ["LLM", "AI", "API Design", "C#", "Python", "Azure", "Search"],
    rubric: [
      { criterion: "System Scalability", weight: 30, description: "Architecture's ability to handle high-throughput search queries." },
      { criterion: "LLM Integration", weight: 30, description: "Efficient use of vector databases and retrieval-augmented generation (RAG)." },
      { criterion: "Code Quality", weight: 20, description: "Adherence to Microsoft's global engineering standards." },
      { criterion: "Security & Privacy", weight: 20, description: "Robustness against prompt injection and data leaks." }
    ],
    deadline: "2026-05-30",
    education: "",
    certifications: "",
    languages: "",
    linkedin: "",
    github: "",
    portfolio: "",
    applicationType: "standard",
    customFields: []
  });

  const [newSkill, setNewSkill] = useState("");

  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleAddSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !formData.tags.includes(trimmed)) {
      updateField("tags", [...formData.tags, trimmed]);
    }
    setNewSkill("");
  };

  const handleRemoveTag = (tagToRemove: string) => {
    updateField("tags", formData.tags.filter((t: string) => t !== tagToRemove));
  };

  const updateRubric = (index: number, field: string, value: any) => {
    const newRubric = [...formData.rubric];
    newRubric[index] = { ...newRubric[index], [field]: value };
    updateField("rubric", newRubric);
  };

  const totalRubricWeight = formData.rubric.reduce((sum: number, r: any) => sum + r.weight, 0);

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    if (totalRubricWeight !== 100) {
      setError("Grading criteria must add up to 100%");
      return;
    }
    setLoading(true);
    try {
      const res = await apiCreateTask(formData);
      setSuccess(res._id);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addCustomField = () => {
    updateField("customFields", [
      ...formData.customFields,
      { label: "", fieldType: "text", required: true }
    ]);
  };

  const removeCustomField = (index: number) => {
    const newFields = [...formData.customFields];
    newFields.splice(index, 1);
    updateField("customFields", newFields);
  };

  const updateCustomField = (index: number, field: string, value: any) => {
    const newFields = [...formData.customFields];
    newFields[index] = { ...newFields[index], [field]: value };
    updateField("customFields", newFields);
  };

  if (status === 'loading' || !canManageTasks) return null;

  return (
    <div className="relative z-10 flex flex-col p-6 sm:p-12 w-full max-w-full">
      <div className="relative z-20 w-full max-w-full">

        <header className="flex items-center justify-between mb-16 px-4">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center font-black text-xl shadow-primary/20">U</div>
            <div>
              <h2 className="font-display font-black text-lg tracking-tight uppercase text-foreground">New Task</h2>
              <p className="text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em]">Company Dashboard</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-12 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
            {[1, 2, 3, 4, 5].map(i => (
              <span key={i} className={step === i ? "text-primary" : ""}>
                0{i} / {["Identity", "Scope", "Benefit", "Benchmarks", "Application"][i - 1]}
              </span>
            ))}
          </div>
        </header>

        <div className={cn("w-full mx-auto grid gap-20 items-start overflow-x-hidden", step === 5 ? "grid-cols-1" : "lg:grid-cols-[1fr_400px] max-w-[1400px]")}>
          <main className="relative w-full max-w-full overflow-x-hidden">
            {success ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border backdrop-blur-3xl p-20 rounded-[64px] text-center"
              >
                <Trophy className="text-primary w-24 h-24 mx-auto mb-10" />
                <h1 className="text-5xl font-display font-black mb-6 tracking-tight uppercase text-foreground">Task published</h1>
                <p className="text-muted-foreground text-lg mb-12 font-medium">Your task is live and visible to students.</p>
                <div className="bg-muted p-6 rounded-xl font-mono text-primary mb-12">ID: {success}</div>
                <button
                  onClick={() => window.location.reload()}
                  className="px-14 py-6 bg-primary text-primary-foreground font-black uppercase tracking-[0.4em] text-xs rounded-2xl transition-all hover:brightness-110"
                >
                  Post another task
                </button>
              </motion.div>
            ) : (
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-16"
                  >
                    {/* Step 1 — Identity */}
                    {step === 1 && (
                      <div className="space-y-12">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Title</label>
                          <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => updateField("title", e.target.value)}
                            className="w-full bg-muted/20 border-b border-border py-6 text-4xl font-display font-black focus:border-primary/50 outline-none transition-all tracking-tight uppercase placeholder:text-muted-foreground/30 text-foreground"
                            placeholder="POSITION NAME"
                          />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-12">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Career field</label>
                            <select
                              value={formData.careerField}
                              onChange={(e) => updateField("careerField", e.target.value)}
                              className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                            >
                              {CAREER_FIELDS.map(f => <option key={f} value={f} className="bg-background text-foreground">{f}</option>)}
                            </select>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Experience level</label>
                            <select
                              value={formData.experienceLevel}
                              onChange={(e) => updateField("experienceLevel", e.target.value)}
                              className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                            >
                              {EXPERIENCE_LEVELS.map(f => <option key={f} value={f} className="bg-background text-foreground">{f}</option>)}
                            </select>
                          </div>
                        </div>

                        <div className="mt-8">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Complexity (story points)</label>
                          <select
                            value={formData.storyPoints}
                            onChange={e => updateField('storyPoints', parseInt(e.target.value))}
                            className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none mt-2 text-foreground"
                          >
                            <option value="" disabled className="bg-background text-muted-foreground">Select difficulty</option>
                            {STORY_POINTS.map(p => <option key={p.value} value={p.value} className="bg-background text-foreground">{p.value} — {p.label}</option>)}
                          </select>
                        </div>

                        <div className="mt-10 p-10 rounded-[48px] bg-muted/20 border border-border">
                          <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8 flex items-center gap-3">
                            <Sparkles size={14} /> Additional information <span className="text-muted-foreground/40 font-medium">(Optional)</span>
                          </h4>
                          <div className="grid sm:grid-cols-2 gap-8">
                            {[
                              { label: "Education", field: "education", placeholder: "e.g. B.Sc. in Computer Science" },
                              { label: "Certifications", field: "certifications", placeholder: "e.g. AWS, Oracle" },
                              { label: "Languages", field: "languages", placeholder: "e.g. English, Arabic" },
                              { label: "LinkedIn", field: "linkedin", placeholder: "Profile URL" },
                              { label: "GitHub", field: "github", placeholder: "Profile URL" },
                              { label: "Portfolio", field: "portfolio", placeholder: "Website URL" }
                            ].map(item => (
                              <div key={item.field} className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">{item.label}</label>
                                <input
                                  type="text"
                                  value={formData[item.field]}
                                  onChange={(e) => updateField(item.field, e.target.value)}
                                  className="w-full bg-muted/20 border border-border rounded-2xl p-4 font-bold text-xs outline-none text-foreground focus:border-primary/50 transition-all"
                                  placeholder={item.placeholder}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2 — Scope */}
                    {step === 2 && (
                      <div className="space-y-12">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Description</label>
                          <textarea
                            rows={8}
                            value={formData.description}
                            onChange={(e) => updateField("description", e.target.value)}
                            className="w-full bg-muted/20 border border-border rounded-3xl p-10 font-bold text-[18px] leading-relaxed focus:border-primary/30 outline-none resize-none scrollbar-hide text-foreground"
                          />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-12">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Duration</label>
                            <input
                              type="text"
                              value={formData.duration}
                              onChange={(e) => updateField("duration", e.target.value)}
                              className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                              placeholder="e.g. 6 Months"
                            />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Work arrangement</label>
                            <select
                              value={formData.workArrangement}
                              onChange={(e) => updateField("workArrangement", e.target.value)}
                              className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                            >
                              {WORK_ARRANGEMENTS.map(f => <option key={f} value={f} className="bg-background text-foreground">{f}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3 — Benefit */}
                    {step === 3 && (
                      <div className="space-y-12">
                        <div className="grid sm:grid-cols-2 gap-12">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Compensation</label>
                            <div className="relative">
                              <DollarSign size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
                              <input
                                type="text"
                                value={formData.compensation}
                                onChange={(e) => updateField("compensation", e.target.value)}
                                className="w-full bg-muted/20 border border-border rounded-xl p-6 pl-14 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                                placeholder="$ AMOUNT"
                              />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Mentorship level</label>
                            <select
                              value={formData.mentorship}
                              onChange={(e) => updateField("mentorship", e.target.value)}
                              className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                            >
                              {MENTORSHIP_LEVELS.map(f => <option key={f} value={f} className="bg-background text-foreground">{f}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="space-y-8">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Required skills</label>
                          <div className="flex flex-wrap gap-4 mb-2">
                            {formData.tags.map((tag: string) => (
                              <div key={tag} className="px-6 py-3 bg-muted/30 border border-border rounded-full text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-3 text-foreground">
                                {tag} <X size={12} className="cursor-pointer opacity-40 hover:opacity-100" onClick={() => handleRemoveTag(tag)} />
                              </div>
                            ))}
                          </div>
                          <div className="flex gap-2 items-center">
                            <input
                              type="text"
                              value={newSkill}
                              onChange={e => setNewSkill(e.target.value)}
                              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                              className="flex-1 bg-muted/20 border border-border rounded-full px-4 py-2 text-xs font-bold text-foreground outline-none"
                              placeholder="Add a skill"
                            />
                            <button type="button" onClick={handleAddSkill} className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-xs font-black hover:brightness-110 transition">Add</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 4 — Benchmarks */}
                    {step === 4 && (
                      <div className="space-y-10">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Grading criteria</label>
                        <div className="space-y-4">
                          {formData.rubric.map((item: any, idx: number) => (
                            <div key={idx} className="p-8 bg-card border border-border rounded-3xl group hover:border-primary transition-all">
                              <div className="flex items-center justify-between mb-4">
                                <input
                                  value={item.criterion}
                                  onChange={(e) => updateRubric(idx, "criterion", e.target.value)}
                                  className="bg-transparent border-none p-0 font-display font-black text-xl tracking-tight outline-none text-foreground uppercase"
                                />
                                <div className="flex items-center gap-2">
                                  <input
                                    type="number"
                                    value={item.weight}
                                    onChange={(e) => updateRubric(idx, "weight", parseInt(e.target.value))}
                                    className="w-12 bg-muted border-none p-2 rounded-lg text-right font-black text-primary outline-none"
                                  />
                                  <span className="text-muted-foreground text-xs font-black">%</span>
                                </div>
                              </div>
                              <input
                                value={item.description}
                                onChange={(e) => updateRubric(idx, "description", e.target.value)}
                                className="w-full bg-transparent border-none p-0 text-sm font-bold text-muted-foreground outline-none"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 5 — Application preview */}
                    {step === 5 && (
                      <div className="w-full space-y-12 pb-20">
                        <div className="flex items-end justify-between border-b border-border/30 pb-10 px-8">
                          <div className="space-y-4">
                            <h3 className="text-6xl font-display font-black tracking-tighter uppercase text-foreground">Application preview</h3>
                            <p className="text-muted-foreground text-lg font-medium max-w-2xl">This is exactly what students will see when they apply.</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-[10px] font-black text-primary uppercase tracking-[0.4em] bg-primary/10 px-6 py-3 rounded-full border border-primary/20 flex items-center gap-3">
                              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" /> Student view
                            </div>
                          </div>
                        </div>

                        <div className="relative w-full min-h-[900px] bg-background rounded-[64px] border border-border/30 shadow-2xl overflow-hidden flex items-center justify-center py-20 px-10 gap-16">

                          {/* Modal simulator */}
                          <motion.div className="relative w-full max-w-[950px] bg-card border border-border shadow-[0_40px_150px_rgba(0,0,0,0.8)] rounded-[32px] flex flex-col h-[800px] overflow-hidden flex-shrink-0">

                            {/* Sim header */}
                            <div className="px-10 py-8 border-b border-border/30 bg-foreground/[0.02] flex items-center justify-between">
                              <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-foreground/5 border border-border rounded-2xl flex items-center justify-center font-black text-foreground text-2xl">U</div>
                                <div className="space-y-1">
                                  <h3 className="text-2xl font-bold text-foreground tracking-tight leading-none uppercase">{formData.title || "Software Task"}</h3>
                                  <div className="flex items-center gap-3 text-[11px] font-bold text-muted-foreground uppercase tracking-[0.4em]">
                                    <span className="flex items-center gap-1.5"><Building2 size={12} className="text-primary" /> Company</span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1.5"><MapPin size={12} /> {formData.workArrangement}</span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1.5"><Calendar size={12} /> {formData.duration}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center text-muted-foreground/40 hover:text-foreground transition-colors cursor-pointer"><X size={20} /></div>
                            </div>

                            {/* Sim body */}
                            <div className="flex-1 flex overflow-hidden">
                              {/* Sidebar */}
                              <div className="w-[300px] border-r border-border/30 bg-foreground/[0.01] p-10 flex flex-col justify-between">
                                <div className="space-y-6">
                                  {[
                                    { id: 1, label: "Personal info", icon: User },
                                    { id: 2, label: "Profile", icon: GraduationCap },
                                    { id: 3, label: "Links", icon: Link2 },
                                    { id: 4, label: "Resume", icon: FileSearch },
                                    { id: 5, label: "Questions", icon: Zap }
                                  ].map((s) => (
                                    <div key={s.id} className="flex items-center gap-4 group cursor-pointer" onClick={() => setSimStep(s.id)}>
                                      <div className={cn(
                                        "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                                        simStep === s.id ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" : "bg-foreground/5 text-muted-foreground group-hover:bg-foreground/10"
                                      )}>
                                        <s.icon size={18} strokeWidth={simStep === s.id ? 3 : 2} />
                                      </div>
                                      <span className={cn(
                                        "text-[10px] font-black uppercase tracking-[0.2em] transition-all",
                                        simStep === s.id ? "text-foreground" : "text-muted-foreground group-hover:text-foreground/80"
                                      )}>{s.label}</span>
                                    </div>
                                  ))}
                                </div>
                                <div className="p-8 rounded-[32px] bg-foreground/[0.02] border border-border/30 space-y-4">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Progress</span>
                                    <span className="text-[10px] font-black text-primary">{Math.round((simStep / 5) * 100)}%</span>
                                  </div>
                                  <div className="h-2 w-full bg-foreground/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary transition-all duration-700 ease-out" style={{ width: `${(simStep / 5) * 100}%` }} />
                                  </div>
                                </div>
                              </div>

                              {/* Content area */}
                              <div className="flex-1 overflow-y-auto custom-scrollbar p-14 bg-foreground/[0.005]">
                                <AnimatePresence mode="wait">
                                  {simStep === 1 && (
                                    <motion.div key="s1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
                                      <div className="space-y-4 border-l-2 border-primary pl-6">
                                        <h4 className="text-sm font-black text-foreground uppercase tracking-[0.4em]">Personal info</h4>
                                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-[0.4em]">Check your personal information.</p>
                                      </div>
                                      <div className="grid grid-cols-2 gap-10">
                                        <div className="space-y-3">
                                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] ml-1">First name</label>
                                          <div className="h-14 px-5 rounded-2xl bg-foreground/[0.03] border border-border flex items-center text-[10px] text-muted-foreground font-bold">John</div>
                                        </div>
                                        <div className="space-y-3">
                                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] ml-1">Last name</label>
                                          <div className="h-14 px-5 rounded-2xl bg-foreground/[0.03] border border-border flex items-center text-[10px] text-muted-foreground font-bold">Doe</div>
                                        </div>
                                      </div>
                                      <div className="grid grid-cols-2 gap-10">
                                        <div className="space-y-3">
                                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] ml-1 flex items-center gap-2"><Mail size={12} /> Email</label>
                                          <div className="h-14 px-5 rounded-2xl bg-foreground/[0.03] border border-border flex items-center text-[10px] text-muted-foreground font-bold">j.doe@enterprise.com</div>
                                        </div>
                                        <div className="space-y-3">
                                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] ml-1 flex items-center gap-2"><PhoneCall size={12} /> Phone</label>
                                          <div className="h-14 px-5 rounded-2xl bg-foreground/[0.03] border border-border flex items-center text-[10px] text-muted-foreground font-bold">+1 (555) 000-0000</div>
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}

                                  {simStep === 2 && (
                                    <motion.div key="s2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12 pb-10">
                                      <div className="space-y-4 border-l-2 border-primary pl-6">
                                        <h4 className="text-sm font-black text-foreground uppercase tracking-[0.4em]">Professional profile</h4>
                                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-[0.4em]">Your academic and professional background.</p>
                                      </div>
                                      <div className="space-y-12">
                                        <div className="space-y-3">
                                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] ml-1 flex items-center gap-2"><GraduationCap size={14} /> Highest education</label>
                                          <div className="h-14 px-5 rounded-2xl bg-foreground/[0.03] border border-border flex items-center text-[10px] text-muted-foreground font-bold">M.Sc. in Computer Science & Artificial Intelligence</div>
                                        </div>

                                        <div className="space-y-6">
                                          <div className="flex items-center justify-between px-1">
                                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-2"><History size={14} /> Work experience</label>
                                            <button className="flex items-center gap-2 text-[9px] font-black text-primary uppercase tracking-[0.2em] bg-primary/5 px-4 py-2 rounded-lg border border-primary/10 hover:bg-primary/10 transition-all"><PlusCircle size={12} /> Add experience</button>
                                          </div>
                                          <div className="space-y-4">
                                            <div className="p-8 rounded-[32px] bg-foreground/[0.02] border border-border/30 relative group overflow-hidden">
                                              <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-all cursor-pointer"><PencilLine size={16} className="text-muted-foreground" /></div>
                                              <div className="flex items-start gap-6">
                                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-lg shadow-primary/5 flex-shrink-0"><BriefcaseIcon size={24} /></div>
                                                <div className="space-y-4 flex-1">
                                                  <div className="flex flex-col">
                                                    <span className="text-sm font-black text-foreground uppercase tracking-tight">Senior Software Engineer</span>
                                                    <span className="text-[10px] font-bold text-muted-foreground">Google • 2023 - Present (Full-time)</span>
                                                  </div>
                                                  <div className="space-y-3">
                                                    <p className="text-[10px] font-medium text-muted-foreground leading-relaxed">Architected and deployed distributed vector search engines powering real-time AI retrieval for 10M+ users. Led a cross-functional team of 12 engineers optimizing LLM inference pipelines.</p>
                                                    <div className="flex flex-wrap gap-2 pt-2">
                                                      {["Distributed Systems", "C++", "Vector DBs", "LLMOps"].map(s => (
                                                        <span key={s} className="px-3 py-1 bg-foreground/5 border border-border/30 rounded-lg text-[8px] font-black text-muted-foreground uppercase tracking-[0.4em]">{s}</span>
                                                      ))}
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="p-8 rounded-[32px] bg-foreground/[0.02] border border-border/30 relative group">
                                              <div className="flex items-start gap-6">
                                                <div className="w-14 h-14 rounded-2xl bg-foreground/5 flex items-center justify-center text-muted-foreground flex-shrink-0"><BriefcaseIcon size={24} /></div>
                                                <div className="space-y-4 flex-1">
                                                  <div className="flex flex-col">
                                                    <span className="text-sm font-black text-foreground uppercase tracking-tight">Software Engineer II</span>
                                                    <span className="text-[10px] font-bold text-muted-foreground">Amazon • 2021 - 2023 (Full-time)</span>
                                                  </div>
                                                  <p className="text-[10px] font-medium text-muted-foreground leading-relaxed">Developed internal API platform for AWS Lambda scaling. Integrated multi-region data replication protocols reducing latency by 40%.</p>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>

                                        <div className="space-y-6">
                                          <div className="flex items-center justify-between px-1">
                                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-2"><Award size={14} /> Certifications</label>
                                            <button className="flex items-center gap-2 text-[9px] font-black text-primary uppercase tracking-[0.2em] bg-primary/5 px-4 py-2 rounded-lg border border-primary/10 hover:bg-primary/10 transition-all"><PlusCircle size={12} /> Add credential</button>
                                          </div>
                                          <div className="flex flex-wrap gap-4">
                                            <div className="px-6 py-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-center gap-4 group cursor-pointer hover:scale-105 transition-all">
                                              <Award size={16} className="text-primary" />
                                              <div>
                                                <p className="text-[9px] font-black text-foreground uppercase tracking-[0.4em]">AWS Solutions Architect</p>
                                                <p className="text-[8px] text-primary font-bold">Verified</p>
                                              </div>
                                            </div>
                                            <div className="px-6 py-4 rounded-2xl bg-foreground/5 border border-border flex items-center gap-4 group cursor-pointer hover:bg-foreground/10 transition-all">
                                              <Award size={16} className="text-muted-foreground" />
                                              <div>
                                                <p className="text-[9px] font-black text-foreground uppercase tracking-[0.4em]">Google Professional Cloud Dev</p>
                                                <p className="text-[8px] text-muted-foreground font-bold">Active</p>
                                              </div>
                                            </div>
                                          </div>
                                        </div>

                                        <div className="space-y-3 pt-4">
                                          <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] ml-1 flex items-center gap-2"><Layout size={14} /> About you</label>
                                          <div className="h-40 p-6 rounded-[32px] bg-foreground/[0.03] border border-border text-[10px] text-muted-foreground leading-relaxed font-medium">Passionate software engineer focused on building scalable AI infrastructures and real-time data pipelines. Extensive experience in C++, Python, and cloud-native architectures.</div>
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}

                                  {simStep === 3 && (
                                    <motion.div key="s3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
                                      <div className="space-y-4 border-l-2 border-primary pl-6">
                                        <h4 className="text-sm font-black text-foreground uppercase tracking-[0.4em]">Links</h4>
                                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-[0.4em]">Add links to your professional profiles.</p>
                                      </div>
                                      <div className="space-y-6">
                                        {[
                                          { label: "LinkedIn", icon: Linkedin, color: "#0077b5", val: "linkedin.com/in/johndoe-dev" },
                                          { label: "GitHub", icon: Github, color: "#8b949e", val: "github.com/johndoe-core" },
                                          { label: "Portfolio", icon: Globe2, color: "#f59e0b", val: "johndoe.engineering" }
                                        ].map((link, i) => (
                                          <div key={i} className="flex items-center gap-8 p-8 rounded-3xl bg-foreground/[0.02] border border-border/30 hover:bg-foreground/[0.04] transition-all">
                                            <link.icon size={28} style={{ color: link.color }} />
                                            <div className="flex-1 space-y-2">
                                              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">{link.label}</label>
                                              <div className="h-10 border-b border-border flex items-center text-[10px] text-muted-foreground font-mono font-bold tracking-tight">{link.val}</div>
                                            </div>
                                            <ExternalLink size={16} className="text-muted-foreground/40" />
                                          </div>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}

                                  {simStep === 4 && (
                                    <motion.div key="s4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
                                      <div className="space-y-4 border-l-2 border-primary pl-6">
                                        <h4 className="text-sm font-black text-foreground uppercase tracking-[0.4em]">Resume</h4>
                                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-[0.4em]">Upload your resume.</p>
                                      </div>
                                      <div className="p-24 rounded-[64px] border-2 border-dashed border-border bg-foreground/[0.02] flex flex-col items-center justify-center gap-8 group hover:bg-foreground/[0.04] hover:border-primary/20 transition-all cursor-pointer">
                                        <div className="w-28 h-28 rounded-[40px] bg-primary text-primary-foreground flex items-center justify-center shadow-[0_20px_50px_rgba(var(--primary-rgb),0.3)] group-hover:scale-110 transition-transform"><Upload size={56} /></div>
                                        <div className="text-center space-y-3">
                                          <div className="text-2xl font-bold text-foreground uppercase tracking-[0.4em]">Upload resume</div>
                                          <p className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em]">ENGINEER_RESUME_2026.PDF (4.8MB)</p>
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}

                                  {simStep === 5 && (
                                    <motion.div key="s5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
                                      <div className="space-y-4 border-l-2 border-primary pl-6">
                                        <h4 className="text-sm font-black text-foreground uppercase tracking-[0.4em]">Questions</h4>
                                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-[0.4em]">Answer the questions below.</p>
                                      </div>
                                      <div className="space-y-8 pb-10">
                                        {formData.customFields.map((field: any, idx: number) => (
                                          <div key={idx} className="space-y-5 p-10 bg-foreground/[0.02] border border-border/30 rounded-[40px] shadow-inner relative overflow-hidden">
                                            <div className="absolute top-0 left-0 w-1 h-full bg-primary/20" />
                                            <div className="flex items-center justify-between">
                                              <label className="text-[11px] font-black text-foreground/80 uppercase tracking-[0.2em]">{field.label || "Question"}</label>
                                              {field.required && <span className="px-3 py-1 bg-primary/10 text-primary text-[9px] font-black uppercase rounded-lg border border-primary/20">Required</span>}
                                            </div>
                                            <div className={cn("bg-foreground/[0.04] border border-border rounded-3xl p-5 text-[10px] text-muted-foreground font-medium", field.fieldType === 'textarea' ? 'h-40' : 'h-16 flex items-center')}>
                                              Student response will appear here.
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>

                            {/* Sim footer */}
                            <div className="px-12 py-10 border-t border-border/30 bg-foreground/[0.02] flex items-center justify-between">
                              <button
                                onClick={() => setSimStep(Math.max(1, simStep - 1))}
                                className="text-xs font-black text-muted-foreground hover:text-foreground transition-colors uppercase tracking-[0.4em]"
                              >
                                {simStep === 1 ? "Exit" : "Back"}
                              </button>
                              <button
                                onClick={() => setSimStep(Math.min(5, simStep + 1))}
                                className="px-14 py-6 bg-primary text-primary-foreground rounded-2xl font-black text-xs uppercase tracking-[0.5em] shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-4"
                              >
                                {simStep === 5 ? "Submit application" : "Continue"} <ArrowRight size={18} />
                              </button>
                            </div>
                          </motion.div>

                          {/* Custom questions builder */}
                          <div className="flex flex-col gap-10 w-[420px] flex-shrink-0 self-start">
                            <div className="p-12 rounded-[64px] bg-card border border-border backdrop-blur-3xl shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
                              <div className="flex items-center justify-between mb-12">
                                <div>
                                  <h4 className="text-xs font-black uppercase tracking-[0.4em] text-foreground">Custom questions</h4>
                                  <p className="text-[10px] font-medium text-muted-foreground mt-2 uppercase tracking-[0.4em]">Questions for students</p>
                                </div>
                                <button onClick={addCustomField} className="w-16 h-16 bg-primary text-primary-foreground rounded-[24px] flex items-center justify-center shadow-2xl shadow-primary/40 hover:rotate-90 transition-all duration-500"><Plus size={32} /></button>
                              </div>
                              <div className="space-y-6 max-h-[450px] overflow-y-auto pr-4 scrollbar-hide">
                                {formData.customFields.map((field: any, idx: number) => (
                                  <div key={idx} className="p-8 bg-foreground/[0.03] border border-border/30 rounded-[48px] relative group hover:border-primary/30 transition-all shadow-inner">
                                    <button onClick={() => removeCustomField(idx)} className="absolute top-6 right-8 text-muted-foreground/20 hover:text-error transition-colors"><Trash2 size={18} /></button>
                                    <div className="space-y-6">
                                      <input
                                        value={field.label}
                                        onChange={(e) => updateCustomField(idx, "label", e.target.value)}
                                        placeholder="Enter your question"
                                        className="w-full bg-transparent border-b border-border py-3 text-sm font-bold text-foreground outline-none focus:border-primary transition-all"
                                      />
                                      <select
                                        value={field.fieldType}
                                        onChange={(e) => updateCustomField(idx, "fieldType", e.target.value)}
                                        className="w-full bg-card border border-border/30 rounded-2xl p-5 text-[10px] font-black uppercase tracking-[0.2em] text-foreground outline-none appearance-none cursor-pointer"
                                      >
                                        <option value="text">Short answer</option>
                                        <option value="textarea">Long answer</option>
                                        <option value="link">Link</option>
                                        <option value="file">File upload</option>
                                      </select>
                                    </div>
                                  </div>
                                ))}
                                {formData.customFields.length === 0 && (
                                  <div className="py-20 text-center opacity-10 uppercase font-black text-[10px] tracking-[0.6em]">
                                    <Settings2 size={64} className="mx-auto mb-6" /> No questions yet
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="p-8 rounded-[48px] bg-primary/5 border border-primary/10 flex items-center gap-6 text-[11px] font-black text-primary uppercase tracking-[0.3em]">
                              <ShieldCheck size={28} /> Your data is secure.
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between mt-20 pt-10 border-t border-border px-8">
                  <div className="flex gap-4">
                    {step > 1 && (
                      <button onClick={prevStep} className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center hover:bg-muted/80 transition-all text-foreground">
                        <ChevronLeft size={28} />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-12">
                    <span className="text-[11px] font-black text-muted-foreground/60 uppercase tracking-[0.6em]">Step {step} of 5</span>
                    <MagneticButton
                      onClick={step === 5 ? handleSubmit : nextStep}
                      disabled={loading}
                      className="px-16 py-7 min-w-[220px] bg-primary text-primary-foreground font-black uppercase tracking-[6px] text-[12px] rounded-2xl shadow-2xl shadow-primary/30 transition-all hover:brightness-110 disabled:opacity-50"
                      maxOffset={8}
                    >
                      {step === 5 ? (loading ? "Publishing..." : "Publish task") : "Next"}
                    </MagneticButton>
                  </div>
                </div>
              </div>
            )}
          </main>

          {/* Live preview — steps 1-4 only */}
          {step < 5 && (
            <aside className="hidden lg:block sticky top-12">
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 mb-6 flex items-center gap-3">
                <Compass size={14} /> Live preview
              </div>
              <motion.div
                layout
                className="relative p-10 rounded-3xl bg-linear-to-br from-card to-transparent border border-border backdrop-blur-xl overflow-hidden shadow-2xl"
              >
                <div className="absolute inset-0 rounded-[48px] p-[1.5px] bg-linear-to-br from-primary via-secondary to-accent opacity-20 pointer-events-none" />
                <div className="relative z-10 space-y-8">
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center font-black text-xl text-foreground">M</div>
                    <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-[9px] font-black text-primary uppercase tracking-[0.4em]">Live</div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-black tracking-tight mb-2 uppercase break-words text-foreground">{formData.title || "Untitled Task"}</h3>
                    <div className="flex items-center gap-4 text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em]">
                      <span>{formData.experienceLevel}</span>
                      <div className="w-1 h-1 bg-border rounded-full" />
                      <span>{formData.workArrangement}</span>
                    </div>
                  </div>

                  <div className={`bg-muted/30 rounded-2xl p-4 text-xs text-foreground font-bold space-y-4 ${showFullPreview ? '' : 'max-h-60 overflow-hidden'}`}>
                    <div>
                      <span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Description</span>
                      <div className="whitespace-pre-line text-foreground/80">
                        {formData.description || "No description provided."}
                      </div>
                    </div>
                    {showFullPreview && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 pt-4 border-t border-border/50">
                        <div><span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Education</span>{formData.education || "Not specified"}</div>
                        <div><span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Certifications</span>{formData.certifications || "Not specified"}</div>
                        <div><span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Languages</span>{formData.languages || "Not specified"}</div>
                        <div><span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Mentorship</span>{formData.mentorship || "Not specified"}</div>
                        <div><span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Duration</span>{formData.duration || "Not specified"}</div>
                      </motion.div>
                    )}
                  </div>

                  <div className="flex justify-end">
                    <button onClick={() => setShowFullPreview(!showFullPreview)} className="text-primary text-[9px] font-black uppercase tracking-[0.4em] hover:underline">
                      {showFullPreview ? "Show less" : "Show more"}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <div className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mb-3">Required skills</div>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((t: string) => (
                        <span key={t} className="px-3 py-1.5 bg-muted rounded-lg text-[8px] font-black uppercase tracking-[0.4em] text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <div className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mb-2">Grading criteria</div>
                    <ul className="space-y-1">
                      {formData.rubric.map((item: any, idx: number) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-foreground/80">
                          <span className="font-black text-primary">{item.criterion}:</span>
                          <span className="ml-auto text-muted-foreground">{item.weight}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border/50">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Compensation</span>
                      <span className="text-xs font-black text-foreground">{formData.compensation}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Questions</span>
                      <span className="text-xs font-black text-primary">{formData.customFields.length}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
