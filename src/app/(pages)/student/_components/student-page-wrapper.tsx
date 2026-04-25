'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StudentPageWrapperProps {
  children: ReactNode;
}

export default function StudentPageWrapper({ children }: StudentPageWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.995 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.995 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative w-full h-full overflow-hidden"
    >
      {/* ── Global Background Visuals ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Subtle Glows */}
        <div className="absolute -top-[10%] -left-[10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] -right-[5%] h-[30%] w-[30%] rounded-full bg-violet-500/5 blur-[120px] animate-pulse [animation-delay:1.5s]" />
        
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]" 
          style={{ 
            backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }} 
        />
      </div>


      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </motion.div>
  );
}
