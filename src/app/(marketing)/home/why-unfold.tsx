'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { Github, Briefcase, Zap, ArrowUpRight } from 'lucide-react';

function BentoCard({ children, className }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 400, damping: 30, mass: 1 };
  
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    // For 3D tilt
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
    
    // For radial glow
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const background = useMotionTemplate`radial-gradient(circle 350px at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.15), transparent 80%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative rounded-3xl bg-gradient-to-br from-[#121212] to-[#0A0A0A] border border-white/5 overflow-hidden transition-colors duration-300 hover:border-white/10 shadow-2xl ${className}`}
    >
      {/* Interactive Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background,
        }}
      />
      
      {/* Content wrapper with a slight Z-translation for depth effect */}
      <div 
        className="relative z-10 h-full p-8 flex flex-col pointer-events-none"
        style={{ transform: "translateZ(30px)" }}
      >
        {children}
      </div>
    </motion.div>
  );
}

export default function WhyUnfold() {
  return (
    <section className="relative w-full py-16 md:py-20 overflow-hidden border-b border-white/5 bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-violet-500/5 border border-violet-500/10 backdrop-blur-xl">
            <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400">
              Why UnFold
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.1]">
            Bridging the gap between <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 italic">Students & Companies.</span>
          </h2>
        </div>

        {/* 3D Bento Grid perspective wrapper */}
        <div style={{ perspective: "1500px" }} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 w-full">
            
            {/* Card 1: Tall (Left) -> col-span 3, row-span 2 */}
            <BentoCard className="md:col-span-3 md:row-span-2 min-h-[400px]">
              <div className="w-14 h-14 rounded-2xl bg-[#1C1530] border border-[#2D214F] flex items-center justify-center text-violet-400 mb-8 shadow-inner">
                <Github size={28} />
              </div>
              <div className="mt-auto">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400 mb-3 block">
                  Automation
                </span>
                <h3 className="text-3xl font-bold text-white tracking-tight mb-4">
                  GitHub to ATS CV
                </h3>
                <p className="text-zinc-300 leading-relaxed max-w-md text-lg">
                  Connect your GitHub and watch as we instantly extract your projects, contributions, and skills into a professional, ATS-optimized CV.
                </p>
              </div>
            </BentoCard>

            {/* Card 2: Top Right -> col-span 2, row-span 1 */}
            <BentoCard className="md:col-span-2 min-h-[220px]">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#0F1C2E] border border-[#1E3A5F] flex items-center justify-center text-cyan-400 shadow-inner">
                  <Zap size={24} />
                </div>
                <ArrowUpRight size={20} className="text-zinc-600" />
              </div>
              <div className="mt-auto">
                <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                  Task-Based Growth
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Bridge the gap between theory and practice. Work on real-world micro-internships guided by industry mentors.
                </p>
              </div>
            </BentoCard>

            {/* Card 3: Bottom Right -> col-span 2, row-span 1 */}
            <BentoCard className="md:col-span-2 min-h-[220px]">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#0A241B] border border-[#144735] flex items-center justify-center text-emerald-400 shadow-inner">
                  <Briefcase size={24} />
                </div>
                <ArrowUpRight size={20} className="text-zinc-600" />
              </div>
              <div className="mt-auto">
                <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                  Verified Portfolio
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Every task you complete adds a verified project to your UnFold profile, showing companies exactly what you're capable of.
                </p>
              </div>
            </BentoCard>

          </div>
        </div>

      </div>
    </section>
  );
}
