'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '../_lib/gsap-init';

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
  const sectionRef = useRef<HTMLElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const items = [...LOGO_CONFIG, ...LOGO_CONFIG];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Staggered reveal of all logos on entry
      const logos = gsap.utils.toArray('.ticker-logo-wrapper');
      gsap.fromTo(logos,
        { opacity: 0, scale: 0.5, y: 20, rotateX: -30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: {
            each: 0.05,
            grid: 'auto',
            from: 'center'
          },
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          }
        }
      );

      // 2. Speed ramp on scroll
      // We target the animation-play-state or rather the timeScale if we used GSAP for marquee
      // Since it's CSS, we'll just parallax the tracks slightly
      gsap.to(track1Ref.current, {
        xPercent: -5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to(track2Ref.current, {
        xPercent: 5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 overflow-hidden border-y border-white/[0.04] perspective-section"
      style={{ backgroundColor: 'var(--marketing-bg)' }}
    >
      <style dangerouslySetInnerHTML={{
        __html: `
        .ticker-container {
          width: 100%;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
        }
        .ticker-track {
          display: flex;
          gap: 64px;
          width: max-content;
          animation: ticker-slide 60s linear infinite;
          padding: 12px 0;
          will-change: transform;
        }
        .ticker-track-reverse {
          animation: ticker-slide-reverse 70s linear infinite;
        }
        .ticker-container:hover .ticker-track {
          animation-play-state: paused;
        }
        @keyframes ticker-slide {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes ticker-slide-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .ticker-logo {
          filter: grayscale(100%) brightness(0.8);
          opacity: 0.3;
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          transform-style: preserve-3d;
        }
        .ticker-logo-wrapper:hover .ticker-logo {
          filter: grayscale(0%) brightness(1);
          opacity: 1;
          transform: scale(1.1) rotateY(10deg) translateZ(20px);
        }
      `}} />

      <div className="flex flex-col items-center gap-10 max-w-7xl mx-auto px-6">
        <div className="gsap-reveal flex items-center gap-3">
          <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/20" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500">
            Trusted by teams at
          </span>
          <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/20" />
        </div>

        <div className="ticker-container cursor-default w-full">
          <div ref={track1Ref} className="ticker-track">
            {items.map((logo, idx) => (
              <div key={`r1-${logo.name}-${idx}`} className="ticker-logo-wrapper flex items-center justify-center h-12 shrink-0 pointer-events-auto preserve-3d">
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={120}
                  height={40}
                  className="ticker-logo max-h-full max-w-full w-auto h-auto object-contain"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="ticker-container cursor-default w-full">
          <div ref={track2Ref} className="ticker-track ticker-track-reverse">
            {items.map((logo, idx) => (
              <div key={`r2-${logo.name}-${idx}`} className="ticker-logo-wrapper flex items-center justify-center h-12 shrink-0 pointer-events-auto preserve-3d">
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={120}
                  height={40}
                  className="ticker-logo max-h-full max-w-full w-auto h-auto object-contain"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
