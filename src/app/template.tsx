'use client';

import { motion } from 'framer-motion';
import React from 'react';

// Opacity-only transitions — no slide or blur on route change.
// Enter: 400ms decelerate. Exit: 150ms accelerate. No vertical movement.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.4,
        ease: [0.0, 0.0, 0.2, 1],
      }}
      className="flex-1 w-full flex flex-col"
    >
      {children}
    </motion.main>
  );
}
