'use client';

import React, { useEffect, useRef } from 'react';

interface ShatterEffectProps {
  text: string;
  color?: string;
  fontSize?: number;
  onComplete?: () => void;
}

interface ShatterParticle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  color: string;
}

export default function ShatterEffect({ 
  text, 
  color = "#4F1B99", 
  fontSize = 140,
  onComplete 
}: ShatterEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<ShatterParticle[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = 400;

    // Create text and get pixel data
    ctx.font = `bold ${fontSize}px Inter, sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Draw text to get pixel data
    const x = canvas.width / 2;
    const y = 150;
    ctx.fillText(text, x, y);
    
    // Get pixel data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Create particles from pixels
    const particles = [];
    const step = 4; // Sample every 4 pixels
    
    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        const index = (y * canvas.width + x) * 4;
        // If pixel is not transparent
        if (data[index + 3] > 10) {
          particles.push({
            x: x,
            y: y,
            originX: x,
            originY: y,
            vx: (Math.random() - 0.5) * 15,
            vy: Math.random() * 15 + 5, // Fall down
            color: `rgb(${data[index]}, ${data[index+1]}, ${data[index+2]})`,
          });
        }
      }
    }
    
    particlesRef.current = particles;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Animation
    const startTime = Date.now();
    const duration = 2000; // 2 seconds
    
    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particlesRef.current.forEach(p => {
        // Gravity
        p.vy += 0.3;
        
        // Update position
        p.x += p.vx;
        p.y += p.vy;
        
        // Slight air resistance
        p.vx *= 0.99;
        p.vy *= 0.99;
        
        // Draw particle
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
      className="absolute inset-0 w-full h-full"
      style={{ width: '100%', height: '400px' }}
    />
  );
}