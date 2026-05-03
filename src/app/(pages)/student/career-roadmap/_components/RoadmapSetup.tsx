'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Layers, Clock, Sparkles } from '@/lib/icons';
import { playClick } from '@/utils/audio';
import MagneticButton from '@/app/(marketing)/_components/magnetic-button';

interface RoadmapSetupProps {
  onComplete: (data: { role: string; level: string; skills: string[]; commitment: string }) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const SUGGESTED_ROLES = ['Frontend Engineer', 'Backend Architect', 'AI/ML Researcher', 'Fullstack Developer'];

const SKILL_OPTIONS = ['React', 'Node.js', 'Python', 'TypeScript', 'Next.js', 'PostgreSQL', 'Docker', 'AWS', 'Tailwind', 'GraphQL', 'Framer Motion', 'Prisma'];

const LEVELS = [
  { id: 'beginner', label: 'Just getting started', desc: 'I know the basics and want to build a solid foundation.' },
  { id: 'intermediate', label: 'I have some experience', desc: 'I have projects under my belt and want to go deeper.' },
  { id: 'advanced', label: 'I\'m experienced', desc: 'I want to master advanced patterns and fill gaps.' },
];

const COMMITMENTS = [
  { id: '5-10', label: 'A few hours', hours: '5–10 hrs / week' },
  { id: '10-20', label: 'Focused effort', hours: '10–20 hrs / week' },
  { id: '20+', label: 'Full immersion', hours: '20+ hrs / week' },
];

export default function RoadmapSetup({ onComplete }: RoadmapSetupProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ role: '', level: '', skills: [] as string[], commitment: '' });
  const [customSkill, setCustomSkill] = useState('');
  const roleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 0) roleInputRef.current?.focus();
  }, [step]);

  const canContinue = () => {
    if (step === 0) return formData.role.trim().length > 0;
    if (step === 1) return formData.level.length > 0;
    if (step === 2) {
      // Allow skip if beginner or has at least 3 skills
      if (formData.level === 'beginner') return true;
      return formData.skills.length >= 3;
    }
    if (step === 3) return formData.commitment.length > 0;
    return false;
  };

  const nextStep = () => {
    playClick();
    if (step < 3) setStep(s => s + 1);
    else onComplete(formData);
  };

  const prevStep = () => {
    playClick();
    setStep(s => s - 1);
  };

  const steps = [
    {
      title: 'What role are you working toward?',
      subtitle: 'Type anything — a job title, a goal, a direction. We\'ll build around it.',
      content: (
        <div className="mt-8 space-y-6">
          <div className="relative">
            <input
              ref={roleInputRef}
              type="text"
              value={formData.role}
              onChange={e => setFormData({ ...formData, role: e.target.value })}
              onKeyDown={e => { if (e.key === 'Enter' && canContinue()) nextStep(); }}
              placeholder="e.g. Backend Engineer, iOS Developer, Data Scientist..."
              className="w-full bg-transparent border-0 border-b-2 border-border focus:border-primary outline-none text-2xl font-bold placeholder:text-muted-foreground/30 pb-3 transition-colors duration-300"
            />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.4em] text-muted-foreground/50 mb-3">Popular starting points</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_ROLES.map(r => (
                <button
                  key={r}
                  onClick={() => { playClick(); setFormData({ ...formData, role: r }); }}
                  className={`px-4 py-2 rounded-full border text-sm font-bold transition-all duration-300 ${
                    formData.role === r
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-surface-raised border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Where are you starting from?',
      subtitle: 'Be honest — the roadmap works best when it matches your real starting point.',
      content: (
        <div className="flex flex-col gap-3 mt-8">
          {LEVELS.map(level => (
            <button
              key={level.id}
              onClick={() => { playClick(); setFormData({ ...formData, level: level.id }); }}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group ${
                formData.level === level.id
                  ? 'bg-primary/10 border-primary'
                  : 'bg-surface-raised border-border hover:border-primary/40'
              }`}
            >
              <div>
                <h4 className={`text-base font-bold ${formData.level === level.id ? 'text-primary' : 'text-foreground'}`}>
                  {level.label}
                </h4>
                <p className="text-sm text-muted-foreground mt-0.5">{level.desc}</p>
              </div>
              <Layers size={18} className={formData.level === level.id ? 'text-primary' : 'text-muted-foreground/40 group-hover:text-primary/60 transition-colors'} />
            </button>
          ))}
        </div>
      ),
    },
    {
      title: 'What are you already working with?',
      subtitle: formData.level === 'beginner' 
        ? 'Select any familiar tools, or skip if you are starting from zero.' 
        : 'Select at least 3. This helps skip what you already know.',
      content: (
        <div className="mt-8 space-y-8">
          <div className="flex flex-wrap gap-2">
            {SKILL_OPTIONS.map(skill => {
              const selected = formData.skills.includes(skill);
              return (
                <button
                  key={skill}
                  onClick={() => {
                    playClick();
                    setFormData({
                      ...formData,
                      skills: selected
                        ? formData.skills.filter(s => s !== skill)
                        : [...formData.skills, skill],
                    });
                  }}
                  className={`px-5 py-2.5 rounded-full border text-sm font-bold transition-all duration-300 ${
                    selected
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-surface-raised border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="popLayout">
            {formData.skills.length > 0 && (
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/50">Your Stack</p>
                <div className="flex flex-wrap gap-2 py-4 px-5 rounded-3xl bg-primary/[0.03] border border-primary/10">
                  {formData.skills.map(skill => (
                    <motion.button
                      layout
                      initial={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
                      key={`selected-${skill}`}
                      onClick={() => {
                        playClick();
                        setFormData({
                          ...formData,
                          skills: formData.skills.filter(s => s !== skill),
                        });
                      }}
                      className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-[11px] font-bold text-primary flex items-center gap-2 hover:bg-primary/20 transition-all group"
                    >
                      {skill}
                      <span className="opacity-40 group-hover:opacity-100 transition-opacity">✕</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
          </AnimatePresence>

          <div className="pt-4 border-t border-border/50">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/50 mb-3">Something else?</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={customSkill}
                onChange={e => setCustomSkill(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && customSkill.trim()) {
                    e.preventDefault();
                    const skill = customSkill.trim();
                    if (!formData.skills.includes(skill)) {
                      setFormData({ ...formData, skills: [...formData.skills, skill] });
                    }
                    setCustomSkill('');
                  }
                }}
                placeholder="Type a skill (e.g. Go, Kubernetes...)"
                className="flex-1 bg-muted/20 border border-border/60 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/40 focus:bg-primary/5 transition-all"
              />
              <button
                onClick={() => {
                  if (customSkill.trim()) {
                    const skill = customSkill.trim();
                    if (!formData.skills.includes(skill)) {
                      setFormData({ ...formData, skills: [...formData.skills, skill] });
                    }
                    setCustomSkill('');
                  }
                }}
                disabled={!customSkill.trim()}
                className="px-6 rounded-xl bg-muted border border-border/60 text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-primary-foreground hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                Add
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {formData.skills.length > 0 && formData.skills.length < 3 && formData.level !== 'beginner' ? (
              <p className="text-sm text-muted-foreground/60 italic font-medium">
                {3 - formData.skills.length} more recommended to tailor your path
              </p>
            ) : formData.level === 'beginner' && formData.skills.length === 0 ? (
              <p className="text-sm text-primary/60 font-black uppercase tracking-widest flex items-center gap-2">
                <Sparkles size={14} className="animate-pulse" /> Starting from scratch
              </p>
            ) : <div />}

            {formData.level === 'beginner' && (
              <button 
                onClick={() => setFormData({ ...formData, skills: [] })}
                className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 hover:text-foreground transition-colors"
              >
                Clear all & Skip
              </button>
            )}
          </div>
        </div>
      ),
    },
    {
      title: 'How much time can you put in each week?',
      subtitle: 'No wrong answer — we\'ll calibrate the pace of your roadmap around this.',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-8">
          {COMMITMENTS.map(item => (
            <button
              key={item.id}
              onClick={() => { playClick(); setFormData({ ...formData, commitment: item.id }); }}
              className={`p-7 rounded-2xl border text-center transition-all duration-300 group ${
                formData.commitment === item.id
                  ? 'bg-primary/10 border-primary'
                  : 'bg-surface-raised border-border hover:border-primary/40'
              }`}
            >
              <Clock size={28} className={`mx-auto mb-3 ${formData.commitment === item.id ? 'text-primary' : 'text-muted-foreground/40 group-hover:text-primary/60 transition-colors'}`} />
              <h4 className={`text-base font-black ${formData.commitment === item.id ? 'text-primary' : 'text-foreground'}`}>
                {item.label}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">{item.hours}</p>
            </button>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-3xl mx-auto py-20 px-6">
      {/* Progress dots */}
      <div className="flex justify-center mb-16 gap-2">
        {steps.map((_, idx) => (
          <button
            key={idx}
            onClick={() => idx < step && setStep(idx)}
            className={`h-1.5 rounded-full transition-all duration-700 ${
              idx === step ? 'w-10 bg-primary' : idx < step ? 'w-4 bg-primary/40 cursor-pointer hover:bg-primary/60' : 'w-4 bg-border'
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20 mb-6">
            <Sparkles size={12} className="text-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              Step {step + 1} of {steps.length}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">
            {steps[step].title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl">
            {steps[step].subtitle}
          </p>

          {steps[step].content}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-12">
        <div>
          {step > 0 && (
            <button
              onClick={prevStep}
              className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <ArrowLeft size={16} /> Back
            </button>
          )}
        </div>

        <MagneticButton intensity={15}>
          <button
            onClick={nextStep}
            disabled={!canContinue()}
            className={`h-12 px-8 rounded-full font-black text-sm uppercase tracking-[0.4em] transition-all duration-500 flex items-center gap-3 ${
              canContinue()
                ? 'bg-primary text-primary-foreground shadow-primary hover:scale-[1.04] active:scale-[0.97]'
                : 'bg-muted text-muted-foreground cursor-not-allowed opacity-40'
            }`}
          >
            {step === 3 ? 'Generate Roadmap' : 'Continue'} <ArrowRight size={16} />
          </button>
        </MagneticButton>
      </div>
    </div>
  );
}
