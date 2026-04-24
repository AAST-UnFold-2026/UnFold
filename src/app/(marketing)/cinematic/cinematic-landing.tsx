'use client';

/**
 * UnFold — Cinematic Landing (Standard: Awwwards Site of the Year / Digital Masterpiece)
 * 
 * Version 10.0: The Creative Singularity
 *   • WEBGL: Evolved the Hero into a morphing data-singularity with Three.js.
 *   • TYPOGRAPHY: Character-level 3D reveals (rotateX) for all hero text.
 *   • DEPTH: Perspective-warped company tracks and floating testimonial clusters.
 *   • INTERACTIVE: Physical badge simulations with dynamic lighting.
 *   • NARRATIVE: A seamless journey from raw code (particles) to verified outcomes.
 */

import React, { useEffect, useLayoutEffect, useRef, useMemo, useState } from 'react';
import * as THREE from 'three';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, splitText } from '../_lib/gsap-init';
import { ShieldCheck, Trophy, Sparkles, Zap, Award, Hexagon } from 'lucide-react';

const ACCENT = '#8B5CF6';
const ACCENT_HOT = '#C4B5FD';
const NAVBAR_HEIGHT = 64;

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* ─────────────────────────────────────────────────────────────────────
 *  Noise & Grain (Basement/ActiveTheory Aesthetic)
 * ───────────────────────────────────────────────────────────────────── */
function GrainOverlay() {
  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.05] mix-blend-overlay overflow-hidden">
      <div className="absolute inset-[-200%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-50 animate-noise-grain" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Custom Cursor (The Liquid Ring)
 * ───────────────────────────────────────────────────────────────────── */
