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
import { gsap, ScrollTrigger, EASE_INDUSTRIAL, splitText } from '../_lib/gsap-init';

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
      // Character reveal logic using exported splitText from gsap-init
      const chars = splitText(titleRef.current as HTMLElement, { type: 'chars' });
      gsap.from(chars, { rotateX: -90, opacity: 0, y: 50, stagger: 0.02, duration: 1.5, ease: "power4.out", delay: 0.5 });
      gsap.from('.hero-meta', { opacity: 0, y: 20, duration: 1, delay: 1.2, ease: "power3.out" });
      gsap.to('.hero-parallax', { yPercent: -20, opacity: 0, scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: true } });
    }, rootRef);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={rootRef} className="relative min-h-[110vh] flex items-center justify-center bg-black overflow-hidden z-10" style={{ paddingTop: NAVBAR_HEIGHT }}>
      <HeroSingularity />
      <div className="relative z-10 w-full max-w-[1400px] px-8 text-center hero-parallax">
        <div className="hero-meta mb-10 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.6em] text-white/40">
          <span className="w-12 h-[1px] bg-white/10" /> Industrial Narrative 01 <span className="w-12 h-[1px] bg-white/10" />
        </div>
        <h1 ref={titleRef} className="font-editorial leading-[0.8] tracking-tighter text-white">
          <span className="block text-[clamp(4rem,14vw,14rem)] font-[200]">Don&apos;t write</span>
          <span className="block text-[clamp(4rem,14vw,14rem)] font-bold gradient-text pb-4">résumés.</span>
          <span className="block text-[clamp(4rem,14vw,14rem)] font-[200] italic text-white/50">Ship proof.</span>
        </h1>
        <div className="hero-meta mt-16 flex flex-col items-center gap-12">
          <p className="max-w-xl text-xl text-white/40 font-light leading-relaxed">Bridging the chasm between raw talent and industrial demand. We turn commits into career equity.</p>
          <Magnetic><button className="group relative bg-white text-black px-16 py-7 rounded-full font-bold overflow-hidden transition-transform hover:scale-105 active:scale-95"><span className="relative z-10">Start Shipping →</span><div className="absolute inset-0 bg-violet-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500" /></button></Magnetic>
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
  const brands = ['STRIPE', 'LINEAR', 'VERCEL', 'RAMP', 'FIGMA', 'NOTION', 'SUPABASE', 'OPENAI'];
  return (
    <section className="relative py-40 bg-black overflow-hidden border-y border-white/5 perspective-[2000px] z-10">
      <div className="flex animate-marquee gap-32 whitespace-nowrap rotate-[-2deg] scale-110">
        {[...brands, ...brands].map((b, i) => (
          <span key={i} className="font-editorial text-[8vw] font-[100] text-white/5 hover:text-white/40 transition-colors cursor-default select-none">{b} <span className="mx-16 opacity-20">✦</span></span>
        ))}
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black via-transparent to-black" />
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 03 — The Synthesis (WebGL Depth)
 * ───────────────────────────────────────────────────────────────────── */
function CVTransformScene() {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const chars = splitText(titleRef.current as HTMLElement, { type: 'chars' });
      const tl = gsap.timeline({ 
        scrollTrigger: { 
          trigger: rootRef.current, 
          start: 'top 80%', 
          toggleActions: "play none none none",
          invalidateOnRefresh: true 
        } 
      });
      gsap.set('.cv-output', { opacity: 0, xPercent: 20, rotate: 5, scale: 0.9 }); 
      gsap.set('.cv-line-inner', { scaleX: 0 });
      
      tl.from(chars, { rotateX: -90, opacity: 0, y: 30, stagger: 0.01, duration: 1, ease: "power4.out" })
        .fromTo('.cv-commit', { y: 60, opacity: 0 }, { y: -100, opacity: 1, stagger: 0.05, duration: 1.5, ease: "power4.out" }, 0.5)
        .to('.cv-github', { xPercent: -12, rotate: -6, scale: 0.9, duration: 1 }, 0.8)
        .to('.cv-line-inner', { scaleX: 1, duration: 0.8 }, 1.1)
        .to('.cv-output', { opacity: 1, xPercent: 0, rotate: 0, scale: 1, duration: 1.2, ease: "elastic.out(1, 0.75)" }, 1.3)
        .fromTo('.cv-meta-row', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.8 }, 1.7)
        .fromTo('.cv-seal', { scale: 0, rotate: -60 }, { scale: 1, rotate: 0, duration: 0.8, ease: "back.out(1.7)" }, 2.0);
    }, rootRef);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={rootRef} className="relative bg-black flex flex-col justify-center py-60 px-8 z-10 overflow-hidden">
      <div className="absolute inset-0 bg-black -z-10" />
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="mb-24 grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
          <div>
            <div className="text-[10px] tracking-[0.8em] text-violet-400 uppercase mb-8 font-bold">Scene 03 / Synthesis</div>
            <h2 ref={titleRef} className="font-editorial text-[clamp(2.5rem,7vw,7rem)] leading-[0.85] text-white tracking-tighter">GitHub activity<br /><span className="gradient-text font-bold">becomes your CV.</span></h2>
          </div>
          <p className="max-w-md text-xl text-white/40 leading-relaxed font-light">The UnFold engine distilled raw code into human-readable achievements that recruiters trust.</p>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_180px_1fr] items-center gap-16">
          <div className="cv-github bg-white/[0.02] border border-white/10 rounded-2xl p-10 backdrop-blur-3xl shadow-2xl">
            <div className="flex justify-between border-b border-white/5 pb-6 mb-10"><div className="flex gap-2">{[1,2,3].map(i => <div key={i} className="h-2.5 w-2.5 rounded-full bg-white/20" />)}</div><span className="text-[10px] font-mono text-white/30 tracking-[0.3em] uppercase tracking-widest">COMMIT LOG</span></div>
            <div className="h-[280px] overflow-hidden space-y-4"> {['feat: task marketplace', 'fix: race condition', 'refactor: CV engine', 'perf: 42% boost', 'test: golden path', 'feat: badges'].map((c, i) => ( <div key={i} className="cv-commit flex items-center gap-5 bg-white/[0.02] border border-white/5 p-5 rounded-2xl font-mono text-[12px] text-white/50"><div className="h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_8px_#8B5CF6]" /><span className="text-white/20">#{420+i}</span><span className="truncate">{c}</span></div> ))} </div>
          </div>
          <div className="relative flex flex-col items-center"><div className="h-[1px] w-full bg-white/15 overflow-hidden"><div className="cv-line-inner h-full w-full origin-left bg-gradient-to-r from-transparent to-violet-500" /></div><div className="mt-6 text-[10px] tracking-[0.5em] text-white/50 uppercase font-bold">Synthesize</div></div>
          <div className="cv-output w-full max-w-[450px] min-h-[580px] bg-[#fdfdfc] rounded-3xl p-10 text-black shadow-2xl relative">
            <div className="flex justify-between border-b border-black/10 pb-8 mb-10"><div><div className="text-[10px] font-bold tracking-[0.3em] text-black/40 mb-3 uppercase italic font-mono">UnFold Verified Talent</div><div className="font-editorial text-4xl font-bold tracking-tighter">Alex Morgan</div></div><div className="cv-seal h-20 w-20 flex items-center justify-center rounded-full border-2 border-black font-editorial text-[10px] font-bold text-center italic leading-tight p-2 uppercase shrink-0">UnFold<br />Verified</div></div>
            <div className="space-y-8"> {[{l:'RECENT OUTCOME',v:'Built Stripe Pipeline'}, {l:'COMPLEXITY',v:'High · Systems'}, {l:'BADGES EARNED',v:'14 Verified Badges'}].map((r, i) => ( <div key={i} className="cv-meta-row"><div className="text-[10px] font-bold text-black/30 tracking-[0.3em] mb-2">{r.l}</div><div className="text-base font-semibold tracking-tight">{r.v}</div></div> ))} </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────
 *  Scene 04 — The Badges (Physical Simulation)
 * ───────────────────────────────────────────────────────────────────── */
function BadgeScene() {
  const badges = [
    { n: 'First Ship', r: 'Common', c: '#94A3B8' }, { n: 'Code Warrior', r: 'Rare', c: '#8B5CF6' },
    { n: 'Rising Star', r: 'Epic', c: '#C4B5FD' }, { n: 'Merge Mage', r: 'Legendary', c: '#FCD34D' }
  ];
  return (
    <section className="relative py-48 px-8 bg-black z-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-32">
          <h2 className="font-editorial text-[clamp(2.5rem,6vw,6rem)] text-white tracking-tighter mb-8">Proof that counts.</h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg font-light">Badges aren&apos;t just pixels. They are cryptographically verified milestones of your engineering journey.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((b, i) => (
            <div key={i} className="badge-card group relative aspect-[3/4] bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 transition-all duration-700 hover:border-white/30 hover:scale-[1.02] cursor-none" data-cursor-label="View Badge">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold tracking-[0.4em] uppercase mb-4" style={{ color: b.c }}>{b.r}</div>
                  <div className="font-editorial text-3xl text-white leading-tight">{b.n}</div>
                </div>
                <div className="relative h-32 w-32 mx-auto">
                  <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl group-hover:bg-white/20 transition-colors" />
                  <div className="relative z-10 w-full h-full border-2 border-white/20 rounded-full flex items-center justify-center font-editorial text-4xl opacity-40 group-hover:opacity-100 transition-opacity">UF</div>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/20"><span>Verified</span><span>#00{i+1}</span></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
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
  const items = [ {n:'41K',l:'TASKS SHIPPED'}, {n:'1.2K',l:'PARTNER ORGS'}, {n:'94%',l:'PLACEMENT'}, {n:'$140K',l:'AVG SALARY'} ];
  return (
    <section className="py-60 bg-black z-10 border-y border-white/5">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-20 lg:gap-8">
          {items.map((s, i) => (
            <div key={i} className="group text-center">
              <div className="font-editorial text-[clamp(4rem,9vw,9rem)] font-light text-white leading-none tracking-tighter mb-6 group-hover:scale-110 transition-transform duration-700">{s.n}</div>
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
    {w:'Sara · Cairo',c:'Stripe',q:'Hired before my final year ended.'}, 
    {w:'Mahmoud · Giza',c:'Linear',q:'The code spoke louder than my CV.'}, 
    {w:'Yasmin · Alex',c:'Ramp',q:'A living portfolio recruiters trust.'}, 
    {w:'Omar · Cairo',c:'Figma',q:'Profile was more than enough.'}, 
    {w:'Laila · Tanta',c:'Vercel',q:'Direct access to the best teams.'} 
  ];
  const row1 = [...stories, ...stories];
  const row2 = [...stories, ...stories].reverse();

  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const chars = splitText(titleRef.current as HTMLElement, { type: 'chars' });
      gsap.from(chars, { rotateX: -90, opacity: 0, y: 30, stagger: 0.01, duration: 1, ease: "power4.out", scrollTrigger: { trigger: titleRef.current, start: "top 90%" } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative py-60 bg-black z-10 overflow-hidden">
      <div className="absolute inset-0 bg-black -z-10" />
      <div className="max-w-[1400px] mx-auto px-8 mb-24">
        <div className="text-[10px] tracking-[0.8em] text-white/30 uppercase mb-8 font-bold">Outcome 03 / Stories</div>
        <h2 ref={titleRef} className="font-editorial text-[clamp(3rem,7vw,7rem)] text-white tracking-tighter italic leading-none">Real Outcomes.</h2>
      </div>
      
      <div className="flex flex-col gap-10">
        <div className="flex animate-marquee-slow gap-8 whitespace-nowrap px-4">
          {row1.map((s, i) => (
            <article key={i} className="flex flex-col justify-between min-h-[340px] w-[440px] shrink-0 bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-md whitespace-normal group hover:bg-white/[0.05] transition-colors duration-700">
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
            <article key={i} className="flex flex-col justify-between min-h-[340px] w-[440px] shrink-0 bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-md whitespace-normal group hover:bg-white/[0.05] transition-colors duration-700">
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
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center bg-black py-40 px-8 z-10 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08),transparent_70%)]" />
      <h2 className="font-editorial leading-[0.8] tracking-tighter text-white mb-20">
        <span className="block text-[clamp(3rem,11vw,11rem)] font-[100]">Stop writing.</span>
        <span className="block text-[clamp(3rem,11vw,11rem)] font-bold gradient-text pb-4">Start shipping.</span>
      </h2>
      <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
        <Magnetic><button className="bg-[#C4B5FD] text-black px-16 py-7 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-transform shadow-[0_20px_60px_-10px_rgba(139,92,246,0.4)]">Join the Network →</button></Magnetic>
        <Magnetic><button className="border border-white/20 text-white/80 px-16 py-7 rounded-full font-bold text-lg hover:bg-white/5 transition-colors">I&apos;m Hiring</button></Magnetic>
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
    const lenis = new Lenis({ duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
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
      <BadgeScene />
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
        @keyframes noise { 0% { transform: translate(0,0) } 10% { transform: translate(-5%,-5%) } 20% { transform: translate(-10%,5%) } 30% { transform: translate(5%,-10%) } 40% { transform: translate(-5%,15%) } 50% { transform: translate(-10%,5%) } 60% { transform: translate(15%,0) } 70% { transform: translate(0,10%) } 80% { transform: translate(-15%,0) } 90% { transform: translate(10%,5%) } 100% { transform: translate(5%,0) } }
        
        .cursor-dot { position: fixed; top: 0; left: 0; width: 6px; height: 6px; background: #fff; border-radius: 50%; z-index: 100000; pointer-events: none; mix-blend-mode: difference; }
        .cursor-ring { position: fixed; top: 0; left: 0; width: 40px; height: 40px; border: 1.5px solid rgba(255,255,255,0.8); border-radius: 50%; z-index: 99999; pointer-events: none; will-change: transform; mix-blend-mode: difference; transition: width 0.3s cubic-bezier(0.23, 1, 0.32, 1), height 0.3s cubic-bezier(0.23, 1, 0.32, 1); }
        .cursor-ring--active { width: 100px; height: 100px; background: rgba(255,255,255,0.15); border-color: transparent; backdrop-blur: 5px; }
        .cursor-label { position: fixed; top: 0; left: 0; z-index: 100001; pointer-events: none; font-size: 10px; text-transform: uppercase; letter-spacing: 0.5em; color: #fff; opacity: 0; transition: opacity 0.3s; white-space: nowrap; font-weight: bold; mix-blend-mode: difference; }
        .cursor-label--show { opacity: 1; }

        @media (max-width: 768px) { .cursor-dot, .cursor-ring, .cursor-label { display: none; } html, body { cursor: auto !important; } }
      `}</style>
    </main>
  );
}
