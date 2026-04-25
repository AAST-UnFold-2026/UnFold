"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform } from "framer-motion";
import { 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Plus, 
  Check, 
  AlertCircle,
  Sparkles,
  Gift,
  Users,
  ShieldCheck,
  Zap,
  Globe,
  Cpu,
  Terminal,
  Layers,
  ArrowRight,
  Box,
  Compass,
  DollarSign,
  Clock,
  Briefcase,
  Monitor,
  Target,
  Trophy
} from "lucide-react";
import { apiCreateTask, TaskData, TaskRubric } from "@/services/task.services";
import { ProtectedRoute } from "@/components/protected-route";
import { useSession } from "next-auth/react";
import { ShieldAlert } from "lucide-react";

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

// Magnetic Button Component with clamped translation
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
    // Clamp the offset to avoid breaking layout
    const offsetX = clamp((e.clientX - centerX) * 0.3, -maxOffset, maxOffset);
    const offsetY = clamp((e.clientY - centerY) * 0.3, -maxOffset, maxOffset);
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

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
  const [scanning, setScanning] = useState(false);

  // RBAC Access Check
  const role = session?.user?.role;
  const companyRole = session?.user?.companyRole;
  const isRootAdmin = role === 'company';
  const canManageTasks = isRootAdmin || ['recruiter', 'technical_lead', 'mentor', 'designer', 'product_manager'].includes(companyRole || '');

  useEffect(() => {
    if (status !== 'loading' && !canManageTasks) {
       router.replace('/company/dashboard');
    }
  }, [status, canManageTasks, router]);

  if (status === 'loading' || !canManageTasks) return null;

  // Live preview expand/collapse state
  const [showFullPreview, setShowFullPreview] = useState(false);

  // Form State - Expanded for Professional Depth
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
    portfolio: ""
  });

  const [tagInput, setTagInput] = useState("");
  const [newSkill, setNewSkill] = useState("");

  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };


  const handleAddTag = (tag: string) => {
    const trimmed = tag.trim();
    if (trimmed && !formData.tags.includes(trimmed)) {
      updateField("tags", [...formData.tags, trimmed]);
    }
    setTagInput("");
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

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (totalRubricWeight !== 100) {
      setError("Benchmark allocation must equal 100%");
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

  return (
    <div className="relative z-10 flex flex-col p-6 sm:p-12 w-full max-w-full">

      <div className="relative z-20 w-full max-w-full">
        {/* Global Header */}
        <header className="flex items-center justify-between mb-16 px-4">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center font-black text-xl shadow-primary/20">U</div>
            <div>
              <h2 className="font-display font-black text-lg tracking-tight uppercase text-foreground">Protocol Alpha</h2>
              <p className="text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em]">Enterprise Task Nexus</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-12 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
            <span className="text-primary">01 / Identity</span>
            <span>02 / Scope</span>
            <span>03 / Benefit</span>
            <span>04 / Benchmarks</span>
          </div>
        </header>

        <div className="max-w-[1400px] w-full mx-auto grid lg:grid-cols-[1fr_400px] gap-20 items-start overflow-x-hidden max-w-full">
          
          {/* Main Form Flow */}
          <main className="relative w-full max-w-full overflow-x-hidden">
            {success ? (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border backdrop-blur-3xl p-20 rounded-[64px] text-center"
              >
                <Trophy className="text-primary w-24 h-24 mx-auto mb-10" />
                <h1 className="text-5xl font-display font-black mb-6 tracking-tight uppercase text-foreground">Deployment Successful</h1>
                <p className="text-muted-foreground text-lg mb-12 font-medium">The portal is active. Microsoft's recruitment link is now propagating through the network.</p>
                <div className="bg-muted p-6 rounded-xl font-mono text-primary mb-12">ID: {success}</div>
                <button onClick={() => window.location.reload()} className="px-14 py-6 bg-primary text-primary-foreground font-black uppercase tracking-widest text-xs rounded-2xl transition-all hover:brightness-110">New Deployment</button>
              </motion.div>
            ) : (
              <div className="relative">
                {/* Step Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-16"
                  >
                    {step === 1 && (
                      <div className="space-y-12">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Role Designation</label>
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
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Field Domain</label>
                            <select 
                              value={formData.careerField}
                              onChange={(e) => updateField("careerField", e.target.value)}
                              className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                            >
                              {CAREER_FIELDS.map(f => <option key={f} value={f} className="bg-background text-foreground">{f}</option>)}
                            </select>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Experience Tier</label>
                            <select 
                              value={formData.experienceLevel}
                              onChange={(e) => updateField("experienceLevel", e.target.value)}
                              className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                            >
                              {EXPERIENCE_LEVELS.map(f => <option key={f} value={f} className="bg-background text-foreground">{f}</option>)}
                            </select>
                          </div>
                        </div>
                        {/* Task Difficulty (Story Points) */}
                        <div className="mt-8">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Task Difficulty (Story Points)</label>
                          <select
                            value={formData.storyPoints}
                            onChange={e => updateField('storyPoints', parseInt(e.target.value))}
                            className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none mt-2 text-foreground"
                          >
                            <option value="" disabled className="bg-background text-muted-foreground">Select difficulty</option>
                            <option value={1} className="bg-background text-foreground">1 — Core</option>
                            <option value={2} className="bg-background text-foreground">2 — Standard</option>
                            <option value={3} className="bg-background text-foreground">3 — Advanced</option>
                            <option value={5} className="bg-background text-foreground">5 — Complex</option>
                            <option value={8} className="bg-background text-foreground">8 — Architect</option>
                          </select>
                          <div className="text-xs text-muted-foreground mt-3">
                            <ul className="list-disc pl-5 space-y-1">
                              <li><b className="text-foreground">1 — Core:</b> Entry-level, routine, or onboarding tasks. Minimal prerequisites. (~1 hour)</li>
                              <li><b className="text-foreground">2 — Standard:</b> Typical assignments requiring basic skills and some autonomy. (1–2 hours)</li>
                              <li><b className="text-foreground">3 — Advanced:</b> Multi-step or challenging tasks. Requires strong skills and problem-solving. (Half day)</li>
                              <li><b className="text-foreground">5 — Complex:</b> Large, multi-part deliverables. For experienced students, requires planning and integration. (Full day)</li>
                              <li><b className="text-foreground">8 — Architect:</b> Expert-level, open-ended, or strategic projects. Deep expertise and leadership expected. (Multi-day)</li>
                            </ul>
                          </div>
                        </div>

                        {/* Additional Information (Optional) */}
                        <div className="mt-10 p-6 rounded-3xl bg-muted/20 border border-border">
                          <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-4">Additional Information <span className="text-muted-foreground/60 font-medium">(Optional)</span></h4>
                          <div className="grid sm:grid-cols-2 gap-8">
                            <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Education</label>
                              <input
                                type="text"
                                value={formData.education}
                                onChange={(e) => updateField("education", e.target.value)}
                                className="w-full bg-muted/20 border border-border rounded-xl p-4 font-bold text-xs uppercase tracking-tight outline-none text-foreground"
                                placeholder="e.g. B.Sc. in Telecom, Computer Science, etc."
                              />
                            </div>
                            <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Certifications</label>
                              <input
                                type="text"
                                value={formData.certifications}
                                onChange={(e) => updateField("certifications", e.target.value)}
                                className="w-full bg-muted/20 border border-border rounded-xl p-4 font-bold text-xs uppercase tracking-tight outline-none text-foreground"
                                placeholder="e.g. AWS, Oracle, etc."
                              />
                            </div>
                            <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Languages</label>
                              <input
                                type="text"
                                value={formData.languages}
                                onChange={(e) => updateField("languages", e.target.value)}
                                className="w-full bg-muted/20 border border-border rounded-xl p-4 font-bold text-xs uppercase tracking-tight outline-none text-foreground"
                                placeholder="e.g. English, Arabic, French, etc."
                              />
                            </div>
                            <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">LinkedIn</label>
                              <input
                                type="url"
                                value={formData.linkedin}
                                onChange={(e) => updateField("linkedin", e.target.value)}
                                className="w-full bg-muted/20 border border-border rounded-xl p-4 font-bold text-xs lowercase tracking-tight outline-none text-foreground"
                                placeholder="LinkedIn profile URL"
                              />
                            </div>
                            <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">GitHub</label>
                              <input
                                type="url"
                                value={formData.github}
                                onChange={(e) => updateField("github", e.target.value)}
                                className="w-full bg-muted/20 border border-border rounded-xl p-4 font-bold text-xs lowercase tracking-tight outline-none text-foreground"
                                placeholder="GitHub profile URL"
                              />
                            </div>
                            <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Portfolio</label>
                              <input
                                type="url"
                                value={formData.portfolio}
                                onChange={(e) => updateField("portfolio", e.target.value)}
                                className="w-full bg-muted/20 border border-border rounded-xl p-4 font-bold text-xs lowercase tracking-tight outline-none text-foreground"
                                placeholder="Portfolio website URL"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-12">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Technical Scope & Responsibilities</label>
                          <textarea 
                            rows={8}
                            value={formData.description}
                            onChange={(e) => updateField("description", e.target.value)}
                            className="w-full bg-muted/20 border border-border rounded-3xl p-10 font-bold text-[18px] leading-relaxed focus:border-primary/30 outline-none resize-none scrollbar-hide text-foreground"
                          />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-12">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Project Duration</label>
                            <input 
                              type="text"
                              value={formData.duration}
                              onChange={(e) => updateField("duration", e.target.value)}
                              className="w-full bg-muted/20 border border-border rounded-xl p-6 font-black text-xs uppercase tracking-[0.1em] outline-none text-foreground"
                              placeholder="e.g. 6 Months"
                            />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Work Arrangement</label>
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

                    {step === 3 && (
                      <div className="space-y-12">
                        <div className="grid sm:grid-cols-2 gap-12">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Compensation Package</label>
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
                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Mentorship Level</label>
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
                          <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Skills Matrix</label>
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
                              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); }}}
                              className="flex-1 bg-muted/20 border border-border rounded-full px-4 py-2 text-xs font-bold text-foreground outline-none"
                              placeholder="Add another skill (optional)"
                            />
                            <button type="button" onClick={handleAddSkill} className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-xs font-black hover:brightness-110 transition">Add</button>
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-10">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Evaluation Rubric</label>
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
                                    className="w-12 bg-muted border-none p-2 rounded-lg text-right font-black text-primary"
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
                  </motion.div>
                </AnimatePresence>

                {/* Scan Transition Overlay removed */}

                {/* Navigation */}
                <div className="flex items-center justify-between mt-20 pt-10 border-t border-border">
                  <div className="flex gap-4">
                    {step > 1 && (
                      <button onClick={prevStep} className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center hover:bg-muted/80 transition-all text-foreground">
                        <ChevronLeft size={24} />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-8">
                    <span className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">Step {step} of 4</span>
                    <MagneticButton
                      onClick={step === 4 ? handleSubmit : nextStep}
                      className="px-14 py-6 min-w-[180px] bg-primary text-primary-foreground font-black uppercase tracking-[4px] text-[11px] rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:brightness-110"
                      maxOffset={6} // Reduce magnetic effect for nav button
                    >
                      {step === 4 ? "Finalize Protocol" : "Next Segment"}
                    </MagneticButton>
                  </div>
                </div>
              </div>
            )}
          </main>

          {/* Live Preview Card */}
          <aside className="hidden lg:block sticky top-12">
            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 mb-6 flex items-center gap-3">
              <Compass size={14} /> Live Matrix Preview
            </div>
            <motion.div 
              layout
              className="relative p-10 rounded-3xl bg-linear-to-br from-card to-transparent border border-border backdrop-blur-xl overflow-hidden shadow-2xl group"
            >
              {/* Iridescent Border Effect */}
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
                {/* Description & Additional Info Preview */}
                <div className={`bg-muted/30 rounded-2xl p-4 text-xs text-foreground font-bold space-y-4 ${showFullPreview ? '' : 'max-h-40 overflow-y-auto'}`}>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Description</span>
                    <div className="whitespace-pre-line text-foreground/80">
                      {formData.description || <span className="italic text-muted-foreground/50">No description provided.</span>}
                    </div>
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Education</span>
                    <div className="text-foreground/80">{formData.education || <span className="italic text-muted-foreground/50">Not specified</span>}</div>
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Certifications</span>
                    <div className="text-foreground/80">{formData.certifications || <span className="italic text-muted-foreground/50">Not specified</span>}</div>
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Languages</span>
                    <div className="text-foreground/80">{formData.languages || <span className="italic text-muted-foreground/50">Not specified</span>}</div>
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">LinkedIn</span>
                    <div className="text-foreground/80 break-all">{formData.linkedin ? <a href={formData.linkedin} target="_blank" rel="noopener noreferrer" className="underline text-primary/80">{formData.linkedin}</a> : <span className="italic text-muted-foreground/50">Not specified</span>}</div>
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">GitHub</span>
                    <div className="text-foreground/80 break-all">{formData.github ? <a href={formData.github} target="_blank" rel="noopener noreferrer" className="underline text-primary/80">{formData.github}</a> : <span className="italic text-muted-foreground/50">Not specified</span>}</div>
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[4px] text-primary mb-1">Portfolio</span>
                    <div className="text-foreground/80 break-all">{formData.portfolio ? <a href={formData.portfolio} target="_blank" rel="noopener noreferrer" className="underline text-primary/80">{formData.portfolio}</a> : <span className="italic text-muted-foreground/50">Not specified</span>}</div>
                  </div>
                </div>
                <div className="flex justify-end mt-2">
                  <button
                    type="button"
                    className="text-primary text-[10px] font-black uppercase tracking-[0.4em] hover:underline"
                    onClick={() => setShowFullPreview(v => !v)}
                  >
                    {showFullPreview ? 'Show Less' : 'Show All'}
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Compensation</span>
                    <span className="text-xs font-black text-foreground">{formData.compensation}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Mentorship</span>
                    <span className="text-xs font-black text-foreground">{formData.mentorship}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Duration</span>
                    <span className="text-xs font-black text-foreground">{formData.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Deadline</span>
                    <span className="text-xs font-black text-foreground">{formData.deadline}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Career Field</span>
                    <span className="text-xs font-black text-foreground">{formData.careerField}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Difficulty</span>
                    <span className="text-xs font-black text-foreground">
                      {(() => {
                        const sp = formData.storyPoints;
                        if (!sp) return "Not set";
                        const map = {
                          1: "1 — Core",
                          2: "2 — Standard",
                          3: "3 — Advanced",
                          5: "5 — Complex",
                          8: "8 — Architect"
                        };
                        return map[sp as keyof typeof map] ?? sp;
                      })()}
                    </span>
                  </div>
                </div>
                {/* Tags */}
                <div className="pt-4">
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((t: string) => (
                      <span key={t} className="px-3 py-1.5 bg-muted rounded-lg text-[8px] font-black uppercase tracking-[0.4em] text-muted-foreground">{t}</span>
                    ))}
                  </div>
                </div>
                {/* Rubric Preview */}
                <div className="pt-4">
                  <div className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mb-2">Evaluation Rubric</div>
                  <ul className="space-y-1">
                    {formData.rubric.map((item: any, idx: number) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-foreground/80">
                        <span className="font-black text-primary">{item.criterion}:</span>
                        <span>{item.description}</span>
                        <span className="ml-auto text-muted-foreground">{item.weight}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4 p-5 rounded-3xl bg-muted/20 border border-border">
                <Clock size={16} className="text-muted-foreground/60" />
                <div>
                  <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">Estimated Post Time</p>
                  <p className="text-xs font-bold text-foreground/60">4 Minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5 rounded-3xl bg-muted/20 border border-border">
                <Target size={16} className="text-muted-foreground/60" />
                <div>
                  <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">Talent Match</p>
                  <p className="text-xs font-bold text-foreground/60">High / AI Specialized</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style jsx global>{`
        .shadow-3xl {
          box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.5), 0 30px 60px -30px rgba(0, 0, 0, 0.5);
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      </style>
    </div>
    </ProtectedRoute>
  );
}
