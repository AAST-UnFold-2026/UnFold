'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="relative min-h-screen w-full bg-[#020008] flex items-center justify-center overflow-hidden">
      {/* ─── ELITE BACKGROUND ACCENTS ────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(132,45,255,0.06)_0%,transparent_60%)]" />
        
        {/* Fine Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-12">
        {/* Animated Brand Pulse */}
        <div className="relative w-24 h-24">
          <motion.div 
            className="absolute inset-0 rounded-3xl border border-violet-500/20 bg-violet-500/5 blur-xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <div className="relative w-full h-full rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-2xl overflow-hidden shadow-2xl">
            {/* Glossy shine */}
            <motion.div 
              className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent"
              animate={{ x: ['-200%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Abstract Loader Shape */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 rounded-full border-t-2 border-r-2 border-violet-400"
            />
          </div>
        </div>

        {/* Loading Narrative */}
        <div className="space-y-4 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white font-black tracking-[0.5em] uppercase text-[10px]"
          >
            Unfolding your career
          </motion.p>
          
          {/* Progress Indicator */}
          <div className="flex gap-2 justify-center">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-violet-500/40"
                animate={{ 
                  scale: [1, 1.5, 1],
                  backgroundColor: ['rgba(139, 92, 246, 0.4)', 'rgba(139, 92, 246, 1)', 'rgba(139, 92, 246, 0.4)'] 
                }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
