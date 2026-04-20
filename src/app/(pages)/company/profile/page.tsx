"use client";

import React from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { User, Building2, MapPin, Globe, Mail, Phone, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CompanyProfile() {
  return (
    <ProtectedRoute requiredRoles={["company"]}>
      <div className="min-h-screen bg-[#020008] text-white p-8 pt-32 pb-20">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Minimalist Header */}
          <div className="flex flex-col md:flex-row items-center md:items-end gap-10">
            <div className="w-32 h-32 rounded-[40px] bg-linear-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center shadow-2xl">
              <Building2 size={48} className="text-white/20" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-2">
              <h1 className="text-5xl font-black tracking-tighter">Corporate Profile</h1>
              <p className="text-slate-500 font-medium text-lg">San Francisco, CA • Professional Services</p>
            </div>
            <Button className="h-14 px-8 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-bold transition-all">
              Edit Profile
            </Button>
          </div>

          {/* Clean Content Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-10 border-t border-white/5">
            <div className="space-y-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Our Mission</h3>
              <p className="text-slate-400 leading-relaxed text-lg font-medium">
                This is a refined prototype of your company's presence on UnFold. We prioritize clarity, weighted typography, and ambient space to ensure your brand feels premium to prospective talent.
              </p>
            </div>
            
            <div className="space-y-8">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">Direct Contact</h3>
              <div className="grid grid-cols-1 gap-6">
                <DetailItem label="Corporate Email" value="hr@unfold.io" />
                <DetailItem label="Website" value="unfold.io" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-[9px] font-black uppercase tracking-widest text-slate-700">{label}</p>
      <p className="text-lg font-bold text-white/80">{value}</p>
    </div>
  );
}
