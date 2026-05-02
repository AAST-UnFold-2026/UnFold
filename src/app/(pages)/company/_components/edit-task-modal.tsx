"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Save, Loader2, Target, Briefcase,
  Activity, GraduationCap, Award, History,
  Globe2, Linkedin, Github, DollarSign,
  AlertCircle, Plus, Trash2, GripVertical,
  CheckCircle2, Sparkles, Zap, Clock
} from "@/lib/icons";
import { Button } from "@/components/ui/button";
import { apiUpdateTask } from "@/services/task.services";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Props {
  task: any;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const CAREER_FIELDS = [
  "Frontend Development", "Backend Development", "Full Stack Development",
  "AI & Machine Learning", "Data Analysis", "Cloud Engineering",
  "Mobile Development", "UI/UX Design"
];

const EXPERIENCE_LEVELS = ["Internship", "Junior", "Mid-Level", "Senior", "Lead / Principal"];
const WORK_ARRANGEMENTS = ["Remote", "Hybrid", "On-site"];
const MENTORSHIP_LEVELS = ["Direct Guidance", "Regular Check-ins", "Self-Directed", "Peer Review"];

export default function EditTaskModal({ task, isOpen, onClose, onSuccess }: Props) {
  const [formData, setFormData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<"general" | "requirements" | "rubric" | "skills">("general");

  useEffect(() => {
    if (task) {
      setFormData({
        ...task,
        deadline: task.deadline ? new Date(task.deadline).toISOString().split('T')[0] : "",
        tags: task.tags || [],
        rubric: task.rubric || [],
        customFields: task.customFields || [],
      });
    }
  }, [task]);

  if (!isOpen || !formData) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await apiUpdateTask(task._id, formData);
      toast.success("Task updated");
      onSuccess();
      onClose();
    } catch (err: any) {
      toast.error(err.message || "Failed to update task");
    } finally {
      setIsSubmitting(false);
    }
  };

  const addTag = (tag: string) => {
    if (tag && !formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: [...formData.tags, tag] });
    }
  };

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter((t: string) => t !== tag) });
  };

  const addRubricItem = () => {
    setFormData({
      ...formData,
      rubric: [...formData.rubric, { criterion: "", weight: 0, description: "" }]
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 lg:p-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/90 backdrop-blur-2xl"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 40 }}
          className="relative z-10 w-full max-w-5xl bg-card border border-border rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col h-full max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-8 border-b border-border/30 flex items-center justify-between bg-foreground/[0.02]">
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
                  <Briefcase size={32} />
               </div>
               <div>
                  <h2 className="text-3xl font-black text-foreground uppercase tracking-tight leading-none mb-2">Edit task</h2>
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">ID: #{task._id.slice(-8).toUpperCase()}</span>
               </div>
            </div>
            <button onClick={onClose} className="w-12 h-12 rounded-2xl bg-foreground/5 hover:bg-foreground/10 text-muted-foreground hover:text-foreground transition-all flex items-center justify-center border border-border">
               <X size={24} />
            </button>
          </div>

          {/* Tabs */}
          <div className="px-8 pt-4 flex items-center gap-2 border-b border-border/30 bg-foreground/[0.01]">
             {[
               { id: "general", label: "Details", icon: Activity },
               { id: "requirements", label: "Requirements", icon: GraduationCap },
               { id: "skills", label: "Skills", icon: Zap },
               { id: "rubric", label: "Rubric", icon: Target },
             ].map(tab => (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id as any)}
                 className={cn(
                   "flex items-center gap-2 px-6 py-4 text-[10px] font-black uppercase tracking-[0.4em] transition-all border-b-2 relative",
                   activeTab === tab.id
                    ? "text-foreground border-primary bg-primary/5"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:bg-foreground/5"
                 )}
               >
                 <tab.icon size={14} className={activeTab === tab.id ? "text-primary" : "text-muted-foreground/50"} />
                 {tab.label}
                 {activeTab === tab.id && <motion.div layoutId="tab-glow" className="absolute -bottom-1 left-0 right-0 h-4 bg-primary/20 blur-xl" />}
               </button>
             ))}
          </div>

          {/* Form content */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-10">
            {activeTab === "general" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3 col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Title</label>
                    <input
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full h-14 px-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 focus:bg-foreground/[0.05] outline-none transition-all text-lg font-bold text-foreground placeholder:text-muted-foreground/30"
                      placeholder="e.g. Build a REST API with authentication"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Career field</label>
                    <select
                      value={formData.careerField}
                      onChange={(e) => setFormData({ ...formData, careerField: e.target.value })}
                      className="w-full h-14 px-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 outline-none text-sm font-bold text-foreground appearance-none"
                    >
                      {CAREER_FIELDS.map(f => <option key={f} value={f} className="bg-background">{f}</option>)}
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Complexity (story points)</label>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 5, 8].map(p => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setFormData({ ...formData, storyPoints: p })}
                          className={cn(
                            "h-14 rounded-xl border text-xs font-black transition-all",
                            formData.storyPoints === p
                              ? "bg-primary border-primary text-primary-foreground shadow-[0_0_20px_rgba(0,0,0,0.2)]"
                              : "bg-foreground/5 border-border text-muted-foreground hover:border-border/80"
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Compensation</label>
                    <div className="relative">
                       <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                       <input
                        value={formData.compensation}
                        onChange={(e) => setFormData({ ...formData, compensation: e.target.value })}
                        className="w-full h-14 pl-12 pr-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 outline-none text-sm font-bold text-foreground"
                        placeholder="e.g. $15,000 – $25,000"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Deadline</label>
                    <div className="relative">
                       <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                       <input
                        type="date"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                        className="w-full h-14 pl-12 pr-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 outline-none text-sm font-bold text-foreground"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full h-48 p-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 outline-none text-sm font-medium leading-relaxed text-foreground/80 resize-none"
                      placeholder="Describe what the student will build, the goals, and any constraints..."
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "requirements" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Experience level</label>
                      <select
                        value={formData.experienceLevel}
                        onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                        className="w-full h-14 px-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 outline-none text-sm font-bold text-foreground appearance-none"
                      >
                        {EXPERIENCE_LEVELS.map(l => <option key={l} value={l} className="bg-background">{l}</option>)}
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Work arrangement</label>
                      <select
                        value={formData.workArrangement}
                        onChange={(e) => setFormData({ ...formData, workArrangement: e.target.value })}
                        className="w-full h-14 px-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 outline-none text-sm font-bold text-foreground appearance-none"
                      >
                        {WORK_ARRANGEMENTS.map(l => <option key={l} value={l} className="bg-background">{l}</option>)}
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Mentorship level</label>
                      <select
                        value={formData.mentorship}
                        onChange={(e) => setFormData({ ...formData, mentorship: e.target.value })}
                        className="w-full h-14 px-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 outline-none text-sm font-bold text-foreground appearance-none"
                      >
                        {MENTORSHIP_LEVELS.map(l => <option key={l} value={l} className="bg-background">{l}</option>)}
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Education required</label>
                      <input
                        value={formData.education}
                        onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                        className="w-full h-14 px-6 rounded-2xl bg-foreground/[0.03] border border-border focus:border-primary/50 outline-none text-sm font-bold text-foreground"
                        placeholder="e.g. Computer Science or related field"
                      />
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === "skills" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground ml-1">Required skills</label>
                      <span className="text-[10px] font-bold text-primary">{formData.tags.length} skills added</span>
                   </div>

                   <div className="flex flex-wrap gap-3 p-8 rounded-[2rem] bg-foreground/[0.02] border border-dashed border-border min-h-[160px]">
                      {formData.tags.map((tag: string) => (
                        <motion.span
                          layout
                          key={tag}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary border border-primary/20 text-xs font-bold group hover:bg-primary hover:text-primary-foreground transition-all cursor-default"
                        >
                          {tag}
                          <button onClick={() => removeTag(tag)} className="hover:scale-125 transition-transform"><X size={12} /></button>
                        </motion.span>
                      ))}
                      <input
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addTag((e.target as HTMLInputElement).value);
                            (e.target as HTMLInputElement).value = "";
                          }
                        }}
                        className="flex-1 min-w-[200px] h-10 bg-transparent outline-none text-xs font-bold text-foreground placeholder:text-muted-foreground/30"
                        placeholder="Type a skill and press Enter (e.g. React, Python)"
                      />
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === "rubric" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="flex items-center justify-between px-2">
                   <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Grading criteria</label>
                   <Button
                    type="button"
                    onClick={addRubricItem}
                    variant="ghost"
                    className="h-8 rounded-lg hover:bg-foreground/5 text-primary font-black text-[9px] uppercase tracking-[0.4em]"
                  >
                     <Plus size={14} className="mr-2" /> Add criterion
                   </Button>
                </div>

                <div className="space-y-4">
                   {formData.rubric.map((item: any, i: number) => (
                     <div key={i} className="grid grid-cols-[1fr_100px_40px] gap-4 p-6 rounded-2xl bg-foreground/[0.02] border border-border/30 hover:border-border transition-all">
                        <div className="space-y-4">
                           <input
                             value={item.criterion}
                             onChange={(e) => {
                               const newRubric = [...formData.rubric];
                               newRubric[i].criterion = e.target.value;
                               setFormData({ ...formData, rubric: newRubric });
                             }}
                             className="w-full bg-transparent border-none outline-none text-sm font-bold text-foreground placeholder:text-muted-foreground/30"
                             placeholder="Criterion name (e.g. Code quality)"
                           />
                           <input
                             value={item.description}
                             onChange={(e) => {
                               const newRubric = [...formData.rubric];
                               newRubric[i].description = e.target.value;
                               setFormData({ ...formData, rubric: newRubric });
                             }}
                             className="w-full bg-transparent border-none outline-none text-xs text-muted-foreground placeholder:text-muted-foreground/20"
                             placeholder="How will this be evaluated?"
                           />
                        </div>
                        <div className="flex items-center gap-2">
                           <input
                             type="number"
                             value={item.weight}
                             onChange={(e) => {
                               const newRubric = [...formData.rubric];
                               newRubric[i].weight = parseInt(e.target.value);
                               setFormData({ ...formData, rubric: newRubric });
                             }}
                             className="w-full h-10 px-3 rounded-lg bg-foreground/5 border border-border text-center text-xs font-black text-primary outline-none"
                           />
                           <span className="text-[10px] font-black text-muted-foreground/50">%</span>
                        </div>
                        <button
                          onClick={() => setFormData({ ...formData, rubric: formData.rubric.filter((_: any, idx: number) => idx !== i) })}
                          className="text-muted-foreground/50 hover:text-error transition-colors"
                        >
                           <Trash2 size={16} />
                        </button>
                     </div>
                   ))}

                   <div className="flex items-center justify-between p-6 rounded-2xl border border-dashed border-border/30 bg-foreground/[0.01]">
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Total weight</span>
                      <span className={cn(
                        "text-sm font-black tracking-tighter",
                        formData.rubric.reduce((s: number, i: any) => s + (i.weight || 0), 0) === 100 ? "text-success" : "text-error"
                      )}>
                        {formData.rubric.reduce((s: number, i: any) => s + (i.weight || 0), 0)} / 100 %
                      </span>
                   </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="p-10 border-t border-border/30 bg-card/50 backdrop-blur-xl flex items-center justify-between">
             <div className="flex items-center gap-4 text-muted-foreground">
                <AlertCircle size={18} className="text-primary" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] max-w-xs leading-relaxed">
                   Changes are visible to students immediately after saving.
                </p>
             </div>
             <div className="flex gap-4">
                <Button variant="ghost" onClick={onClose} className="h-14 px-10 rounded-2xl text-muted-foreground hover:text-foreground hover:bg-foreground/5 font-bold">Discard</Button>
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting || formData.rubric.reduce((s: number, i: any) => s + (i.weight || 0), 0) !== 100}
                  className="h-14 px-12 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-[0.4em] shadow-lg shadow-primary/20 transition-all disabled:opacity-50"
                >
                   {isSubmitting ? <Loader2 className="animate-spin mr-3" /> : <Save className="mr-3" size={16} />}
                   Save changes
                </Button>
             </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
