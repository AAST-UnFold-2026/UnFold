"use client";

import React, { useState } from "react";
import {
  Search, Filter, Sparkles, User, Briefcase, GraduationCap,
  ChevronRight, Star, BadgeCheck, Zap, ArrowUpRight, Lock,
  Trophy, Code, Brain, Globe, Github, Linkedin, Mail
} from '@/lib/icons';
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProtectedRoute } from "@/components/layout/protected-route";

// --- MOCK TALENT DATA ---
const MOCK_TALENT = [
  {
    id: 1,
    name: "Alex Rivera",
    role: "Fullstack Engineer",
    university: "Stanford University",
    badges: ["Legendary", "Top 1%"],
    xp: 12450,
    skills: ["React", "TypeScript", "Node.js", "Python"],
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    color: "var(--primary)"
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "AI/ML Researcher",
    university: "MIT",
    badges: ["Epic", "Innovator"],
    xp: 9800,
    skills: ["PyTorch", "NLP", "TensorFlow", "C++"],
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    color: "var(--primary)"
  },
  {
    id: 3,
    name: "Jordan Smith",
    role: "Product Designer",
    university: "RISD",
    badges: ["Rare", "Creative"],
    xp: 7200,
    skills: ["Figma", "UI/UX", "Prototyping", "A11y"],
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
    color: "var(--primary)"
  },
  {
    id: 4,
    name: "Marcus Thorne",
    role: "Backend Architect",
    university: "Carnegie Mellon",
    badges: ["Epic", "Problem Solver"],
    xp: 11200,
    skills: ["Go", "Kubernetes", "PostgreSQL", "Rust"],
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    color: "var(--primary)"
  }
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

function TalentCard({ talent }: { talent: any }) {
  return (
    <div className="group relative bg-card border border-border rounded-3xl p-6 hover:border-primary/30 transition-all duration-500 shadow-xl hover:shadow-primary/5 overflow-hidden">
      {/* GLOW EFFECT */}
      <div
        className="absolute -top-24 -right-24 w-48 h-48 blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity duration-700"
        style={{ backgroundColor: talent.color }}
      ></div>

      {/* PERSISTENT LOCK BADGE */}
      <div className="absolute top-4 right-4 z-20">
        <div className="bg-background/80 backdrop-blur-md border border-white/5 rounded-full p-2 shadow-xl group-hover:border-primary/20 transition-colors">
          <Lock size={14} className="text-foreground/40 group-hover:text-primary transition-colors" />
        </div>
      </div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-muted/50 overflow-hidden border border-border shadow-inner group-hover:scale-105 transition-transform duration-500">
              <img src={talent.avatar} alt={talent.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-background border-2 border-card flex items-center justify-center shadow-lg">
              <BadgeCheck className="text-primary fill-primary/10" size={14} />
            </div>
          </div>
          <div className="space-y-0.5">
            <h3 className="font-display font-black text-[18px] text-foreground tracking-tight group-hover:text-primary transition-colors uppercase">{talent.name}</h3>
            <p className="text-[13px] text-muted-foreground font-bold">{talent.role}</p>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/40 font-black uppercase tracking-[0.4em] mt-1">
              <GraduationCap size={12} /> {talent.university}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 pr-10">
          <div className="flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1">
            <Trophy size={10} className="fill-primary/20" />
            <span className="text-[10px] font-black tracking-[0.4em] uppercase">{talent.xp} XP</span>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3].map((s) => (
              <Star key={s} size={10} className="text-warning fill-warning" />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6 relative z-10">
        {talent.skills.map((skill: string) => (
          <span
            key={skill}
            className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 bg-muted/20 border border-border px-3 py-1 rounded-xl group-hover:border-primary/20 group-hover:bg-primary/5 transition-all"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-5 border-t border-border relative z-10">
        <Button disabled className="flex-1 bg-muted text-muted-foreground/30 font-black uppercase tracking-[0.4em] text-[12px] rounded-xl h-10 cursor-not-allowed">
          View Portfolio
        </Button>
        <Button disabled className="w-10 h-10 bg-muted/20 text-muted-foreground/30 border border-border rounded-xl flex items-center justify-center cursor-not-allowed">
          <Github size={18} />
        </Button>
      </div>

      {/* HOVER LOCK OVERLAY */}
      <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center z-30 pointer-events-none">
        <div className="bg-background border border-border rounded-2xl p-6 shadow-2xl flex flex-col items-center gap-3 scale-90 group-hover:scale-100 transition-transform duration-500">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
            <Lock className="text-primary" size={24} />
          </div>
          <div className="text-center">
            <p className="text-[14px] font-display font-black text-foreground tracking-tight uppercase">Access Locked</p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 mt-1">Feature coming soon</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FindTalentPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <ProtectedRoute requiredRoles={["company"]}>
      <div className="min-h-screen pt-32 pb-20 px-6 selection:bg-primary/30">
        <div className="max-w-[1400px] mx-auto">

          {/* --- COMMAND HEADER --- */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Badge className="bg-primary/10 text-primary border border-primary/20 font-black px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.4em] flex items-center gap-1.5 animate-pulse">
                  <Sparkles size={12} /> Coming Soon
                </Badge>
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-black text-foreground tracking-tight leading-[0.9]">
                Find the next <br />
                <span className="text-primary italic">generation</span> of builders.
              </h1>
              <p className="text-muted-foreground text-[18px] max-w-xl font-medium pt-2">
                UnFold analyzes technical contributions and project outcomes to surface the top 1% of student talent.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button disabled className="bg-muted text-muted-foreground/60 border border-border rounded-xl px-6 h-12 font-bold cursor-not-allowed">
                Saved Talent (0)
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-[0.4em] rounded-xl px-8 h-12 shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center gap-2">
                Join Waitlist <ArrowUpRight size={18} />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">

            {/* --- SIDEBAR FILTERS (MOCK) --- */}
            <aside className="space-y-8 sticky top-32">
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/5 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex items-center gap-3 bg-muted/20 border border-border rounded-xl px-5 py-4 focus-within:border-primary/50 transition-all backdrop-blur-sm">
                  <Search size={18} className="text-muted-foreground/40" />
                  <input
                    type="text"
                    placeholder="Search talent..."
                    className="bg-transparent outline-none text-[15px] text-foreground w-full placeholder:text-muted-foreground/30 font-medium"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mb-4">Discovery Filters</h3>
                  <div className="space-y-3">
                    {["Engineering", "Design", "Product", "AI/ML", "Cybersecurity"].map((field) => (
                      <label key={field} className="flex items-center gap-3 group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                        <div className="w-5 h-5 rounded-md border-2 border-border flex items-center justify-center group-hover:border-primary transition-colors">
                          <div className="w-2 h-2 rounded-[2px] bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <span className="text-[14px] font-bold text-foreground/70">{field}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mb-4">Achievement Badges</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Legendary", "Epic", "Rare", "Innovator", "Problem Solver"].map((badge) => (
                      <Badge key={badge} className="bg-muted/30 text-muted-foreground/60 border border-border hover:bg-primary/10 hover:text-primary transition-all cursor-pointer font-black px-3 py-1 text-[10px] uppercase tracking-[0.4em] rounded-full">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:scale-110 transition-transform">
                    <Zap className="text-primary fill-primary" size={40} />
                  </div>
                  <h4 className="font-black text-[10px] uppercase tracking-[0.4em] text-primary mb-2">Advanced Search</h4>
                  <p className="text-[12px] text-primary/60 font-medium leading-relaxed">
                    Filter by GitHub commits, specific tech stacks, and project success scores.
                  </p>
                  <Button disabled className="w-full mt-4 bg-primary/20 text-primary border border-primary/20 hover:bg-primary/30 font-black uppercase tracking-[0.4em] rounded-xl h-9 text-[10px] cursor-not-allowed">
                    Coming Soon
                  </Button>
                </div>
              </div>
            </aside>

            {/* --- TALENT GRID --- */}
            <main>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                  <span className="text-[14px] font-bold text-muted-foreground tracking-tight">
                    <span className="text-foreground">2,481</span> Talent matching criteria
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">Sort by:</span>
                  <select className="bg-transparent text-[13px] font-black text-foreground border-none outline-none cursor-pointer focus:ring-0 uppercase tracking-tight">
                    <option>Impact Score</option>
                    <option>XP Points</option>
                    <option>Newest</option>
                  </select>
                </div>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {MOCK_TALENT.map((talent) => (
                  <motion.div key={talent.id} variants={itemVariants}>
                    <TalentCard talent={talent} />
                  </motion.div>
                ))}

                {/* --- BLURRED SKELETON CARDS (COMING SOON) --- */}
                {[1, 2].map((i) => (
                  <motion.div
                    key={`skeleton-${i}`}
                    variants={itemVariants}
                    className="relative group h-[280px] rounded-[24px] border border-border bg-card/50 overflow-hidden"
                  >
                    <div className="absolute inset-0 backdrop-blur-md z-10 flex flex-col items-center justify-center p-8 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center border border-border shadow-2xl">
                        <Lock className="text-muted-foreground/20" size={20} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-display font-black text-[18px] text-muted-foreground/40 uppercase">Locked Profile</h4>
                        <p className="text-[11px] text-muted-foreground/20 font-bold uppercase tracking-[0.4em]">Coming Soon</p>
                      </div>
                      <Badge className="bg-primary/5 text-primary/20 border-primary/5 font-black uppercase tracking-[0.4em] text-[9px] px-3">Prototype</Badge>
                    </div>
                    <div className="absolute inset-0 opacity-10 flex flex-col p-6 gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-white/20"></div>
                        <div className="space-y-2">
                          <div className="w-32 h-4 bg-white/20 rounded"></div>
                          <div className="w-24 h-3 bg-white/20 rounded"></div>
                        </div>
                      </div>
                      <div className="w-full h-20 bg-white/20 rounded-xl mt-4"></div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <div className="mt-12 p-8 rounded-[32px] border border-dashed border-border flex flex-col items-center text-center space-y-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="w-16 h-16 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center relative z-10">
                  <Brain className="text-primary" size={32} />
                </div>
                <div className="space-y-2 relative z-10">
                  <h3 className="text-2xl font-display font-black text-foreground tracking-tight uppercase">Need specific skills?</h3>
                  <p className="text-muted-foreground max-w-sm font-medium">
                    Our AI can match your technical requirements with student codebases to find the perfect technical fit.
                  </p>
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-[0.2em] rounded-xl px-10 h-12 relative z-10 transition-all active:scale-95 shadow-lg shadow-primary/20">
                  Request AI Search
                </Button>
                <div className="absolute bottom-2 right-4 flex items-center gap-2">
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

