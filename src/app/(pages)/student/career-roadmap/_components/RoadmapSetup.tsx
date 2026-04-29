'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Check, Target, Layers, Clock, Zap } from '@/lib/icons';
import { playClick } from "@/utils/audio";
import MagneticButton from "@/app/(marketing)/_components/magnetic-button";

interface RoadmapSetupProps {
  onComplete: (data: any) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export default function RoadmapSetup({ onComplete }: RoadmapSetupProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    role: '',
    level: 'beginner',
    skills: [] as string[],
    commitment: '10-20'
  });

  const nextStep = () => {
    playClick();
    if (step < 3) setStep(step + 1);
    else onComplete(formData);
  };

  const steps = [
    {
      title: "What's your target role?",
      subtitle: "We'll tailor the roadmap to your dream career path.",
      component: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          {['Frontend Engineer', 'Backend Architect', 'AI/ML Researcher', 'Fullstack Developer'].map((role) => (
            <button
              key={role}
              onClick={() => { setFormData({ ...formData, role }); nextStep(); }}
              className={`p-6 rounded-2xl border text-left transition-all duration-500 group ${
                formData.role === role 
                  ? 'bg-primary/10 border-primary shadow-[0_0_30px_rgba(124,34,255,0.1)]' 
                  : 'bg-surface-raised border-border hover:border-primary/50'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`text-lg font-bold ${formData.role === role ? 'text-primary' : 'text-foreground'}`}>
                  {role}
                </span>
                <Target size={20} className={formData.role === role ? 'text-primary' : 'text-muted-foreground group-hover:text-primary transition-colors'} />
              </div>
            </button>
          ))}
        </div>
      )
    },
    {
      title: "Where are you starting from?",
      subtitle: "Choose the level that best describes your current experience.",
      component: (
        <div className="flex flex-col gap-4 mt-8">
          {[
            { id: 'beginner', label: 'Beginner', desc: 'Just starting my journey, looking for fundamentals.' },
            { id: 'intermediate', label: 'Intermediate', desc: 'I have some projects under my belt and know the basics.' },
            { id: 'advanced', label: 'Advanced', desc: 'Experienced in the field, looking to master deep topics.' }
          ].map((level) => (
            <button
              key={level.id}
              onClick={() => { setFormData({ ...formData, level: level.id }); nextStep(); }}
              className={`p-6 rounded-2xl border text-left transition-all duration-500 flex items-center justify-between group ${
                formData.level === level.id 
                  ? 'bg-primary/10 border-primary shadow-[0_0_30px_rgba(124,34,255,0.1)]' 
                  : 'bg-surface-raised border-border hover:border-primary/50'
              }`}
            >
              <div>
                <h4 className={`text-lg font-bold ${formData.level === level.id ? 'text-primary' : 'text-foreground'}`}>
                  {level.label}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">{level.desc}</p>
              </div>
              <Layers size={20} className={formData.level === level.id ? 'text-primary' : 'text-muted-foreground group-hover:text-primary transition-colors'} />
            </button>
          ))}
        </div>
      )
    },
    {
      title: "Which skills interest you?",
      subtitle: "Select at least 3 skills you want to focus on.",
      component: (
        <div className="mt-8">
          <div className="flex flex-wrap gap-3">
            {['React', 'Node.js', 'Python', 'TypeScript', 'Next.js', 'PostgreSQL', 'Docker', 'AWS', 'Tailwind', 'GraphQL', 'Framer Motion', 'Prisma'].map((skill) => {
              const isSelected = formData.skills.includes(skill);
              return (
                <button
                  key={skill}
                  onClick={() => {
                    const newSkills = isSelected 
                      ? formData.skills.filter(s => s !== skill)
                      : [...formData.skills, skill];
                    setFormData({ ...formData, skills: newSkills });
                  }}
                  className={`px-6 py-3 rounded-full border text-sm font-bold transition-all duration-300 ${
                    isSelected 
                      ? 'bg-primary text-white border-primary shadow-primary' 
                      : 'bg-surface-raised border-border text-muted-foreground hover:border-primary/50 hover:text-primary'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
          <div className="mt-12 flex justify-center">
             <MagneticButton intensity={20}>
                <button 
                  disabled={formData.skills.length < 3}
                  onClick={nextStep}
                  className={`h-14 px-10 rounded-full font-bold uppercase tracking-[0.4em] text-sm transition-all duration-500 flex items-center gap-3 ${
                    formData.skills.length >= 3 
                    ? 'bg-primary text-primary-foreground shadow-primary hover:scale-[1.05] active:scale-[0.95]'
                    : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                  }`}
                >
                  Continue <ArrowRight size={18} />
                </button>
             </MagneticButton>
          </div>
        </div>
      )
    },
    {
      title: "Your time commitment?",
      subtitle: "How many hours per week can you dedicate to this roadmap?",
      component: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {[
            { id: '5-10', label: 'Casual', hours: '5-10 hrs/week' },
            { id: '10-20', label: 'Focused', hours: '10-20 hrs/week' },
            { id: '20+', label: 'Immersive', hours: '20+ hrs/week' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setFormData({ ...formData, commitment: item.id }); nextStep(); }}
              className={`p-8 rounded-2xl border text-center transition-all duration-500 group ${
                formData.commitment === item.id 
                  ? 'bg-primary/10 border-primary shadow-[0_0_30px_rgba(124,34,255,0.1)]' 
                  : 'bg-surface-raised border-border hover:border-primary/50'
              }`}
            >
              <Clock size={32} className={`mx-auto mb-4 ${formData.commitment === item.id ? 'text-primary' : 'text-muted-foreground group-hover:text-primary transition-colors'}`} />
              <h4 className={`text-xl font-black ${formData.commitment === item.id ? 'text-primary' : 'text-foreground'}`}>
                {item.label}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">{item.hours}</p>
            </button>
          ))}
        </div>
      )
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-20 px-6">
      {/* Progress Bar */}
      <div className="flex justify-center mb-16 gap-2">
        {steps.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 w-16 rounded-full transition-all duration-700 ${
              idx <= step ? 'bg-primary' : 'bg-border'
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-primary/5 border border-primary/20 mb-8">
            <Sparkles size={14} className="text-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              Step {step + 1} of {steps.length}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
            {steps[step].title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {steps[step].subtitle}
          </p>

          {steps[step].component}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
