'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { gsap } from '../_lib/gsap-init';
import { motion, AnimatePresence } from 'framer-motion';

const TESTIMONIALS = [
  {
    id: 1,
    content: "UnFold completely changed my career trajectory. I went from being a student with zero experience to having a portfolio full of real-world tasks that companies actually value. I secured my first junior role because of the micro-internships I completed here.",
    author: "Sara Ahmed",
    role: "Junior Frontend Developer",
    company: "Vodafone Egypt",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: 2,
    content: "As a hiring manager, UnFold is a game-changer. The verification system for micro-tasks is much more reliable than a standard resume. We've hired three students through the platform, and their performance has been outstanding from day one.",
    author: "Omar Khaled",
    role: "Engineering Manager",
    company: "Swvl",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: 3,
    content: "The gamification aspect kept me motivated. Earning badges and XP for completing real tasks made learning feel like a game, but with real-world rewards. The community feedback on my code was invaluable for my growth as a backend engineer.",
    author: "Laila Youssef",
    role: "Backend Intern",
    company: "Microsoft",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  const next = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    // Word-by-word reveal for the quote
    const words = quoteRef.current?.querySelectorAll('.quote-word');
    if (words) {
      gsap.fromTo(words,
        { opacity: 0, y: 10, filter: 'blur(5px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.02, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [index]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ backgroundColor: 'var(--marketing-bg)' }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/[0.03] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="gsap-reveal inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-violet-500/[0.06] border border-violet-500/[0.1] backdrop-blur-xl mb-6">
            <Star className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-violet-400">Success Stories</span>
          </div>
          <h2 className="gsap-reveal text-4xl md:text-6xl font-black text-white tracking-[-0.04em]">
            Trusted by the next generation.
          </h2>
        </div>

        <div className="relative min-h-[450px] flex items-center justify-center perspective-section">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, rotateY: 20, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -20, x: -50, scale: 1.05 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl preserve-3d"
            >
              <div className="relative p-10 md:p-16 rounded-[40px] bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm overflow-hidden flex flex-col md:flex-row gap-12 items-center md:items-start group">
                <Quote className="absolute top-10 left-10 w-24 h-24 text-white/[0.02] -z-10" />

                {/* Avatar & Info */}
                <div className="shrink-0 flex flex-col items-center text-center md:text-left md:items-start">
                  <div className="relative w-32 h-32 rounded-3xl overflow-hidden border-2 border-white/10 p-1 mb-6 rotate-[-3deg] group-hover:rotate-0 transition-transform duration-700">
                    <Image
                      src={TESTIMONIALS[index].avatar}
                      alt={TESTIMONIALS[index].author}
                      fill
                      className="object-cover rounded-2xl"
                    />
                  </div>
                  <div className="h-px w-12 bg-violet-500/30 mb-4" />
                  <h4 className="text-xl font-bold text-white mb-1">{TESTIMONIALS[index].author}</h4>
                  <p className="text-sm text-zinc-400 font-medium">{TESTIMONIALS[index].role}</p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-violet-400/80 mt-1">@{TESTIMONIALS[index].company}</p>
                </div>

                {/* Quote Content */}
                <div className="flex-1">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div ref={quoteRef} className="text-2xl md:text-3xl font-bold text-white leading-tight mb-8">
                    {TESTIMONIALS[index].content.split(' ').map((word, i) => (
                      <span key={i} className="quote-word inline-block mr-2">{word}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute -bottom-16 md:bottom-auto md:-right-8 flex md:flex-col gap-4">
            <button
              onClick={prev}
              className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white hover:bg-white/[0.08] hover:border-violet-500/30 transition-all active:scale-90"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center hover:bg-violet-500 hover:text-white transition-all active:scale-90 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-3 mt-32">
          {TESTIMONIALS.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-500 ${index === i ? 'w-12 bg-violet-500' : 'w-4 bg-white/10'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}