'use client';

import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Award, Sparkles, Users, ArrowRight } from 'lucide-react';

interface ShatterEffectProps {
  text: string;
  color?: string;
  fontSize?: number;
  onComplete?: () => void;
}

function ShatterEffect({ 
  text, 
  color = "#06B6D4", 
  fontSize = 140,
  onComplete 
}: ShatterEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = 400;

    ctx.font = `bold ${fontSize}px Inter, sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const x = canvas.width / 2;
    const y = 150;
    ctx.fillText(text, x, y);
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    const particles = [];
    const step = 4;
    
    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        const index = (y * canvas.width + x) * 4;
        if (data[index + 3] > 10) {
          particles.push({
            x: x,
            y: y,
            originX: x,
            originY: y,
            vx: (Math.random() - 0.5) * 15,
            vy: Math.random() * 15 + 5,
            color: `rgb(${data[index]}, ${data[index+1]}, ${data[index+2]})`,
          });
        }
      }
    }
    
    particlesRef.current = particles;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let startTime = Date.now();
    const duration = 2000;
    
    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach(p => {
        p.vy += 0.3;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.vy *= 0.99;
        
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 3, 3);
      });
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        if (onComplete) onComplete();
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [text, color, fontSize, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ width: '100%', height: '400px', top: '50%', transform: 'translateY(-50%)' }}
    />
  );
}

interface FluidPixelsEffectProps {
  text: string;
  fontSize?: number;
  fontFamily?: string;
  textColor?: string;
  particleSize?: number;
  dispersionRadius?: number;
  returnSpeed?: number;
  friction?: number;
  repulsionStrength?: number;
  swirl?: number;
}

function FluidPixelsEffect({
  text,
  fontSize = 48,
  fontFamily = 'Inter',
  textColor = '#06B6D4',
  particleSize = 5,
  dispersionRadius = 70,
  returnSpeed = 0.06,
  friction = 0.9,
  repulsionStrength = 3,
  swirl = 0.02,
}: FluidPixelsEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);
  const animationRef = useRef<number>();
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    // Set canvas size to match parent exactly
    const resizeCanvas = () => {
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeCanvas();

    // Draw text to get pixel data - matching the exact styling
    ctx.font = `bold ${fontSize}px ${fontFamily}`;
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const x = canvas.width / 2;
    const y = canvas.height / 2;
    ctx.fillText(text, x, y);

    // Get image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // Create particles from pixels - preserving original colors
    const particles = [];
    const step = Math.max(2, Math.floor(particleSize / 2));

    for (let py = 0; py < canvas.height; py += step) {
      for (let px = 0; px < canvas.width; px += step) {
        const index = (py * canvas.width + px) * 4;
        if (data[index + 3] > 10) {
          particles.push({
            x: px,
            y: py,
            originX: px,
            originY: py,
            vx: 0,
            vy: 0,
            color: `rgb(${data[index]}, ${data[index+1]}, ${data[index+2]})`,
          });
        }
      }
    }

    particlesRef.current = particles;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < dispersionRadius && mouseRef.current.x > -9990) {
          const angle = Math.atan2(dy, dx);
          const force = (1 - dist / dispersionRadius) * repulsionStrength;
          p.vx -= Math.cos(angle) * force;
          p.vy -= Math.sin(angle) * force;
        }

        const returnDx = p.originX - p.x;
        const returnDy = p.originY - p.y;
        p.vx += returnDx * returnSpeed;
        p.vy += returnDy * returnSpeed;

        p.vx *= friction;
        p.vy *= friction;

        p.vx += (Math.random() - 0.5) * swirl;
        p.vy += (Math.random() - 0.5) * swirl;

        p.x += p.vx;
        p.y += p.vy;

        // Use the exact pixel color from the original text
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, particleSize / 2, 0, Math.PI * 2);
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    // Handle resize
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      // Reinitialize particles on resize
      ctx.font = `bold ${fontSize}px ${fontFamily}`;
      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);
      
      const newImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const newData = newImageData.data;
      
      const newParticles = [];
      const newStep = Math.max(2, Math.floor(particleSize / 2));
      
      for (let py = 0; py < canvas.height; py += newStep) {
        for (let px = 0; px < canvas.width; px += newStep) {
          const index = (py * canvas.width + px) * 4;
          if (newData[index + 3] > 10) {
            newParticles.push({
              x: px,
              y: py,
              originX: px,
              originY: py,
              vx: 0,
              vy: 0,
              color: `rgb(${newData[index]}, ${newData[index+1]}, ${newData[index+2]})`,
            });
          }
        }
      }
      
      particlesRef.current = newParticles;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    resizeObserver.observe(parent);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [text, fontSize, fontFamily, textColor, particleSize, dispersionRadius, returnSpeed, friction, repulsionStrength, swirl]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ width: '100%', height: '100%' }}
    />
  );
}

// Generate stable particles
const generateStableParticles = () => {
  const particles = [];
  for (let i = 0; i < 50; i++) {
    particles.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    });
  }
  return particles;
};

// Advanced background
const StableBackground = ({ mousePosition }: { mousePosition: { x: number; y: number } }) => {
  const particles = useMemo(() => generateStableParticles(), []);

  return (
    <>
      {/* Starfield */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={`star-${particle.id}`}
            className="absolute rounded-full bg-white"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-lg" width="200" height="200" patternUnits="userSpaceOnUse">
              <path d="M 200 0 L 0 0 0 200" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
            <pattern id="grid-md" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.3" />
            </pattern>
            <pattern id="grid-sm" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-lg)" opacity="0.5" />
          <rect width="100%" height="100%" fill="url(#grid-md)" opacity="0.3" />
          <rect width="100%" height="100%" fill="url(#grid-sm)" opacity="0.2" />
        </svg>
      </div>

      {/* Blobs */}
      {[
        { x: -32, y: 0, size: 96, duration: 25, delay: 0, color: 'from-cyan-500', secondary: 'to-blue-500' },
        { x: 0, y: -24, size: 80, duration: 30, delay: 2, color: 'from-purple-500', secondary: 'to-pink-500' },
        { x: 32, y: 0, size: 72, duration: 20, delay: 4, color: 'from-emerald-500', secondary: 'to-teal-500' },
        { x: 0, y: 32, size: 88, duration: 28, delay: 1, color: 'from-orange-500', secondary: 'to-red-500' },
      ].map((blob, i) => (
        <motion.div
          key={`blob-${i}`}
          className={`absolute rounded-full blur-3xl bg-gradient-to-br ${blob.color} ${blob.secondary}`}
          style={{
            width: `${blob.size * 4}px`,
            height: `${blob.size * 4}px`,
            right: `${blob.x}%`,
            top: `${blob.y}%`,
            opacity: 0.08,
          }}
          animate={{
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: blob.delay,
          }}
        />
      ))}

      {/* Mouse gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.08) 25%, transparent 50%)`,
        }}
      />

      {/* Performance circles */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full border border-white/5"
        animate={{
          scale: [1, 1.15, 0.9, 1],
          opacity: [0.2, 0.35, 0.15, 0.2],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-white/3"
        animate={{
          scale: [1, 0.95, 1.05, 1],
          opacity: [0.15, 0.25, 0.1, 0.15],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
    </>
  );
};

export default function PremiumStudentsSection() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [showShatter, setShowShatter] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [hoveredElement, setHoveredElement] = useState<'title' | 'subtitle' | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          // Add small delay before shatter starts
          setTimeout(() => {
            setShowShatter(true);
          }, 300); // 300ms delay before dropping

          setTimeout(() => {
            setShowShatter(false);
            setShowFinal(true);
          }, 2300); // 2000ms shatter + 300ms delay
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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Define original colors
  const titleColor = "#FFFFFF"; // White
  const subtitleColor = "rgba(255, 255, 255, 0.7)"; // White with 0.7 opacity

  return (
    <div ref={containerRef} className="relative w-full min-h-screen overflow-hidden bg-black">
      {/* Background */}
      <StableBackground mousePosition={mousePosition} />

      <motion.div
        ref={sectionRef}
        className="relative z-10 flex items-center justify-center min-h-screen px-4 md:px-8 py-20"
      >
        <div className="w-full max-w-7xl">
          {/* Section Header */}
          <motion.div
            className="mb-20 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center gap-3 mb-8 px-5 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl"
              animate={{
                borderColor: ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.4)', 'rgba(255,255,255,0.2)'],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Globe className="w-5 h-5 text-cyan-400" />
              <span className="text-xs md:text-sm tracking-[2px] text-white/70 uppercase font-semibold">
                Empowering Students
              </span>
              <Award className="w-5 h-5 text-emerald-400" />
            </motion.div>

            {/* Shatter Effect */}
            <AnimatePresence>
              {showShatter && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full"
                  style={{ height: '600px' }}
                >
                  <div className="absolute inset-0 flex items-center justify-center" style={{ top: '50px' }}>
                    <ShatterEffect
                      text="For Students"
                      color="#06B6D4"
                      fontSize={100}
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center" style={{ top: '180px' }}>
                    <ShatterEffect
                      text="Gain real experience. Build your portfolio."
                      color="#06B6D4"
                      fontSize={32}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Main Content */}
          <AnimatePresence>
            {showFinal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full flex flex-col items-center justify-center"
              >
                <div className="flex flex-col items-center gap-16 max-w-5xl mx-auto">
                  {/* Centered Title with Icon - Hover triggers fluid effect */}
                  <motion.div
                    ref={titleRef}
                    className="relative w-full text-center flex items-center justify-center"
                    onHoverStart={() => setHoveredElement('title')}
                    onHoverEnd={() => setHoveredElement(null)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {/* Static Title - Always visible, only fades when hovered */}
                    <motion.div
                      className="flex flex-row items-center justify-center gap-8 z-10"
                      animate={{
                        opacity: hoveredElement === 'title' ? 0 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <h2 className="font-['Inter'] font-black text-7xl lg:text-8xl text-white tracking-tight">
                        For Students
                      </h2>

                      {/* Icon */}
                      <motion.div
                        animate={{
                          rotate: [0, 10, -5, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >

                          <path d="M28.265 0L0 13.6175L28.265 27.235L51.37 16.2975V37.235H56.53V13.6175L28.265 0Z" fill="url(#grad1)" />
                          <path d="M7.9275 30.4025V41.34L28.265 51.705L48.6025 41.34V30.4025L28.265 40.7675L7.9275 30.4025Z" fill="url(#grad1)" fillOpacity="0.8" />
                          <circle cx="28.265" cy="44.5" r="3.5" fill="url(#grad1)" fillOpacity="0.6" />
                          <defs>
                            <linearGradient id="grad1" x1="0" y1="0" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#06B6D4" />
                              <stop offset="100%" stopColor="#10B981" />
                            </linearGradient>
                          </defs>
                        
                      </motion.div>
                    </motion.div>

                    {/* Fluid Effect on Hover - Exactly matches title position and colors */}
                    <AnimatePresence>
                      {hoveredElement === 'title' && titleRef.current && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="absolute inset-0"
                          style={{
                            width: '100%',
                            height: '100%',
                          }}
                        >
                          <FluidPixelsEffect
                            text="For Students"
                            fontSize={96}
                            fontFamily="Inter"
                            textColor={titleColor}
                            particleSize={3}
                            dispersionRadius={80}
                            returnSpeed={0.05}
                            friction={0.9}
                            repulsionStrength={2}
                            swirl={0.01}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Centered Subtitle - Hover triggers fluid effect */}
                  <motion.div
                    ref={subtitleRef}
                    className="relative w-full text-center"
                    onHoverStart={() => setHoveredElement('subtitle')}
                    onHoverEnd={() => setHoveredElement(null)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {/* Static Subtitle */}
                    <motion.p
                      className="font-['Inter'] font-light text-2xl lg:text-3xl text-white/70 leading-relaxed max-w-5xl mx-auto z-10 relative"
                      animate={{
                        opacity: hoveredElement === 'subtitle' ? 0 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      Gain real experience. Build your portfolio.
                    </motion.p>

                    {/* Fluid Effect on Hover - Exactly matches subtitle position and colors */}
                    <AnimatePresence>
                      {hoveredElement === 'subtitle' && subtitleRef.current && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="absolute inset-0"
                          style={{
                            width: '100%',
                            height: '100%',
                          }}
                        >
                          <FluidPixelsEffect
                            text="Gain real experience. Build your portfolio."
                            fontSize={28}
                            fontFamily="Inter"
                            textColor={subtitleColor}
                            particleSize={2}
                            dispersionRadius={80}
                            returnSpeed={0.05}
                            friction={0.92}
                            repulsionStrength={1.5}
                            swirl={0.01}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>




                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom accent */}
          <motion.div
            className="mt-24 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          />
        </div>
      </motion.div>
    </div>
  );
}