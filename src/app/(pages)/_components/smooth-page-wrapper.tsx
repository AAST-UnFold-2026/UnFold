"use client";

import { motion } from "framer-motion";

export function SmoothPageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-full w-full overflow-x-hidden bg-background flex flex-col">
      {/* Global Technical Grid - CSS Based */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] dark:opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Global Ambient Glows - Radial Gradients to avoid height issues */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20 dark:opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(circle at 0% 0%, var(--primary) 0%, transparent 40%),
            radial-gradient(circle at 100% 100%, var(--primary) 0%, transparent 40%)
          `,
          filter: 'blur(100px)'
        }}
      />

      {/* Content Slide-up Transition */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="relative z-10 flex-1 flex flex-col"
      >
        {children}
      </motion.div>
    </div>
  );
}
