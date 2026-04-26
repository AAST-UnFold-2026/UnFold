'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { ArrowRight, Search, Zap, Shield, Sparkles, CheckCircle2, Star, Briefcase, Trophy } from '@/lib/icons';
import Image from 'next/image';
import { tokens } from '@/lib/design-tokens';
import MagneticButton from '../magnetic-button';

const EASE = tokens.motion.easing.default;

const STEPS = [
    {
        id: '01',
        tag: 'Browse Tasks',
        title: 'Explore our Tasks',
        description: 'Our feed is curated to match your skills.',
        icon: <Search className="w-5 h-5" />,
        color: tokens.colors.accent.DEFAULT,
        statLabel: 'Active Tasks',
        statValue: '2.4k+',
        badge: 'Smart Match'
    },
    {
        id: '02',
        tag: 'Start Working',
        title: 'Work in your tasks',
        description: 'Work on real-world tasks.',
        icon: <Zap className="w-5 h-5" />,
        color: tokens.colors.accent.DEFAULT,
        statLabel: 'Completion',
        statValue: '98%',
        badge: 'Real Impact'
    },
    {
        id: '03',
        tag: 'Get Hired',
        title: 'Find your dream job',
        description: 'Transform verified task history into a professional profile.',
        color: tokens.colors.accent.DEFAULT,
        statLabel: 'Hired Partners',
        statValue: '150+',
        badge: 'Verified'
    },
];

