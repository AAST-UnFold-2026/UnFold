"use client";

import React from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { User, Building2, MapPin, Globe, Mail, Phone, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CompanyProfile() {
  return (
    <ProtectedRoute requiredRoles={["company"]}>
      <div className="min-h-screen bg-[#020008] text-white p-8 pt-24 pb-20">
        <div className="relative z-10 max-w-5xl mx-auto space-y-12">
          {/* Header Mock */}
          <div className="relative h-64 rounded-[40px] overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-linear-to-br from-cyan-600/20 to-violet-600/20 backdrop-blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(6,182,212,0.1),transparent)]" />
            
            <div className="absolute -bottom-16 left-12 flex items-end gap-8">
              <div className="w-32 h-32 rounded-3xl bg-[#020008] border-4 border-[#020008] shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-linear-to-br from-white/10 to-white/5 flex items-center justify-center">
                  <Building2 size={48} className="text-white/20" />
                </div>
              </div>
              <div className="pb-20">
                <h1 className="text-4xl font-black tracking-tighter mb-2">Company Profile Mock</h1>
                <p className="text-slate-400 font-medium flex items-center gap-2">
                  <MapPin size={14} className="text-cyan-400" />
                  San Francisco, CA • Professional Services
                </p>
              </div>
            </div>
            
            <Button className="absolute bottom-8 right-8 bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-xl rounded-2xl h-12 px-6 font-black text-xs uppercase tracking-widest flex items-center gap-2">
              <Edit3 size={16} />
              Edit Profile
            </Button>
          </div>

          {/* Content Grid Mock */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="p-8 rounded-[32px] bg-white/[0.02] border border-white/5 space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Corporate Details</h3>
                <div className="space-y-4">
                  <DetailItem icon={<Globe size={16} />} label="Website" value="www.company.com" />
                  <DetailItem icon={<Mail size={16} />} label="Email" value="hr@company.com" />
                  <DetailItem icon={<Phone size={16} />} label="Contact" value="+1 (555) 000-0000" />
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2 space-y-6">
              <div className="p-10 rounded-[32px] bg-white/[0.02] border border-white/5">
                <h3 className="text-xl font-black tracking-tight mb-6">About the Company</h3>
                <p className="text-slate-400 leading-relaxed font-medium">
                  This is a prototype of the company profile page. In the final version, companies will be able to showcase their mission, team, and active micro-internship opportunities here. The design follows the "Industrial Luxury" aesthetic with refined glassmorphism and weighted typography.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function DetailItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="p-2 rounded-xl bg-white/5 text-slate-400">
        {icon}
      </div>
      <div>
        <p className="text-[9px] font-black uppercase tracking-widest text-slate-600 leading-none mb-1">{label}</p>
        <p className="text-sm font-bold text-white/80">{value}</p>
      </div>
    </div>
  );
}
