"use client";

import React from "react";
import { 
  Plus, 
  Zap, 
  Settings, 
  Play, 
  History, 
  ToggleLeft, 
  ToggleRight,
  MoreVertical,
  ChevronRight,
  ShieldCheck,
  Cpu,
  ArrowRight
} from "@/lib/icons";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAgileStore } from "@/store/agile-store";
import { Button } from "@/components/ui/button";

export default function AutomationEngineView() {
  const { getProjectAutomationRules, toggleAutomationRule } = useAgileStore();
  const rules = getProjectAutomationRules();

  return (
    <div className="h-full flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-700">
      
      {/* Hero Header */}
      <div className="bg-primary/5 border border-primary/20 rounded-[32px] p-10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-primary/20 transition-colors duration-1000" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-foreground shadow-lg shadow-primary/30">
                <Cpu size={20} />
              </div>
              <h2 className="text-3xl font-black text-foreground tracking-tight">Automation Engine</h2>
            </div>
            <p className="text-muted-foreground font-medium text-[15px] leading-relaxed">
              Design intelligent workflows to automate repetitive tasks. Trigger actions based on issue signals, status transitions, and custom logic pulses.
            </p>
            <div className="flex gap-4 pt-2">
              <Button className="h-11 px-8 rounded-2xl bg-primary font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-primary/20">
                Create Rule
              </Button>
              <Button variant="outline" className="h-11 px-8 rounded-2xl border-border/50 font-black text-[11px] uppercase tracking-[0.2em] bg-background">
                View Library
              </Button>
            </div>
          </div>

          <div className="hidden lg:flex gap-6">
            <div className="p-6 bg-card border border-border/40 rounded-[24px] shadow-sm flex flex-col items-center gap-3 w-40 backdrop-blur-xl">
              <span className="text-3xl font-black text-primary">124</span>
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center">Executions Today</span>
            </div>
            <div className="p-6 bg-card border border-border/40 rounded-[24px] shadow-sm flex flex-col items-center gap-3 w-40 backdrop-blur-xl">
              <span className="text-3xl font-black text-emerald-500">99.8%</span>
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center">Success Rate</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rules Grid */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-6 content-start pb-10">
        {rules.map((rule) => (
          <motion.div
            key={rule.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "group p-8 rounded-[32px] border-2 transition-all duration-500 bg-card/40 backdrop-blur-md relative overflow-hidden",
              rule.isEnabled ? "border-primary/20 hover:border-primary/40 shadow-lg" : "border-border/30 grayscale-[0.8] opacity-60 hover:grayscale-0 hover:opacity-100"
            )}
          >
            {/* Rule Header */}
            <div className="flex items-center justify-between mb-10 relative z-10">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                  rule.isEnabled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  <Zap size={24} className={rule.isEnabled ? "animate-pulse-subtle" : ""} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-foreground mb-1">{rule.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-muted/30 rounded-lg text-[9px] font-black uppercase tracking-widest text-muted-foreground">Scrum Project</span>
                    <span className="text-[10px] text-muted-foreground opacity-40">•</span>
                    <span className="text-[10px] font-bold text-muted-foreground/60">Updated 2h ago</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => toggleAutomationRule(rule.id)}
                className="transition-transform active:scale-95"
              >
                {rule.isEnabled ? <ToggleRight size={44} className="text-primary" /> : <ToggleLeft size={44} className="text-muted-foreground" />}
              </button>
            </div>

            {/* Visual Logic Flow */}
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="flex-1 p-4 bg-muted/10 border border-border/30 rounded-2xl relative">
                  <div className="absolute -top-2.5 left-4 px-2 bg-background border border-border/50 rounded-lg text-[8px] font-black uppercase tracking-widest text-muted-foreground">Trigger</div>
                  <div className="flex items-center gap-3">
                    <Play size={14} className="text-primary" />
                    <span className="text-[12px] font-bold text-foreground">Issue {rule.trigger.type.replace('_', ' ')}</span>
                  </div>
                </div>
                <ChevronRight size={16} className="text-muted-foreground opacity-30" />
                <div className="flex-1 p-4 bg-muted/10 border border-border/30 rounded-2xl relative">
                  <div className="absolute -top-2.5 left-4 px-2 bg-background border border-border/50 rounded-lg text-[8px] font-black uppercase tracking-widest text-muted-foreground">Action</div>
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <span className="text-[12px] font-bold text-foreground">{rule.actions[0].type.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl flex items-center justify-between group-hover:bg-primary/10 transition-colors">
                <p className="text-[11px] font-medium text-muted-foreground leading-tight">
                  {rule.description}
                </p>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Settings size={14} /></Button>
              </div>
            </div>

            {/* Background Texture */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] select-none">
              <div className="absolute inset-0 bg-[radial-gradient(#0052CC_1px,transparent_1px)] [background-size:20px_20px]" />
            </div>
          </motion.div>
        ))}

        {/* Create Card Placeholder */}
        <button className="p-8 rounded-[32px] border-2 border-dashed border-border/40 bg-muted/5 hover:bg-primary/5 hover:border-primary/40 transition-all flex flex-col items-center justify-center gap-4 group/add min-h-[260px]">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground group-hover/add:bg-primary/10 group-hover/add:text-primary transition-all">
            <Plus size={32} />
          </div>
          <div className="text-center">
            <p className="text-[15px] font-black text-foreground uppercase tracking-widest">Add Custom Rule</p>
            <p className="text-[11px] font-bold text-muted-foreground/60 mt-1 uppercase tracking-widest">Design unique signal flows</p>
          </div>
        </button>
      </div>
    </div>
  );
}
