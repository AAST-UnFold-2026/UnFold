'use client';

import React, { useRef, useEffect } from 'react';
import { ArrowRight, Sparkles, Rocket } from 'lucide-react';
import MagneticButton from '@/app/(marketing)/_components/magnetic-button';
import { playClick } from '@/utils/audio';
import { gsap, ScrollTrigger } from '../_lib/gsap-init';

export default function BottomCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scrub entrance: Scale & Lift
      gsap.fromTo(contentRef.current,
        { scale: 0.85, y: 100, opacity: 0, rotateX: 10 },
        {
          scale: 1, y: 0, opacity: 1, rotateX: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'top 30%',
            scrub: 1,
          }
        }
      );

      // 2. Nebula/Orb Parallax
      gsap.to(orbRef.current, {
        y: -100,
        x: 50,
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: 2,
        }
      });

      // 3. Button Pulse on Visibility
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 50%',
        onEnter: () => {
          gsap.fromTo('.cta-ripple',
            { scale: 0.5, opacity: 0.5 },
            { scale: 2.5, opacity: 0, duration: 2, repeat: -1, ease: 'power2.out' }
          );
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-40 overflow-hidden perspective-section"
      style={{ backgroundColor: 'var(--marketing-bg)' }}
    >
      {/* Background Nebula */}
      <div
        ref={orbRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] opacity-[0.07] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,1) 0%, rgba(34,211,238,0.5) 50%, transparent 70%)',
          filter: 'blur(120px)',
        }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div
          ref={contentRef}
          className="relative p-12 md:p-24 rounded-[60px] bg-white/[0.02] border border-white/[0.08] backdrop-blur-xl overflow-hidden text-center shadow-2xl preserve-3d"
        >
          {/* Animated light rays */}
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-violet-500/20 to-transparent rotate-[15deg]" />
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent rotate-[-15deg]" />

          <div className="relative z-10 inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-12 shadow-inner">
            <Rocket size={16} className="text-violet-400 animate-bounce" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-300">
              Your future is waiting
            </span>
          </div>

          <h2 className="relative z-10 text-5xl md:text-8xl font-black text-white tracking-[-0.04em] leading-[0.9] mb-12">
            Ready to <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-white to-emerald-400 animate-shimmer-text">Unfold Your Potential?</span>
          </h2>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <MagneticButton intensity={30}>
              <div className="relative">
                <div className="cta-ripple absolute inset-0 rounded-full bg-white/20 pointer-events-none" />
                <button
                  onClick={() => {
                    playClick();
                    window.location.href = '/auth/register';
                  }}
                  className="group relative h-[72px] pl-10 pr-3 rounded-full bg-white text-black font-black text-sm tracking-widest overflow-hidden transition-all duration-500 hover:shadow-[0_0_80px_rgba(255,255,255,0.2)] flex items-center gap-8 active:scale-[0.96]"
                >
                  <span>GET STARTED NOW</span>
                  <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-violet-600 transition-colors duration-500">
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </MagneticButton>

            <MagneticButton intensity={15}>
              <button
                onClick={() => {
                  playClick();
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="h-[72px] px-10 rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] text-white font-bold text-sm tracking-widest hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-500 flex items-center gap-3"
              >
                <span>BOOK A DEMO</span>
                <Sparkles size={16} className="text-zinc-500" />
              </button>
            </MagneticButton>
          </div>

          <p className="relative z-10 mt-12 text-zinc-500 text-sm font-medium">
            Join 1,200+ students already unfolding their careers. No credit card required.
          </p>
        </div>
      </div>

      {/* Decorative stars in background */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            opacity: Math.random() * 0.5,
          }}
        />
      ))}
    </section>
  );
}
