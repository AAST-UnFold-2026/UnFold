"use client";

import React from "react";
import { BigProject } from "@/services/bigproject.services";
import { motion } from "framer-motion";
import { User, MessageSquare, Briefcase, ExternalLink, Activity, Target, CheckCircle2 } from "@/lib/icons";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function TeamRosterModule({ project }: { project: BigProject }) {
  if (!project.teamMembers || project.teamMembers.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-[32px] bg-muted/20 border border-border flex items-center justify-center mx-auto">
            <User size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight">Empty Roster</h3>
          <p className="text-muted-foreground text-sm max-w-sm">
            No students have joined the project yet. Accept applications to build your team.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-foreground tracking-tight uppercase">Team Roster</h2>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
              {project.teamMembers.length} Active Members
            </p>
          </div>
          <div className="flex gap-2">
            {["All", "Frontend", "Backend", "Fullstack", "Design"].map((filter) => (
              <button key={filter} className="px-4 py-2 rounded-xl border border-border/50 bg-card hover:bg-muted text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {project.teamMembers.map((member, i) => (
            <StudentCard key={member.userId._id || i} member={member} delay={i * 0.05} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentCard({ member, delay }: { member: any; delay: number }) {
  const avatar = member.userId.avatarUrl || member.userId.profileImage || `https://ui-avatars.com/api/?name=${member.userId.firstName}+${member.userId.lastName}&background=random`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="p-6 rounded-3xl bg-card border border-border relative overflow-hidden group hover:border-emerald-500/30 transition-colors"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex items-start gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-muted relative shrink-0 border border-border/50 shadow-inner">
          <Image src={avatar} alt={member.userId.firstName} fill className="object-cover" />
        </div>
        <div className="flex-1 min-w-0 pt-1">
          <h3 className="text-lg font-bold text-foreground truncate">
            {member.userId.firstName} {member.userId.lastName}
          </h3>
          <div className="flex items-center gap-1.5 mt-1">
            <Briefcase size={12} className="text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 capitalize">
              {member.role}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="p-3 rounded-2xl bg-muted/30 border border-border/50 text-center">
          <CheckCircle2 size={14} className="mx-auto mb-1 text-blue-500" />
          <p className="text-lg font-black text-foreground">14</p>
          <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">Tasks Done</p>
        </div>
        <div className="p-3 rounded-2xl bg-muted/30 border border-border/50 text-center">
          <Activity size={14} className="mx-auto mb-1 text-purple-500" />
          <p className="text-lg font-black text-foreground">3</p>
          <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">Active</p>
        </div>
        <div className="p-3 rounded-2xl bg-muted/30 border border-border/50 text-center">
          <Target size={14} className="mx-auto mb-1 text-amber-500" />
          <p className="text-lg font-black text-foreground">92%</p>
          <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">On Time</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest border-border/50 hover:bg-muted">
          <MessageSquare size={14} className="mr-2" /> Message
        </Button>
        <Button variant="outline" className="flex-1 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest border-border/50 hover:bg-muted" onClick={() => window.open(`/student/profile/${member.userId._id}`, '_blank')}>
          <ExternalLink size={14} className="mr-2" /> Profile
        </Button>
      </div>
    </motion.div>
  );
}
