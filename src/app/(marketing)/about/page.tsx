'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue, useMotionTemplate, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

/* ─────────────────────────── DATA ─────────────────────────── */
const MISSION = "Our mission is to help fresh graduates gain real-world experience through meaningful micro-internship opportunities — turning classroom theory into verified, on-the-job proof.";
const FUTURE_VISION = "Connecting startups and graduates through meaningful experiences that accelerate career growth — at scale, verified, and built for the next generation of engineers.";

const ENGINEERS = [
  { name: 'Mounir Amir', role: 'Co-Founder', profession: 'Software Engineer', initials: 'MA', gradient: 'from-[#FF0055] to-[#0000FF]', skills: ['Backend Architecture', 'System Design'] },
  { name: 'Farah Hesham', role: 'Co-Founder', profession: 'Software Engineer', initials: 'FH', gradient: 'from-[#00FF87] to-[#60EFFF]', skills: ['Frontend Development', 'UI/UX Design'] },
  { name: 'Rana Said', role: 'Co-Founder', profession: 'Software Engineer', initials: 'RS', gradient: 'from-[#FF8C00] to-[#E52E71]', skills: ['Product Strategy', 'API Design'] },
  { name: 'Mayar Essam', role: 'Co-Founder', profession: 'Software Engineer', initials: 'ME', gradient: 'from-[#8A2387] to-[#E94057]', skills: ['Data Engineering', 'Cloud Infrastructure'] },
  { name: 'Mohamed Hesham', role: 'Co-Founder', profession: 'Software Engineer', initials: 'MH', gradient: 'from-[#00C9FF] to-[#92FE9D]', skills: ['Mobile Development', 'DevOps'] },
  { name: 'Mustafa Nasser', role: 'Co-Founder', profession: 'Software Engineer', initials: 'MN', gradient: 'from-[#f12711] to-[#f5af19]', skills: ['Security & Auth', 'Database Design'] },
];

const VALUES = [
  { title: 'Innovation', desc: 'Creating new opportunities for future professionals.', number: '01' },
  { title: 'Collaboration', desc: 'Building bridges between students, graduates, and companies.', number: '02' },
  { title: 'Growth', desc: 'Helping every engineer level up through real, applied work.', number: '03' },
  { title: 'Accessibility', desc: 'Making meaningful experience available to everyone, everywhere.', number: '04' },
];

/* ─────────────────── COMPONENTS ─────────────────── */

// 1. Mouse Tracking Spotlight Background
function SpotlightBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 opacity-40 mix-blend-screen"
      style={{
        background: useMotionTemplate`
          radial-gradient(
            800px circle at ${mouseX}px ${mouseY}px,
            rgba(155, 77, 255, 0.15),
            transparent 80%
          )
        `,
      }}
    />
  );
}

