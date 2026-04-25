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
        {/* Grainy Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] z-50 pointer-events-none mix-blend-overlay" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

        {/* Dynamic Glows */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.15, 0.05],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-10%] left-[-10%] w-[1000px] h-[1000px] bg-primary/20 blur-[180px] rounded-full"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.03, 0.1, 0.03],
            x: [0, -70, 0],
            y: [0, 70, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-[-10%] right-[-10%] w-[900px] h-[900px] bg-cyan-500/10 blur-[180px] rounded-full"
        />
        
        {/* Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" 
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
