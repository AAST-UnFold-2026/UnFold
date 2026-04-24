'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseOpacity: number;
  phase: number;       // twinkling phase offset
  speed: number;       // twinkling speed
  isColored: boolean;  // violet/cyan accent vs white star
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const numParticles = Math.min(Math.floor(width / 8), 200);
    const particles: Particle[] = [];

    for (let i = 0; i < numParticles; i++) {
      const isColored = Math.random() < 0.2; // 20% colored, 80% white stars
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: isColored ? Math.random() * 2 + 0.8 : Math.random() * 1.8 + 0.3,
        baseOpacity: isColored ? 0.5 + Math.random() * 0.4 : 0.4 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.003 + Math.random() * 0.008,
        isColored,
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;
    let t = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      t += 1;

      for (let i = 0; i < numParticles; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Twinkling: oscillate opacity
        const twinkle = 0.5 + 0.5 * Math.sin(t * p.speed + p.phase);
        const opacity = p.baseOpacity * (0.4 + 0.6 * twinkle);

        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 160) {
          p.x -= dx * 0.018;
          p.y -= dy * 0.018;
          ctx.globalAlpha = (1 - dist / 160) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = p.isColored ? 'rgba(167, 139, 250, 0.6)' : 'rgba(255, 255, 255, 0.25)';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }

        ctx.globalAlpha = opacity;

        if (p.isColored) {
          // Violet/cyan accent dots with a soft glow
          const color = Math.random() < 0.6 ? '167, 139, 250' : '103, 232, 249';
          ctx.fillStyle = `rgba(${color}, 1)`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = `rgba(${color}, 0.8)`;
        } else {
          // White/silver stars
          ctx.fillStyle = 'rgba(255, 255, 255, 1)';
          ctx.shadowBlur = p.size > 1.2 ? 4 : 0;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ opacity: 1, mixBlendMode: 'screen' }}
    />
  );
}
