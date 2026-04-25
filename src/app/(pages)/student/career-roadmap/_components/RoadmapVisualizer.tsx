'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { CheckCircle2, Circle, Clock, BookOpen, Star, Sparkles, ChevronRight, Play, Trophy, Download, Map as MapIcon, MousePointer2, ArrowRight } from 'lucide-react';
import { playClick } from "@/utils/audio";
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import RoadmapExport from './RoadmapExport';

interface Milestone {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tasks: string[];
  resources: { name: string, url: string }[];
  isCompleted: boolean;
}

const mockMilestones: Milestone[] = [
  {
    id: '1',
    title: 'Foundations of Modern Frontend',
    description: 'Master the core pillars of modern web development, focusing on semantic HTML, advanced CSS, and ES6+ JavaScript.',
    duration: '2 Weeks',
    difficulty: 'Beginner',
    tasks: ['Semantic HTML & Accessibility', 'CSS Grid & Flexbox Masterclass', 'Modern JS: Proxies, Modules, and Closures'],
    resources: [{ name: 'MDN Web Docs', url: '#' }, { name: 'JavaScript.info', url: '#' }],
    isCompleted: true
  },
  {
    id: '2',
    title: 'React Architecture & State',
    description: 'Deep dive into React 19, Server Components, and complex state management patterns.',
    duration: '3 Weeks',
    difficulty: 'Intermediate',
    tasks: ['React Server Components (RSC)', 'Custom Hooks for Business Logic', 'Zustand vs Context API'],
    resources: [{ name: 'React.dev', url: '#' }, { name: 'Beta Docs Patterns', url: '#' }],
    isCompleted: false
  },
  {
    id: '3',
    title: 'Design Systems & Animation',
    description: 'Learn to build professional-grade interfaces with Tailwind CSS and Framer Motion.',
    duration: '2 Weeks',
    difficulty: 'Intermediate',
    tasks: ['Building a custom UI library', 'Framer Motion: LayoutId & Transitions', 'Responsive Industrial Layouts'],
    resources: [{ name: 'Tailwind CSS Docs', url: '#' }, { name: 'Framer Motion Guide', url: '#' }],
    isCompleted: false
  },
  {
    id: '4',
    title: 'Production Readiness & CI/CD',
    description: 'Prepare your application for the real world with testing, optimization, and automated deployments.',
    duration: '2 Weeks',
    difficulty: 'Advanced',
    tasks: ['Unit Testing with Vitest', 'E2E Testing with Playwright', 'Vercel Deployment Pipelines'],
    resources: [{ name: 'Testing Library', url: '#' }, { name: 'Playwright Docs', url: '#' }],
    isCompleted: false
  },
  {
    id: '5',
    title: 'The Capstone: UnFold Project',
    description: 'Apply everything you learned to build a high-fidelity feature for the UnFold platform.',
    duration: '4 Weeks',
    difficulty: 'Advanced',
    tasks: ['End-to-end Feature Implementation', 'Technical Documentation', 'Peer Code Review'],
    resources: [{ name: 'UnFold Contributor Guide', url: '#' }],
    isCompleted: false
  }
];

const EASE_INDUSTRIAL = [0.16, 1, 0.3, 1] as const;

