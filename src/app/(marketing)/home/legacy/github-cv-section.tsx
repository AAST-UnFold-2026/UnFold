'use client';

import React, { useRef, useEffect } from 'react';
import { Github, FileText, CheckCircle2, Sparkles, Code2, GitBranch, Star } from 'lucide-react';
import { gsap, ScrollTrigger } from '../_lib/gsap-init';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ──────────────────────── Card Components with 3D Tilt ──────────────────────── */
function TiltCard({ children, glowColor }: { children: React.ReactNode; glowColor: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 100, damping: 30 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateX.set((y - centerY) / 10);
    rotateY.set((centerX - x) / 10);
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const glow = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 80%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="relative w-full max-w-md group"
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: glow, zIndex: 1 }}
      />
      {children}
    </motion.div>
  );
}

function GitHubCard() {
  return (
    <TiltCard glowColor="rgba(124, 58, 237, 0.15)">
      <div className="relative rounded-2xl border border-white/[0.08] bg-[#0d1117] overflow-hidden shadow-2xl preserve-3d">
        <div className="px-5 py-3.5 border-b border-white/[0.06] flex items-center gap-3">
          <Github className="w-5 h-5 text-white/60" />
          <span className="text-sm font-semibold text-white/80">mostafa-dev</span>
          <span className="text-xs text-white/30">/</span>
          <span className="text-sm text-white/50">repositories</span>
        </div>
        <div className="p-4 space-y-3">
          {[
            { name: 'e-commerce-api', lang: 'TypeScript', stars: 12, color: '#3178c6' },
            { name: 'react-dashboard', lang: 'React', stars: 8, color: '#61dafb' },
            { name: 'ml-sentiment-analysis', lang: 'Python', stars: 23, color: '#3572A5' },
          ].map((repo, i) => (
            <div key={repo.name} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-colors group">
              <div className="flex items-center gap-3">
                <Code2 className="w-4 h-4 text-white/30" />
                <div>
                  <span className="text-sm font-semibold text-blue-400 group-hover:underline">{repo.name}</span>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="flex items-center gap-1 text-[11px] text-white/40">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: repo.color }} />
                      {repo.lang}
                    </span>
                    <span className="flex items-center gap-0.5 text-[11px] text-white/30">
                      <Star className="w-3 h-3" /> {repo.stars}
                    </span>
                  </div>
                </div>
              </div>
              <GitBranch className="w-3.5 h-3.5 text-white/20" />
            </div>
          ))}
        </div>
        <div className="px-4 pb-4">
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2 block">Contributions</span>
            <div className="flex gap-[3px] flex-wrap">
              {Array.from({ length: 52 }, (_, i) => (
                <div key={i} className="flex flex-col gap-[3px]">
                  {Array.from({ length: 7 }, (_, j) => {
                    const intensity = Math.random();
                    return (
                      <div
                        key={j}
                        className="w-[7px] h-[7px] rounded-[2px]"
                        style={{
                          backgroundColor: intensity > 0.7 ? '#7c3aed' : intensity > 0.4 ? '#4c1d95' : intensity > 0.15 ? '#1e1b4b' : '#161b22',
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

function CVCard() {
  return (
    <TiltCard glowColor="rgba(52, 211, 153, 0.15)">
      <div className="relative rounded-2xl border border-white/[0.08] bg-[#0a0a0c] overflow-hidden shadow-2xl preserve-3d">
        <div className="px-5 py-3.5 border-b border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-emerald-400" />
            <span className="text-sm font-semibold text-white/80">resume_ats.pdf</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/[0.12] border border-emerald-500/[0.15]">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span className="text-[10px] font-bold text-emerald-400">ATS Ready</span>
          </div>
        </div>
        <div className="p-5 space-y-5">
          <div>
            <div className="h-6 w-48 bg-white/[0.08] rounded mb-1.5" />
            <div className="h-3 w-36 bg-white/[0.04] rounded" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400/60 mb-2 block">Skills — auto-extracted</span>
            <div className="flex flex-wrap gap-1.5">
              {['TypeScript', 'React', 'Node.js', 'Python', 'REST APIs', 'PostgreSQL', 'Docker', 'Git'].map((skill, i) => (
                <span key={skill} className="px-2.5 py-1 text-[11px] font-semibold text-white/70 bg-white/[0.04] border border-white/[0.06] rounded-md">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-500/[0.06] border border-emerald-500/[0.1]">
            <span className="text-[11px] font-bold text-emerald-400">ATS Compatibility Score</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full w-[94%]" />
              </div>
              <span className="text-sm font-black text-emerald-400">94%</span>
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export default function GitHubCVSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const ghCardRef = useRef<HTMLDivElement>(null);
  const cvCardRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
          end: 'bottom 40%',
          scrub: 1,
        }
      });

      // 1. Header Reveal
      tl.fromTo('.gh-cv-title',
        { y: 50, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8 }
      );

      // 2. Cards Entrance
      tl.fromTo(ghCardRef.current,
        { x: -100, opacity: 0, rotateY: 30, scale: 0.8 },
        { x: 0, opacity: 1, rotateY: 0, scale: 1, duration: 1.2 },
        '-=0.4'
      );

      tl.fromTo(cvCardRef.current,
        { x: 100, opacity: 0, rotateY: -30, scale: 0.8 },
        { x: 0, opacity: 1, rotateY: 0, scale: 1, duration: 1.2 },
        '-=1.2'
      );

      // 3. Beam Light-up
      tl.fromTo(beamRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power2.inOut' },
        '-=0.6'
      );

      // 4. Proof Pills Stagger
      tl.fromTo('.proof-pill',
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.5 },
        '-=0.2'
      );

      // Parallax background blobs
      gsap.to('.bg-blob-violet', {
        y: -100,
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: true
        }
      });
      gsap.to('.bg-blob-emerald', {
        y: 100,
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: true
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-32 overflow-hidden perspective-section"
      style={{ backgroundColor: 'var(--marketing-bg)' }}
    >
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-violet-600/[0.08] rounded-full blur-[160px] pointer-events-none bg-blob-violet" />
      <div className="absolute bottom-[-10%] right-[15%] w-[500px] h-[500px] bg-emerald-600/[0.06] rounded-full blur-[140px] pointer-events-none bg-blob-emerald" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div ref={headerRef} className="text-center mb-24">
          <div className="gh-cv-title inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-violet-500/[0.06] border border-violet-500/[0.1] backdrop-blur-xl mb-6">
            <Github className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-violet-400">Core Feature</span>
          </div>

          <h2 className="gh-cv-title text-5xl md:text-7xl font-black text-white tracking-[-0.04em] leading-[1.0] mb-6">
            GitHub to ATS-Ready CV. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-emerald-400 animate-shimmer-text">In one click.</span>
          </h2>

          <p className="gh-cv-title text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Connect your GitHub. We auto-extract your projects, tech stack, and contributions into a professionally formatted, ATS-optimized resume.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 preserve-3d">
          <div ref={ghCardRef} className="flex-1 flex justify-center lg:justify-end">
            <GitHubCard />
          </div>

          <div ref={beamRef} className="hidden lg:flex flex-col items-center justify-center gap-4 py-10 origin-left">
            <div className="relative w-24 h-[2px]">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500/40 via-white/20 to-emerald-500/40 rounded-full" />
              <div className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-transparent via-white/80 to-transparent rounded-full animate-drift" />
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Auto</span>
            </div>
          </div>

          <div ref={cvCardRef} className="flex-1 flex justify-center lg:justify-start">
            <CVCard />
          </div>
        </div>

        <div ref={pillsRef} className="flex flex-wrap justify-center gap-6 mt-20">
          {[
            'Auto-extracts tech stack',
            'Parses README descriptions',
            'ATS keyword optimization',
            'Professional formatting',
          ].map((item) => (
            <div key={item} className="proof-pill flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-semibold text-zinc-300">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
