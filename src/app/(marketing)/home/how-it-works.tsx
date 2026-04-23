'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Search, Zap, Shield, Sparkles } from 'lucide-react';
import Image from 'next/image';

const STEPS = [
  {
    id: '01',
    tag: 'Browse Tasks',
    title: 'Explore the Right Tasks and Career Opportunities',
    description: 'Explore feed knows what you need, based on your career interests, will find you what you are searching for. And don’t worry about too many tasks, you can always save them for later.',
    image: '/assets/step1.png',
    icon: <Search className="w-5 h-5" />,
    color: '#8B5CF6',
    statLabel: 'Daily Tasks',
    statValue: '2.4k+',
    statusText: 'Active Search'
  },
  {
    id: '02',
    tag: 'Start Working',
    title: 'Work and Get Real Experience',
    description: 'Work on real-world projects from companies and get hands-on experience that matters. You will have guidance to help you finish your tasks successfully.',
    image: '/assets/step2.png',
    icon: <Zap className="w-5 h-5" />,
    color: '#3B82F6',
    statLabel: 'Success Rate',
    statValue: '98%',
    statusText: 'In Progress'
  },
  {
    id: '03',
    tag: 'Get Hired',
    title: 'Build a Winning Professional Profile',
    description: 'Every task you finish is added to your profile as verified experience. Show companies what you can actually do with a strong, data-backed portfolio.',
    image: '/assets/step3.png',
    icon: <Shield className="w-5 h-5" />,
    color: '#10B981',
    statLabel: 'Hiring Partners',
    statValue: '150+',
    statusText: 'Verified'
  },
];

