"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Check, Upload, FileText, User, Mail, Phone,
  Sparkles, Loader2, Send, ArrowRight, ArrowLeft,
  FileCheck, ShieldCheck, Zap, GraduationCap, Award,
  History, PhoneCall, Layout, Dna, BriefcaseIcon,
  PlusCircle, PencilLine, Linkedin, Github, Globe2,
  ExternalLink, Trash2, Building2, MapPin, Calendar, Plus,
  Link, Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { apiApplyToTask } from '@/services/task.services';
import { getProfile, uploadCv, getEducation, getExperience } from '@/services/profile.services';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface Props {
  taskId: string;
  taskTitle: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  companyName?: string;
  logoUrl?: string;
  customFields?: Array<{
    label: string;
    fieldType: 'text' | 'textarea' | 'link' | 'file';
    required: boolean;
  }>;
}

export function ApplicationModal({ taskId, taskTitle, isOpen, onClose, onSuccess, companyName, logoUrl, customFields = [] }: Props) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [fetchingProfile, setFetchingProfile] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bio: '',
    linkedin: '',
    github: '',
    portfolio: '',
    education: '',
    yearsOfExperience: '' as string | number,
    availability: 'Immediate',
    cvUrl: '',
    useExistingCv: false,
    experiences: [] as any[],
    certifications: [] as any[],
    customResponses: {} as Record<string, any>
  });

  const [profileData, setProfileData] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setFetchingProfile(true);
      getProfile().then(p => {
        setProfileData(p);
      }).catch(() => {
        toast.error("Failed to sync profile telemetry");
      }).finally(() => setFetchingProfile(false));
    } else {
      document.body.style.overflow = 'unset';
      setStep(1);
      setForm({
        firstName: '', lastName: '', email: '', phone: '',
        bio: '', linkedin: '', github: '', portfolio: '',
        education: '', yearsOfExperience: '', availability: 'Immediate',
        cvUrl: '', useExistingCv: false,
        experiences: [], certifications: [],
        customResponses: {}
      });
      setCvFile(null);
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleAutoFill = async () => {
    setFetchingProfile(true);
    try {
      const [profile, eduRes, expRes] = await Promise.all([
        getProfile(),
        getEducation().catch(() => ({ education: [] })),
        getExperience().catch(() => ({ experience: [] }))
      ]);

      setProfileData(profile);
      
      const eduArr = eduRes.education || [];
      const expArr = expRes.experience || [];

      setForm(prev => ({
        ...prev,
        firstName: profile.firstName || '',
        lastName: profile.lastName || '',
        email: profile.email || '',
        phone: profile.phone || '',
        linkedin: profile.linkedin || '',
        github: profile.github || '',
        portfolio: profile.website || '',
        bio: profile.bio || profile.title || '',
        cvUrl: profile.cvUrl || '',
        useExistingCv: !!profile.cvUrl,
        education: eduArr.length > 0 
          ? `${eduArr[0].degree} in ${eduArr[0].fieldOfStudy} @ ${eduArr[0].school}`
          : (profile.education || ''),
        experiences: expArr.map((exp: any) => ({
          role: exp.role,
          company: exp.company,
          duration: exp.duration || `${exp.startYear} - ${exp.endYear || 'Present'}`,
          description: exp.description,
          skills: exp.skills || []
        })) || [],
        yearsOfExperience: profile.yearsOfExperience || (expArr.length > 0 ? (new Date().getFullYear() - Math.min(...expArr.map((e: any) => parseInt(e.startYear) || new Date().getFullYear()))) : '')
      }));

      toast.success("Profile telemetry synchronized", {
        icon: <Sparkles className="text-primary animate-pulse" size={16} />
      });
    } catch (err) {
      toast.error("Failed to sync deep profile telemetry");
    } finally {
      setFetchingProfile(false);
    }
  };

  const addExperience = () => {
    setForm(prev => ({
      ...prev,
      experiences: [...prev.experiences, { role: '', company: '', duration: '', description: '', skills: [] }]
    }));
  };

  const updateExperience = (index: number, field: string, value: any) => {
    const newExps = [...form.experiences];
    newExps[index] = { ...newExps[index], [field]: value };
    setForm(prev => ({ ...prev, experiences: newExps }));
  };

  const removeExperience = (index: number) => {
    setForm(prev => ({ ...prev, experiences: prev.experiences.filter((_, i) => i !== index) }));
  };

  const addCertification = () => {
    setForm(prev => ({
      ...prev,
      certifications: [...prev.certifications, { name: '', status: 'Active' }]
    }));
  };

  const updateCertification = (index: number, field: string, value: any) => {
    const newCerts = [...form.certifications];
    newCerts[index] = { ...newCerts[index], [field]: value };
    setForm(prev => ({ ...prev, certifications: newCerts }));
  };

  const removeCertification = (index: number) => {
    setForm(prev => ({ ...prev, certifications: prev.certifications.filter((_, i) => i !== index) }));
  };

  const updateCustomResponse = (label: string, value: any) => {
    setForm(prev => ({
      ...prev,
      customResponses: { ...prev.customResponses, [label]: value }
    }));
  };

  const validateStep = (current: number) => {
    if (current === 1) {
      if (!form.firstName || !form.lastName || !form.email) {
        toast.error("Identification Segment: All core fields are required");
        return false;
      }
    }
    if (current === 2) {
      if (!form.bio || form.bio.length < 10) {
        toast.error("Professional Dossier: Application Rationale is required");
        return false;
      }
    }
    if (current === 4) {
      if (!form.useExistingCv && !cvFile) {
        toast.error("Telemetry CV: Please upload your resume payload");
        return false;
      }
    }
    return true;
  };

  const handleStepNavigation = (target: number) => {
    // If going backwards, always allow
    if (target < step) {
      setStep(target);
      return;
    }
    // If going forwards, check if current step is valid
    if (validateStep(step)) {
      setStep(target);
    }
  };

  const handleApply = async () => {
    // Final validation for all steps
    if (!validateStep(1)) { setStep(1); return; }
    if (!validateStep(2)) { setStep(2); return; }
    if (!validateStep(4)) { setStep(4); return; }

    // Check custom required fields in step 5
    for (const field of customFields) {
      if (field.required && !form.customResponses[field.label]) {
        setStep(5);
        toast.error(`Inquiry Engine: ${field.label} is mandatory`);
        return;
      }
    }

    setLoading(true);
    try {
      let finalCvUrl = form.useExistingCv ? form.cvUrl : '';
      if (cvFile && !form.useExistingCv) {
        setUploadingCv(true);
        const uploadRes = await uploadCv(cvFile);
        finalCvUrl = uploadRes.cvUrl;
        setUploadingCv(false);
      }

      await apiApplyToTask(taskId, {
        ...form,
        yearsOfExperience: Number(form.yearsOfExperience) || 0,
        cvUrl: finalCvUrl
      });

      toast.success("Application protocol deployed successfully");
      onSuccess();
      onClose();
    } catch (err: any) {
      toast.error(err.message || "Deployment failed");
    } finally {
      setLoading(false);
      setUploadingCv(false);
    }
  };

  const activeSegments = [
    { id: 1, label: "Identification", icon: User },
    { id: 2, label: "Dossier", icon: GraduationCap },
    { id: 3, label: "Connectivity", icon: Globe2 },
    { id: 4, label: "Telemetry CV", icon: FileText },
    ...(customFields.length > 0 ? [{ id: 5, label: "Inquiry Nodes", icon: Zap }] : [])
  ];

  const lastStep = activeSegments[activeSegments.length - 1].id;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 md:p-6 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020617]/95 backdrop-blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-[880px] bg-[#0f172a] border border-white/10 shadow-[0_40px_150px_rgba(0,0,0,0.8)] rounded-[32px] flex flex-col h-[680px] overflow-hidden"
          >
            {/* Header: Exact Step 5 UI */}
            <div className="px-10 py-8 border-b border-white/5 bg-white/[0.02] flex items-center justify-between flex-shrink-0">
               <div className="flex items-center gap-6">
                 <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center font-black text-white text-2xl overflow-hidden">
                    {logoUrl ? <img src={logoUrl} alt={companyName} className="w-full h-full object-cover" /> : 'U'}
                 </div>
                 <div className="space-y-1">
                   <h3 className="text-xl font-bold text-white tracking-tight leading-none uppercase">{taskTitle}</h3>
                   <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                     <span className="flex items-center gap-1.5"><Building2 size={12} className="text-primary" /> {companyName || 'Enterprise'}</span>
                     <span>•</span>
                     <span className="flex items-center gap-1.5"><Calendar size={12} /> Application Protocol</span>
                   </div>
                 </div>
               </div>
               <div className="flex items-center gap-4">
                  <Button 
                    onClick={handleAutoFill} 
                    disabled={fetchingProfile} 
                    variant="outline"
                    className="h-10 px-6 rounded-xl bg-primary/5 hover:bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest gap-2 shadow-lg shadow-primary/5 transition-all active:scale-95"
                  >
                    {fetchingProfile ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                    Sync Telemetry
                  </Button>
                  <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full w-10 h-10 hover:bg-white/10 text-white/20 hover:text-white transition-colors">
                    <X size={20} />
                  </Button>
               </div>
            </div>

            {/* Main Body */}
            <div className="flex-1 flex overflow-hidden">
               {/* Sidebar Nav: Exact Step 5 UI */}
               <div className="w-[280px] border-r border-white/5 bg-white/[0.01] p-10 flex flex-col justify-between flex-shrink-0">
                 <div className="space-y-6">
                   {activeSegments.map((s) => (
                     <div key={s.id} className="flex items-center gap-4 group cursor-pointer" onClick={() => handleStepNavigation(s.id)}>
                       <div className={cn(
                         "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                         step === s.id ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105" : "bg-white/5 text-slate-500 group-hover:bg-white/10"
                       )}>
                         <s.icon size={18} strokeWidth={step === s.id ? 3 : 2} />
                       </div>
                       <span className={cn(
                         "text-[10px] font-black uppercase tracking-[0.2em] transition-all",
                         step === s.id ? "text-white" : "text-slate-500 group-hover:text-slate-300"
                       )}>{s.label}</span>
                     </div>
                   ))}
                 </div>
                 
                 
                 <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                     <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-500">
                        <span>Sync Progress</span>
                        <span className="text-primary">{Math.round((step / lastStep) * 100)}%</span>
                     </div>
                     <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-primary transition-all duration-500" style={{ width: `${(step / lastStep) * 100}%` }} /></div>
                  </div>
                </div>

               {/* Content Area: Exact Step 5 UI */}
               <div className="flex-1 overflow-y-auto custom-scrollbar p-12 bg-white/[0.005]">
                 <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div key="s1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-10">
                        <div className="space-y-4 border-l-2 border-primary pl-6">
                          <h4 className="text-sm font-black text-white uppercase tracking-[0.4em]">Identification Protocol</h4>
                          <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">Verify your core identification telemetry.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center justify-between">
                              First Name <span className="text-primary/60 text-[8px] font-bold">Required</span>
                            </label>
                            <input value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} className="w-full h-14 px-5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-primary/50 text-sm font-bold text-white outline-none" placeholder="John" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center justify-between">
                              Last Name <span className="text-primary/60 text-[8px] font-bold">Required</span>
                            </label>
                            <input value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} className="w-full h-14 px-5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-primary/50 text-sm font-bold text-white outline-none" placeholder="Doe" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center justify-between">
                              <span className="flex items-center gap-2"><Mail size={12} /> Official Email</span>
                              <span className="text-primary/60 text-[8px] font-bold">Required</span>
                            </label>
                            <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full h-14 px-5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-primary/50 text-sm font-bold text-white outline-none" placeholder="j.doe@enterprise.com" />
                          </div>
                          <div className="space-y-2"><label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-2"><Phone size={12} /> Contact Number</label><input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full h-14 px-5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-primary/50 text-sm font-bold text-white outline-none" placeholder="+1 (555) 000-0000" /></div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="s2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12 pb-10">
                        <div className="space-y-4 border-l-2 border-primary pl-6"><h4 className="text-sm font-black text-white uppercase tracking-[0.4em]">Professional Dossier</h4><p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Academic and professional standing within the matrix.</p></div>
                        <div className="space-y-10">
                           <div className="grid grid-cols-2 gap-8">
                             <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-2"><GraduationCap size={14} /> Highest Education</label>
                                <input value={form.education} onChange={e => setForm({...form, education: e.target.value})} className="w-full h-14 px-5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-primary/50 text-sm font-bold text-white outline-none" placeholder="e.g. M.Sc. in Computer Science" />
                             </div>
                             <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-2"><BriefcaseIcon size={14} /> Total Experience (Years)</label>
                                <input type="number" value={form.yearsOfExperience} onChange={e => setForm({...form, yearsOfExperience: e.target.value})} className="w-full h-14 px-5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-primary/50 text-sm font-bold text-white outline-none" placeholder="e.g. 2" />
                             </div>
                           </div>

                           <div className="space-y-2">
                              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center gap-2"><Calendar size={14} /> Availability Status</label>
                              <select 
                                value={form.availability} 
                                onChange={e => setForm({...form, availability: e.target.value})}
                                className="w-full h-14 px-5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-primary/50 text-sm font-bold text-white outline-none appearance-none cursor-pointer"
                              >
                                <option value="Immediate" className="bg-[#0f172a]">Immediate</option>
                                <option value="1 Week" className="bg-[#0f172a]">1 Week Notice</option>
                                <option value="2 Weeks" className="bg-[#0f172a]">2 Weeks Notice</option>
                                <option value="1 Month" className="bg-[#0f172a]">1 Month Notice</option>
                                <option value="Custom" className="bg-[#0f172a]">Custom / Negotiable</option>
                              </select>
                           </div>
                           
                           <div className="space-y-6">
                              <div className="flex items-center justify-between px-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><History size={14} /> Professional Experience</label>
                                <button onClick={addExperience} className="flex items-center gap-2 text-[9px] font-black text-primary uppercase tracking-[0.2em] bg-primary/5 px-4 py-2 rounded-lg border border-primary/10 hover:bg-primary/10 transition-all"><Plus size={12} /> Add Experience</button>
                              </div>
                              <div className="space-y-4">
                                 {form.experiences.map((exp, idx) => (
                                   <div key={idx} className="p-8 rounded-[32px] bg-white/[0.02] border border-white/5 relative group">
                                      <button onClick={() => removeExperience(idx)} className="absolute top-6 right-6 text-white/10 hover:text-destructive transition-colors"><Trash2 size={16} /></button>
                                      <div className="grid grid-cols-2 gap-6 mb-4">
                                        <input value={exp.role} onChange={e => updateExperience(idx, 'role', e.target.value)} placeholder="Role Name" className="bg-transparent border-b border-white/10 text-sm font-bold text-white outline-none focus:border-primary transition-all py-2" />
                                        <input value={exp.company} onChange={e => updateExperience(idx, 'company', e.target.value)} placeholder="Company" className="bg-transparent border-b border-white/10 text-sm font-bold text-white outline-none focus:border-primary transition-all py-2" />
                                      </div>
                                      <textarea value={exp.description} onChange={e => updateExperience(idx, 'description', e.target.value)} placeholder="What did you achieve?" className="w-full bg-white/5 border border-white/5 rounded-xl p-4 text-xs text-slate-400 outline-none h-24 resize-none" />
                                   </div>
                                 ))}
                                 {form.experiences.length === 0 && <div className="p-10 border border-dashed border-white/5 rounded-3xl text-center text-[10px] font-bold text-slate-600 uppercase tracking-widest">No experiences added. Click "Add Experience" to begin.</div>}
                              </div>
                           </div>

                           <div className="space-y-6">
                              <div className="flex items-center justify-between px-1">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Award size={14} /> Technical Credentials</label>
                                <button onClick={addCertification} className="flex items-center gap-2 text-[9px] font-black text-primary uppercase tracking-[0.2em] bg-primary/5 px-4 py-2 rounded-lg border border-primary/10 hover:bg-primary/10 transition-all"><Plus size={12} /> Add Credential</button>
                              </div>
                              <div className="flex flex-wrap gap-4">
                                 {form.certifications.map((cert, idx) => (
                                   <div key={idx} className="px-5 py-3 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-4 relative group">
                                      <input value={cert.name} onChange={e => updateCertification(idx, 'name', e.target.value)} placeholder="Cert Name" className="bg-transparent text-[9px] font-black text-white uppercase outline-none min-w-[120px]" />
                                      <button onClick={() => removeCertification(idx)} className="text-white/10 hover:text-destructive"><X size={12} /></button>
                                   </div>
                                 ))}
                              </div>
                           </div>

                           <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 flex items-center justify-between">
                               <span className="flex items-center gap-2"><Layout size={14} /> Application Rationale (Bio)</span>
                               <span className="text-primary/60 text-[8px] font-bold">Required</span>
                             </label>
                             <textarea value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} className="w-full h-32 p-5 rounded-2xl bg-white/[0.03] border border-white/10 focus:border-primary/50 text-xs font-medium text-slate-400 outline-none resize-none leading-relaxed" placeholder="Tell us why you are the perfect fit for this mission..." />
                           </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="s3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
                        <div className="space-y-4 border-l-2 border-primary pl-6"><h4 className="text-sm font-black text-white uppercase tracking-[0.4em]">Digital Connectivity</h4><p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Connect your professional external nodes.</p></div>
                        <div className="space-y-6">
                           {[
                             { id: 'linkedin', label: "LinkedIn Profile", icon: Linkedin, color: "#0077b5" },
                             { id: 'github', label: "GitHub Repository", icon: Github, color: "#ffffff" },
                             { id: 'portfolio', label: "Technical Portfolio", icon: Globe2, color: "#f59e0b" }
                           ].map((link) => (
                             <div key={link.id} className="flex items-center gap-8 p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                                <link.icon size={28} style={{ color: link.color }} />
                                <div className="flex-1 space-y-2">
                                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{link.label} URL</label>
                                   <input value={(form as any)[link.id]} onChange={e => setForm({...form, [link.id]: e.target.value})} placeholder={`https://${link.id}.com/in/username`} className="w-full bg-transparent border-b border-white/10 text-sm font-bold text-white outline-none focus:border-primary transition-all" />
                                </div>
                             </div>
                           ))}
                        </div>
                      </motion.div>
                    )}

                    {step === 4 && (
                      <motion.div key="s4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
                        <div className="space-y-4 border-l-2 border-primary pl-6"><h4 className="text-sm font-black text-white uppercase tracking-[0.4em]">Telemetry CV</h4><p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Deployment of professional experience dossier.</p></div>
                        
                        <div className="grid grid-cols-1 gap-6">
                           {profileData?.cvUrl && (
                             <button onClick={() => setForm({ ...form, useExistingCv: !form.useExistingCv })} className={cn("p-8 rounded-[32px] border transition-all flex items-center justify-between group", form.useExistingCv ? "bg-primary/10 border-primary" : "bg-white/[0.02] border-white/10 hover:border-white/20")}>
                               <div className="flex items-center gap-6"><div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-all", form.useExistingCv ? "bg-primary text-white" : "bg-white/5 text-slate-500")}><FileCheck size={32} /></div><div className="text-left"><div className="text-lg font-bold text-white">Use Profile CV</div><div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Verified on HQ</div></div></div>
                               {form.useExistingCv && <Check className="text-primary" size={24} strokeWidth={3} />}
                             </button>
                           )}

                           <div onClick={() => { setForm({ ...form, useExistingCv: false }); document.getElementById('modal-cv-upload')?.click(); }} className={cn("p-20 rounded-[64px] border-2 border-dashed transition-all flex flex-col items-center justify-center gap-6 cursor-pointer hover:bg-white/[0.02]", !form.useExistingCv && cvFile ? "bg-primary/5 border-primary" : "border-white/10")}>
                             <input type="file" id="modal-cv-upload" className="hidden" accept=".pdf,.doc,.docx" onChange={(e) => { const file = e.target.files?.[0]; if (file) { setCvFile(file); setForm({ ...form, useExistingCv: false }); } }} />
                             <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center transition-all", !form.useExistingCv && cvFile ? "bg-primary text-white" : "bg-white/5 text-slate-500")}>
                               {!form.useExistingCv && cvFile ? <FileText size={40} /> : <Upload size={40} />}
                             </div>
                             <div className="text-center space-y-2">
                               <div className="text-xl font-bold text-white uppercase tracking-tight">{!form.useExistingCv && cvFile ? cvFile.name : 'Upload New Resume'}</div>
                               <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">PDF or DOCX (Max 10MB)</p>
                             </div>
                           </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 5 && (
                      <motion.div key="s5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
                        <div className="space-y-4 border-l-2 border-primary pl-6"><h4 className="text-sm font-black text-white uppercase tracking-[0.4em]">Inquiry Engine Nodes</h4><p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Responses to task-specific technical inquiries.</p></div>
                        <div className="space-y-8 pb-10">
                          {customFields.map((field, idx) => (
                            <div key={idx} className="space-y-4 p-8 bg-white/[0.02] border border-white/5 rounded-[32px] relative overflow-hidden group hover:border-white/10 transition-all">
                              <div className="absolute top-0 left-0 w-1 h-full bg-primary/20" />
                              <div className="flex items-center justify-between">
                                <label className="text-[11px] font-black text-slate-300 uppercase tracking-[0.2em]">{field.label}</label>
                                {field.required && <span className="px-3 py-1 bg-primary/10 text-primary text-[8px] font-black uppercase rounded-lg border border-primary/20">Mandatory</span>}
                              </div>
                              {field.fieldType === 'textarea' ? (
                                <textarea value={form.customResponses[field.label] || ''} onChange={e => updateCustomResponse(field.label, e.target.value)} className="w-full h-40 p-5 bg-white/5 border border-white/10 rounded-2xl text-xs font-medium text-white outline-none focus:border-primary/50 resize-none" />
                              ) : (
                                <input value={form.customResponses[field.label] || ''} onChange={e => updateCustomResponse(field.label, e.target.value)} className="w-full h-14 px-5 bg-white/5 border border-white/10 rounded-xl text-xs font-medium text-white outline-none focus:border-primary/50" placeholder={field.fieldType === 'link' ? 'https://...' : 'Enter response...'} />
                              )}
                            </div>
                          ))}
                          {customFields.length === 0 && (
                            <div className="py-24 text-center space-y-6 opacity-20"><Dna size={64} className="mx-auto" /><p className="text-xs font-black uppercase tracking-[0.5em]">No Technical Nodes Injected</p></div>
                          )}
                        </div>
                      </motion.div>
                    )}
                 </AnimatePresence>
               </div>
            </div>

            {/* Footer Navigation */}
            <div className="px-12 py-8 border-t border-white/5 bg-white/[0.02] flex items-center justify-between flex-shrink-0">
               <Button variant="ghost" onClick={step === 1 ? onClose : () => handleStepNavigation(step - 1)} className="text-xs font-black text-slate-500 hover:text-white transition-colors uppercase tracking-[0.4em]">
                 {step === 1 ? "Cancel Protocol" : "Back Segment"}
               </Button>
               <Button onClick={step === lastStep ? handleApply : () => handleStepNavigation(step + 1)} disabled={loading || uploadingCv} className={cn("h-14 px-14 rounded-2xl font-black text-[10px] uppercase tracking-[0.5em] shadow-2xl transition-all active:scale-95", step === lastStep ? "bg-primary text-white shadow-primary/30" : "bg-white text-black hover:bg-slate-200")}>
                 {loading ? <Loader2 className="animate-spin" size={18} /> : (
                   <span className="flex items-center gap-4">
                     {step === lastStep ? "Deploy Application" : "Continue"} <ArrowRight size={18} />
                   </span>
                 )}
               </Button>
            </div>
          </motion.div>

          <style jsx global>{`
            .custom-scrollbar::-webkit-scrollbar { width: 4px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
          `}</style>
        </div>
      )}
    </AnimatePresence>
  );
}