// 2. Holographic 3D Card for Engineers
function HolographicCard({ member }: { member: typeof ENGINEERS[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-full h-[400px] rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md cursor-crosshair overflow-hidden group"
    >
      {/* Dynamic Glare */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"
        style={{
          background: useMotionTemplate`radial-gradient(farthest-corner circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.8) 10%, rgba(255, 255, 255, 0.1) 40%, transparent 80%)`
        }}
      />
      
      {/* 3D Content Container */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between" style={{ transform: "translateZ(50px)" }}>
        <div className="flex justify-between items-start">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-xl font-black text-white shadow-2xl`}>
            {member.initials}
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">{member.role}</p>
        </div>
        
        <div>
          <h3 className="text-3xl font-black text-white mb-2">{member.name}</h3>
          <p className="text-accent mb-4 font-mono text-sm">{member.profession}</p>
          <div className="flex flex-wrap gap-2">
            {member.skills.map(s => (
              <span key={s} className="px-3 py-1 rounded-full border border-white/20 text-xs text-white/70 backdrop-blur-md">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// 3. Magnetic Button
function MagneticButton({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onClick={onClick}
      className="relative cursor-pointer"
    >
      {children}
    </motion.div>
  );
}

// 4. Kinetic Text Reveal
function KineticText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(20px)", y: 40, rotateX: -90 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: i * 0.05, ease: [0.2, 0.65, 0.3, 0.9] }}
          className="inline-block origin-bottom"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}

// 5. Interactive Core Principles
function InteractiveCorePrinciples() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-40 max-w-7xl mx-auto px-6 z-10">
      <div className="mb-20 text-center md:text-left">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">Core Principles</h2>
        <p className="mt-4 text-xl text-white/50">The driving forces behind every decision we make.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Side: Tabs */}
        <div className="lg:w-1/3 flex flex-col gap-4 relative">
          {VALUES.map((val, i) => {
            const isActive = active === i;
            return (
              <button
                key={val.number}
                onClick={() => setActive(i)}
                className={`relative px-8 py-6 text-left rounded-2xl transition-colors duration-500 overflow-hidden ${isActive ? 'text-white' : 'text-white/40 hover:text-white/70'}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/10 rounded-2xl border border-white/20 mix-blend-screen"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 text-2xl font-black">{val.number}</span>
                <span className="relative z-10 block text-xl font-bold mt-2">{val.title}</span>
              </button>
            );
          })}
        </div>

        {/* Right Side: Content */}
        <div className="lg:w-2/3 relative">
          <div className="relative w-full h-[500px] bg-white/[0.02] border border-white/10 rounded-[2rem] p-12 overflow-hidden flex flex-col justify-center">
            <motion.div
               key={`glow-${active}`}
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 1.2 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] pointer-events-none"
            />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                <div className="text-[8rem] leading-none font-black text-white/5 absolute -top-10 -right-10 pointer-events-none">
                  {VALUES[active].number}
                </div>
                <h3 className="text-5xl md:text-6xl font-black text-white mb-8">{VALUES[active].title}</h3>
                <p className="text-2xl text-white/60 leading-relaxed max-w-lg">{VALUES[active].desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ─────────────────── MAIN PAGE ─────────────────── */
export default function AboutPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);

  return (
    <div ref={containerRef} className="bg-black min-h-screen text-white overflow-hidden font-sans selection:bg-accent selection:text-white">
      <SpotlightBackground />

      {/* --- HERO: Massive Typographic Impact --- */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <motion.div style={{ scale: heroScale, opacity: heroOpacity, y: heroY }} className="text-center z-10 perspective-[1000px]">
          <motion.div 
            initial={{ rotateX: 45, opacity: 0, y: 100 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-[12vw] font-black leading-[0.8] tracking-tighter uppercase mix-blend-difference text-white">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">The Future</span>
              <span className="block text-accent">UnFolded</span>
            </h1>
          </motion.div>
        </motion.div>

        {/* Floating gradient orb */}
        <motion.div 
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1],
            borderRadius: ["40%", "60%", "40%"]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-gradient-to-tr from-accent via-fuchsia-600 to-indigo-600 rounded-full blur-[100px] opacity-20 -z-10 mix-blend-screen"
        />
      </section>

      {/* --- MISSION: Kinetic Text --- */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-32 z-10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
            <KineticText text={MISSION} />
          </div>
        </div>
      </section>

      {/* --- INTERACTIVE TABS: Values --- */}
      <InteractiveCorePrinciples />

      {/* --- 3D HOLOGRAPHIC GRID: The Team --- */}
      <section className="relative py-40 px-6 max-w-7xl mx-auto z-10 perspective-[2000px]">
        <div className="text-center mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black uppercase tracking-tighter"
          >
            The Architects
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ENGINEERS.map((eng, i) => (
            <motion.div
              key={eng.name}
              initial={{ opacity: 0, z: -100, rotateY: 30 }}
              whileInView={{ opacity: 1, z: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
            >
              <HolographicCard member={eng} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- CTA: Magnetic Final Push --- */}
      <section className="relative h-screen flex flex-col items-center justify-center z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent pointer-events-none" />
        
        <div className="text-center max-w-4xl px-6 relative z-10">
          <motion.p 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-2xl md:text-4xl font-light text-white/70 mb-16 leading-relaxed"
          >
            {FUTURE_VISION}
          </motion.p>

          <div className="flex justify-center">
            <MagneticButton>
              <Link href="/tasks">
                <div className="group relative px-16 py-8 rounded-full bg-white text-black font-black text-3xl md:text-5xl uppercase tracking-tighter overflow-hidden">
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] rounded-[50%_50%_0_0] group-hover:rounded-none" />
                  <span className="relative z-10 mix-blend-difference text-white">Initialize System</span>
                </div>
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

    </div>
  );
}
