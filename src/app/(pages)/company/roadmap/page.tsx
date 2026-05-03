"use client";

import React, { useState } from "react";
import AdvancedTimelineView from "../management/_components/advanced-timeline-view";
import { ArrowLeft, Rocket, Shield, Activity, Globe, LayoutGrid, List, Search, Filter, Download, Zap, Terminal } from "@/lib/icons";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useAgileStore } from "@/store/agile-store";

export default function DedicatedRoadmapPage() {
  const router = useRouter();
  const { activitySignals } = useAgileStore();
  const [isActivityOpen, setIsActivityOpen] = useState(true);

  return (
    <div className="fixed inset-0 z-[100] bg-[#04020a] flex flex-col overflow-hidden text-foreground selection:bg-primary/30">
      
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(124,34,255,0.15),transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_120%,rgba(16,185,129,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* Top Professional Navigation Bar */}
      <div className="h-20 border-b border-white/5 bg-black/40 backdrop-blur-3xl px-8 flex items-center justify-between z-50">
        <div className="flex items-center gap-8">
          <button 
            onClick={() => router.back()}
            className="group flex items-center gap-3 text-muted-foreground hover:text-white transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all">
              <ArrowLeft size={18} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Exit Projection</span>
          </button>
          
          <div className="h-8 w-px bg-white/10" />
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-primary-foreground/20 flex items-center justify-center shadow-[0_0_20px_rgba(124,34,255,0.3)]">
              <Rocket className="text-white" size={24} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl font-black tracking-tighter text-white">Atlas Command Center</h1>
                <div className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[8px] font-black text-emerald-500 uppercase tracking-widest">System Live</div>
              </div>
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-0.5">Strategic Vector Orchestration Unit</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search Vectors..." 
              className="h-11 w-64 pl-11 pr-4 bg-white/5 border border-white/10 rounded-xl text-xs font-bold outline-none focus:border-primary/50 focus:bg-primary/5 transition-all"
            />
          </div>
          <Button variant="outline" className="h-11 px-5 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest gap-2">
            <Filter size={14} /> Filter
          </Button>
          <Button variant="outline" className="h-11 px-5 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest gap-2">
            <Download size={14} /> Intelligence Report
          </Button>
          <div className="h-8 w-px bg-white/10 mx-2" />
          <Button 
            className="h-11 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-primary/40 gap-2"
            onClick={() => window.print()}
          >
            <Zap size={16} /> Deploy Strategy
          </Button>
        </div>
      </div>

      {/* Main Workspace with Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Side: Advanced Visualization */}
        <div className="flex-1 flex flex-col p-6 overflow-hidden relative">
          <div className="flex-1 w-full bg-black/20 border border-white/5 rounded-[40px] overflow-hidden shadow-2xl relative">
            <AdvancedTimelineView />
          </div>
        </div>

        {/* Right Side: Intelligence Stream */}
        <AnimatePresence>
          {isActivityOpen && (
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 400, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="border-l border-white/5 bg-black/20 backdrop-blur-3xl flex flex-col overflow-hidden"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <Activity size={16} />
                  </div>
                  <h2 className="text-sm font-black text-white uppercase tracking-widest">Intelligence Stream</h2>
                </div>
                <button onClick={() => setIsActivityOpen(false)} className="text-muted-foreground hover:text-white transition-colors">
                  <LayoutGrid size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-8 space-y-8 custom-scrollbar">
                {activitySignals.map((signal, i) => (
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    key={signal.id} 
                    className="relative pl-8 border-l border-white/10"
                  >
                    <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(124,34,255,0.5)]" />
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-black text-primary uppercase tracking-widest">{signal.type.replace('_', ' ')}</span>
                      <span className="text-[8px] font-bold text-muted-foreground uppercase">{new Date(signal.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-xs font-bold text-white mb-1 leading-relaxed">
                      {signal.issueKey}: <span className="text-muted-foreground font-medium">{signal.newValue || signal.oldValue}</span>
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/30" />
                      <span className="text-[9px] font-black text-muted-foreground/60 uppercase">Unit Alpha-7 Reporting</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-8 border-t border-white/5 bg-white/[0.02]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                    <Terminal size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-white uppercase tracking-widest">System Integrity</p>
                    <p className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest">99.98% Operational</p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[99%]" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Global Status Bar */}
      <div className="h-10 bg-primary/5 border-t border-white/5 px-8 flex items-center justify-between z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Live Sync Enabled</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe size={10} className="text-muted-foreground" />
            <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">Global Nodes: 12 Active</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">Protocol: ATLAS-X9</span>
          <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">Latency: 14ms</span>
          <span className="text-[8px] font-black text-white uppercase tracking-widest">02:20:15 UTC</span>
        </div>
      </div>
    </div>
  );
}
