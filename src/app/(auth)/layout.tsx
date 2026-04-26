"use client";

import React from "react";

/**
 * AuthLayout: Implements the Canonical Background System for all authentication pages.
 * Ensures consistent "Industrial Luxury" aesthetic via a 4-layer stack:
 * 1. Base Layer (bg-marketing-bg)
 * 2. Bloom Layer (Ambient radial glows)
 * 3. Dot Grid Layer (Geometric precision)
 * 4. Noise Layer (Filmic grain)
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div 
      className="min-h-screen bg-marketing-bg text-white selection:bg-violet-500/30 overflow-hidden relative"
      data-marketing-shell
    >
      {/* ── Canonical Background Implementation ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* 1. Hairline */}
        <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
        
        {/* 2. Blooms */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-violet-600/5 blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-violet-500/5 blur-[100px] translate-y-1/2 -translate-x-1/4" />
        
        {/* 3. Dot Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
            backgroundSize: '48px 48px' 
          }} 
        />
        
        {/* 4. Noise Layer (via SVG) */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.02] mix-blend-overlay">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* ── Content ── */}
      <main className="relative z-10 w-full h-full">
        {children}
      </main>
    </div>
  );
}
