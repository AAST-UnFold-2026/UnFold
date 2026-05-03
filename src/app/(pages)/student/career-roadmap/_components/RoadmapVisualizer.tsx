'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Clock, Sparkles, ChevronRight, Trophy, Download, ArrowRight, ExternalLink } from '@/lib/icons';
import { playClick } from '@/utils/audio';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import RoadmapExport from './RoadmapExport';

export interface Milestone {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tasks: string[];
  resources: { name: string; url: string }[];
  isCompleted: boolean;
}

interface RoadmapVisualizerProps {
  milestones: Milestone[];
  role: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const DIFFICULTY_STYLES: Record<Milestone['difficulty'], string> = {
  Beginner: 'text-success bg-success/10 border-success/20',
  Intermediate: 'text-warning bg-warning/10 border-warning/20',
  Advanced: 'text-error bg-error/10 border-error/20',
};

function DifficultyBadge({ difficulty }: { difficulty: Milestone['difficulty'] }) {
  return (
    <span className={`text-[10px] font-black uppercase tracking-[0.25em] px-2.5 py-1 rounded-lg border ${DIFFICULTY_STYLES[difficulty]}`}>
      {difficulty}
    </span>
  );
}

function MilestoneRow({
  milestone,
  index,
  isExpanded,
  onToggle,
}: {
  milestone: Milestone;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
    >
      <div
        className={`rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
          isExpanded
            ? 'bg-card border-primary/30 shadow-[0_0_24px_rgba(124,34,255,0.07)]'
            : 'bg-card border-border hover:border-primary/20'
        }`}
      >
        {/* Row header — always visible */}
        <div
          className="flex items-center gap-4 px-5 py-4 select-none"
          onClick={() => { playClick(); onToggle(); }}
        >
          {/* Status indicator */}
          <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 transition-colors ${
            milestone.isCompleted ? 'bg-success' : 'bg-primary/30 ring-2 ring-primary/15'
          }`} />

          {/* Number */}
          <span className="text-xs font-black text-muted-foreground/40 w-5 flex-shrink-0 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>

          {/* Title */}
          <span className={`flex-1 font-bold text-base leading-tight transition-colors ${
            isExpanded ? 'text-foreground' : 'text-foreground/80'
          }`}>
            {milestone.title}
          </span>

          {/* Meta badges — hidden on very small screens */}
          <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
            <span className="text-xs text-muted-foreground/60 flex items-center gap-1.5">
              <Clock size={11} /> {milestone.duration}
            </span>
            <DifficultyBadge difficulty={milestone.difficulty} />
          </div>

          {/* Chevron */}
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.25 }}
            className="flex-shrink-0"
          >
            <ChevronRight size={16} className="text-muted-foreground/50" />
          </motion.div>
        </div>

        {/* Expanded content */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-6 pt-1 border-t border-border/40">
                {/* Mobile meta */}
                <div className="flex sm:hidden items-center gap-2 mb-4 pt-3">
                  <span className="text-xs text-muted-foreground/60 flex items-center gap-1.5">
                    <Clock size={11} /> {milestone.duration}
                  </span>
                  <DifficultyBadge difficulty={milestone.difficulty} />
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-6">
                  {milestone.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Tasks */}
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 mb-3">
                      What you&apos;ll learn
                    </h4>
                    <ul className="space-y-2.5">
                      {milestone.tasks.map((task, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/40 flex-shrink-0" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Resources / Sources */}
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 mb-3">
                      Where to learn it
                    </h4>
                    <div className="space-y-2">
                      {milestone.resources.map((res, i) => (
                        <a
                          key={i}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-surface-sunken border border-white/5 text-sm font-medium hover:border-primary/40 hover:text-primary transition-all duration-300 group"
                        >
                          <span className="truncate pr-2">{res.name}</span>
                          <ExternalLink size={11} className="text-muted-foreground/40 group-hover:text-primary flex-shrink-0 transition-colors" />
                        </a>
                      ))}
                    </div>
                    {/* Raw URLs for debugging */}
                    <div className="mt-2.5 space-y-1">
                      {milestone.resources.map((res, i) => (
                        <p key={i} className="text-[10px] font-mono text-muted-foreground/25 truncate">
                          ↳ {res.url}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={e => { e.stopPropagation(); playClick(); }}
                  className="mt-5 w-full h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary font-bold text-sm tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Begin this step <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function RoadmapVisualizer({ milestones, role }: RoadmapVisualizerProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(milestones[0]?.id ?? null);

  const completedCount = milestones.filter(m => m.isCompleted).length;
  const completionPct = milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : 0;
  const totalWeeks = milestones.reduce((sum, m) => {
    const match = m.duration.match(/(\d+)/);
    return sum + (match ? parseInt(match[1], 10) : 0);
  }, 0);

  const handleToggle = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleDownloadPDF = async () => {
    playClick();
    setIsExporting(true);
    setTimeout(async () => {
      const element = document.getElementById('roadmap-pdf-template');
      if (!element) { setIsExporting(false); return; }

      const canvas = await html2canvas(element, {
        scale: 2, useCORS: true, logging: false, backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`UnFold-Roadmap-${Date.now()}.pdf`);
      setIsExporting(false);
    }, 100);
  };

  const roleParts = role.split(' ');
  const roleFirst = roleParts.slice(0, -1).join(' ');
  const roleLast = roleParts.slice(-1)[0];

  return (
    <div className="max-w-3xl mx-auto py-16 px-6">
      {/* Hidden PDF template */}
      <RoadmapExport role={role} milestones={milestones} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
        className="mb-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <Sparkles size={12} className="text-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Your Personalized Path</span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-black tracking-tighter leading-none mb-8">
          {roleFirst && <>{roleFirst}<br /></>}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-violet-500 to-accent">
            {roleLast}.
          </span>
        </h1>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPct}%` }}
              transition={{ duration: 1.4, delay: 0.4, ease: EASE }}
              className="h-full bg-linear-to-r from-primary to-violet-500 rounded-full"
            />
          </div>
          <span className="text-sm font-black text-muted-foreground whitespace-nowrap tabular-nums">
            {completedCount} / {milestones.length}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {milestones.length} milestones · ~{totalWeeks} weeks total
          </span>
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors duration-300 group"
          >
            <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
            {isExporting ? 'Generating…' : 'Download PDF'}
          </button>
        </div>
      </motion.div>

      {/* Milestone list */}
      <div className="space-y-2 mb-20">
        {milestones.map((milestone, idx) => (
          <MilestoneRow
            key={milestone.id}
            milestone={milestone}
            index={idx}
            isExpanded={expandedId === milestone.id}
            onToggle={() => handleToggle(milestone.id)}
          />
        ))}
      </div>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, ease: EASE }}
        className="text-center py-16 border-t border-border"
      >
        <div className="w-16 h-16 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
          <Trophy size={28} className="text-primary" />
        </div>
        <h2 className="text-3xl font-black tracking-tight mb-3">Complete your path.</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed">
          Finish every milestone to earn your UnFold Verified profile and unlock the network.
        </p>
        <button
          onClick={() => playClick()}
          className="h-12 px-8 rounded-full bg-primary text-primary-foreground font-black text-sm tracking-[0.3em] uppercase hover:scale-[1.04] active:scale-[0.97] transition-all shadow-primary flex items-center gap-2 mx-auto"
        >
          Unlock my profile <ArrowRight size={14} />
        </button>
      </motion.div>
    </div>
  );
}
