'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useMotionValue, useSpring, useTransform, animate, PanInfo } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Zap, ChevronLeft, ChevronRight, Sparkles, ArrowRight, MousePointer2, CircleDot, MapPin, Clock } from '@/lib/icons';
import { tokens } from '@/lib/design-tokens';

const EASE = tokens.motion.easing.default;

interface CardItem {
    id: number;
    title: string;
    company: string;
    companyLogo: string;
    location: string;
    timeAgo: string;
    status: 'open' | 'closed';
    accentColor: string;
    image: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    matchPercentage: number;
    skills: string[];
    price: string;
    category: string;
}

const cards: CardItem[] = [
    {
        id: 1,
        title: 'Design Landing Page Mockup',
        company: 'Accenture',
        companyLogo: '/assets/Accenture_logo.svg',
        location: 'London, UK',
        timeAgo: '55m ago',
        status: 'open',
        accentColor: 'var(--marketing-primary)',
        image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=100',
        difficulty: 'intermediate',
        matchPercentage: 94,
        skills: ['UI Design', 'Figma', 'Prototyping'],
        price: '$2.5k',
        category: 'Design'
    },
    {
        id: 2,
        title: 'AI Data Cleaning & Training',
        company: 'AWS',
        companyLogo: '/assets/Amazon_Web_Services_Logo.svg',
        location: 'Seattle, US',
        timeAgo: '2h ago',
        status: 'open',
        accentColor: 'var(--marketing-primary)',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=100',
        difficulty: 'advanced',
        matchPercentage: 88,
        skills: ['Python', 'PyTorch', 'SQL'],
        price: '$4.8k',
        category: 'AI / ML'
    },
    {
        id: 3,
        title: 'Mobile Banking Experience',
        company: 'CIB',
        companyLogo: '/assets/Cib_Logo.svg',
        location: 'Cairo, EG',
        timeAgo: '5h ago',
        status: 'open',
        accentColor: 'var(--marketing-primary)',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=100',
        difficulty: 'intermediate',
        matchPercentage: 91,
        skills: ['React Native', 'Fintech'],
        price: '$3.2k',
        category: 'Mobile'
    },
    {
        id: 4,
        title: 'Cloud Security Audit',
        company: 'Google',
        companyLogo: '/assets/Google_2015_logo.svg',
        location: 'Mountain View, US',
        timeAgo: '12h ago',
        status: 'open',
        accentColor: 'var(--marketing-primary)',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=100',
        difficulty: 'advanced',
        matchPercentage: 76,
        skills: ['GCP', 'Terraform', 'Security'],
        price: '$6.5k',
        category: 'Cloud'
    },
    {
        id: 5,
        title: 'Network Optimization',
        company: 'Vodafone',
        companyLogo: '/assets/Vodafone_Logo.svg',
        location: 'Newbury, UK',
        timeAgo: '1d ago',
        status: 'open',
        accentColor: 'var(--marketing-primary)',
        image: 'https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&w=1200&q=100',
        difficulty: 'beginner',
        matchPercentage: 98,
        skills: ['5G', 'Python', 'Analysis'],
        price: '$1.8k',
        category: 'Network'
    }
];