export default function RoadmapVisualizer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleDownloadPDF = async () => {
    playClick();
    setIsExporting(true);
    // Give react a moment to render the export component
    setTimeout(async () => {
      const element = document.getElementById('roadmap-pdf-template');
      if (!element) return;
      
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`UnFold-Roadmap-${new Date().getTime()}.pdf`);
      setIsExporting(false);
    }, 100);
  };

  return (
    <div className="max-w-6xl mx-auto py-20 px-6 lg:pr-40" ref={containerRef} style={{ perspective: '2000px' }}>
      {/* Hidden PDF Template */}
      <RoadmapExport role="Frontend Architect" milestones={mockMilestones} />

      {/* Floating Mini-map (Stick to screen) */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1, ease: EASE_INDUSTRIAL }}
        className="fixed right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 z-50 p-6 rounded-[2.5rem] bg-surface-raised/40 backdrop-blur-3xl border border-white/5 shadow-2xl"
      >
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay rounded-[2.5rem]" />
        <div className="flex flex-col items-center gap-1 mb-2">
          <MapIcon size={16} className="text-primary animate-pulse" />
          <div className="w-1 h-12 rounded-full bg-linear-to-b from-primary/50 to-transparent" />
        </div>
        
        {mockMilestones.map((m, i) => (
          <MagneticButton key={m.id}>
            <button
              onClick={() => {
                playClick();
                document.getElementById(`milestone-${m.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="group relative w-12 h-12 rounded-2xl bg-surface-sunken border border-white/10 flex items-center justify-center hover:border-primary/50 transition-all duration-500 hover:scale-110 active:scale-95"
            >
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 rounded-2xl transition-colors duration-500" />
              <span className="text-xs font-black group-hover:text-primary transition-colors relative z-10">{i + 1}</span>
              <div className="absolute right-16 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 pointer-events-none whitespace-nowrap bg-surface-floating border border-white/10 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-black/40">
                 {m.title}
              </div>
            </button>
          </MagneticButton>
        ))}
      </motion.div>

      <div className="flex flex-col md:flex-row items-end justify-between mb-32 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50, rotateX: 20 }}
          animate={{ opacity: 1, x: 0, rotateX: 0 }}
          transition={{ duration: 1.2, ease: EASE_INDUSTRIAL }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-primary/10 border border-primary/20 mb-8 backdrop-blur-xl">
            <Sparkles size={14} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
              The Architecture of Success
            </span>
          </div>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.85] text-white">
            Frontend <br /> 
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-violet-300 to-cyan-400 italic">
              Architect.
            </span>
          </h1>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE_INDUSTRIAL }}
          className="flex items-center gap-6"
        >
           <button 
             onClick={handleDownloadPDF}
             className="group h-20 px-10 rounded-3xl bg-surface-raised border border-white/10 hover:border-primary/50 transition-all duration-700 flex items-center gap-6 relative overflow-hidden shadow-2xl"
           >
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex flex-col items-start text-left relative z-10">
                 <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Legacy Blueprint</span>
                 <span className="text-lg font-black flex items-center gap-3">
                    {isExporting ? 'Forging PDF...' : 'Download PDF'} <Download size={20} className={isExporting ? 'animate-bounce' : 'group-hover:translate-y-1 transition-transform'} />
                 </span>
              </div>
           </button>

           <div className="h-20 w-px bg-white/5" />

           <div className="flex gap-4">
              <div className="p-6 rounded-3xl bg-surface-sunken border border-white/5 text-center min-w-[120px] shadow-inner">
                 <span className="block text-3xl font-black text-primary">20%</span>
                 <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-1">Complete</span>
              </div>
           </div>
        </motion.div>
      </div>

      <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
        {/* Central Vertical Line with 3D Depth */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1.5 bg-white/5 -translate-x-1/2 rounded-full overflow-hidden shadow-inner">
           <motion.div 
             className="absolute top-0 left-0 right-0 bg-linear-to-b from-primary via-white to-cyan-400 origin-top shadow-[0_0_40px_rgba(124,34,255,0.8)]"
             style={{ scaleY }}
           />
        </div>

        {/* Milestones with staggered 3D entrances */}
        <div className="space-y-60">
          {mockMilestones.map((milestone, idx) => (
            <MilestoneCard 
              key={milestone.id} 
              milestone={milestone} 
              isLeft={idx % 2 === 0} 
              index={idx}
            />
          ))}
        </div>
      </div>

      {/* Epic Completion Section */}
      <motion.div 
        initial={{ opacity: 0, y: 150, rotateX: 30 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: EASE_INDUSTRIAL }}
        className="mt-64 flex flex-col items-center text-center relative py-20"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 bg-primary/20 blur-[150px] rounded-full -z-10 h-[500px] w-[500px] mx-auto opacity-30 animate-pulse" />
        <div className="w-48 h-48 rounded-[3rem] bg-surface-raised border border-white/10 flex items-center justify-center mb-16 shadow-[0_0_100px_rgba(124,34,255,0.3)] rotate-12 hover:rotate-0 transition-all duration-1000 group">
          <Trophy size={96} className="text-primary group-hover:scale-125 transition-transform duration-700" />
        </div>
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 uppercase text-white">The Final <span className="text-primary italic">Gateway</span></h2>
        <p className="text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
          Master every node to transcend into the <span className="text-white font-black underline decoration-primary underline-offset-8 uppercase">Elite UnFold Network</span>.
        </p>
        <button className="mt-20 h-20 px-16 rounded-full bg-primary text-white font-black text-lg tracking-[0.3em] uppercase hover:scale-110 active:scale-95 transition-all shadow-[0_0_50px_rgba(124,34,255,0.5)] flex items-center gap-4">
           Unlock My Legacy <ArrowRight size={24} />
        </button>
      </motion.div>
    </div>
  );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const x = (clientX - centerX) * 0.5;
    const y = (clientY - centerY) * 0.5;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

function MilestoneCard({ milestone, isLeft, index }: { milestone: Milestone, isLeft: boolean, index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "-100px" });

  // 3D Physical Tilt Logic
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [shadowX, setShadowX] = useState(0);
  const [shadowY, setShadowY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Physical Tilt
    const rX = ((mouseY / height) - 0.5) * -20;
    const rY = ((mouseX / width) - 0.5) * 20;
    setRotateX(rX);
    setRotateY(rY);

    // Dynamic Shadow Position (Counter-tilt for depth)
    setShadowX((mouseX / width - 0.5) * -30);
    setShadowY((mouseY / height - 0.5) * -30);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setShadowX(0);
    setShadowY(0);
  };

  return (
    <motion.div 
      id={`milestone-${milestone.id}`}
      ref={cardRef}
      initial={{ opacity: 0, x: isLeft ? -100 : 100, rotateY: isLeft ? 30 : -30 }}
      animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
      transition={{ duration: 1.4, delay: 0.1, ease: EASE_INDUSTRIAL }}
      className={`relative flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} gap-20 group/milestone`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Node Dot with Multi-layered 3D effects */}
      <div className="absolute left-8 md:left-1/2 top-16 -translate-x-1/2 z-30">
        <div className="relative">
           <motion.div 
             animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
             transition={{ duration: 3, repeat: Infinity }}
             className={`absolute inset-0 rounded-full blur-xl ${milestone.isCompleted ? 'bg-success' : 'bg-primary'}`}
           />
           <div className={`w-12 h-12 rounded-full border-4 bg-background z-20 flex items-center justify-center transition-all duration-700 shadow-[0_0_30px_rgba(124,34,255,0.4)] ${
             milestone.isCompleted ? 'border-success' : 'border-primary'
           }`}>
             {milestone.isCompleted ? <CheckCircle2 size={24} className="text-success" /> : <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />}
           </div>
        </div>
      </div>

      <div className="hidden md:block md:w-1/2" />

      {/* High-Fidelity 3D Card */}
      <div className="w-full md:w-1/2 pl-24 md:pl-0" style={{ perspective: '1500px' }}>
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={{
            rotateX,
            rotateY,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 25, mass: 0.5 }}
          className="relative"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Layered Depth Shadow */}
          <motion.div 
            animate={{ x: shadowX, y: shadowY }}
            className="absolute inset-0 bg-black/40 blur-[40px] rounded-[3rem] -z-10 translate-z-[-50px] opacity-50"
          />

          {/* Card Body */}
          <div 
            onClick={() => { playClick(); setIsExpanded(!isExpanded); }}
            className={`relative overflow-hidden rounded-[3rem] border transition-all duration-1000 cursor-pointer p-10 md:p-14 ${
              isExpanded 
                ? 'bg-surface-floating border-primary/60 shadow-[0_0_80px_rgba(124,34,255,0.2)] ring-2 ring-primary/30' 
                : 'bg-surface-raised border-white/10 hover:border-primary/40 shadow-2xl'
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Perspective Glass Layers */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
            <div className="absolute inset-0 bg-linear-to-br from-white/[0.05] to-transparent pointer-events-none" />
            <div className={`absolute -right-40 -top-40 w-96 h-96 rounded-full blur-[120px] transition-all duration-1000 ${
              isExpanded ? 'opacity-30 bg-primary translate-z-10' : 'opacity-0 bg-primary'
            }`} />

            <div className="relative z-10" style={{ transform: 'translateZ(40px)' }}>
              <div className="flex justify-between items-start mb-12">
                <div className="flex items-center gap-7">
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-700 shadow-2xl group-hover/milestone:scale-110 group-hover/milestone:rotate-12 ${
                    milestone.isCompleted ? 'bg-success/20 text-success border border-success/30' : 'bg-primary/20 text-primary border border-primary/30'
                  }`}>
                    <BookOpen size={40} strokeWidth={1} />
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase tracking-[0.4em] text-primary/70 mb-2 block">Phase 0{index + 1}</span>
                    <h3 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none">{milestone.title}</h3>
                  </div>
                </div>
                <div className={`w-14 h-14 rounded-full border border-white/10 flex items-center justify-center transition-all duration-700 ${isExpanded ? 'bg-primary text-white border-primary rotate-90 shadow-primary' : 'group-hover/milestone:border-primary/50'}`}>
                   <ChevronRight size={28} />
                </div>
              </div>

              <div className="flex items-center gap-6 mb-12">
                <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-sunken border border-white/10 text-xs font-black uppercase tracking-widest text-muted-foreground shadow-inner">
                  <Clock size={16} className="text-primary" /> {milestone.duration}
                </div>
                <div className={`text-xs font-black uppercase tracking-widest px-5 py-2.5 rounded-2xl border backdrop-blur-md shadow-lg ${
                  milestone.difficulty === 'Beginner' ? 'border-success/30 text-success bg-success/10' :
                  milestone.difficulty === 'Intermediate' ? 'border-warning/30 text-warning bg-warning/10' :
                  'border-error/30 text-error bg-error/10'
                }`}>
                  {milestone.difficulty}
                </div>
              </div>

              <p className="text-xl text-muted-foreground leading-relaxed mb-6 font-medium">
                {milestone.description}
              </p>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, y: 20 }}
                    animate={{ height: "auto", opacity: 1, y: 0 }}
                    exit={{ height: 0, opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, ease: EASE_INDUSTRIAL }}
                    className="overflow-hidden"
                  >
                    <div className="pt-14 mt-10 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-16">
                      <div className="space-y-8" style={{ transform: 'translateZ(20px)' }}>
                        <div className="flex items-center gap-4">
                           <Play size={18} className="text-primary fill-primary" />
                           <h4 className="text-sm font-black uppercase tracking-[0.3em] text-white">Target Competencies</h4>
                        </div>
                        <ul className="space-y-6">
                          {milestone.tasks.map((task, i) => (
                            <li key={i} className="flex items-start gap-6 text-base group/task">
                              <div className="mt-1.5 w-3 h-3 rounded-full border-2 border-primary/50 group-hover/task:bg-primary group-hover/task:shadow-primary transition-all duration-500" />
                              <span className="text-muted-foreground group-hover/task:text-white transition-colors duration-500">{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-8" style={{ transform: 'translateZ(20px)' }}>
                         <div className="flex items-center gap-4">
                           <BookOpen size={18} className="text-primary" />
                           <h4 className="text-sm font-black uppercase tracking-[0.3em] text-white">The Archives</h4>
                        </div>
                        <div className="flex flex-col gap-5">
                          {milestone.resources.map((res, i) => (
                            <a 
                              key={i} 
                              href={res.url}
                              onClick={(e) => e.stopPropagation()}
                              className="p-6 rounded-3xl bg-surface-sunken/40 border border-white/5 flex items-center justify-between hover:bg-surface-sunken hover:border-primary/60 transition-all duration-500 group/res shadow-inner"
                            >
                              <span className="text-sm font-black tracking-tight">{res.name}</span>
                              <MousePointer2 size={18} className="text-muted-foreground group-hover/res:text-primary transition-all duration-500 group-hover/res:translate-x-1" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button className="mt-16 w-full h-20 rounded-[2rem] bg-primary text-white font-black text-lg tracking-[0.3em] uppercase hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_40px_rgba(124,34,255,0.4)] flex items-center justify-center gap-6 group/btn overflow-hidden relative">
                      <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                      <span className="relative z-10">Engage Phase</span>
                      <ArrowRight size={24} className="relative z-10 group-hover:translate-x-3 transition-transform duration-500" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
