'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BrainCircuit, Rocket, ArrowRight, Bot } from 'lucide-react';
import Link from 'next/link';

export default function RecommendedTasksPage() {
  return (
    <div className="min-h-screen bg-[#FBF9FF] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(#842DFF 1.5px, transparent 1.5px)',
        backgroundSize: '32px 32px'
      }} />
      
      <div className="max-w-2xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="mb-12 inline-block"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-[#842DFF] blur-3xl opacity-20 animate-pulse" />
            <div className="bg-white p-8 rounded-[40px] shadow-2xl shadow-purple-500/10 border border-[#842DFF]/10 relative">
              <Bot className="w-20 h-20 text-[#842DFF]" strokeWidth={1.5} />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute -top-2 -right-2 bg-[#3B1473] p-3 rounded-2xl shadow-lg"
              >
                <BrainCircuit className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#842DFF]/10 text-[#842DFF] text-[11px] font-black uppercase tracking-[2px] mb-6">
            <Sparkles size={12} />
            AI-Powered Matching
          </div>
          
          <h1 className="text-5xl font-black text-[#3B1473] tracking-tight mb-6">
            Recommended <span className="text-[#842DFF]">Just for You</span>
          </h1>
          
          <p className="text-[#3B1473]/50 text-lg font-medium mb-12 leading-relaxed">
            Our AI is currently analyzing your profile, skills, and preferences to curate a personalized selection of high-impact tasks. 
            <br className="hidden md:block" />
            Check back soon for opportunities tailored to your growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/student/tasks"
              className="px-10 py-5 rounded-[24px] bg-[#3B1473] text-white font-black uppercase tracking-[2px] text-xs hover:bg-[#842DFF] transition-all shadow-xl shadow-purple-900/20 flex items-center gap-3 group"
            >
              Browse All Tasks
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              href="/student/profile"
              className="px-10 py-5 rounded-[24px] bg-white border-2 border-[#842DFF]/10 text-[#3B1473] font-black uppercase tracking-[2px] text-xs hover:border-[#842DFF] hover:text-[#842DFF] transition-all shadow-sm flex items-center gap-3"
            >
              Complete Profile
              <Rocket size={16} />
            </Link>
          </div>
        </motion.div>

        {/* Feature list */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { label: "Skill-Based", sub: "Matches your tech stack" },
            { label: "Career Path", sub: "Aligned with your goals" },
            { label: "High Growth", sub: "Maximum learning impact" }
          ].map((f, i) => (
            <div key={i} className="text-left p-6 rounded-3xl bg-white border border-[#842DFF]/5">
              <div className="text-[10px] font-black uppercase tracking-widest text-[#842DFF] mb-1">{f.label}</div>
              <div className="text-[#3B1473] font-bold text-sm">{f.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
