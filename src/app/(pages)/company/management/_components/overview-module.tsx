"use client";

import React from "react";
import { BigProject } from "@/services/bigproject.services";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, AlertTriangle, TrendingUp, Calendar, Users, Code2, Database } from "@/lib/icons";

export default function OverviewModule({ project }: { project: BigProject }) {
  // Mock metrics for the UI
  const metrics = [
    { label: "Active Sprint Progress", value: "68%", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Tasks Completed", value: "24", icon: CheckCircle2, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Hours Logged", value: "142h", icon: Clock, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Active Blockers", value: "2", icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  ];

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tight text-foreground">{project.title}</h1>
            <p className="text-sm text-muted-foreground font-medium max-w-2xl">{project.description}</p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em]">
            Project Status: {project.status}
          </div>
        </div>

        {/* Top Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 rounded-3xl bg-card border border-border shadow-sm flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${metric.bg} ${metric.color}`}>
                <metric.icon size={24} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold text-foreground mt-0.5">{metric.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart Area */}
          <div className="lg:col-span-2 p-6 rounded-3xl bg-card border border-border space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Milestone Timeline</h3>
            
            <div className="relative pt-4 pb-8">
              {/* Timeline Line */}
              <div className="absolute top-8 left-4 right-4 h-1 bg-muted rounded-full">
                <div className="absolute top-0 left-0 bottom-0 bg-emerald-500 rounded-full w-[60%]" />
              </div>

              {/* Timeline Nodes */}
              <div className="relative flex justify-between z-10">
                {[
                  { label: "Kickoff", date: "Oct 1", status: "done" },
                  { label: "Sprint 1", date: "Oct 15", status: "done" },
                  { label: "Sprint 2", date: "Oct 29", status: "active" },
                  { label: "Sprint 3", date: "Nov 12", status: "pending" },
                  { label: "Final Demo", date: "Nov 26", status: "pending" },
                ].map((node, i) => (
                  <div key={i} className="flex flex-col items-center gap-3">
                    <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center bg-background
                      ${node.status === 'done' ? 'border-emerald-500 text-emerald-500' : 
                        node.status === 'active' ? 'border-blue-500 text-blue-500 animate-pulse' : 
                        'border-muted text-muted-foreground'}`}
                    >
                      {node.status === 'done' && <CheckCircle2 size={14} strokeWidth={3} />}
                      {node.status === 'active' && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] font-black uppercase tracking-widest text-foreground">{node.label}</p>
                      <p className="text-[10px] text-muted-foreground">{node.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Team Composition */}
          <div className="p-6 rounded-3xl bg-card border border-border space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Team Breakdown</h3>
              <Users size={16} className="text-muted-foreground" />
            </div>

            <div className="space-y-4">
              {project.requiredRoles.map((role, i) => {
                // Mock calculate filled
                const filled = Math.min(role.count, Math.max(1, Math.floor(Math.random() * 3)));
                const pct = (filled / role.count) * 100;
                
                return (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-foreground capitalize">{role.role}</span>
                      <span className="text-muted-foreground">{filled} / {role.count} Filled</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
