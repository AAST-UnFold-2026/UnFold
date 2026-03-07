'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ShatterEffect from '@/app/_components/common/shatter-effect';
import FluidPixelsEffect from '@/app/_components/common/fluid-pixels-effect';

export default function StudentsSection() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [showInitialShatter, setShowInitialShatter] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [hoveredElement, setHoveredElement] = useState<'title' | 'subtitle' | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        // When section becomes visible and hasn't animated yet
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          setShowInitialShatter(true);
          
          // Sequence:
          // 1. Shatter effect plays for 2 seconds (text falls and shatters)
          // 2. Final text appears
          
          setTimeout(() => {
            setShowInitialShatter(false);
            setShowFinal(true);
          }, 2000);
        }
      },
      {
        threshold: 0.3,
        rootMargin: '0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-[500px] bg-gradient-to-br from-[#F5F0FF] to-[#E9E0FF] overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #4F1B99 1px, transparent 0)',
          backgroundSize: '30px 30px',
        }} />
      </div>

      {/* Initial Shatter Effect - Plays once */}
      <AnimatePresence>
        {showInitialShatter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            {/* Main Title Shatter */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ top: '-30px' }}>
              <ShatterEffect 
                text="For Students"
                color="#4F1B99"
                fontSize={120}
              />
            </div>
            
            {/* Subtitle Shatter */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ top: '50px' }}>
              <ShatterEffect 
                text="Gain real-world experience and build your professional portfolio"
                color="#4F1B99"
                fontSize={36}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final Static Text - Appears after shatter with hover effects */}
      <AnimatePresence>
        {showFinal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.8,
              type: "spring",
              bounce: 0.4
            }}
            className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 py-16"
          >
            <div className="flex flex-col items-center gap-4 max-w-[1095px] mx-auto">
              
              {/* Title with Icon - Hover triggers fluid effect */}
              <motion.div 
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative"
                onHoverStart={() => setHoveredElement('title')}
                onHoverEnd={() => setHoveredElement(null)}
              >
                {/* Static Title */}
                <motion.div
                  className="flex flex-row justify-center items-center gap-4"
                  style={{ width: '405px', height: '84.94px' }}
                  animate={{
                    opacity: hoveredElement === 'title' ? 0 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <h1 className="font-['Inter'] font-bold text-5xl leading-[58px] text-[#4F1B99]">
                    For Students
                  </h1>

                  {/* Student Icon */}
                  <motion.div
                    animate={{ 
                      rotate: [0, 10, -5, 0],
                    }}
                    transition={{ 
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="flex flex-col items-start"
                    style={{ width: '67px', height: '64.94px' }}
                  >
                    <svg 
                      width="56.53" 
                      height="54.47" 
                      viewBox="0 0 57 55" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-[56.53px] h-[54.47px]"
                    >
                      <path d="M28.265 0L0 13.6175L28.265 27.235L51.37 16.2975V37.235H56.53V13.6175L28.265 0Z" fill="#4F1B99"/>
                      <path d="M7.9275 30.4025V41.34L28.265 51.705L48.6025 41.34V30.4025L28.265 40.7675L7.9275 30.4025Z" fill="#4F1B99" fillOpacity="0.8"/>
                      <circle cx="28.265" cy="44.5" r="3.5" fill="#4F1B99" fillOpacity="0.6"/>
                    </svg>
                  </motion.div>
                </motion.div>

                {/* Fluid Effect on Hover - Title */}
                <AnimatePresence>
                  {hoveredElement === 'title' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0"
                      style={{ width: '405px', height: '84.94px' }}
                    >
                      <FluidPixelsEffect
                        text="For Students"
                        fontSize={48}
                        fontFamily="Inter"
                        textColor="#4F1B99"
                        particleSize={5}
                        dispersionRadius={70}
                        returnSpeed={0.06}
                        friction={0.9}
                        repulsionStrength={3}
                        swirl={0.02}
                        fadeIn={true}
                        fadeInDuration={0.3}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Subtitle - Hover triggers fluid effect */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="relative"
                onHoverStart={() => setHoveredElement('subtitle')}
                onHoverEnd={() => setHoveredElement(null)}
              >
                {/* Static Subtitle */}
                <motion.p 
                  className="font-['Inter'] font-medium text-4xl leading-[44px] text-[rgba(46,16,89,0.6)] text-center max-w-[1095px]"
                  animate={{
                    opacity: hoveredElement === 'subtitle' ? 0 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  Gain real-world experience and build your professional portfolio
                </motion.p>

                {/* Fluid Effect on Hover - Subtitle */}
                <AnimatePresence>
                  {hoveredElement === 'subtitle' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0"
                      style={{ width: '100%', height: '44px' }}
                    >
                      <FluidPixelsEffect
                        text="Gain real-world experience and build your professional portfolio"
                        fontSize={36}
                        fontFamily="Inter"
                        textColor="rgba(46,16,89,0.6)"
                        particleSize={4}
                        dispersionRadius={60}
                        returnSpeed={0.05}
                        friction={0.92}
                        repulsionStrength={2.5}
                        swirl={0.01}
                        fadeIn={true}
                        fadeInDuration={0.3}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Decorative line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '180px' }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="h-1 bg-gradient-to-r from-[#4F1B99] to-[#B179FF] rounded-full mt-2"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Placeholder when not visible */}
      {!hasAnimated && (
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-['Inter'] font-bold text-5xl text-[#4F1B99] opacity-20">
            For Students
          </h1>
        </div>
      )}
    </section>
  );
}