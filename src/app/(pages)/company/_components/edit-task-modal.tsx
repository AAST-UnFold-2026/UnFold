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
      toast.success("Mission fleet synchronized");
      onSuccess();
      onClose();
    } catch (err: any) {
      toast.error(err.message || "Failed to update mission");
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
          className="absolute inset-0 bg-slate-950/90 backdrop-blur-2xl" 
          onClick={onClose} 
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 40 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 40 }}
          className="relative z-10 w-full max-w-5xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col h-full max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 shadow-inner">
                  <Briefcase size={32} />
               </div>
               <div>
                  <h2 className="text-3xl font-black text-white uppercase tracking-tight leading-none mb-2">Master Mission Editor</h2>
                  <div className="flex items-center gap-3">
                     <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Signal ID: #{task._id.slice(-8).toUpperCase()}</span>
                     <div className="h-1 w-1 rounded-full bg-slate-700" />
                     <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">Enterprise Grade v4.0</span>
                  </div>
               </div>
            </div>
            <button onClick={onClose} className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all flex items-center justify-center border border-white/10">
               <X size={24} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="px-8 pt-4 flex items-center gap-2 border-b border-white/5 bg-white/[0.01]">
             {[
               { id: "general", label: "General Information", icon: Activity },
               { id: "requirements", label: "Requirements", icon: GraduationCap },
               { id: "skills", label: "Technical Skills", icon: Zap },
               { id: "rubric", label: "Evaluation Rubric", icon: Target },
             ].map(tab => (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id as any)}
                 className={cn(
                   "flex items-center gap-2 px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-b-2 relative",
                   activeTab === tab.id 
                    ? "text-white border-indigo-500 bg-indigo-500/5" 
                    : "text-slate-500 border-transparent hover:text-slate-300 hover:bg-white/5"
                 )}
               >
                 <tab.icon size={14} className={activeTab === tab.id ? "text-indigo-400" : "text-slate-600"} />
                 {tab.label}
                 {activeTab === tab.id && <motion.div layoutId="tab-glow" className="absolute -bottom-1 left-0 right-0 h-4 bg-indigo-500/20 blur-xl" />}
               </button>
             ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-10">
            {activeTab === "general" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3 col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Mission Identifier (Title)</label>
                    <input 
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full h-14 px-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 focus:bg-white/[0.05] outline-none transition-all text-lg font-bold text-white placeholder:text-slate-700"
                      placeholder="e.g. Lead Blockchain Architect"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Career Vector</label>
                    <select 
                      value={formData.careerField}
                      onChange={(e) => setFormData({ ...formData, careerField: e.target.value })}
                      className="w-full h-14 px-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 outline-none text-sm font-bold text-white appearance-none"
                    >
                      {CAREER_FIELDS.map(f => <option key={f} value={f} className="bg-slate-900">{f}</option>)}
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Complexity Calibration (Story Points)</label>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 5, 8].map(p => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setFormData({ ...formData, storyPoints: p })}
                          className={cn(
                            "h-14 rounded-xl border text-xs font-black transition-all",
                            formData.storyPoints === p 
                              ? "bg-indigo-500 border-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]" 
                              : "bg-white/5 border-white/10 text-slate-500 hover:border-slate-700"
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Budgetary Allocation (Compensation)</label>
                    <div className="relative">
                       <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                       <input 
                        value={formData.compensation}
                        onChange={(e) => setFormData({ ...formData, compensation: e.target.value })}
                        className="w-full h-14 pl-12 pr-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 outline-none text-sm font-bold text-white"
                        placeholder="e.g. $15,000 - $25,000"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Operational Deadline</label>
                    <div className="relative">
                       <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                       <input 
                        type="date"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                        className="w-full h-14 pl-12 pr-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 outline-none text-sm font-bold text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Mission Briefing (Executive Summary)</label>
                    <textarea 
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full h-48 p-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 outline-none text-sm font-medium leading-relaxed text-slate-300 resize-none"
                      placeholder="Define the technical mission scope..."
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "requirements" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Experience Level</label>
                      <select 
                        value={formData.experienceLevel}
                        onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                        className="w-full h-14 px-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 outline-none text-sm font-bold text-white appearance-none"
                      >
                        {EXPERIENCE_LEVELS.map(l => <option key={l} value={l} className="bg-slate-900">{l}</option>)}
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Workspace Architecture</label>
                      <select 
                        value={formData.workArrangement}
                        onChange={(e) => setFormData({ ...formData, workArrangement: e.target.value })}
                        className="w-full h-14 px-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 outline-none text-sm font-bold text-white appearance-none"
                      >
                        {WORK_ARRANGEMENTS.map(l => <option key={l} value={l} className="bg-slate-900">{l}</option>)}
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Mentorship Density</label>
                      <select 
                        value={formData.mentorship}
                        onChange={(e) => setFormData({ ...formData, mentorship: e.target.value })}
                        className="w-full h-14 px-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 outline-none text-sm font-bold text-white appearance-none"
                      >
                        {MENTORSHIP_LEVELS.map(l => <option key={l} value={l} className="bg-slate-900">{l}</option>)}
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Academic Credentials</label>
                      <input 
                        value={formData.education}
                        onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                        className="w-full h-14 px-6 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/50 outline-none text-sm font-bold text-white"
                        placeholder="e.g. BS/MS in Computer Science"
                      />
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === "skills" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="space-y-6">
                   <div className="flex items-center justify-between">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Technical Stack Registry</label>
                      <span className="text-[10px] font-bold text-indigo-400">{formData.tags.length} Skills Calibrated</span>
                   </div>
                   
                   <div className="flex flex-wrap gap-3 p-8 rounded-[2rem] bg-white/[0.02] border border-dashed border-white/10 min-h-[160px]">
                      {formData.tags.map((tag: string) => (
                        <motion.span 
                          layout
                          key={tag}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-bold group hover:bg-indigo-500 hover:text-white transition-all cursor-default"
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
                        className="flex-1 min-w-[200px] h-10 bg-transparent outline-none text-xs font-bold text-white placeholder:text-slate-700"
                        placeholder="Add skill (e.g. TensorFlow, Rust) + Enter"
                      />
                   </div>
                </div>
              </motion.div>
            )}

            {activeTab === "rubric" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                <div className="flex items-center justify-between px-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Evaluation Criteria</label>
                   <Button 
                    type="button" 
                    onClick={addRubricItem}
                    variant="ghost" 
                    className="h-8 rounded-lg hover:bg-white/5 text-indigo-400 font-black text-[9px] uppercase tracking-widest"
                  >
                     <Plus size={14} className="mr-2" /> Add Criterion
                   </Button>
                </div>

                <div className="space-y-4">
                   {formData.rubric.map((item: any, i: number) => (
                     <div key={i} className="grid grid-cols-[1fr_100px_40px] gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all">
                        <div className="space-y-4">
                           <input 
                             value={item.criterion}
                             onChange={(e) => {
                               const newRubric = [...formData.rubric];
                               newRubric[i].criterion = e.target.value;
                               setFormData({ ...formData, rubric: newRubric });
                             }}
                             className="w-full bg-transparent border-none outline-none text-sm font-bold text-white placeholder:text-slate-700"
                             placeholder="Criterion Title (e.g. Code Quality)"
                           />
                           <input 
                             value={item.description}
                             onChange={(e) => {
                               const newRubric = [...formData.rubric];
                               newRubric[i].description = e.target.value;
                               setFormData({ ...formData, rubric: newRubric });
                             }}
                             className="w-full bg-transparent border-none outline-none text-xs text-slate-500 placeholder:text-slate-800"
                             placeholder="Describe how this is measured..."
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
                             className="w-full h-10 px-3 rounded-lg bg-white/5 border border-white/10 text-center text-xs font-black text-indigo-400 outline-none"
                           />
                           <span className="text-[10px] font-black text-slate-700">%</span>
                        </div>
                        <button 
                          onClick={() => setFormData({ ...formData, rubric: formData.rubric.filter((_: any, idx: number) => idx !== i) })}
                          className="text-slate-700 hover:text-rose-500 transition-colors"
                        >
                           <Trash2 size={16} />
                        </button>
                     </div>
                   ))}
                   
                   <div className="flex items-center justify-between p-6 rounded-2xl border border-dashed border-white/10 bg-white/[0.01]">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Cumulative Weight Allocation</span>
                      <span className={cn(
                        "text-sm font-black tracking-tighter",
                        formData.rubric.reduce((s: number, i: any) => s + (i.weight || 0), 0) === 100 ? "text-success" : "text-rose-500"
                      )}>
                        {formData.rubric.reduce((s: number, i: any) => s + (i.weight || 0), 0)} / 100 %
                      </span>
                   </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="p-10 border-t border-white/5 bg-slate-900/50 backdrop-blur-xl flex items-center justify-between">
             <div className="flex items-center gap-4 text-slate-500">
                <AlertCircle size={18} className="text-indigo-500" />
                <p className="text-[10px] font-black uppercase tracking-widest max-w-xs leading-relaxed">
                   Synchronizing will immediately update all live mission signals across the student marketplace.
                </p>
             </div>
             <div className="flex gap-4">
                <Button variant="ghost" onClick={onClose} className="h-14 px-10 rounded-2xl text-slate-400 hover:text-white hover:bg-white/5 font-bold">Discard Changes</Button>
                <Button 
                  onClick={handleSubmit}
                  disabled={isSubmitting || formData.rubric.reduce((s: number, i: any) => s + (i.weight || 0), 0) !== 100}
                  className="h-14 px-12 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest shadow-[0_10px_40px_rgba(79,70,229,0.3)] transition-all disabled:opacity-50"
                >
                   {isSubmitting ? <Loader2 className="animate-spin mr-3" /> : <Save className="mr-3" />}
                   Commit Synchronization
                </Button>
             </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
