'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Zap, Shield } from 'lucide-react';
import { gsap, ScrollTrigger } from '../_lib/gsap-init';
import { motion, AnimatePresence } from 'framer-motion';

const STEPS = [
  {
    id: '01',
    tag: 'Browse',
    title: 'Explore Tasks Curated for You',
    description: 'Our feed learns your interests and surfaces real company projects matched to your skills. Save them, filter them, dive in when ready.',
    icon: <Search className="w-5 h-5" />,
    color: '#8B5CF6',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    id: '02',
    tag: 'Build',
    title: 'Work on Real Projects',
    description: 'Tackle actual engineering challenges with mentor guidance. Get feedback, iterate, and build skills that matter to real hiring managers.',
    icon: <Zap className="w-5 h-5" />,
    color: '#3B82F6',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: '03',
    tag: 'Launch',
    title: 'Build a Winning Portfolio',
    description: 'Every completed task becomes a verified credential. Show companies what you can do — not what you studied.',
    icon: <Shield className="w-5 h-5" />,
    color: '#10B981',
    gradient: 'from-emerald-500 to-teal-500',
  },
];

function DashboardMockup({ step }: { step: number }) {
  return (
    <div className="w-full h-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0a0a0c] shadow-2xl flex flex-col preserve-3d">
      <div className="h-10 border-b border-white/[0.05] flex items-center px-4 gap-2 bg-white/[0.02] shrink-0">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="h-3 w-32 bg-white/[0.04] rounded-full" />
        </div>
      </div>
      <div className="flex-1 p-6 overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s1" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.5 }} className="grid grid-cols-2 gap-4 h-full">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="p-4 rounded-xl border border-white/[0.04] bg-white/[0.02] flex flex-col gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/20" />
                  <div className="h-2 w-full bg-white/5 rounded-full" />
                  <div className="h-2 w-2/3 bg-white/5 rounded-full" />
                </div>
              ))}
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-4 h-full">
              <div className="h-8 w-full bg-blue-500/10 rounded-lg border border-blue-500/20" />
              <div className="flex-1 rounded-xl border border-white/[0.04] bg-white/[0.02] p-4 flex flex-col gap-4">
                <div className="h-2 w-1/3 bg-white/10 rounded-full" />
                <div className="flex-1 bg-white/[0.01] rounded-lg border border-white/[0.03] p-3">
                  <div className="h-1.5 w-full bg-white/5 rounded-full mb-2" />
                  <div className="h-1.5 w-full bg-white/5 rounded-full mb-2" />
                  <div className="h-1.5 w-2/3 bg-white/5 rounded-full" />
                </div>
              </div>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="s3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col gap-6 h-full items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/30 flex items-center justify-center">
                <Shield className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="space-y-2 text-center w-full">
                <div className="h-3 w-1/2 mx-auto bg-white/10 rounded-full" />
                <div className="h-2 w-1/3 mx-auto bg-white/5 rounded-full" />
              </div>
              <div className="w-full grid grid-cols-3 gap-2">
                {[1, 2, 3].map(i => <div key={i} className="h-12 rounded-lg bg-white/[0.03] border border-white/[0.05]" />)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. PIN SECTION
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300%', // 3 steps, 100% each
        pin: pinRef.current,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const newStep = Math.min(Math.floor(progress * 3), 2);
          setActiveStep(newStep);
        }
      });

      // 2. Progress line fill
      gsap.to(progressLineRef.current, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=300%',
          scrub: true,
        }
      });

      // 3. 3D Rotation of mockup based on step
      gsap.to('.mockup-wrapper', {
        rotateY: (index) => index === activeStep ? 0 : -15,
        rotateX: (index) => index === activeStep ? 0 : 5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=300%',
          scrub: 0.5,
        }
      });

      // 4. Stagger content reveals for each step
      STEPS.forEach((_, i) => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: `top+=${i * 100}% top`,
          end: `top+=${(i + 1) * 100}% top`,
          onToggle: (self) => {
            if (self.isActive) {
              gsap.fromTo(`.step-content-${i} > *`,
                { opacity: 0, y: 20, filter: 'blur(10px)' },
                { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.1, duration: 0.6 }
              );
            }
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-black"
      style={{ minHeight: '400vh' }}
    >
      <div ref={pinRef} className="relative w-full h-screen flex items-center justify-center perspective-section">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-900/10 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-16 items-center">
          {/* Left: Content List */}
          <div className="lg:col-span-5 relative">
            {/* Progress line */}
            <div className="absolute left-[-40px] top-0 bottom-0 w-[2px] bg-white/5 rounded-full hidden lg:block">
              <div ref={progressLineRef} className="absolute top-0 w-full bg-violet-500 rounded-full scale-y-0 origin-top shadow-[0_0_15px_rgba(139,92,246,0.6)]" />
            </div>

            <div className="space-y-32">
              {STEPS.map((step, i) => (
                <div
                  key={step.id}
                  className={`step-content-${i} transition-opacity duration-500 ${activeStep === i ? 'opacity-100' : 'opacity-20 pointer-events-none'}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-5xl font-black text-white/5">{step.id}</span>
                    <div className="h-px w-12 bg-white/10" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-violet-400">{step.tag}</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
                    {step.title}
                  </h2>
                  <p className="text-lg text-zinc-400 leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D Showcase */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div className="mockup-wrapper relative aspect-[4/3] w-full max-w-2xl transform-gpu transition-all duration-700">
              <div
                className="absolute inset-[-10%] rounded-3xl blur-[120px] opacity-20 transition-colors duration-1000"
                style={{ backgroundColor: STEPS[activeStep].color }}
              />
              <DashboardMockup step={activeStep} />

              {/* Floating element based on step */}
              <div className="absolute -top-12 -right-8 p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl animate-float-gentle">
                {activeStep === 0 && <div className="flex gap-2"> {[1, 2, 3].map(i => <div key={i} className="w-6 h-2 bg-violet-400/40 rounded-full" />)} </div>}
                {activeStep === 1 && <Zap className="w-8 h-8 text-blue-400" />}
                {activeStep === 2 && <Shield className="w-8 h-8 text-emerald-400" />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
