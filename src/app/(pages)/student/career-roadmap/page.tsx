'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RoadmapSetup from './_components/RoadmapSetup';
import RoadmapSynthesis from './_components/RoadmapSynthesis';
import RoadmapVisualizer from './_components/RoadmapVisualizer';
import type { Milestone } from './_components/RoadmapVisualizer';

type Phase = 'setup' | 'synthesis' | 'roadmap';

interface SetupData {
  role: string;
  level: string;
  skills: string[];
  commitment: string;
}

export default function CareerRoadmapPage() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [setupData, setSetupData] = useState<SetupData | null>(null);
  const [roadmapMilestones, setRoadmapMilestones] = useState<Milestone[] | null>(null);
  const [normalizedRole, setNormalizedRole] = useState<string | null>(null);
  const [roadmapError, setRoadmapError] = useState(false);
  const [synthesisDone, setSynthesisDone] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // Transition to roadmap once synthesis animation ends AND milestones are ready
  useEffect(() => {
    if (synthesisDone && roadmapMilestones && !roadmapError) {
      setPhase('roadmap');
    }
  }, [synthesisDone, roadmapMilestones, roadmapError]);

  const fireApiCall = async (data: SetupData) => {
    try {
      const res = await fetch('/api/career-roadmap/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || json.error) throw new Error(json.error || 'generation_failed');
      setNormalizedRole(json.normalizedRole ?? data.role);
      setRoadmapMilestones(json.milestones);
    } catch {
      setRoadmapError(true);
    }
  };

  const handleSetupComplete = (data: SetupData) => {
    setSetupData(data);
    setRoadmapError(false);
    setSynthesisDone(false);
    setRoadmapMilestones(null);
    setNormalizedRole(null);
    setPhase('synthesis');
    fireApiCall(data);
  };

  const handleSynthesisComplete = () => {
    setSynthesisDone(true);
    // useEffect above handles the phase transition once milestones arrive
  };

  const handleRetry = () => {
    if (!setupData) return;
    setRoadmapError(false);
    setRetryCount(c => c + 1);
    fireApiCall(setupData);
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,34,255,0.05),transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: 'radial-gradient(circle, var(--foreground) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {phase === 'setup' && (
            <motion.div
              key="setup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <RoadmapSetup onComplete={handleSetupComplete} />
            </motion.div>
          )}

          {phase === 'synthesis' && (
            <motion.div
              key={`synthesis-${retryCount}`}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <RoadmapSynthesis
                onComplete={handleSynthesisComplete}
                hasError={roadmapError}
                onRetry={handleRetry}
              />
            </motion.div>
          )}

          {phase === 'roadmap' && roadmapMilestones && setupData && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <RoadmapVisualizer milestones={roadmapMilestones} role={normalizedRole ?? setupData.role} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