export default function HowItWorks() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { amount: 0.3 });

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
        if (!isAutoPlaying || !isInView) return;
        const interval = setInterval(() => {
            setCurrentStep((prev) => (prev + 1) % STEPS.length);
        }, 8000);
        return () => clearInterval(interval);
    }, [isAutoPlaying, isInView]);

    return (
        <section id="how-it-works" ref={containerRef} className="relative w-full py-32 bg-marketing-bg overflow-hidden select-none">
            {/* --- PHASE 1: SPATIAL ENVIRONMENT --- */}
            {/* Layer 1: Base */}
            <div className="absolute inset-0 bg-marketing-bg" style={{ backgroundColor: tokens.colors.marketing.base.background }} />

            {/* Layer 2: Primary Bloom */}
            <div
                className="absolute inset-0 z-10"
                style={{
                    background: `radial-gradient(circle at 20% 40%, ${tokens.colors.accent[15]} 0%, transparent 50%)`,
                }}
            />

            {/* Layer 3: Orthogonal Dot Grid */}
            <div
                className="absolute inset-0 z-20"
                style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 0.75px, transparent 0.75px)',
                    backgroundSize: '32px 32px',
                    maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)',
                }}
            />

            {/* Layer 4: Noise Texture */}
            <div
                className="absolute inset-0 z-30 opacity-[0.02]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />

            <div className="max-w-7xl mx-auto px-6 relative z-40">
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
                                <div className="w-1.5 h-1.5 rounded-full bg-[#9B4DFF] animate-pulse" />
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">How it works</span>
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
                                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-[-0.03em] leading-[1] mb-8">
                                            {STEPS[currentStep].title.split(' ').map((word, i) => {
                                                const words = STEPS[currentStep].title.split(' ');
                                                const isLast = i === words.length - 1;
                                                return (
                                                    <span key={i} className={isLast ? 'bg-gradient-to-r from-violet-400 to-violet-200 bg-clip-text text-transparent' : 'text-white'}>
                                                        {word}{' '}
                                                    </span>
                                                );
                                            })}
                                        </h2>
                                        <div className="flex gap-6 items-start">
                                            <div className="w-1 h-20 bg-linear-to-b from-[#9B4DFF]/50 to-transparent rounded-full" />
                                            <p className="text-white/40 text-xl font-medium leading-tight tracking-tight max-w-sm">
                                                {STEPS[currentStep].description}
                                            </p>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Step Selection Grid */}
                        <div className="space-y-4">
                            {STEPS.map((step, i) => (
                                <div key={step.id} className="relative">
                                    <MagneticButton intensity={10} range={100}>
                                        <button
                                            onClick={() => {
                                                setCurrentStep(i);
                                                setIsAutoPlaying(false);
                                            }}
                                            className={`relative w-full group flex items-center justify-between p-7 rounded-[24px] transition-all duration-500 overflow-hidden ${i === currentStep
                                                ? 'bg-white/[0.04] border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.4)]'
                                                : 'bg-transparent border-transparent opacity-40 hover:opacity-100'
                                                } border backdrop-blur-xl`}
                                        >
                                            <div className="flex items-center gap-6">
                                                <span className={`text-3xl font-black tracking-tighter ${i === currentStep ? 'text-[#9B4DFF]' : 'text-white/10'}`}>
                                                    {step.id}
                                                </span>
                                                <div className="text-left">
                                                    <span className={`block text-[10px] font-black uppercase tracking-[0.4em] mb-1.5 ${i === currentStep ? 'text-[#9B4DFF]/60' : 'text-white/10'}`}>
                                                        {step.badge}
                                                    </span>
                                                    <span className={`text-xl font-black tracking-tighter ${i === currentStep ? 'text-white' : 'text-white/40'}`}>
                                                        {step.tag}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Progress Ring for AutoPlay */}
                                            {i === currentStep && isAutoPlaying && (
                                                <div className="absolute right-2 w-8 h-8 pointer-events-none">
                                                    <svg className="w-full h-full -rotate-90">
                                                        <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/5" />
                                                        <motion.circle
                                                            cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9B4DFF]"
                                                            initial={{ pathLength: 0 }}
                                                            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                                                            transition={{ duration: 8, ease: "linear" }}
                                                        />
                                                    </svg>
                                                </div>
                                            )}

                                            {/* Hover Glow */}
                                            <div className="absolute inset-0 bg-linear-to-r from-[#9B4DFF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        </button>
                                    </MagneticButton>
                                </div>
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
                                    className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-marketing-surface-1"
                                >
                                    {/* Dynamic CSS/HTML Dashboard Mockup (Hyper-SaaS) */}
                                    <div className="absolute inset-0 bg-marketing-surface-2 flex items-center justify-center p-8 overflow-hidden">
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
                                                    <div className="w-full flex flex-col gap-5">
                                                        <div className="flex justify-between items-center mb-2">
                                                            <div className="h-11 w-2/3 bg-white/[0.03] border border-white/5 rounded-xl flex items-center px-4">
                                                                <Search size={14} className="text-white/20 mr-3" />
                                                                <div className="h-3 w-32 bg-white/10 rounded-full" />
                                                            </div>
                                                            <div className="flex gap-2">
                                                                <div className="h-10 w-10 bg-white/[0.03] border border-white/5 rounded-xl flex items-center justify-center text-white/20">
                                                                    <Sparkles size={16} />
                                                                </div>
                                                                <div className="h-10 px-4 bg-[#9B4DFF]/10 border border-[#9B4DFF]/20 rounded-xl flex items-center">
                                                                    <div className="h-2 w-12 bg-[#9B4DFF]/40 rounded-full" />
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-4">
                                                            {[
                                                                { label: 'Frontend Dev', icon: <Zap size={14} />, color: 'violet' },
                                                                { label: 'UX Research', icon: <Search size={14} />, color: 'blue' },
                                                                { label: 'Cloud Arch', icon: <Shield size={14} />, color: 'emerald' },
                                                                { label: 'AI Model', icon: <Sparkles size={14} />, color: 'amber' }
                                                            ].map((card, idx) => (
                                                                <motion.div
                                                                    key={`card-${idx}`}
                                                                    initial={{ opacity: 0, y: 15 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    transition={{ delay: 0.4 + idx * 0.1, ease: EASE }}
                                                                    className="p-4 border border-white/5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors flex flex-col gap-3 group"
                                                                >
                                                                    <div className="flex justify-between items-start">
                                                                        <div className="w-9 h-9 rounded-lg bg-white/[0.05] flex items-center justify-center text-white/40 group-hover:text-white/80 transition-colors">
                                                                            {card.icon}
                                                                        </div>
                                                                        <div className="h-5 w-10 bg-white/[0.05] rounded-full" />
                                                                    </div>
                                                                    <div className="space-y-2">
                                                                        <div className="h-3.5 w-3/4 bg-white/10 rounded-full" />
                                                                        <div className="h-2.5 w-1/2 bg-white/5 rounded-full" />
                                                                    </div>
                                                                    <div className="mt-2 pt-3 border-t border-white/5 flex gap-2">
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
                                                    <div className="w-full flex flex-col gap-6">
                                                        <div className="flex items-center justify-between p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-[#9B4DFF]/20 to-transparent border border-[#9B4DFF]/30 flex items-center justify-center">
                                                                    <Briefcase size={20} className="text-[#9B4DFF]" />
                                                                </div>
                                                                <div>
                                                                    <div className="h-4 w-32 bg-white/10 rounded-full mb-2" />
                                                                    <div className="h-2.5 w-48 bg-white/5 rounded-full" />
                                                                </div>
                                                            </div>
                                                            <div className="flex -space-x-2">
                                                                {[...Array(3)].map((_, i) => (
                                                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-zinc-800" />
                                                                ))}
                                                                <div className="w-8 h-8 rounded-full border-2 border-black bg-[#9B4DFF] flex items-center justify-center text-[10px] font-bold">+5</div>
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-3 gap-4">
                                                            {[
                                                                { label: 'Efficiency', value: '94%', icon: <Zap size={14} /> },
                                                                { label: 'Quality', value: 'A+', icon: <Star size={14} /> },
                                                                { label: 'Impact', value: 'High', icon: <Trophy size={14} /> }
                                                            ].map((stat, i) => (
                                                                <motion.div
                                                                    key={i}
                                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                                    animate={{ opacity: 1, scale: 1 }}
                                                                    transition={{ delay: 0.4 + i * 0.1, ease: EASE }}
                                                                    className="p-4 bg-white/[0.02] border border-white/5 rounded-xl flex flex-col gap-2"
                                                                >
                                                                    <div className="text-white/20">{stat.icon}</div>
                                                                    <div className="text-lg font-black text-white">{stat.value}</div>
                                                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40">{stat.label}</div>
                                                                </motion.div>
                                                            ))}
                                                        </div>

                                                        <div className="space-y-3">
                                                            {[...Array(2)].map((_, i) => (
                                                                <div key={i} className="p-4 bg-white/[0.02] border border-white/5 rounded-xl flex items-center gap-4">
                                                                    <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-[#9B4DFF] animate-pulse' : 'bg-white/20'}`} />
                                                                    <div className="flex-1 space-y-2">
                                                                        <div className="h-3 w-1/2 bg-white/10 rounded-full" />
                                                                        <div className="h-2 w-full bg-white/5 rounded-full" />
                                                                    </div>
                                                                    <div className="h-6 w-16 bg-white/[0.05] rounded-lg" />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Step 2: Get Hired */}
                                                {currentStep === 2 && (
                                                    <div className="w-full flex flex-col gap-6">
                                                        <div className="relative p-8 bg-linear-to-br from-[#9B4DFF]/10 to-transparent border border-[#9B4DFF]/20 rounded-3xl overflow-hidden group">
                                                            <div className="absolute top-0 right-0 p-4">
                                                                <CheckCircle2 size={24} className="text-[#9B4DFF]" />
                                                            </div>
                                                            <div className="flex items-center gap-6">
                                                                <div className="relative">
                                                                    <div className="w-24 h-24 rounded-2xl bg-zinc-800 border-2 border-white/10 overflow-hidden" />
                                                                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-[#9B4DFF] flex items-center justify-center border-4 border-black">
                                                                        <Trophy size={14} className="text-white" />
                                                                    </div>
                                                                </div>
                                                                <div className="space-y-3">
                                                                    <div className="h-5 w-48 bg-white/10 rounded-full" />
                                                                    <div className="h-3 w-32 bg-white/5 rounded-full" />
                                                                    <div className="flex gap-2 pt-1">
                                                                        {[...Array(3)].map((_, i) => (
                                                                            <div key={i} className="h-6 px-3 bg-white/[0.03] border border-white/5 rounded-full flex items-center">
                                                                                <div className="h-1.5 w-8 bg-white/20 rounded-full" />
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="mt-8 grid grid-cols-2 gap-4">
                                                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2">Verified Experience</div>
                                                                    <div className="h-4 w-full bg-[#9B4DFF]/20 rounded-full overflow-hidden">
                                                                        <motion.div
                                                                            initial={{ width: 0 }}
                                                                            animate={{ width: '85%' }}
                                                                            transition={{ delay: 0.8, duration: 1.5 }}
                                                                            className="h-full bg-[#9B4DFF]"
                                                                        />
                                                                    </div>
                                                                </div>
                                                                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl">
                                                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2">Hireability Score</div>
                                                                    <div className="text-2xl font-black text-white">9.8<span className="text-sm text-white/20">/10</span></div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="flex gap-4">
                                                            {[...Array(3)].map((_, i) => (
                                                                <div key={i} className="flex-1 p-4 bg-white/[0.02] border border-white/5 rounded-xl text-center">
                                                                    <div className="h-3 w-12 bg-white/10 rounded-full mx-auto mb-2" />
                                                                    <div className="h-2 w-8 bg-white/5 rounded-full mx-auto" />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    </div>

                                    <div className="absolute inset-0 bg-gradient-to-t from-marketing-bg via-transparent to-transparent pointer-events-none" />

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