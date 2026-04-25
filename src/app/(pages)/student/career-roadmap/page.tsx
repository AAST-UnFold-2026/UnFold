'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RoadmapSetup from './_components/RoadmapSetup';
import RoadmapSynthesis from './_components/RoadmapSynthesis';
import RoadmapVisualizer from './_components/RoadmapVisualizer';
import ParticleCanvas from "@/app/(marketing)/_components/particle-canvas";

type Phase = 'setup' | 'synthesis' | 'roadmap';

export default function CareerRoadmapPage() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSetupComplete = (data: any) => {
    console.log('Setup data:', data);
    setPhase('synthesis');
  };

  const handleSynthesisComplete = () => {
    setPhase('roadmap');
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Shared Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle Backdrop Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,34,255,0.05),transparent_70%)]" />
        
        {/* Grid Overlay */}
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
              key="synthesis"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <RoadmapSynthesis onComplete={handleSynthesisComplete} />
            </motion.div>
          )}

          {phase === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <RoadmapVisualizer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
