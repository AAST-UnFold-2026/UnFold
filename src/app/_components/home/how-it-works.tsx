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
    <section ref={containerRef} className="relative w-full py-64 bg-[#020203] overflow-hidden">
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
                    <h2 className="text-7xl md:text-8xl font-black text-white tracking-tighter leading-[0.8] mb-10 uppercase italic">
                      {STEPS[currentStep].title.split(' ').map((word, i) => (
                        <span key={i} className={i % 3 === 0 ? 'text-white' : 'text-white/20'}>
                          {word}{' '}
                        </span>
                      ))}
                    </h2>
                    <div className="flex gap-6 items-start">
                       <div className="w-1 h-20 bg-linear-to-b from-violet-500/50 to-transparent rounded-full" />
                       <p className="text-white/40 text-xl font-medium leading-tight tracking-tight max-w-sm">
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
                        <span className={`block text-[10px] font-black uppercase tracking-[0.5em] mb-1 ${i === currentStep ? 'text-white/40' : 'text-white/10'}`}>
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
                  className="relative w-full h-full rounded-[40px] overflow-hidden border border-white/10 bg-[#070708]"
                >
                  <Image
                    src={STEPS[currentStep].image}
                    alt=""
                    fill
                    className="object-cover opacity-60 mix-blend-luminosity grayscale group-hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#020203] via-transparent to-transparent" />
                  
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
