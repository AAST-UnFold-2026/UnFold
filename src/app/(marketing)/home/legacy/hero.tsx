'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import MagneticButton from '@/app/(marketing)/_components/magnetic-button';
import { playClick } from '@/utils/audio';
import { gsap, ScrollTrigger } from '../_lib/gsap-init';

/* ──────────────────────── Constants ──────────────────────── */
const EASE = [0.16, 1, 0.3, 1] as const;

/* ──────────────────────── Floating Geometric Shapes ──────────────────────── */
function FloatingShapes() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden preserve-3d" style={{ perspective: '800px' }}>
      {/* Hexagon wireframe */}
      <div
        className="absolute top-[15%] left-[8%] w-24 h-24 border border-violet-500/[0.07] animate-float-3d"
        style={{
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          animationDelay: '0s',
          transformStyle: 'preserve-3d',
        }}
      />
      {/* Triangle wireframe */}
      <div
        className="absolute top-[25%] right-[12%] w-16 h-16 border border-cyan-400/[0.06] animate-float-3d"
        style={{
          clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
          animationDelay: '2s',
          transformStyle: 'preserve-3d',
        }}
      />
      {/* Diamond */}
      <div
        className="absolute bottom-[30%] left-[15%] w-12 h-12 border border-violet-400/[0.05] rotate-45 animate-float-gentle"
        style={{ animationDelay: '1s' }}
      />
      {/* Circle */}
      <div
        className="absolute top-[60%] right-[8%] w-20 h-20 rounded-full border border-white/[0.04] animate-float-gentle"
        style={{ animationDelay: '3s' }}
      />
      {/* Cross */}
      <div className="absolute bottom-[20%] right-[20%] animate-float-3d" style={{ animationDelay: '1.5s' }}>
        <div className="w-8 h-[1px] bg-violet-500/[0.08]" />
        <div className="w-[1px] h-8 bg-violet-500/[0.08] absolute top-[-15px] left-[15px]" />
      </div>
    </div>
  );
}

/* ──────────────────────── Aurora Background (mouse-reactive) ──────────────────────── */
function AuroraBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 30, damping: 40 });
  const smoothY = useSpring(mouseY, { stiffness: 30, damping: 40 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 100);
      mouseY.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, [mouseX, mouseY]);

  const bg1 = useMotionTemplate`radial-gradient(900px circle at ${smoothX}% ${smoothY}%, rgba(139,92,246,0.15), transparent 50%)`;
  const bg2 = useMotionTemplate`radial-gradient(600px circle at ${smoothX}% ${smoothY}%, rgba(6,182,212,0.08), transparent 60%)`;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <motion.div className="absolute inset-0" style={{ background: bg1 }} />
      <motion.div className="absolute inset-0" style={{ background: bg2 }} />

      {/* Fixed ambient glows */}
      <div className="absolute top-[-20%] left-[15%] w-[600px] h-[600px] bg-violet-600/[0.12] rounded-full blur-[160px] animate-pulse-glow" />
      <div className="absolute top-[-10%] right-[10%] w-[500px] h-[500px] bg-cyan-600/[0.08] rounded-full blur-[140px] animate-pulse-glow delay-1000" />
      <div className="absolute bottom-[-10%] left-[40%] w-[700px] h-[700px] bg-violet-800/[0.06] rounded-full blur-[180px] animate-pulse-glow delay-2000" />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      {/* Dashed grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
}

/* ──────────────────────── Sparkle Field Canvas ──────────────────────── */
function SparkleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const COUNT = Math.min(120, Math.floor(width / 12));
    const stars = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.3,
      opacity: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.002 + Math.random() * 0.006,
      isAccent: Math.random() < 0.15,
    }));

    let t = 0;
    let raf: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      t++;
      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
        const alpha = s.opacity * (0.3 + 0.7 * twinkle);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.isAccent ? 'rgba(167, 139, 250, 1)' : 'rgba(255, 255, 255, 1)';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-[1]" style={{ mixBlendMode: 'screen' }} />;
}

