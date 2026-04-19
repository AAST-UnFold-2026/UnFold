'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight, ChevronLeft, Search, Bookmark, CheckCircle } from 'lucide-react';
import Image from 'next/image';

const STEPS = [
  {
    title: 'Explore the Right Tasks and Career Opportunities',
    description: 'Our Explore feed knows what you need. Based on your career interests, we will find exactly what you are searching for. And don’t worry about too many tasks, you can always save them for later.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    icon: <Search className="w-5 h-5" />,
  },
  {
    title: 'Work on Real Tasks with Mentor Guidance',
    description: 'Once you find a task, you will receive clear instructions and direct access to a mentor. They will help you navigate challenges and provide professional feedback on your work.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    icon: <Bookmark className="w-5 h-5" />,
  },
  {
    title: 'Build a Verified Professional Portfolio',
    description: 'Every completed task earns you a badge and a verified project for your portfolio. Recruiters can see your actual work quality, giving you a massive advantage in the job market.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    icon: <CheckCircle className="w-5 h-5" />,
  },
];

export default function HowItWorks() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => setCurrentStep((prev) => (prev + 1) % STEPS.length);
  const prevStep = () => setCurrentStep((prev) => (prev - 1 + STEPS.length) % STEPS.length);

  return (
    <section className="relative w-full py-32 bg-[#020008] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-violet-500 font-black uppercase tracking-[0.3em] text-[10px]"
              >
                The Process
              </motion.div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.95]">
                    {STEPS[currentStep].title}
                  </h2>
                  <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-xl">
                    {STEPS[currentStep].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
              <button className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-black font-black hover:bg-slate-100 transition-all flex items-center justify-center gap-3 group shadow-[0_10px_40px_rgba(255,255,255,0.1)]">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-4 p-2 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-xl">
                <button 
                  onClick={prevStep}
                  className="p-3 rounded-xl border border-white/10 hover:bg-white/10 text-white transition-all active:scale-95"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2 px-2">
                  {STEPS.map((_, i) => (
                    <div 
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-500 ${i === currentStep ? 'w-10 bg-violet-500' : 'w-2 bg-white/10'}`}
                    />
                  ))}
                </div>
                <button 
                  onClick={nextStep}
                  className="p-3 rounded-xl border border-white/10 hover:bg-white/10 text-white transition-all active:scale-95"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Image Display */}
          <div className="w-full lg:w-1/2 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, scale: 0.9, rotateY: -15, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, rotateY: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.1, rotateY: 15, filter: 'blur(10px)' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-square w-full rounded-[48px] overflow-hidden border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)]"
              >
                <Image
                  src={STEPS[currentStep].image}
                  alt={STEPS[currentStep].title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-tr from-violet-600/30 via-transparent to-cyan-500/10" />
                
                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-10 right-10 p-5 rounded-[24px] bg-black/60 backdrop-blur-2xl border border-white/20 flex items-center gap-5 shadow-2xl"
                >
                  <div className="p-3 rounded-xl bg-violet-500/20 text-violet-400 shadow-[inset_0_0_12px_rgba(132,45,255,0.4)]">
                    {STEPS[currentStep].icon}
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-black mb-1">Step {currentStep + 1}</p>
                    <p className="text-white font-black text-base tracking-tight leading-none">Verified Experience</p>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Background elements */}
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-violet-600/5 blur-[120px] -z-10" />
            <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-cyan-600/5 blur-[120px] -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}
