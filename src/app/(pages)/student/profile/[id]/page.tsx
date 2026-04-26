"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  User, Mail, Phone, MapPin, Linkedin, Github, Globe, 
  GraduationCap, Briefcase, Award, Zap, ArrowLeft, Loader2 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { resolveAvatarUrl } from "@/services/profile.services";

import { ProtectedRoute } from "@/components/layout/protected-route";

// We'll need an API to fetch any user profile. For now, we'll simulate it or use a new service.
async function fetchPublicProfile(id: string) {
  const res = await fetch(`http://localhost:5001/api/profile/public/${id}`, {
    headers: {
      "Authorization": `Bearer ${document.cookie.split('token=')[1]?.split(';')[0]}`
    }
  });
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
}

export default function StudentPublicProfile() {
  const { id } = useParams();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchPublicProfile(id as string)
        .then(setProfile)
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center gap-6">
        <Loader2 className="animate-spin text-primary" size={48} />
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.6em] animate-pulse">Decrypting Talent Signature...</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 rounded-3xl bg-destructive/10 border border-destructive/20 flex items-center justify-center text-destructive mb-8">
          <Zap size={40} />
        </div>
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">Signal Lost</h1>
        <p className="text-muted-foreground uppercase tracking-[0.4em] text-[10px] mt-4 max-w-md">The requested talent signature could not be located in the central database.</p>
        <Link href="/company/dashboard" className="mt-12">
          <Button variant="outline" className="rounded-2xl border-white/10 hover:bg-white/5 h-14 px-10 text-[10px] font-black uppercase tracking-widest gap-3">
            <ArrowLeft size={16} /> Return to Command Center
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <ProtectedRoute requiredRoles={['student', 'company', 'company_member']}>
      <div className="min-h-screen bg-[#020617] text-slate-400 selection:bg-primary/30 selection:text-primary">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/5 blur-[120px] rounded-full" />
      </div>

      {/* Header Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 backdrop-blur-md border-b border-white/5 flex items-center justify-between">
        <Link href="/company/dashboard">
          <Button variant="ghost" className="rounded-xl text-[10px] font-black uppercase tracking-widest gap-2 hover:bg-white/5">
            <ArrowLeft size={14} /> Back to Pipeline
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest">Active Signal</span>
        </div>
      </nav>

      <main className="relative pt-32 pb-40 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-16">
          
          {/* Sidebar: Primary Info */}
          <aside className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              <div className="w-full aspect-square rounded-[48px] bg-gradient-to-br from-primary/20 to-indigo-600/20 border border-white/10 overflow-hidden group">
                {profile.avatarUrl ? (
                  <img 
                    src={resolveAvatarUrl(profile.avatarUrl) || ''} 
                    alt={profile.firstName} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-8xl font-black text-white/10">
                    {profile.firstName[0]}{profile.lastName[0]}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h1 className="text-4xl font-black text-white uppercase tracking-tight leading-none">{profile.firstName} {profile.lastName}</h1>
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mt-4">{profile.title || "Specialist"}</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-8 p-10 rounded-[40px] bg-white/[0.02] border border-white/5"
            >
              <h3 className="text-[10px] font-black text-white uppercase tracking-[0.4em] flex items-center gap-3">
                <Zap size={14} className="text-primary" /> Signal Metadata
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors">
                    <Mail size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Network ID</span>
                    <span className="text-[11px] font-bold text-white tracking-wide">{profile.email}</span>
                  </div>
                </div>

                {profile.phone && (
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors">
                      <Phone size={16} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Voice Protocol</span>
                      <span className="text-[11px] font-bold text-white tracking-wide">{profile.phone}</span>
                    </div>
                  </div>
                )}

                {profile.location && (
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors">
                      <MapPin size={16} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Current Coordinates</span>
                      <span className="text-[11px] font-bold text-white tracking-wide">{profile.location}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-8 border-t border-white/5 grid grid-cols-3 gap-4">
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" className="h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:bg-primary transition-all">
                    <Linkedin size={20} />
                  </a>
                )}
                {profile.github && (
                  <a href={profile.github} target="_blank" className="h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:bg-slate-800 transition-all">
                    <Github size={20} />
                  </a>
                )}
                {profile.website && (
                  <a href={profile.website} target="_blank" className="h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:bg-indigo-600 transition-all">
                    <Globe size={20} />
                  </a>
                )}
              </div>
            </motion.div>
          </aside>

          {/* Main Content: Bio, Skills, Experience */}
          <div className="space-y-16">
            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.6em] flex items-center gap-4">
                <div className="w-8 h-px bg-primary/30" /> Mission Briefing
              </h2>
              <div className="p-12 rounded-[48px] bg-white/[0.02] border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
                <p className="text-lg font-medium text-slate-300 leading-relaxed italic">
                  "{profile.bio || "No mission statement defined in current protocol."}"
                </p>
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-8"
            >
              <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.6em] flex items-center gap-4">
                <div className="w-8 h-px bg-primary/30" /> Technical Arsenal
              </h2>
              <div className="flex flex-wrap gap-3">
                {profile.skills?.map((skill: string) => (
                  <div key={skill} className="px-6 py-3 rounded-2xl bg-[#0f172a] border border-white/10 text-[10px] font-black text-slate-300 uppercase tracking-widest hover:border-primary/50 hover:text-primary transition-all cursor-default">
                    {skill}
                  </div>
                ))}
                {(!profile.skills || profile.skills.length === 0) && (
                   <p className="text-xs text-muted-foreground italic uppercase tracking-widest">No specialized skills recorded.</p>
                )}
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-10"
            >
              <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.6em] flex items-center gap-4">
                <div className="w-8 h-px bg-primary/30" /> Sector Deployments
              </h2>
              <div className="space-y-6">
                {profile.experience?.map((exp: any, index: number) => (
                  <div key={index} className="p-10 rounded-[40px] bg-white/[0.01] border border-white/5 relative group hover:bg-white/[0.03] transition-all duration-500">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary/10 group-hover:bg-primary transition-all duration-500" />
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex items-start gap-8">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 group-hover:text-primary transition-colors">
                          <Briefcase size={32} />
                        </div>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-xl font-black text-white uppercase tracking-tight">{exp.role}</h4>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mt-1">
                              {exp.company} • {exp.startMonth} {exp.startYear} — {exp.endYear ? `${exp.endMonth} ${exp.endYear}` : "Present"}
                            </p>
                          </div>
                          <p className="text-xs font-medium text-slate-400 leading-relaxed max-w-2xl">{exp.description}</p>
                          <div className="flex flex-wrap gap-2 pt-2">
                             {exp.skills?.map((s: string) => (
                               <span key={s} className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-[8px] font-black text-slate-500 uppercase tracking-widest">{s}</span>
                             ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-10"
            >
              <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.6em] flex items-center gap-4">
                <div className="w-8 h-px bg-primary/30" /> Academic Foundation
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profile.education?.map((edu: any, index: number) => (
                  <div key={index} className="p-8 rounded-[32px] bg-[#0f172a]/40 border border-white/5 flex items-start gap-6 group hover:border-indigo-500/30 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white uppercase tracking-tight leading-tight">{edu.degree}</h4>
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-1">{edu.school}</p>
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-3">Class of {edu.endYear}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-8"
            >
              <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.6em] flex items-center gap-4">
                <div className="w-8 h-px bg-primary/30" /> Verified Credentials
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {profile.certifications?.map((cert: any, index: number) => (
                  <div key={index} className="px-6 py-5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-4 hover:bg-white/[0.04] transition-all">
                    <Award size={18} className="text-success" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">{cert.name}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>
        </div>
      </main>
    </div>
    </ProtectedRoute>
  );
}
