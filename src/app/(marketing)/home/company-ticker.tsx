'use client';

import React from 'react';
import Image from 'next/image';

const LOGO_CONFIG = [
  { name: 'Google', src: '/assets/Google_2015_logo.svg' },
  { name: 'Meta', src: '/assets/Meta_Platforms_Inc._logo_(cropped).svg' },
  { name: 'Amazon', src: '/assets/Amazon_logo.svg' },
  { name: 'Apple', src: '/assets/Apple_logo_grey.svg' },
  { name: 'Microsoft', src: '/assets/Microsoft_logo.svg' },
  { name: 'Vodafone', src: '/assets/Vodafone_Logo.svg' },
  { name: 'Swvl', src: '/assets/Swvl_Logo.png' },
  { name: 'PayMob', src: '/assets/PayMob.png' },
  { name: 'CIB', src: '/assets/Cib_Logo.svg' },
  { name: 'Orange', src: '/assets/Orange_logo.svg' },
  { name: 'Netflix', src: '/assets/Netflix_icon.svg' },
  { name: 'Fawry', src: '/assets/فوري.png' },
];

export default function CompanyTicker() {
  // Duplicate for seamless loop (animating to -50% requires exactly two identical halves)
  const items = [...LOGO_CONFIG, ...LOGO_CONFIG];

  return (
    <section className="relative w-full py-16 overflow-hidden border-y border-white/5" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      {/* Dynamic CSS for the Marquee to ensure pure CSS performance and hover-to-pause */}
      <style dangerouslySetInnerHTML={{__html: `
        .marquee-stage {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
          width: 100%;
        }
        .marquee-label {
          font-family: var(--font-inter), monospace;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          color: rgba(255, 255, 255, 0.4);
          font-weight: 700;
        }
        .marquee-container {
          width: 100%;
          overflow: hidden;
          /* The Mask Gradient to fade out the edges */
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
        }
        .marquee-track {
          display: flex;
          gap: 60px;
          width: max-content;
          animation: marquee-scroll 45s linear infinite;
          padding: 10px 0;
        }
        .marquee-track-reverse {
          animation: marquee-scroll-reverse 55s linear infinite;
        }
        /* Hover to pause physics */
        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-scroll-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}} />

      <div className="marquee-stage max-w-7xl mx-auto px-6">
        <div className="marquee-label">Trusted by teams at</div>
        
        <div className="marquee-container cursor-default">
          <div className="marquee-track">
            {items.map((logo, idx) => (
              <div 
                key={`row1-${logo.name}-${idx}`} 
                className="flex items-center justify-center h-12 pointer-events-auto"
              >
                {/* Black/White (Grayscale) effect that blooms into color on hover */}
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={110}
                  height={36}
                  className="max-h-full max-w-full w-auto h-auto object-contain grayscale opacity-30 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-container cursor-default mt-4">
          <div className="marquee-track marquee-track-reverse">
            {items.map((logo, idx) => (
              <div 
                key={`row2-${logo.name}-${idx}`} 
                className="flex items-center justify-center h-12 pointer-events-auto"
              >
                {/* Black/White (Grayscale) effect that blooms into color on hover */}
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={110}
                  height={36}
                  className="max-h-full max-w-full w-auto h-auto object-contain grayscale opacity-30 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-label">↑ Hover to pause</div>
      </div>
    </section>
  );
}
