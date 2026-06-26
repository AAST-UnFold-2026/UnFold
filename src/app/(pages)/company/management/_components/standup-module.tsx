"use client";

import React, { useState } from "react";
import { BigProject } from "@/services/bigproject.services";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, CheckCircle2, AlertTriangle, Flag, MessageSquare, Clock, Target } from "@/lib/icons";
import { Button } from "@/components/ui/button";
import Image from "next/image";

// Mock data for standups
const mockStandups = [
  {
    id: 1,
    studentId: "s1",
    firstName: "Sarah",
    lastName: "Chen",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Chen&background=random",
    role: "frontend",
    submittedAt: "09:15 AM",
    yesterday: "Implemented the new authentication flow UI and connected it to Redux.",
    today: "Will write unit tests for the auth components and start on the user profile layout.",
    blockers: "Waiting on the backend team to deploy the updated login endpoint.",
    hasBlocker: true,
  },
  {
    id: 2,
    studentId: "s2",
    firstName: "James",
    lastName: "Wilson",
    avatar: "https://ui-avatars.com/api/?name=James+Wilson&background=random",
    role: "backend",
    submittedAt: "09:30 AM",
    yesterday: "Fixed the caching issue in the Redis cluster. Deployed hotfix.",
    today: "Updating the login endpoint to include the new RBAC roles.",
    blockers: "None.",
    hasBlocker: false,
  },
  {
    id: 3,
    studentId: "s3",
    firstName: "Elena",
    lastName: "Rodriguez",
    avatar: "https://ui-avatars.com/api/?name=Elena+Rodriguez&background=random",
    role: "design",
    submittedAt: "10:05 AM",
    yesterday: "Completed high-fidelity mockups for the dashboard.",
    today: "Handoff meeting with frontend team. Starting on mobile responsive designs.",
    blockers: "None.",
    hasBlocker: false,
  }
];

export default function StandupModule({ project }: { project: BigProject }) {
  const [selectedDate, setSelectedDate] = useState("Today");

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-foreground tracking-tight uppercase">Daily Standups</h2>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
              Async Status Reports
            </p>
          </div>
          
          <div className="flex bg-muted/50 p-1 rounded-xl border border-border/50">
            {["Yesterday", "Today", "Calendar"].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedDate(tab)}
                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  selectedDate === tab 
                    ? "bg-card text-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-3xl bg-card border border-border flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Participation</p>
              <p className="text-2xl font-bold text-foreground mt-1">3 / {project.teamMembers?.length || 5}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <div className="p-4 rounded-3xl bg-card border border-border flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Blockers</p>
              <p className="text-2xl font-bold text-foreground mt-1 text-destructive">1</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
              <AlertTriangle size={20} />
            </div>
          </div>
          <div className="p-4 rounded-3xl bg-card border border-border flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Streak</p>
              <p className="text-2xl font-bold text-foreground mt-1">12 Days</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
              <Calendar size={20} />
            </div>
          </div>
        </div>

        {/* Standup Feed */}
        <div className="space-y-4">
          <AnimatePresence>
            {mockStandups.map((standup, i) => (
              <motion.div
                key={standup.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-6 rounded-3xl border relative overflow-hidden ${
                  standup.hasBlocker ? "bg-destructive/[0.02] border-destructive/20" : "bg-card border-border"
                }`}
              >
                {standup.hasBlocker && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-destructive/5 blur-2xl -z-10 rounded-bl-full pointer-events-none" />
                )}

                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden relative">
                      <Image src={standup.avatar} alt={standup.firstName} fill className="object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{standup.firstName} {standup.lastName}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">{standup.role}</span>
                        <span className="text-[9px] text-muted-foreground flex items-center gap-1">
                          <Clock size={10} /> {standup.submittedAt}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {standup.hasBlocker && (
                    <div className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 border border-destructive/20">
                      <AlertTriangle size={12} /> Blocker Reported
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="bg-muted/30 p-4 rounded-2xl border border-border/50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
                      <CheckCircle2 size={12} className="text-emerald-500" /> Yesterday
                    </p>
                    <p className="text-sm text-foreground/80">{standup.yesterday}</p>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-2xl border border-border/50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
                      <Target size={12} className="text-blue-500" /> Today
                    </p>
                    <p className="text-sm text-foreground/80">{standup.today}</p>
                  </div>

                  {standup.hasBlocker && (
                    <div className="bg-destructive/10 p-4 rounded-2xl border border-destructive/20">
                      <p className="text-[10px] font-black uppercase tracking-widest text-destructive mb-2 flex items-center gap-1.5">
                        <AlertTriangle size={12} /> Impediments
                      </p>
                      <p className="text-sm text-destructive/90">{standup.blockers}</p>
                      
                      <div className="mt-4 pt-4 border-t border-destructive/10 flex gap-2">
                        <Button size="sm" className="bg-destructive hover:bg-destructive/90 text-white text-[10px] uppercase font-black tracking-widest rounded-xl">
                          Resolve Blocker
                        </Button>
                        <Button size="sm" variant="outline" className="border-destructive/20 text-destructive hover:bg-destructive/5 text-[10px] uppercase font-black tracking-widest rounded-xl">
                          Message Sarah
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