function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null), ringRef = useRef<HTMLDivElement>(null), labelRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(hover: none)').matches) return;
    const dot = dotRef.current, ring = ringRef.current, label = labelRef.current;
    if (!dot || !ring || !label) return;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }, ringPos = { x: mouse.x, y: mouse.y };
    const tick = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.12; ringPos.y += (mouse.y - ringPos.y) * 0.12;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      label.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, 60px)`;
      rafRef.current = requestAnimationFrame(tick);
    };
    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null, h = t?.closest('[data-cursor]') as HTMLElement | null;
      ring.className = 'cursor-ring'; label.classList.remove('cursor-label--show');
      if (h) {
        ring.classList.add('cursor-ring--active');
        if (h.dataset.cursorLabel) { label.textContent = h.dataset.cursorLabel; label.classList.add('cursor-label--show'); }
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver);
    rafRef.current = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseover', onOver); };
  }, []);
  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
      <div ref={labelRef} className="cursor-label" />
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Magnetic Component
 * ───────────────────────────────────────────────────────────────────── */
function Magnetic({ children, strength = 0.4, className = "" }: { children: React.ReactNode, strength?: number, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e; const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * strength, y = (clientY - (top + height / 2)) * strength;
    gsap.to(ref.current, { x, y, duration: 0.5, ease: "power3.out" });
  };
  const onLeave = () => { gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" }); };
  return <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`relative ${className}`}>{children}</div>;
}

/* ─────────────────────────────────────────────────────────────────────
 *  Three.js — The Singularity
 * ───────────────────────────────────────────────────────────────────── */
function HeroSingularity() {
  const mountRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mountRef.current) return;
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 100;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight); mountRef.current.appendChild(renderer.domElement);

    const count = 5000, pos = new Float32Array(count * 3), colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1);
      const r = 40 + Math.random() * 20;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta); pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta); pos[i * 3 + 2] = r * Math.cos(phi);
      const color = new THREE.Color(i % 2 === 0 ? ACCENT : ACCENT_HOT); colors[i * 3] = color.r; colors[i * 3 + 1] = color.g; colors[i * 3 + 2] = color.b;
    }
    const geom = new THREE.BufferGeometry(); geom.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.ShaderMaterial({
      vertexShader: `varying vec3 vColor; uniform float uTime; void main() { vColor = color; vec3 p = position; float dist = length(p); p += normalize(p) * sin(dist * 0.1 - uTime * 2.0) * 5.0; vec4 mvPosition = modelViewMatrix * vec4(p, 1.0); gl_PointSize = 2.5 * (300.0 / -mvPosition.z); gl_Position = projectionMatrix * mvPosition; }`,
      fragmentShader: `varying vec3 vColor; void main() { if (length(gl_PointCoord - 0.5) > 0.5) discard; gl_FragColor = vec4(vColor, 0.6); }`,
      uniforms: { uTime: { value: 0 } }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, vertexColors: true
    });
    const points = new THREE.Points(geom, mat); scene.add(points);

    const clock = new THREE.Clock();
    const render = () => { mat.uniforms.uTime.value = clock.getElapsedTime(); points.rotation.y += 0.001; renderer.render(scene, camera); requestAnimationFrame(render); };
    render();
    const onResize = () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };
    window.addEventListener('resize', onResize);
    gsap.to(camera.position, { z: 40, scrollTrigger: { trigger: mountRef.current, start: "top top", end: "bottom top", scrub: true } });
    return () => { window.removeEventListener('resize', onResize); renderer.dispose(); mountRef.current?.removeChild(renderer.domElement); };
  }, []);
  return <div ref={mountRef} className="fixed inset-0 -z-10 pointer-events-none" />;
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 01 — Hero (Awwwards Grade)
 * ───────────────────────────────────────────────────────────────────── */
function HeroScene() {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const lineSpans = Array.from(titleRef.current!.children) as HTMLElement[];
      gsap.from(lineSpans, { rotateX: -90, opacity: 0, y: 50, stagger: 0.15, duration: 1.5, ease: "power4.out", delay: 0.5, transformOrigin: "50% 50% -50px" });
      gsap.from('.hero-meta', { opacity: 0, y: 20, duration: 1, delay: 1.2, ease: "power3.out" });
      gsap.to('.hero-parallax', { yPercent: -20, opacity: 0, scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true } });
    }, rootRef);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={rootRef} className="relative min-h-[110vh] flex items-center justify-center bg-black overflow-hidden z-10" style={{ paddingTop: NAVBAR_HEIGHT }}>
      <HeroSingularity />
      <div className="relative z-10 w-full max-w-[1400px] px-8 text-center hero-parallax">
        <div className="hero-meta mb-10 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.6em] text-white/60">
          <span className="w-12 h-[1px] bg-white/10" /> Industrial Excellence <span className="w-12 h-[1px] bg-white/10" />
        </div>
        <h1 ref={titleRef} className="font-editorial leading-[1.1] tracking-[-0.04em] text-white">
          <span className="block text-[clamp(2.5rem,7vw,7rem)] font-[300] opacity-70">Don&apos;t write</span>
          <span className="block text-[clamp(5rem,14vw,14rem)] font-[800] gradient-text py-2">resumes.</span>
          <span className="block text-[clamp(2.5rem,7vw,7rem)] font-[300] italic text-white/80">Ship Products.</span>
        </h1>
        <div className="hero-meta mt-12 flex flex-col items-center gap-12">
          <p className="max-w-2xl text-xl md:text-2xl text-white/90 font-[300] leading-relaxed tracking-tight">Bridging the chasm between raw talent and industrial demand. We turn commits into career equity.</p>
          <Magnetic><button className="group relative bg-white text-black px-16 py-7 rounded-full font-bold overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(139,92,246,0.3)]"><span className="relative z-10 group-hover:text-white transition-colors">Start Shipping →</span><div className="absolute inset-0 bg-violet-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" /></button></Magnetic>
        </div>
      </div>
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
        <div className="text-[10px] uppercase tracking-widest">Scroll to begin</div>
        <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 02 — Perspective Track (Marquee Overhaul)
 * ───────────────────────────────────────────────────────────────────── */
function CompanyTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const brands = ['STRIPE', 'LINEAR', 'VERCEL', 'RAMP', 'FIGMA', 'NOTION', 'SUPABASE', 'OPENAI'];
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.company-track-inner', { opacity: 0, y: 40, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 85%", toggleActions: "play none none none" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sectionRef} className="relative py-40 bg-black overflow-hidden border-y border-white/5 perspective-[2000px] z-10">
      <div className="company-track-inner flex animate-marquee gap-32 whitespace-nowrap rotate-[-2deg] scale-110">
        {[...brands, ...brands].map((b, i) => (
          <span key={i} className="font-editorial text-[8vw] font-[100] text-white/5 hover:text-white/40 transition-colors duration-700 cursor-default select-none">{b} <span className="mx-16 opacity-20">✦</span></span>
        ))}
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black via-transparent to-black" />
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 03 — The Synthesis (WebGL Depth)
 * ───────────────────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────────────────
 *  Scrambled Text Helper
 * ───────────────────────────────────────────────────────────────────── */
function ScrambledWord({ word }: { word: string }) {
  const [display, setDisplay] = useState('');
  const chars = "01/";
  useIsoLayoutEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(word.split("").map((letter, index) => {
        if (index < iteration) return word[index];
        return chars[Math.floor(Math.random() * 3)];
      }).join(""));
      if (iteration >= word.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 50);
    return () => clearInterval(interval);
  }, [word]);
  return <span className="font-mono text-violet-400">{display}</span>;
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 03 — Automatic Extraction (Editorial Layout)
 * ───────────────────────────────────────────────────────────────────── */
function CVTransformScene() {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [startScramble, setStartScramble] = useState(false);

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const chars = splitText(titleRef.current as HTMLElement, 'chars');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 70%',
          toggleActions: "play none none none",
        }
      });

      gsap.set(chars, { rotateX: 90, opacity: 0, filter: 'blur(10px)' });
      gsap.set('.cv-output', { opacity: 0, xPercent: 15, rotate: 3, scale: 0.95 });
      gsap.set('.cv-line-inner', { scaleY: 0 });

      tl.to(chars, {
        rotateX: 0,
        opacity: 1,
        filter: 'blur(0px)',
        stagger: 0.02,
        duration: 1.2,
        ease: "power4.out",
        onComplete: () => setStartScramble(true)
      })
        .fromTo('.cv-commit', { y: 40, opacity: 0 }, { y: -80, opacity: 1, stagger: 0.04, duration: 1.2, ease: "power4.out" }, 0.4)
        .to('.cv-github', { xPercent: -8, rotate: -4, scale: 0.95, duration: 1.2, ease: "power3.inOut" }, 0.6)
        .to('.cv-line-inner', { scaleY: 1, duration: 0.8 }, 1.0)
        .to('.cv-output', { opacity: 1, xPercent: 0, rotate: 0, scale: 1, duration: 1.4, ease: "expo.out" }, 1.2)
        .fromTo('.cv-meta-row', { y: 15, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.8 }, 1.6);
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative bg-[#07070A] py-40 px-8 z-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto w-full relative grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* Left: Editorial Text Block */}
        <div className="relative z-20">
          <div className="text-[10px] tracking-[0.4em] text-violet-400 font-bold mb-8 uppercase">GitHub Intelligence</div>

          <h2 ref={titleRef} className="text-[clamp(3.5rem,8vw,8rem)] font-[800] leading-[0.95] text-white tracking-[-0.03em] mb-8 drop-shadow-[0_0_30px_rgba(139,92,246,0.2)]">
            Automatic<br />Extraction
          </h2>

          <div className="font-editorial text-[clamp(1.8rem,3vw,3rem)] font-[200] leading-[1.1] text-white/90 tracking-[-0.01em] italic mb-10 [text-wrap:balance]">
            Your GitHub is your CV.
          </div>

          <p className="max-w-md text-lg text-white/40 leading-[1.6] font-[200] tracking-[-0.01em]">
            The UnFold engine distills raw commits into {startScramble ? <ScrambledWord word="human-readable" /> : "human-readable"} proof. <span className="text-white/60">No writing, just automatic ATS.</span>
          </p>
        </div>

        {/* Right: The 3D Scene */}
        <div className="relative flex items-center justify-center min-w-0">
          <div className="relative grid grid-cols-1 md:grid-cols-[1fr_48px_1fr] items-center gap-6 w-full min-w-0">
            <div className="cv-github bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-3xl shadow-2xl min-w-0">
              <div className="flex justify-between border-b border-white/5 pb-5 mb-8">
                <div className="flex gap-1.5">{[1, 2, 3].map(i => <div key={i} className="h-2 w-2 rounded-full bg-white/10" />)}</div>
                <span className="text-[9px] font-mono text-white/20 tracking-[0.4em] uppercase">REPOSITORY_FEED</span>
              </div>
              <div className="h-[240px] overflow-hidden space-y-3">
                {['feat: auth system', 'fix: hydration error', 'refactor: cv engine', 'perf: 60fps locked', 'test: edge cases', 'feat: webgl hero'].map((c, i) => (
                  <div key={i} className="cv-commit flex items-center gap-4 bg-white/[0.01] border border-white/5 p-4 rounded-xl font-mono text-[11px] text-white/40">
                    <div className="h-1.5 w-1.5 rounded-full bg-violet-500 shadow-[0_0_10px_#8B5CF6] shrink-0" />
                    <span className="truncate">{c}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:flex flex-col items-center justify-center self-stretch">
              <div className="w-[1px] flex-1 bg-white/10 overflow-hidden">
                <div className="cv-line-inner w-full h-full origin-top bg-gradient-to-b from-violet-500/20 to-violet-500" />
              </div>
            </div>

            <div className="cv-output w-full min-w-0 min-h-[460px] bg-[#fdfdfc] rounded-[2.5rem] p-10 text-black shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden">
              <div className="flex justify-between border-b border-black/5 pb-8 mb-8">
                <div className="min-w-0 pr-4">
                  <div className="text-[9px] font-bold tracking-[0.4em] text-black/30 mb-3 uppercase font-mono">UNFOLD_IDENTITY_VERIFIED</div>
                  <div className="font-editorial text-3xl font-[800] tracking-[-0.04em]">Alex Morgan</div>
                </div>
                <div className="cv-seal h-16 w-16 flex items-center justify-center rounded-full border border-black/10 font-editorial text-[8px] font-bold text-center italic leading-tight p-2 uppercase shrink-0">Official<br />Transcript</div>
              </div>
              <div className="space-y-6">
                {[{ l: 'CONTRIBUTION_PEAK', v: 'Engineered Auth Flow' }, { l: 'COMPLEXITY_INDEX', v: 'High (Industrial)' }, { l: 'PROOF_TIER', v: 'Senior Developer' }].map((r, i) => (
                  <div key={i} className="cv-meta-row">
                    <div className="text-[9px] font-bold text-black/20 tracking-[0.4em] mb-1">{r.l}</div>
                    <div className="text-base font-[800] tracking-[-0.02em]">{r.v}</div>
                  </div>
                ))}
              </div>
              <div className="absolute bottom-8 left-10 right-10 flex justify-between items-center opacity-20 grayscale scale-75">
                <div className="h-6 w-20 bg-black/10 rounded" />
                <div className="h-6 w-20 bg-black/10 rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 04 — The Rarity Vault (Digital Masterpiece)
 * ───────────────────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────────────────
 *  Scene 04 — The Rarity Vault (Digital Masterpiece)
 * ───────────────────────────────────────────────────────────────────── */
function RarityVault() {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [activeBadge, setActiveBadge] = useState<any>(null);
  const [hudPos, setHudPos] = useState({ x: 0, y: 0 });

  const badges = [
    { n: 'First Ship', r: 'Common', h: '0xCF...A1', d: '23 APR 2026', c: '#94A3B8', g: 'rgba(255,255,255,0.05)', s: 'matte' },
    { n: 'Code Warrior', r: 'Rare', h: '0x8B...F6', d: '15 MAY 2026', c: '#8B5CF6', g: 'rgba(139,92,246,0.3)', s: 'glow' },
    { n: 'Rising Star', r: 'Epic', h: '0xC4...FD', d: '02 JUN 2026', c: '#C4B5FD', g: 'rgba(196,181,253,0.4)', s: 'glass' },
    { n: 'Merge Mage', r: 'Legendary', h: '0xFC...4D', d: '12 JUL 2026', c: '#FCD34D', g: 'rgba(252,211,77,0.6)', s: 'iridescent' },
    { n: 'Zero Bugs', r: 'Legendary', h: '0xFF...00', d: '20 JUL 2026', c: '#FCD34D', g: 'rgba(252,211,77,0.6)', s: 'iridescent' }
  ];

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const chars = splitText(titleRef.current as HTMLElement, 'chars');
      gsap.from(chars, { rotateX: -90, opacity: 0, y: 30, stagger: 0.01, duration: 1, ease: "power4.out", scrollTrigger: { trigger: titleRef.current, start: "top 90%" } });

      // Deal the cards into the scene from 3D space
      gsap.from('.vault-card', {
        z: -1200,
        rotateX: -45,
        rotateY: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 2,
        ease: "expo.out",
        scrollTrigger: { trigger: '.vault-grid', start: "top 75%" }
      });

      // Grid floor parallax
      gsap.to('.vault-floor', {
        backgroundPosition: '0% 120%',
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true }
      });
    }, rootRef);

    const onMove = (e: MouseEvent) => {
      const x = e.clientX, y = e.clientY;
      setHudPos({ x, y });

      const cards = document.querySelectorAll('.vault-card');
      cards.forEach((card: any) => {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // High-precision magnetic tilt & parallax
        const rotateY = (x - centerX) / 12;
        const rotateX = -(y - centerY) / 12;
        const moveX = (x - centerX) / 20;
        const moveY = (y - centerY) / 20;

        gsap.to(card, {
          rotateY,
          rotateX,
          x: moveX,
          y: moveY,
          duration: 0.8,
          ease: 'power3.out',
          overwrite: 'auto'
        });

        // Update iridescent shimmer for legendary
        const shimmer = card.querySelector('.iridescent-shimmer');
        if (shimmer) {
          const shimmerX = (x - rect.left) / rect.width * 100;
          const shimmerY = (y - rect.top) / rect.height * 100;
          shimmer.style.background = `radial-gradient(circle at ${shimmerX}% ${shimmerY}%, rgba(255,255,255,0.4) 0%, transparent 60%)`;
        }
      });
    };

    window.addEventListener('mousemove', onMove);
    return () => { window.removeEventListener('mousemove', onMove); ctx.revert(); };
  }, []);

  return (
    <section ref={rootRef} className="relative py-60 px-8 bg-black z-10 overflow-hidden perspective-[2500px]">
      {/* 3D Grid Floor */}
      <div className="vault-floor absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(139,92,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.3) 1px, transparent 1px)`,
        backgroundSize: '100px 100px',
        transform: 'rotateX(70deg) translateY(-10%) scale(2.5)',
        transformOrigin: 'top center'
      }} />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="mb-48 text-center">
          <div className="text-[10px] tracking-[0.4em] text-violet-400 font-bold mb-10 uppercase">Achievement System</div>
          <h2 ref={titleRef} className="font-editorial text-[clamp(4rem,10vw,12rem)] font-[800] text-white leading-[0.85] tracking-[-0.03em] italic">Tasks <span className="gradient-text not-italic">Gamified.</span></h2>
          <p className="mt-12 text-white/40 max-w-2xl mx-auto text-xl font-[200] leading-[1.6] tracking-[-0.01em]">Turn every contribution into an achievement. Earn XP, unlock legendary badges, and climb the industrial ranks.</p>
        </div>

        <div className="vault-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 items-start justify-center">
          {badges.map((b, i) => (
            <div
              key={i}
              className={`vault-card group relative aspect-[3/4.8] rounded-[2rem] lg:rounded-[2.5rem] border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-6 lg:p-8 transition-shadow duration-1000 preserve-3d cursor-none`}
              onMouseEnter={() => {
                setActiveBadge(b);
              }}
              onMouseLeave={() => {
                setActiveBadge(null);
              }}
              style={{ boxShadow: activeBadge === b ? `0 40px 100px -20px ${b.g}` : 'none' }}
            >
              {/* Iridescent Layer for Legendary */}
              {b.s === 'iridescent' && (
                <div className="iridescent-shimmer absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none rounded-[2.5rem] mix-blend-overlay" />
              )}

              {/* Glass reflection for Epic */}
              {b.s === 'glass' && (
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[2.5rem]" />
              )}

              <div className="h-full flex flex-col justify-between relative z-10 pointer-events-none">
                <div className="space-y-4">
                  <div className={`text-[10px] font-bold tracking-[0.5em] uppercase ${b.r === 'Legendary' ? 'animate-pulse' : ''}`} style={{ color: b.c }}>{b.r}</div>
                  <div className="font-editorial text-3xl text-white leading-none tracking-tight">{b.n}</div>
                </div>

                <div className="relative flex-1 flex items-center justify-center">
                  <div className={`absolute w-36 h-36 rounded-full border border-dashed border-white/5 ${b.r === 'Legendary' ? 'animate-spin-slow' : ''}`} />

                  {/* Badge Icon Synthesis */}
                  <div className="relative z-10 group-hover:scale-110 transition-all duration-1000">
                    {b.r === 'Legendary' ? (
                      <Trophy className="w-16 h-16 text-white/10 group-hover:text-white/80 transition-colors" />
                    ) : b.r === 'Epic' ? (
                      <ShieldCheck className="w-14 h-14 text-white/10 group-hover:text-white/70 transition-colors" />
                    ) : (
                      <Award className="w-12 h-12 text-white/10 group-hover:text-white/60 transition-colors" />
                    )}
                  </div>

                  {/* Light Leak Aura */}
                  <div className="absolute inset-0 blur-[80px] opacity-0 group-hover:opacity-40 transition-all duration-1000 scale-50 group-hover:scale-125" style={{ background: b.c }} />
                </div>

                <div className="flex justify-between items-end border-t border-white/5 pt-8">
                  <div>
                    <div className="text-[8px] font-bold text-white/20 uppercase tracking-widest mb-1">XP Reward</div>
                    <div className="text-xl font-editorial text-white/60 font-bold tracking-tighter">+{2500 * (i + 1)} XP</div>
                  </div>
                  <div className="text-[10px] font-black text-white/10 italic tracking-tighter">UNFOLD</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 05 — Stats (Monumental)
 * ───────────────────────────────────────────────────────────────────── */
function StatsScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const items = [{ n: '41K', l: 'TASKS SHIPPED' }, { n: '1.2K', l: 'PARTNER ORGS' }, { n: '94%', l: 'PLACEMENT' }, { n: '$140K', l: 'AVG SALARY' }];
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-item', { opacity: 0, y: 60, stagger: 0.1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sectionRef} className="relative py-60 bg-black z-10 border-y border-white/5">
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/0 to-black pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-20 lg:gap-8">
          {items.map((s, i) => (
            <div key={i} className="stat-item group text-center">
              <div className="font-editorial text-[clamp(4rem,9vw,9rem)] font-light text-white leading-none tracking-tighter mb-6 group-hover:scale-110 group-hover:text-violet-300 transition-all duration-700">{s.n}</div>
              <div className="text-[11px] tracking-[0.8em] text-white/20 uppercase font-bold group-hover:text-violet-400 transition-colors">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 06 — Outcomes (Floating Cluster)
 * ───────────────────────────────────────────────────────────────────── */
function OutcomesScene() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stories = [
    { w: 'Sara · Cairo', c: 'Stripe', q: 'Hired before my final year ended.' },
    { w: 'Mahmoud · Giza', c: 'Linear', q: 'The code spoke louder than my CV.' },
    { w: 'Yasmin · Alex', c: 'Ramp', q: 'A living portfolio recruiters trust.' },
    { w: 'Omar · Cairo', c: 'Figma', q: 'Profile was more than enough.' },
    { w: 'Laila · Tanta', c: 'Vercel', q: 'Direct access to the best teams.' }
  ];
  const row1 = [...stories, ...stories];
  const row2 = [...stories, ...stories].reverse();

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const chars = splitText(titleRef.current as HTMLElement, 'chars');
      gsap.from(chars, { rotateX: -90, opacity: 0, y: 30, stagger: 0.01, duration: 1, ease: "power4.out", scrollTrigger: { trigger: titleRef.current, start: "top 90%" } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative py-60 bg-black z-10 overflow-hidden">
      <div className="absolute inset-0 bg-black -z-10" />
      <div className="max-w-[1400px] mx-auto px-8 mb-32">
        <div className="text-[10px] tracking-[0.4em] text-white/50 font-bold mb-10 uppercase">Real Outcomes</div>
        <h2 ref={titleRef} className="font-editorial text-[clamp(3.5rem,8vw,8rem)] font-[800] text-white tracking-[-0.03em] italic leading-[0.9]">Verified <span className="gradient-text not-italic">Outcomes.</span></h2>
      </div>

      <div className="flex flex-col gap-10">
        <div className="flex animate-marquee-slow gap-8 whitespace-nowrap px-4">
          {row1.map((s, i) => (
            <article key={i} className="flex flex-col justify-between min-h-[340px] w-[440px] shrink-0 bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-md whitespace-normal group hover:bg-white/[0.05] hover:-translate-y-1 transition-all duration-700">
              <div className="font-editorial text-[clamp(1.4rem,2.5vw,2rem)] text-white/90 leading-tight italic font-light">&ldquo;{s.q}&rdquo;</div>
              <div className="flex items-end justify-between border-t border-white/5 pt-8">
                <div>
                  <div className="text-lg font-medium text-white/90">{s.w}</div>
                  <div className="text-[10px] tracking-[0.4em] text-white/30 mt-2 uppercase font-bold">Hired at {s.c}</div>
                </div>
                <div className="font-editorial text-3xl text-white/10 uppercase tracking-tighter group-hover:text-white/20 transition-colors">{s.c}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex animate-marquee-reverse-slow gap-8 whitespace-nowrap px-4">
          {row2.map((s, i) => (
            <article key={i} className="flex flex-col justify-between min-h-[340px] w-[440px] shrink-0 bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-md whitespace-normal group hover:bg-white/[0.05] hover:-translate-y-1 transition-all duration-700">
              <div className="font-editorial text-[clamp(1.4rem,2.5vw,2rem)] text-white/90 leading-tight italic font-light">&ldquo;{s.q}&rdquo;</div>
              <div className="flex items-end justify-between border-t border-white/5 pt-8">
                <div>
                  <div className="text-xl font-medium text-white/90">{s.w}</div>
                  <div className="text-[10px] tracking-[0.4em] text-white/30 mt-2 uppercase font-bold">Hired at {s.c}</div>
                </div>
                <div className="font-editorial text-4xl text-white/10 uppercase tracking-tighter group-hover:text-white/20 transition-colors">{s.c}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 07 — The End (Cinematic Fade)
 * ───────────────────────────────────────────────────────────────────── */
function ClosingScene() {
  const sectionRef = useRef<HTMLElement>(null);
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.closing-line', { opacity: 0, y: 40, stagger: 0.15, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%" } });
      gsap.from('.closing-cta', { opacity: 0, y: 20, stagger: 0.1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sectionRef} className="relative min-h-[90vh] flex flex-col items-center justify-center bg-black py-40 px-8 z-10 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08),transparent_70%)]" />
      <h2 className="font-editorial leading-[0.8] tracking-tighter text-white mb-20">
        <span className="closing-line block text-[clamp(3rem,11vw,11rem)] font-[100]">Stop writing.</span>
        <span className="closing-line block text-[clamp(3rem,11vw,11rem)] font-bold gradient-text pb-4">Start shipping.</span>
      </h2>
      <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
        <Magnetic className="closing-cta"><button className="bg-[#C4B5FD] text-black px-16 py-7 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-transform duration-500 shadow-[0_20px_60px_-10px_rgba(139,92,246,0.4)]">Join the Network →</button></Magnetic>
        <Magnetic className="closing-cta"><button className="border border-white/20 text-white/80 px-16 py-7 rounded-full font-bold text-lg hover:bg-white/5 hover:scale-105 active:scale-95 transition-all duration-500">I&apos;m Hiring</button></Magnetic>
      </div>
      <footer className="absolute bottom-12 w-full px-8 flex justify-between text-[10px] uppercase tracking-[0.5em] text-white/20"><span>UnFold &copy; 2026</span><span>Industrial Excellence</span></footer>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Main Application
 * ───────────────────────────────────────────────────────────────────── */
export default function CinematicLanding() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.8, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, lerp: 0.08, infinite: false, orientation: 'vertical' });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000)); gsap.ticker.lagSmoothing(0);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh); window.addEventListener('resize', refresh);
    return () => { lenis.destroy(); window.removeEventListener('load', refresh); window.removeEventListener('resize', refresh); };
  }, []);

  return (
    <main className="cinematic-root relative bg-black text-white selection:bg-violet-500 selection:text-white">
      <GrainOverlay />
      <Cursor />
      <HeroScene />
      <CompanyTrack />
      <CVTransformScene />
      <RarityVault />
      <StatsScene />
      <OutcomesScene />
      <ClosingScene />

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        html, body { background: #000 !important; cursor: none !important; }
        .font-editorial { font-family: 'Playfair Display', serif; }
        .gradient-text { background: linear-gradient(180deg, #fff 0%, ${ACCENT_HOT} 60%, ${ACCENT} 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .animate-marquee { animation: marquee 80s linear infinite; }
        .animate-marquee-slow { animation: marquee-no-rotate 100s linear infinite; }
        .animate-marquee-reverse-slow { animation: marquee-reverse 100s linear infinite; }
        @keyframes marquee { from { transform: translateX(0) rotate(-2deg); } to { transform: translateX(-50%) rotate(-2deg); } }
        @keyframes marquee-no-rotate { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes marquee-reverse { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .animate-noise-grain { animation: noise 0.2s infinite steps(4); }
        .animate-spin-slow { animation: spin 12s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes noise { 0% { transform: translate(0,0) } 10% { transform: translate(-5%,-5%) } 20% { transform: translate(-10%,5%) } 30% { transform: translate(5%,-10%) } 40% { transform: translate(-5%,15%) } 50% { transform: translate(-10%,5%) } 60% { transform: translate(15%,0) } 70% { transform: translate(0,10%) } 80% { transform: translate(-15%,0) } 90% { transform: translate(10%,5%) } 100% { transform: translate(5%,0) } }
        
        .cursor-dot { position: fixed; top: 0; left: 0; width: 8px; height: 8px; background: #fff; border-radius: 50%; z-index: 100000; pointer-events: none; box-shadow: 0 0 6px rgba(255,255,255,0.6); }
        .cursor-ring { position: fixed; top: 0; left: 0; width: 40px; height: 40px; border: 1.5px solid rgba(255,255,255,0.7); border-radius: 50%; z-index: 99999; pointer-events: none; will-change: transform; transition: width 0.3s cubic-bezier(0.23, 1, 0.32, 1), height 0.3s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.3s; }
        .cursor-ring--active { width: 100px; height: 100px; background: rgba(139,92,246,0.12); border-color: rgba(139,92,246,0.6); }
        .cursor-ring--scan { width: 120px; height: 120px; border: 2px dashed rgba(139,92,246,0.6); background: rgba(139,92,246,0.05); }
        .cursor-label { position: fixed; top: 0; left: 0; z-index: 100001; pointer-events: none; font-size: 10px; text-transform: uppercase; letter-spacing: 0.5em; color: #fff; opacity: 0; transition: opacity 0.3s; white-space: nowrap; font-weight: bold; }
        .cursor-label--show { opacity: 1; }

        @media (max-width: 768px) { .cursor-dot, .cursor-ring, .cursor-label { display: none; } html, body { cursor: auto !important; } }
      `}</style>
    </main>
  );
}