/* ──────────────────────── HERO ──────────────────────── */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const gradientLineRef = useRef<HTMLSpanElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  /* ── GSAP: Load animation (per-character stagger) ─────── */
  useEffect(() => {
    if (!headlineRef.current || !gradientLineRef.current) return;

    const ctx = gsap.context(() => {
      // Split headline line 1 text into characters
      const line1 = headlineRef.current!.querySelector('[data-line="1"]') as HTMLElement;
      const line2 = gradientLineRef.current!;

      if (!line1 || !line2) return;

      // Wrap characters for line 1
      const text1 = line1.textContent || '';
      line1.textContent = '';
      line1.setAttribute('aria-label', text1);
      const chars1: HTMLSpanElement[] = [];
      for (const char of text1) {
        if (char === ' ') {
          line1.appendChild(document.createTextNode('\u00A0'));
          continue;
        }
        const span = document.createElement('span');
        span.style.display = 'inline-block';
        span.style.willChange = 'transform, opacity';
        span.textContent = char;
        span.setAttribute('aria-hidden', 'true');
        line1.appendChild(span);
        chars1.push(span);
      }

      // Wrap characters for line 2
      const text2 = line2.textContent || '';
      line2.textContent = '';
      line2.setAttribute('aria-label', text2);
      const chars2: HTMLSpanElement[] = [];
      for (const char of text2) {
        if (char === ' ') {
          line2.appendChild(document.createTextNode('\u00A0'));
          continue;
        }
        const span = document.createElement('span');
        span.style.display = 'inline-block';
        span.style.willChange = 'transform, opacity';
        span.textContent = char;
        span.setAttribute('aria-hidden', 'true');
        line2.appendChild(span);
        chars2.push(span);
      }

      // Animate badge
      gsap.fromTo(badgeRef.current,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power4.out', delay: 0.2 }
      );

      // Animate line 1 chars
      gsap.fromTo(chars1,
        { y: '110%', rotateX: -80, opacity: 0 },
        {
          y: 0, rotateX: 0, opacity: 1,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.03,
          delay: 0.4,
        }
      );

      // Animate line 2 chars (gradient line)
      gsap.fromTo(chars2,
        { y: '110%', rotateX: -80, opacity: 0 },
        {
          y: 0, rotateX: 0, opacity: 1,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.03,
          delay: 0.7,
        }
      );

      // Animate sub-headline
      gsap.fromTo(subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out', delay: 1.0 }
      );

      // Animate CTAs
      gsap.fromTo(ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power4.out', delay: 1.2 }
      );

      // Animate scroll indicator
      gsap.fromTo(scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 1.8 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── GSAP: Scroll-driven exit (3D dissolve) ──────────── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!contentRef.current || !sectionRef.current) return;

      // Main content: scale down, blur, fade, push back in Z
      gsap.to(contentRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
        scale: 0.88,
        opacity: 0,
        y: 200,
        filter: 'blur(16px)',
        ease: 'none',
      });

      // Parallax the sparkle canvas faster
      const canvas = sectionRef.current!.querySelector('canvas');
      if (canvas) {
        gsap.to(canvas, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
          y: -150,
          ease: 'none',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100vh] flex flex-col items-center justify-center pt-[calc(72px+4rem)] pb-20 overflow-x-clip"
    >
      {/* Layered Background */}
      <AuroraBackground />
      <SparkleField />
      <FloatingShapes />

      {/* Beam line accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-[40vh] bg-gradient-to-b from-violet-500/40 via-violet-500/10 to-transparent z-[2]" />
      <div className="absolute top-[15vh] left-[20%] w-px h-[25vh] bg-gradient-to-b from-cyan-400/20 to-transparent z-[2] rotate-[15deg]" />
      <div className="absolute top-[10vh] right-[25%] w-px h-[30vh] bg-gradient-to-b from-violet-400/15 to-transparent z-[2] rotate-[-10deg]" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto px-6 text-center perspective-hero"
      >
        {/* Floating Badge */}
        <div ref={badgeRef} className="opacity-0 inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl mb-14 shadow-[0_0_40px_rgba(139,92,246,0.08)]">
          <Sparkles size={13} className="text-violet-400" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-300">
            Micro-Internships. Evolved.
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>

        {/* Headline — GSAP per-character 3D reveal */}
        <h1
          ref={headlineRef}
          className="text-6xl md:text-8xl lg:text-[7rem] font-black tracking-[-0.04em] text-white leading-[0.95] mb-10 preserve-3d"
          style={{ perspective: '1000px' }}
        >
          <div className="overflow-hidden">
            <span data-line="1" className="block">Your career,</span>
          </div>
          <div className="overflow-hidden">
            <span
              ref={gradientLineRef}
              className="block bg-clip-text text-transparent animate-shimmer-text"
              style={{
                backgroundImage: 'linear-gradient(135deg, #e0e0e0 0%, #a78bfa 35%, #67e8f9 65%, #e0e0e0 100%)',
              }}
            >
              unfolded.
            </span>
          </div>
        </h1>

        {/* Sub-headline */}
        <p
          ref={subRef}
          className="opacity-0 max-w-2xl mx-auto text-lg md:text-xl text-zinc-300 font-medium leading-relaxed mb-14"
        >
          The bridge between <span className="text-white font-semibold">&quot;Student&quot;</span> and{' '}
          <span className="text-white font-semibold">&quot;Senior.&quot;</span> Tackle real-world tasks
          from the world&apos;s best engineering teams and turn your potential into a{' '}
          <span
            className="font-bold bg-clip-text text-transparent"
            style={{ backgroundImage: 'var(--marketing-gradient-text)' }}
          >
            living portfolio.
          </span>
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="opacity-0 flex flex-col sm:flex-row items-center justify-center gap-5">
          <MagneticButton intensity={25}>
            <button
              onClick={() => {
                playClick();
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group h-[56px] pl-8 pr-2 rounded-full bg-white text-black font-bold text-[13px] tracking-wide overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(255,255,255,0.15)] flex items-center gap-5 active:scale-[0.97]"
            >
              <span>Start Exploring</span>
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-violet-600 transition-colors duration-500">
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </MagneticButton>

          <MagneticButton intensity={15}>
            <button
              onClick={() => {
                playClick();
                document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="h-[56px] px-8 rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] text-white font-semibold text-[13px] tracking-wide hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-500 flex items-center gap-2"
            >
              How it Works
            </button>
          </MagneticButton>
        </div>

        {/* Scroll Indicator */}
        <div ref={scrollIndicatorRef} className="opacity-0 mt-20 flex flex-col items-center gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 rounded-full border border-zinc-700 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-zinc-500" />
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[var(--marketing-bg)] to-transparent z-20 pointer-events-none" />
    </section>
  );
}
