'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface CompanyMarqueeProps {
  logos: string[];
  className?: string;
  speed?: number;
}

/**
 * CompanyMarquee: High-performance infinity scroll for "Stripe-level" social proof.
 * Uses hardware-accelerated transforms and elegant masking.
 */
export default function CompanyMarquee({ logos, className = "", speed = 50 }: CompanyMarqueeProps) {
  // We duplicate enough times to ensure no gaps even on ultrawide monitors
  const duplicatedLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* 
          Master Mask: Industrial-grade transparent fading edges. 
          Using a CSS mask-image is superior to absolute overlays as it preserves 
          interaction and is performant.
      */}
      <div 
        className="absolute inset-x-0 inset-y-0 z-10 pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
        }}
      />

      <div className="flex items-center">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: speed,
              ease: "linear",
            },
          }}
          className="flex flex-nowrap gap-12 md:gap-24 items-center py-6"
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={`${logo}-${index}`}
              className="relative flex-shrink-0 group flex items-center justify-center grayscale transition-all duration-700 hover:grayscale-0"
            >
              <div className="relative w-28 h-8 md:w-36 md:h-10 opacity-30 group-hover:opacity-100 transition-opacity duration-700">
                <Image
                  src={logo}
                  alt="Partner logo"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 112px, 144px"
                  priority={index < 10}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
