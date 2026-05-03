"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2, CheckCircle2, Circle, ChevronRight, ChevronLeft, Sparkles, Target, BookOpen, Layers } from "@/lib/icons";
import { useAgileStore } from "@/store/agile-store";
import { cn } from "@/lib/utils";
import type { AcceptanceCriterion, MoSCoWPriority, IssuePriority, IssueType } from "@/types";

const FIBONACCI = [1, 2, 3, 5, 8, 13, 21];
const MOSCOW_OPTIONS: { value: MoSCoWPriority; label: string; color: string; desc: string }[] = [
  { value: "must", label: "Must Have", color: "#EF4444", desc: "Critical requirement" },
  { value: "should", label: "Should Have", color: "#F59E0B", desc: "Important but not vital" },
  { value: "could", label: "Could Have", color: "#3B82F6", desc: "Nice to have" },
  { value: "wont", label: "Won't Have", color: "#6B7280", desc: "Out of scope this sprint" },
];
const PRIORITIES: IssuePriority[] = ["lowest", "low", "medium", "high", "highest", "critical"];
const TYPES: IssueType[] = ["story", "task", "bug", "subtask"];
const TYPE_COLORS: Record<string, string> = { story: "#7C22FF", task: "#3B82F6", bug: "#EF4444", subtask: "#6B7280" };

const STEPS = [
  { label: "Details", icon: BookOpen },
  { label: "Acceptance", icon: Target },
  { label: "Planning", icon: Layers },
  { label: "Review", icon: Sparkles },
];

function newAC(): AcceptanceCriterion {
  return { id: `ac${Date.now()}`, given: "", when: "", then: "", isDone: false };
}

