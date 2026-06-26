"use client";

import React, { useState } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket, Layers, Target, Trophy, Users, CheckCircle2, ChevronRight, ChevronLeft, Plus, X, ArrowRight, Zap, ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { useAgileStore } from "@/store/agile-store";
import { apiCreateBigProject } from "@/services/bigproject.services";

const STEPS = [
  { id: 'charter', title: 'Project Setup', icon: Target, subtitle: 'Core objectives & targets' },
  { id: 'team', title: 'Team Assembly', icon: Users, subtitle: 'Define roles & skills' },
  { id: 'rewards', title: 'Rewards', icon: Trophy, subtitle: 'Gamification & certificates' },
  { id: 'deploy', title: 'Review & Deploy', icon: Rocket, subtitle: 'Deploy Project' }
];

const ROLE_OPTIONS = ['frontend', 'backend', 'devops', 'fullstack', 'mobile', 'data', 'qa', 'design'];

export default function CreateEnterpriseProjectPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    projectTarget: '',
    benefits: [''],
    requiredRoles: [] as any[],
    scoreReward: 500,
    badgeReward: '',
    certificateReward: false,
    difficulty: 'intermediate',
  });

  // Dynamic Array Handlers
  const addBenefit = () => setFormData(prev => ({ ...prev, benefits: [...prev.benefits, ''] }));
  const updateBenefit = (index: number, value: string) => {
    const newBenefits = [...formData.benefits];
    newBenefits[index] = value;
    setFormData(prev => ({ ...prev, benefits: newBenefits }));
  };
  const removeBenefit = (index: number) => {
    setFormData(prev => ({ ...prev, benefits: prev.benefits.filter((_, i) => i !== index) }));
  };

  const addRole = (roleType: string) => {
    setFormData(prev => ({
      ...prev,
      requiredRoles: [
        ...prev.requiredRoles,
        { role: roleType, count: 1, description: '', responsibilities: '', tasks: [''], skills: [''] }
      ]
    }));
  };
  const removeRole = (index: number) => {
    setFormData(prev => ({ ...prev, requiredRoles: prev.requiredRoles.filter((_, i) => i !== index) }));
  };
  const updateRole = (index: number, field: string, value: any) => {
    const newRoles = [...formData.requiredRoles];
    newRoles[index][field] = value;
    setFormData(prev => ({ ...prev, requiredRoles: newRoles }));
  };
  const addRoleItem = (roleIndex: number, field: 'tasks' | 'skills') => {
    const newRoles = [...formData.requiredRoles];
    newRoles[roleIndex][field].push('');
    setFormData(prev => ({ ...prev, requiredRoles: newRoles }));
  };
  const updateRoleItem = (roleIndex: number, field: 'tasks' | 'skills', itemIndex: number, value: string) => {
    const newRoles = [...formData.requiredRoles];
    newRoles[roleIndex][field][itemIndex] = value;
    setFormData(prev => ({ ...prev, requiredRoles: newRoles }));
  };
  const removeRoleItem = (roleIndex: number, field: 'tasks' | 'skills', itemIndex: number) => {
    const newRoles = [...formData.requiredRoles];
    newRoles[roleIndex][field] = newRoles[roleIndex][field].filter((_: any, i: number) => i !== itemIndex);
    setFormData(prev => ({ ...prev, requiredRoles: newRoles }));
  };

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error("Missing Requirements: Please provide a Project Title and Executive Summary before deploying.");
      setCurrentStep(0); // Jump back to the first tab so they can fill it out
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        status: 'recruiting' as const, // Ensure it is immediately visible to students
        // Filter out empty strings from arrays
        benefits: formData.benefits.filter(b => b.trim() !== ''),
        requiredRoles: formData.requiredRoles.map(r => ({
          ...r,
          tasks: r.tasks.filter((t: string) => t.trim() !== ''),
          skills: r.skills.filter((s: string) => s.trim() !== '')
        }))
      };

      const createdProject = await apiCreateBigProject(payload);

      // Refresh the Agile Workstation state from the backend to pull the auto-spawned project
      const agileStore = useAgileStore.getState();
      await agileStore.hydrateFromBackend();

      toast.success("Project published successfully!");
      router.push('/company/management'); // Route to agile dashboard
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex flex-col gap-6 w-72 shrink-0 border-r border-border pr-8">
      <div>
        <h2 className="text-3xl font-black text-foreground tracking-tighter mb-2">Create Project</h2>
        <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Project Setup</p>
      </div>

      <div className="flex flex-col gap-4 mt-8">
        {STEPS.map((step, idx) => {
          const isActive = idx === currentStep;
          const isPast = idx < currentStep;
          const StepIcon = step.icon;

          return (
            <div key={step.id} className="relative group">
              <div className={`absolute -inset-2 rounded-xl transition-all duration-500 ${isActive ? 'bg-primary/10 blur-md' : 'opacity-0'}`} />
              <div className={`relative flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ${isActive ? 'bg-muted/20 border border-border' : 'opacity-50'}`}>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${isActive ? 'bg-primary text-primary-foreground' : isPast ? 'bg-emerald-500/20 text-emerald-400' : 'bg-muted/20 text-muted-foreground'}`}>
                  {isPast ? <CheckCircle2 size={20} /> : <StepIcon size={20} />}
                </div>
                <div>
                  <h3 className={`font-bold text-sm ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>{step.title}</h3>
                  <p className="text-[10px] text-muted-foreground/60 uppercase tracking-wider">{step.subtitle}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderProjectCharter = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-4">
        <label className="text-sm font-black text-foreground uppercase tracking-widest">Project Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={e => setFormData(p => ({ ...p, title: e.target.value }))}
          className="w-full bg-muted/30 border border-border rounded-xl px-6 py-4 text-xl font-bold text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all"
          placeholder="e.g. Next-Gen Financial Trading Platform"
        />
      </div>

      <div className="space-y-4">
        <label className="text-sm font-black text-foreground uppercase tracking-widest">Executive Summary</label>
        <textarea
          value={formData.description}
          onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
          rows={4}
          className="w-full bg-muted/30 border border-border rounded-xl px-6 py-4 text-sm font-medium text-muted-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 outline-none transition-all resize-none custom-scrollbar"
          placeholder="Detailed overview of the project scope and vision..."
        />
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="text-sm font-black text-foreground uppercase tracking-widest">Business Target</label>
          <input
            type="text"
            value={formData.projectTarget}
            onChange={e => setFormData(p => ({ ...p, projectTarget: e.target.value }))}
            className="w-full bg-muted/30 border border-border rounded-xl px-6 py-4 text-sm font-bold text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 outline-none"
            placeholder="e.g. Process 10k transactions/sec"
          />
        </div>
        <div className="space-y-4">
          <label className="text-sm font-black text-foreground uppercase tracking-widest">Difficulty</label>
          <select
            value={formData.difficulty}
            onChange={e => setFormData(p => ({ ...p, difficulty: e.target.value }))}
            className="w-full bg-muted/30 border border-border rounded-xl px-6 py-4 text-sm font-bold text-foreground focus:ring-2 focus:ring-primary/50 outline-none"
          >
            <option value="beginner">Beginner Phase</option>
            <option value="intermediate">Intermediate Level</option>
            <option value="advanced">Advanced Project</option>
            <option value="expert">Expert / Architect</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-sm font-black text-foreground uppercase tracking-widest">Student Benefits & Goals</label>
        <div className="space-y-3">
          {formData.benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <input
                type="text"
                value={benefit}
                onChange={e => updateBenefit(idx, e.target.value)}
                className="flex-1 bg-muted/30 border border-border rounded-xl px-6 py-3 text-sm font-medium text-foreground outline-none"
                placeholder="e.g. Master microservices architecture..."
              />
              <button onClick={() => removeBenefit(idx)} className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                <X size={18} />
              </button>
            </div>
          ))}
          <Button onClick={addBenefit} variant="outline" className="w-full border-dashed border-border bg-muted/20 text-muted-foreground hover:text-foreground hover:bg-muted/40">
            <Plus size={16} className="mr-2" /> Add Benefit Objective
          </Button>
        </div>
      </div>
    </div>
  );

  const renderTeamAssembly = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 h-[600px] overflow-y-auto custom-scrollbar pr-4">
      <div className="flex flex-wrap gap-2 mb-8">
        {ROLE_OPTIONS.map(role => (
          <button
            key={role}
            onClick={() => addRole(role)}
            className="px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all"
          >
            + Add {role}
          </button>
        ))}
      </div>

      {formData.requiredRoles.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-3xl text-muted-foreground">
          <Users size={48} className="mb-4 opacity-50" />
          <p className="font-bold tracking-widest uppercase text-sm">Select roles above to build your team</p>
        </div>
      ) : (
        <div className="space-y-6">
          {formData.requiredRoles.map((roleDef, roleIdx) => (
            <div key={roleIdx} className="p-6 rounded-2xl bg-muted/20 border border-border space-y-6 relative group">
              <button
                onClick={() => removeRole(roleIdx)}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={16} />
              </button>

              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-foreground uppercase tracking-wider flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                  {roleDef.role} Engineering
                </h3>
                <div className="flex items-center gap-4 bg-muted/30 px-4 py-2 rounded-xl border border-border">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Headcount Needed:</span>
                  <input
                    type="number"
                    min="1"
                    value={roleDef.count}
                    onChange={e => updateRole(roleIdx, 'count', parseInt(e.target.value))}
                    className="w-16 bg-transparent text-foreground font-black text-center outline-none"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Core Responsibilities</label>
                <textarea
                  value={roleDef.responsibilities}
                  onChange={e => updateRole(roleIdx, 'responsibilities', e.target.value)}
                  className="w-full bg-muted/30 border border-border rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground outline-none resize-none"
                  rows={2}
                  placeholder="High-level description of what this role will own..."
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Specific Tasks */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">Specific Sprint Tasks</label>
                  {roleDef.tasks.map((task: string, taskIdx: number) => (
                    <div key={taskIdx} className="flex items-center gap-2">
                      <input
                        type="text" value={task} onChange={e => updateRoleItem(roleIdx, 'tasks', taskIdx, e.target.value)}
                        className="flex-1 bg-muted/30 border border-border rounded-lg px-4 py-2 text-xs font-medium text-foreground outline-none"
                        placeholder="e.g. Build Redux store for Auth"
                      />
                      <button onClick={() => removeRoleItem(roleIdx, 'tasks', taskIdx)} className="text-muted-foreground hover:text-red-400">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => addRoleItem(roleIdx, 'tasks')} className="text-[10px] font-bold text-muted-foreground hover:text-foreground flex items-center gap-1 uppercase tracking-wider">
                    <Plus size={12} /> Add Task
                  </button>
                </div>

                {/* Required Skills */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Required Tech Stack</label>
                  {roleDef.skills.map((skill: string, skillIdx: number) => (
                    <div key={skillIdx} className="flex items-center gap-2">
                      <input
                        type="text" value={skill} onChange={e => updateRoleItem(roleIdx, 'skills', skillIdx, e.target.value)}
                        className="flex-1 bg-muted/30 border border-border rounded-lg px-4 py-2 text-xs font-medium text-foreground outline-none"
                        placeholder="e.g. React.js, Tailwind"
                      />
                      <button onClick={() => removeRoleItem(roleIdx, 'skills', skillIdx)} className="text-muted-foreground hover:text-red-400">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => addRoleItem(roleIdx, 'skills')} className="text-[10px] font-bold text-muted-foreground hover:text-foreground flex items-center gap-1 uppercase tracking-wider">
                    <Plus size={12} /> Add Tech
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderRewardsEngine = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-2 gap-8">

        {/* Score Multiplier */}
        <div className="p-8 rounded-3xl bg-linear-to-br from-white/5 to-transparent border border-border flex flex-col items-center text-center space-y-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-20 h-20 rounded-2xl bg-muted/30 border border-border shadow-2xl shadow-primary/20 flex items-center justify-center relative z-10">
            <Zap size={32} className="text-primary animate-pulse" />
          </div>
          <div className="relative z-10">
            <h3 className="text-lg font-black text-foreground uppercase tracking-widest">Base Score Reward</h3>
            <p className="text-xs font-medium text-muted-foreground mt-2">The XP students earn upon successful implementation.</p>
          </div>
          <div className="relative z-10 flex items-center gap-4 bg-muted/30 px-6 py-3 rounded-2xl border border-border">
            <input
              type="number"
              value={formData.scoreReward}
              onChange={e => setFormData(p => ({ ...p, scoreReward: parseInt(e.target.value) }))}
              className="w-24 bg-transparent text-3xl font-black text-primary text-center outline-none"
            />
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">XP</span>
          </div>
        </div>

        {/* Certificate Integration */}
        <div className="p-8 rounded-3xl bg-linear-to-br from-white/5 to-transparent border border-border flex flex-col items-center text-center space-y-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-20 h-20 rounded-2xl bg-muted/30 border border-border shadow-2xl shadow-emerald-500/20 flex items-center justify-center relative z-10">
            <ShieldCheck size={32} className="text-emerald-400" />
          </div>
          <div className="relative z-10">
            <h3 className="text-lg font-black text-foreground uppercase tracking-widest">Project Certification</h3>
            <p className="text-xs font-medium text-muted-foreground mt-2">Generate a blockchain-verified certificate for contributors.</p>
          </div>

          <button
            onClick={() => setFormData(p => ({ ...p, certificateReward: !p.certificateReward }))}
            className={`relative z-10 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${formData.certificateReward
              ? 'bg-emerald-500 text-primary-foreground shadow-lg shadow-emerald-500/30'
              : 'bg-muted/30 border border-border text-foreground hover:bg-muted/20'
              }`}
          >
            {formData.certificateReward ? 'Certification Enabled' : 'Enable Certificate'}
          </button>
        </div>

      </div>
    </div>
  );

  const renderReview = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="p-8 rounded-3xl bg-muted/20 border border-primary/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-50" />

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-foreground tracking-tighter">{formData.title || 'Untitled Project'}</h2>
            <p className="text-sm font-bold text-primary uppercase tracking-widest mt-1">Ready to Publish</p>
          </div>
          <div className="flex items-center gap-4 bg-muted/30 px-6 py-3 rounded-2xl border border-border">
            <Trophy size={20} className="text-primary" />
            <span className="text-xl font-black text-foreground">{formData.scoreReward} XP</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <div>
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2 block">Summary</label>
              <p className="text-sm text-muted-foreground leading-relaxed">{formData.description || 'No description provided.'}</p>
            </div>
            <div>
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2 block"> Target</label>
              <p className="text-sm text-muted-foreground">{formData.projectTarget || 'N/A'}</p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] block">Team Members</label>
            {formData.requiredRoles.length === 0 ? (
              <p className="text-xs text-muted-foreground">No roles defined.</p>
            ) : (
              <div className="space-y-2">
                {formData.requiredRoles.map((r, i) => (
                  <div key={i} className="flex items-center justify-between bg-muted/30 px-4 py-2 rounded-lg border border-border">
                    <span className="text-xs font-bold text-foreground capitalize">{r.role}</span>
                    <span className="text-xs font-black text-primary">x{r.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ProtectedRoute requiredRoles={["company", "company_member"]}>
      <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay grain-overlay" />
        <div className="fixed top-0 left-0 right-0 h-[500px] bg-linear-to-b from-primary/10 via-transparent to-transparent pointer-events-none opacity-50" />

        {/* Header */}
        <header className="h-24 px-12 flex items-center justify-between border-b border-border bg-muted/30 backdrop-blur-md relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Layers size={24} className="text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-black text-foreground tracking-widest uppercase">Create a Project</h1>
              <p className="text-xs font-bold text-muted-foreground tracking-widest uppercase mt-1">Set up your project details</p>
            </div>
          </div>

          <Button onClick={() => router.back()} variant="ghost" className="text-foreground hover:bg-muted/40">
            Cancel
          </Button>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex px-12 py-12 relative z-10 max-w-7xl mx-auto w-full gap-16">
          {renderStepIndicator()}

          <div className="flex-1 flex flex-col">
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {currentStep === 0 && renderProjectCharter()}
                  {currentStep === 1 && renderTeamAssembly()}
                  {currentStep === 2 && renderRewardsEngine()}
                  {currentStep === 3 && renderReview()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Navigation */}
            <div className="h-24 mt-8 flex items-center justify-between border-t border-border pt-8">
              <Button
                onClick={() => setCurrentStep(p => Math.max(0, p - 1))}
                disabled={currentStep === 0 || isSubmitting}
                variant="ghost"
                className="text-muted-foreground hover:text-foreground"
              >
                <ChevronLeft size={20} className="mr-2" /> Previous Step
              </Button>

              {currentStep < 3 ? (
                <Button
                  onClick={() => setCurrentStep(p => Math.min(3, p + 1))}
                  className="bg-foreground text-background hover:bg-foreground/90 px-8 rounded-xl font-black uppercase tracking-widest text-xs h-12"
                >
                  Next Step <ChevronRight size={18} className="ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 rounded-xl font-black uppercase tracking-widest text-sm h-14 shadow-xl shadow-primary/20"
                >
                  {isSubmitting ? 'Publishing...' : 'Publish Project'} <Rocket size={20} className="ml-3" />
                </Button>
              )}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
