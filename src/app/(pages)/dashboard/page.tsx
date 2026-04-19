"use client";

import React from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { LayoutGrid, Target, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StudentDashboard() {
  return (
    <ProtectedRoute requiredRoles={["student"]}>
      <div className="min-h-screen bg-[#020008] text-white p-8 pt-24 pb-20 flex flex-col items-center justify-center">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="relative inline-flex p-6 rounded-[32px] bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-4 overflow-hidden group">
            <div className="absolute inset-0 bg-violet-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <LayoutGrid size={40} className="relative z-10" />
          </div>
          
          <div className="space-y-3">
            <h1 className="text-4xl font-black tracking-tighter">Student Dashboard</h1>
            <p className="text-slate-500 font-medium leading-relaxed">
              This is a prototype of your command center. In the next phase, you'll be able to track your active tasks, manage applications, and view your skill progression here.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-left space-y-2">
              <Clock size={16} className="text-violet-500" />
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-600">Active Tasks</p>
              <p className="text-2xl font-black">0</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-left space-y-2">
              <Target size={16} className="text-cyan-500" />
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-600">Applied</p>
              <p className="text-2xl font-black">0</p>
            </div>
          </div>

          <Button className="w-full h-14 bg-white hover:bg-slate-100 text-black font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(255,255,255,0.1)]">
            Explore Opportunities
            <ArrowUpRight size={20} />
          </Button>
        </div>
      </div>
    </ProtectedRoute>
  );
}