export default function CreateUserStoryModal() {
  const {
    isCreateUserStoryModalOpen, closeCreateUserStory,
    createUserStoryDefaultSprintId, createIssue,
    getEpicsForProject, currentSprints, users, currentProjectId,
  } = useAgileStore();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: "", description: "", type: "story" as IssueType,
    priority: "medium" as IssuePriority, moscowPriority: "should" as MoSCoWPriority,
    epicId: "", sprintId: createUserStoryDefaultSprintId ?? "",
    assigneeId: "", storyPoints: 0, labels: "", dueDate: "",
    acceptanceCriteria: [newAC()] as AcceptanceCriterion[],
  });

  const epics = getEpicsForProject();
  const sprints = currentSprints();

  const update = (key: string, val: unknown) => setForm(f => ({ ...f, [key]: val }));

  const updateAC = (id: string, field: keyof AcceptanceCriterion, val: string | boolean) => {
    setForm(f => ({ ...f, acceptanceCriteria: f.acceptanceCriteria.map(ac => ac.id === id ? { ...ac, [field]: val } : ac) }));
  };
  const addAC = () => setForm(f => ({ ...f, acceptanceCriteria: [...f.acceptanceCriteria, newAC()] }));
  const removeAC = (id: string) => setForm(f => ({ ...f, acceptanceCriteria: f.acceptanceCriteria.filter(ac => ac.id !== id) }));

  const handleSubmit = () => {
    const assignee = users.find(u => u.id === form.assigneeId);
    createIssue({
      title: form.title, description: form.description,
      type: form.type, status: "todo", priority: form.priority,
      moscowPriority: form.moscowPriority,
      epicId: form.epicId || undefined,
      sprintId: form.sprintId || undefined,
      assignee, storyPoints: form.storyPoints || undefined,
      labels: form.labels ? form.labels.split(",").map(l => l.trim()).filter(Boolean) : [],
      dueDate: form.dueDate || undefined,
      acceptanceCriteria: form.acceptanceCriteria.filter(ac => ac.given || ac.when || ac.then),
      projectId: currentProjectId,
    });
    closeCreateUserStory();
    setStep(0);
    setForm({ title: "", description: "", type: "story", priority: "medium", moscowPriority: "should", epicId: "", sprintId: "", assigneeId: "", storyPoints: 0, labels: "", dueDate: "", acceptanceCriteria: [newAC()] });
  };

  if (!isCreateUserStoryModalOpen) return null;

  const inputCls = "w-full bg-muted/10 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all";
  const labelCls = "text-[10px] font-black text-muted-foreground/70 uppercase tracking-[0.2em] mb-1.5 block";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={closeCreateUserStory} />
        <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }} transition={{ type: "spring", damping: 28, stiffness: 300 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl bg-background border border-border/50 shadow-2xl shadow-foreground/10 flex flex-col">

          {/* Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary/20 blur-3xl rounded-full pointer-events-none" />

          {/* Header */}
          <div className="relative px-8 pt-8 pb-6 border-b border-border/30">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-black text-foreground tracking-tight">Create User Story</h2>
                <p className="text-[11px] text-muted-foreground/70 font-medium mt-0.5">Step {step + 1} of {STEPS.length} — {STEPS[step].label}</p>
              </div>
              <button onClick={closeCreateUserStory} className="w-9 h-9 rounded-xl bg-muted/10 hover:bg-muted/30 flex items-center justify-center text-muted-foreground/70 hover:text-foreground transition-all">
                <X size={16} />
              </button>
            </div>
            {/* Step bar */}
            <div className="flex gap-2">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className={cn("w-full h-1 rounded-full transition-all duration-500", i <= step ? "bg-primary" : "bg-muted/30")} />
                    <div className="flex items-center gap-1">
                      <Icon size={10} className={cn("transition-colors", i <= step ? "text-primary" : "text-muted-foreground/40")} />
                      <span className={cn("text-[9px] font-black uppercase tracking-widest transition-colors", i <= step ? "text-primary" : "text-muted-foreground/40")}>{s.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto custom-scrollbar px-8 py-6">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>

                {/* Step 0 — Details */}
                {step === 0 && (
                  <div className="space-y-5">
                    <div>
                      <label className={labelCls}>Story Title *</label>
                      <input className={inputCls} placeholder="As a user, I want to..." value={form.title} onChange={e => update("title", e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={labelCls}>Type</label>
                        <div className="flex flex-wrap gap-2">
                          {TYPES.map(t => (
                            <button key={t} onClick={() => update("type", t)} className={cn("px-3 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wider border transition-all", form.type === t ? "border-transparent text-foreground" : "border-border/50 text-muted-foreground/70 hover:border-border/80")} style={form.type === t ? { backgroundColor: TYPE_COLORS[t] + "33", borderColor: TYPE_COLORS[t] + "60", color: TYPE_COLORS[t] } : {}}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Priority</label>
                        <select className={inputCls} value={form.priority} onChange={e => update("priority", e.target.value)}>
                          {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>MoSCoW Priority</label>
                      <div className="grid grid-cols-2 gap-2">
                        {MOSCOW_OPTIONS.map(m => (
                          <button key={m.value} onClick={() => update("moscowPriority", m.value)}
                            className={cn("p-3 rounded-xl border text-left transition-all", form.moscowPriority === m.value ? "border-transparent" : "border-border/50 hover:border-border/80")}
                            style={form.moscowPriority === m.value ? { backgroundColor: m.color + "22", borderColor: m.color + "60" } : {}}>
                            <div className="text-[11px] font-black" style={{ color: m.color }}>{m.label}</div>
                            <div className="text-[10px] text-muted-foreground/70">{m.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Epic</label>
                      <select className={inputCls} value={form.epicId} onChange={e => update("epicId", e.target.value)}>
                        <option value="">No Epic</option>
                        {epics.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Description</label>
                      <textarea className={cn(inputCls, "resize-none h-24")} placeholder="Describe the user story in detail..." value={form.description} onChange={e => update("description", e.target.value)} />
                    </div>
                  </div>
                )}

                {/* Step 1 — Acceptance Criteria */}
                {step === 1 && (
                  <div className="space-y-4">
                    <p className="text-[11px] text-muted-foreground/70 font-medium">Define acceptance criteria using the Given / When / Then format.</p>
                    {form.acceptanceCriteria.map((ac, idx) => (
                      <div key={ac.id} className="p-4 rounded-2xl border border-border/50 bg-muted/10 space-y-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-black text-primary uppercase tracking-widest">Criterion #{idx + 1}</span>
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateAC(ac.id, "isDone", !ac.isDone)} className={cn("text-[10px] font-black flex items-center gap-1 px-2 py-1 rounded-lg transition-all", ac.isDone ? "bg-emerald-500/20 text-emerald-400" : "bg-muted/10 text-muted-foreground/50 hover:text-muted-foreground")}>
                              {ac.isDone ? <CheckCircle2 size={12} /> : <Circle size={12} />} {ac.isDone ? "Done" : "Mark Done"}
                            </button>
                            {form.acceptanceCriteria.length > 1 && (
                              <button onClick={() => removeAC(ac.id)} className="text-muted-foreground/40 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
                            )}
                          </div>
                        </div>
                        {[["given", "Given — the initial context or precondition"], ["when", "When — the action or event that occurs"], ["then", "Then — the expected outcome or result"]].map(([field, ph]) => (
                          <div key={field} className="flex gap-2 items-start">
                            <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-widest w-12 pt-3 shrink-0">{field}</span>
                            <textarea className={cn(inputCls, "resize-none h-16 flex-1 text-[12px]")} placeholder={ph} value={ac[field as keyof AcceptanceCriterion] as string}
                              onChange={e => updateAC(ac.id, field as keyof AcceptanceCriterion, e.target.value)} />
                          </div>
                        ))}
                      </div>
                    ))}
                    <button onClick={addAC} className="w-full h-12 rounded-2xl border-2 border-dashed border-primary/30 text-primary/60 hover:border-primary/60 hover:text-primary text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                      <Plus size={14} /> Add Criterion
                    </button>
                  </div>
                )}

                {/* Step 2 — Planning */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <label className={labelCls}>Story Points (Fibonacci)</label>
                      <div className="flex gap-2 flex-wrap">
                        {FIBONACCI.map(fp => (
                          <button key={fp} onClick={() => update("storyPoints", fp)}
                            className={cn("w-12 h-12 rounded-xl font-black text-sm border transition-all", form.storyPoints === fp ? "bg-primary border-primary text-foreground shadow-lg shadow-primary/30" : "bg-muted/10 border-border/50 text-foreground/50 hover:border-primary/40 hover:text-foreground")}>
                            {fp}
                          </button>
                        ))}
                        <button onClick={() => update("storyPoints", 0)} className={cn("w-12 h-12 rounded-xl font-black text-[10px] border transition-all", form.storyPoints === 0 ? "bg-muted/50 border-white/40 text-foreground" : "bg-muted/10 border-border/50 text-muted-foreground/50 hover:border-border/80")}>
                          ?
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Sprint</label>
                      <select className={inputCls} value={form.sprintId} onChange={e => update("sprintId", e.target.value)}>
                        <option value="">Backlog (Unassigned)</option>
                        {sprints.filter(s => s.status !== "completed").map(s => (
                          <option key={s.id} value={s.id}>{s.name} {s.status === "active" ? "⚡ Active" : ""}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Assignee</label>
                      <select className={inputCls} value={form.assigneeId} onChange={e => update("assigneeId", e.target.value)}>
                        <option value="">Unassigned</option>
                        {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Due Date (optional)</label>
                      <input type="date" className={inputCls} value={form.dueDate} onChange={e => update("dueDate", e.target.value)} />
                    </div>
                    <div>
                      <label className={labelCls}>Labels (comma-separated)</label>
                      <input className={inputCls} placeholder="e.g. frontend, api, urgent" value={form.labels} onChange={e => update("labels", e.target.value)} />
                    </div>
                  </div>
                )}

                {/* Step 3 — Review */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest" style={{ backgroundColor: TYPE_COLORS[form.type] + "33", color: TYPE_COLORS[form.type] }}>{form.type}</span>
                            {form.storyPoints > 0 && <span className="px-2 py-0.5 bg-primary/20 text-primary rounded-md text-[10px] font-black">{form.storyPoints} SP</span>}
                            {(() => { const m = MOSCOW_OPTIONS.find(m => m.value === form.moscowPriority); return m ? <span className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase" style={{ backgroundColor: m.color + "22", color: m.color }}>{m.label}</span> : null; })()}
                          </div>
                          <h3 className="text-foreground font-black">{form.title || "Untitled Story"}</h3>
                        </div>
                      </div>
                      {form.description && <p className="text-[12px] text-muted-foreground mb-3">{form.description}</p>}
                      <div className="grid grid-cols-3 gap-2 text-[10px]">
                        <div className="bg-muted/10 rounded-lg p-2"><span className="text-muted-foreground/50 block">Epic</span><span className="text-foreground font-bold">{epics.find(e => e.id === form.epicId)?.title || "None"}</span></div>
                        <div className="bg-muted/10 rounded-lg p-2"><span className="text-muted-foreground/50 block">Sprint</span><span className="text-foreground font-bold">{sprints.find(s => s.id === form.sprintId)?.name || "Backlog"}</span></div>
                        <div className="bg-muted/10 rounded-lg p-2"><span className="text-muted-foreground/50 block">Assignee</span><span className="text-foreground font-bold">{users.find(u => u.id === form.assigneeId)?.name || "Unassigned"}</span></div>
                      </div>
                    </div>
                    {form.acceptanceCriteria.filter(ac => ac.given || ac.when || ac.then).length > 0 && (
                      <div>
                        <label className={labelCls}>Acceptance Criteria ({form.acceptanceCriteria.filter(ac => ac.given || ac.when || ac.then).length})</label>
                        <div className="space-y-2">
                          {form.acceptanceCriteria.filter(ac => ac.given || ac.when || ac.then).map((ac, i) => (
                            <div key={ac.id} className="p-3 rounded-xl bg-muted/10 border border-border/50 text-[11px] text-muted-foreground">
                              <span className="text-muted-foreground/50 font-bold">#{i + 1} </span>
                              {ac.given && <span><span className="text-primary/60">Given</span> {ac.given} </span>}
                              {ac.when && <span><span className="text-amber-500/60">When</span> {ac.when} </span>}
                              {ac.then && <span><span className="text-emerald-500/60">Then</span> {ac.then}</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="px-8 py-5 border-t border-border/30 flex items-center justify-between">
            <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
              className={cn("flex items-center gap-2 text-[11px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all", step === 0 ? "opacity-0 pointer-events-none" : "bg-muted/10 hover:bg-muted/30 text-muted-foreground hover:text-foreground")}>
              <ChevronLeft size={14} /> Back
            </button>
            <div className="flex gap-2">
              <button onClick={closeCreateUserStory} className="px-4 py-2.5 rounded-xl bg-muted/10 hover:bg-muted/30 text-muted-foreground/70 hover:text-foreground text-[11px] font-black uppercase tracking-widest transition-all">Cancel</button>
              {step < 3 ? (
                <button onClick={() => setStep(s => s + 1)} disabled={step === 0 && !form.title.trim()}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-foreground text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-primary/30 disabled:opacity-40 disabled:cursor-not-allowed">
                  Next <ChevronRight size={14} />
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={!form.title.trim()}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-foreground text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-primary/30 disabled:opacity-40">
                  <Sparkles size={14} /> Create Story
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