export default function LatestTasks() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section id="latest-tasks" className="relative w-full py-16 bg-marketing-bg overflow-hidden">
            {/* Premium Divider */}
            <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
            {/* Background Orbs */}
            <div className="absolute top-0 right-[20%] w-[600px] h-[600px] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-[10%] w-[600px] h-[600px] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none" />

            {/* Unified Dot Pattern */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '48px 48px'
                }}
            />

            {/* Noise Layer */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.02] mix-blend-overlay pointer-events-none">
                <filter id="noise">
                    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                </filter>
                <rect width="100%" height="100%" filter="url(#noise)" />
            </svg>

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">

                {/* Header - Enterprise Clean */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 mb-10 md:mb-20"
                >
                    <div className="space-y-3 md:space-y-4">
                        <div className="inline-flex items-center gap-2 md:gap-2.5 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/[0.03] border border-white/[0.08]">
                            <CircleDot size={10} className="text-accent animate-pulse md:w-3 md:h-3" />
                            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-500">Live Feed</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-[-0.03em] leading-[1]">
                            Latest
                            <span className="bg-gradient-to-r from-violet-400 to-violet-200 bg-clip-text text-transparent"> Tasks</span>
                        </h2>
                    </div>
                    <div className="max-w-sm">
                        <p className="text-zinc-400 text-sm md:text-lg font-medium leading-relaxed">
                            Tasks from verified teams. Curated from your real-world performance metrics.
                        </p>
                    </div>
                </motion.div>

                {/* High-Density Feed (Linear/Stripe Style) */}
                <div className="flex flex-col gap-3">
                    {cards.map((card, idx) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, ease: EASE }}
                            onMouseEnter={() => {
                                setHoveredId(card.id);
                                import('@/utils/audio').then(m => m.playTick());
                            }}
                            onMouseLeave={() => setHoveredId(null)}
                            className="group relative w-full rounded-2xl md:rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col md:flex-row md:items-center justify-between p-4 md:p-6 gap-4 md:gap-6"
                        >
                            {/* Dynamic Accent Line */}
                            <div
                                className="absolute left-0 top-0 bottom-0 w-1 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                style={{ backgroundColor: card.accentColor }}
                            />

                            {/* Left: Company & Title */}
                            <div className="flex items-center gap-3 md:gap-6 md:w-1/3 min-w-0">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-2 md:p-2.5 relative shrink-0">
                                    <Image src={card.companyLogo} alt={card.company} fill className="object-contain p-2 md:p-2.5" />
                                </div>
                                <div className="min-w-0">
                                    <h3 className="text-sm md:text-lg font-bold text-white tracking-tight mb-0.5 md:mb-1 truncate">{card.title}</h3>
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 md:gap-3 text-[10px] md:text-xs font-medium text-white/40">
                                        <span>{card.company}</span>
                                        <span className="w-1 h-1 rounded-full bg-white/20" />
                                        <span className="flex items-center gap-1"><MapPin size={10} className="md:w-3 md:h-3" /> {card.location}</span>
                                        <span className="w-1 h-1 rounded-full bg-white/20 hidden md:inline-block" />
                                        <span className="hidden md:flex items-center gap-1"><Clock size={12} /> {card.timeAgo}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Center: Skills & Match */}
                            <div className="hidden md:flex flex-col gap-3 md:w-1/3">
                                <div className="flex flex-wrap gap-2">
                                    {card.skills.map(skill => (
                                        <span key={skill} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] font-bold text-white/60 tracking-[0.4em] uppercase">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Meta & CTA */}
                            <div className="flex items-center justify-between md:justify-end gap-6 md:gap-12 md:w-1/3 relative">
                                <div className="flex flex-col items-start md:items-end gap-0.5 md:gap-1">
                                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/30">Budget</span>
                                    <span className="text-base md:text-xl font-black font-display text-white tracking-tight">{card.price}</span>
                                </div>

                                {/* On mobile: always-visible Apply button. On desktop: slides in on hover. */}
                                <button
                                    onClick={(e) => { e.stopPropagation(); import('@/utils/audio').then(m => m.playClick()); }}
                                    className="md:hidden h-9 px-4 rounded-lg bg-white text-black text-[10px] font-black tracking-[0.3em] uppercase flex items-center gap-1.5 active:scale-95 z-10"
                                >
                                    Apply <ArrowRight size={12} />
                                </button>

                                <div className="hidden md:flex relative w-24 h-10 items-center justify-end">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); import('@/utils/audio').then(m => m.playClick()); }}
                                        className="absolute right-0 h-10 px-5 rounded-lg bg-white text-black text-[10px] font-black tracking-[0.4em] uppercase flex items-center gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hover:scale-105 active:scale-95 z-10"
                                    >
                                        Apply <ArrowRight size={14} />
                                    </button>

                                    <div className="absolute right-0 opacity-100 group-hover:opacity-0 group-hover:-translate-x-4 transition-all duration-300 text-white/20">
                                        <ChevronRight size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* Subtle hover glow */}
                            <div
                                className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 blur-[80px] opacity-0 group-hover:opacity-20 pointer-events-none transition-opacity duration-700"
                                style={{ backgroundColor: card.accentColor }}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* View All */}
                <div className="mt-16 flex justify-center">
                    <Link href="/student/tasks" className="group text-[10px] font-black text-zinc-500 hover:text-white uppercase tracking-[0.4em] transition-colors flex items-center gap-2">
                        View All Opportunities <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