export default function HowItWorks() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Context for Hyper-SaaS Depth
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Dynamic parallax transformations
  const y1 = useTransform(smoothProgress, [0, 1], [0, -200]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, 200]);
  const rotate = useTransform(smoothProgress, [0, 1], [0, 5]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % STEPS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <section id="how-it-works" ref={containerRef} className="relative w-full py-16 md:py-20 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/[0.05] to-transparent" />
      <div className="absolute -top-[20%] left-[10%] w-[40%] h-[40%] bg-violet-900/10 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-20 items-center">
          
          {/* Left Column: Logic & Flow */}
          <motion.div 
            style={{ y: y1 }}
            className="lg:col-span-5 space-y-12"
          >
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 backdrop-blur-3xl shadow-2xl"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">How it works?</span>
              </motion.div>

              <div className="space-y-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.9] mb-8 uppercase italic">
                      {STEPS[currentStep].title.split(' ').map((word, i) => (
                        <span key={i} className={i % 3 === 0 ? 'text-white' : 'text-white/20'}>
                          {word}{' '}
                        </span>
                      ))}
                    </h2>
                    <div className="flex gap-6 items-start">
                       <div className="w-1 h-20 bg-linear-to-b from-violet-500/50 to-transparent rounded-full" />
                       <p className="text-zinc-100 text-xl font-medium leading-tight tracking-tight max-w-sm">
                         {STEPS[currentStep].description}
                       </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Step Selection Grid */}
            <div className="space-y-3">
              {STEPS.map((step, i) => (
                <button
                  key={step.id}
                  onClick={() => {
                    setCurrentStep(i);
                    setIsAutoPlaying(false);
                  }}
                  className={`relative w-full group flex items-center justify-between p-8 rounded-[40px] transition-all duration-700 overflow-hidden ${
                    i === currentStep ? 'bg-white/[0.05] border-white/10 shadow-2xl' : 'bg-transparent border-transparent grayscale brightness-50'
                  } border backdrop-blur-3xl`}
                >
                  <div className="flex items-center gap-8">
                     <span className={`text-4xl font-black italic tracking-tighter ${i === currentStep ? 'text-violet-500' : 'text-white/5'}`}>
                        {step.id}
                      </span>
                      <div className="text-left">
                        <span className={`block text-xs font-black uppercase tracking-[0.5em] mb-1 ${i === currentStep ? 'text-zinc-300' : 'text-zinc-500'}`}>
                          Step {step.id}
                        </span>
                        <span className={`text-2xl font-black uppercase italic tracking-tighter ${i === currentStep ? 'text-white' : 'text-white/20'}`}>
                          {step.tag}
                        </span>
                      </div>
                  </div>
                  
                  {/* Progress Ring for AutoPlay */}
                  {i === currentStep && isAutoPlaying && (
                    <div className="relative w-8 h-8">
                       <svg className="w-full h-full -rotate-90">
                         <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/5" />
                         <motion.circle 
                          cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" className="text-violet-500"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 8, ease: "linear" }}
                        />
                       </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Visual Depth */}
          <motion.div 
            style={{ y: y2, rotateX: rotate, scale }}
            className="lg:col-span-7 relative perspective-1000"
          >
            <div className="relative aspect-video lg:aspect-square w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(20px)' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full rounded-[40px] overflow-hidden border border-white/10"
                  style={{ backgroundColor: 'var(--marketing-bg-secondary)' }}
                >
                  {/* Dynamic CSS/HTML Dashboard Mockup (Hyper-SaaS) */}
                  <div className="absolute inset-0 flex items-center justify-center p-8 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg-raised)' }}>
                    <motion.div 
                      key={`mockup-${currentStep}`}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="w-full h-full border border-white/10 rounded-2xl bg-black/50 shadow-2xl backdrop-blur-md flex flex-col overflow-hidden"
                    >
                      {/* Fake Header */}
                      <div className="h-12 border-b border-white/5 flex items-center px-4 gap-2 bg-white/[0.02]">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                        </div>
                        <div className="flex-1 flex justify-center">
                          <div className="h-4 w-32 bg-white/5 rounded-full" />
                        </div>
                      </div>
                      
                      {/* Fake Content Area based on Step */}
                      <div className="flex-1 p-6 flex gap-6">
                        
                        {/* Step 0: Browse Tasks */}
                        {currentStep === 0 && (
                          <div className="w-full flex flex-col gap-4">
                            <div className="flex justify-between items-center mb-2">
                               <div className="h-10 w-2/3 bg-white/5 border border-white/10 rounded-xl flex items-center px-4">
                                 <div className="w-4 h-4 rounded-full bg-violet-400/50 mr-3" />
                                 <div className="h-3 w-32 bg-white/10 rounded-full" />
                               </div>
                               <div className="h-10 w-10 bg-violet-500/20 rounded-xl" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              {[...Array(4)].map((_, idx) => (
                                <motion.div 
                                  key={`card-${idx}`}
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: 0.4 + idx * 0.1 }}
                                  className="p-4 border border-white/5 rounded-xl bg-white/[0.02] flex flex-col gap-3"
                                >
                                  <div className="w-8 h-8 rounded-full bg-violet-500/20 mb-2" />
                                  <div className="h-3 w-3/4 bg-white/10 rounded-full" />
                                  <div className="h-2 w-1/2 bg-white/5 rounded-full" />
                                  <div className="mt-2 flex gap-2">
                                    <div className="h-4 w-12 bg-white/5 rounded-full" />
                                    <div className="h-4 w-12 bg-white/5 rounded-full" />
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Step 1: Start Working */}
                        {currentStep === 1 && (
                          <>
                            {/* Sidebar */}
                            <div className="w-1/4 border-r border-white/5 pr-4 flex flex-col gap-3">
                              <div className="h-6 w-3/4 bg-white/10 rounded-md mb-4" />
                              {[...Array(4)].map((_, idx) => (
                                <motion.div 
                                  key={`nav-${idx}`}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.3 + idx * 0.1 }}
                                  className="h-8 w-full bg-white/5 rounded-md" 
                                />
                              ))}
                            </div>
                            
                            {/* Main Feed / Data */}
                            <div className="flex-1 flex flex-col gap-4">
                              <div className="flex justify-between items-center mb-2">
                                <div className="h-8 w-1/3 bg-white/10 rounded-md" />
                                <div className="h-8 w-24 bg-blue-500/20 rounded-md" />
                              </div>
                              
                              {/* Animated Rows / Cards */}
                              {[...Array(3)].map((_, idx) => (
                                <motion.div 
                                  key={`row-${idx}`}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.5 + idx * 0.15 }}
                                  className="p-4 border border-white/5 rounded-xl bg-white/[0.02] flex items-center gap-4"
                                >
                                  <div className="w-10 h-10 rounded-lg bg-white/5 shrink-0" />
                                  <div className="flex-1 flex flex-col gap-2">
                                    <div className="h-4 w-1/2 bg-white/10 rounded-full" />
                                    <div className="h-3 w-3/4 bg-white/5 rounded-full" />
                                  </div>
                                  <motion.div 
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ delay: 1 + idx * 0.2, duration: 0.8 }}
                                    className="w-16 h-2 bg-blue-500/50 rounded-full origin-left"
                                  />
                                </motion.div>
                              ))}
                            </div>
                          </>
                        )}

                        {/* Step 2: Get Hired */}
                        {currentStep === 2 && (
                          <div className="w-full flex flex-col gap-6">
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3 }}
                              className="flex items-center gap-6 p-4 bg-white/[0.02] border border-white/5 rounded-2xl"
                            >
                               <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/30" />
                               <div className="flex-1 flex flex-col gap-3">
                                 <div className="h-5 w-48 bg-white/10 rounded-full" />
                                 <div className="h-3 w-32 bg-white/5 rounded-full" />
                                 <div className="flex gap-2 mt-1">
                                    <div className="h-6 w-24 bg-emerald-500/20 rounded-full border border-emerald-500/30" />
                                    <div className="h-6 w-24 bg-white/5 rounded-full" />
                                 </div>
                               </div>
                            </motion.div>
                            
                            <div className="flex gap-4">
                              <motion.div 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                                className="w-1/3 flex flex-col gap-3"
                              >
                                 <div className="h-4 w-24 bg-white/10 rounded-full mb-2" />
                                 {[...Array(3)].map((_, idx) => (
                                    <div key={`skill-${idx}`} className="h-8 w-full bg-white/5 rounded-lg" />
                                 ))}
                              </motion.div>
                              <motion.div 
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 }}
                                className="flex-1 flex flex-col gap-3"
                              >
                                 <div className="h-4 w-32 bg-white/10 rounded-full mb-2" />
                                 {[...Array(2)].map((_, idx) => (
                                    <div key={`exp-${idx}`} className="h-20 w-full bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4 flex flex-col gap-2">
                                       <div className="h-3 w-1/3 bg-emerald-500/40 rounded-full" />
                                       <div className="h-2 w-3/4 bg-white/5 rounded-full" />
                                       <div className="h-2 w-1/2 bg-white/5 rounded-full" />
                                    </div>
                                 ))}
                              </motion.div>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </div>
                  
                  <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, var(--marketing-bg), transparent)' }} />
                  
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{ background: `radial-gradient(circle at 50% 50%, ${STEPS[currentStep].color}33 0%, transparent 70%)` }}
                  />

                  {/* Hyper-SaaS Dynamic Meta Overlay */}
                  <motion.div
                    initial={{ y: 40, opacity: 0, scale: 0.9 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, type: "spring", stiffness: 100, damping: 20 }}
                    className="absolute bottom-12 inset-x-12"
                  >
                    <div className="relative group/meta">
                      {/* Ambient Bloom */}
                      <div className="absolute inset-0 bg-violet-600/20 blur-[100px] rounded-full scale-150 -translate-y-1/2 opacity-0 group-hover/meta:opacity-100 transition-opacity duration-1000" />
                      
                      {/* Minimalist Visual Indicator Removed per Request */}
                      <div className="relative group/card">
                        {/* 
                           The previous status badge, icon, and KPI metrics have been removed 
                           to achieve a hyper-minimalist visual depth. 
                        */}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute -top-10 -right-10 w-40 h-40 border-t border-r border-white/5 rounded-tr-[80px]" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 border-b border-l border-white/5 rounded-bl-[80px]" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
