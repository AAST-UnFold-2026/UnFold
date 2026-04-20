"use client";

import React from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { LayoutGrid, Target, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StudentDashboard() {
  return (
    <ProtectedRoute requiredRoles={["student"]}>
      <div className="min-h-screen bg-[#020008] text-white flex flex-col items-center justify-center p-6">
        {/* Minimalist Hero Section */}
        <div className="w-full max-w-2xl text-center space-y-10">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter bg-linear-to-b from-white to-white/40 bg-clip-text text-transparent">
              Student Dashboard
            </h1>
            <p className="text-slate-500 font-medium text-lg max-w-lg mx-auto">
              Your personal interface for micro-internships and skill progression.
            </p>
          </div>

          <div className="flex items-center justify-center gap-12 py-10 border-y border-white/5">
            <Stat label="Active Tasks" value="0" />
            <div className="w-px h-8 bg-white/10" />
            <Stat label="Applications" value="0" />
          </div>

          <Button className="h-16 px-10 bg-white hover:bg-slate-100 text-black font-black rounded-2xl transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] text-lg group">
            Browse New Tasks
            <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Button>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center space-y-1">
      <p className="text-3xl font-black tracking-tight">{value}</p>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">{label}</p>
    </div>
  );
}
