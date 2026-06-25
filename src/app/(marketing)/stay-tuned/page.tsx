"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowLeft, Construction } from '@/lib/icons';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function StayTunedPage() {
  return (
    <div className="relative min-h-screen w-full bg-marketing-bg flex items-center justify-center p-6 overflow-hidden text-white">
      {/* Background radial glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-violet-600/5 blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-500/5 blur-[100px] translate-y-1/4 -translate-x-1/4" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative z-10 w-full max-w-xl text-center"
      >
        {/* Animated Construction Icon */}
        <div className="flex justify-center mb-8">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl relative"
          >
            <Construction size={48} className="text-violet-400" />
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-1 -right-1"
            >
              <Sparkles size={16} className="text-violet-300" />
            </motion.div>
          </motion.div>
        </div>

        {/* Title */}
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tighter mb-6 uppercase">
          Under{" "}
          <span className="bg-linear-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
            Construction.
          </span>
        </h1>

        {/* Description */}
        <p className="text-zinc-400 text-lg font-medium leading-relaxed mb-10 max-w-md mx-auto">
          We're hard at work building this section of UnFold. Stay tuned for expert-curated blogs, extensive resources, mentorship modules, and more features launching soon!
        </p>

        {/* Return CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-3 px-8 h-14 rounded-full bg-white text-black font-black transition-all hover:bg-zinc-100 shadow-[0_10px_30px_rgba(255,255,255,0.1)] active:scale-[0.98] uppercase tracking-widest text-xs"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Go to Homepage
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
