'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, RefreshCw } from '@/lib/icons';
import { playClick } from '@/utils/audio';

interface RoadmapSynthesisProps {
  onComplete: () => void;
  hasError?: boolean;
  onRetry?: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export default function RoadmapSynthesis({ onComplete, hasError = false, onRetry }: RoadmapSynthesisProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasErrorRef = useRef(hasError);

  useEffect(() => {
    hasErrorRef.current = hasError;
  }, [hasError]);

  const allLogs = [
    "Analyzing target role and career trajectory...",
    "Evaluating current skill gap...",
    "Scanning industry-standard curriculum...",
    "Identifying core learning pillars...",
    "Calculating optimal milestone sequence...",
    "Calibrating for your time commitment...",
    "Integrating real-world micro-tasks...",
    "Sourcing free learning resources...",
    "Finalizing your career blueprint..."
  ];

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < allLogs.length) {
        setLogs(prev => [...prev, allLogs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          if (!hasErrorRef.current) onComplete();
        }, 1500);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center" ref={containerRef}>
      <AnimatePresence mode="wait">
        {hasError ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex flex-col items-center text-center max-w-sm"
          >
            <div className="w-20 h-20 rounded-3xl bg-surface-raised border border-border flex items-center justify-center mb-8 shadow-elevated">
              <RefreshCw size={28} className="text-muted-foreground" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-foreground mb-4">
              We're having a problem with our AI.
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-10">
              We couldn&apos;t generate your roadmap right now.<br />
              This usually clears up in a moment.
            </p>
            <button
              onClick={() => { playClick(); onRetry?.(); }}
              className="h-14 px-10 rounded-full bg-primary text-primary-foreground font-black text-sm uppercase tracking-[0.4em] hover:scale-[1.05] active:scale-[0.95] transition-all shadow-primary"
            >
              Try Again
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="animation"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center w-full"
          >
            {/* Cinematic Pulse */}
            <div className="relative mb-16">
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"
              />
              <div className="relative w-32 h-32 rounded-3xl bg-surface-raised border border-primary/20 flex items-center justify-center shadow-primary">
                <Cpu size={48} className="text-primary animate-pulse" />
              </div>

              {/* Orbiting particles */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 pointer-events-none"
                >
                  <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary"
                    style={{ transform: `translateY(-${60 + i * 20}px)` }}
                  />
                </motion.div>
              ))}
            </div>

            <h2 className="text-4xl font-black tracking-tight mb-8">
              Synthesizing Your <span className="text-primary">Career Blueprint</span>
            </h2>

            {/* Log Terminal */}
            <div className="w-full max-w-lg bg-surface-sunken/50 border border-border rounded-2xl p-6 font-mono text-sm text-left backdrop-blur-xl">
              <div className="flex gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-error/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-warning/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-success/40" />
              </div>

              <div className="space-y-2 h-[200px] overflow-y-auto custom-scrollbar">
                <AnimatePresence>
                  {logs.map((log, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 text-muted-foreground"
                    >
                      <span className="text-primary/50 text-[10px]">[{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}]</span>
                      <span className={i === logs.length - 1 ? "text-primary font-bold" : ""}>
                        {i === logs.length - 1 ? "> " : "✓ "} {log}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 text-xs text-muted-foreground/50"
            >
              Generating your personalized roadmap — this takes about 10 seconds.
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
