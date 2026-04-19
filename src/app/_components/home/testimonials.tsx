'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import MazenImage from '@/assets/Person1.webp';

const TESTIMONIALS = [
  {
    quote: "Unfold helped me get real experience before graduation. Working on real company tasks with mentor feedback gave me confidence and skills I couldn’t get from classes alone.",
    author: "Ahmed M.",
    role: "Computer Science Student",
    rating: 5.0,
    image: MazenImage,
  },
  {
    quote: "As a company, Unfold allowed us to discover incredible talent early. The micro-internship model is low-risk and high-reward for our engineering team.",
    author: "Sarah J.",
    role: "Tech Lead at Vercel",
    rating: 5.0,
    image: MazenImage, // Using same for placeholder, user can swap
  },
  {
    quote: "The direct mentorship is what sets Unfold apart. It's not just a task marketplace; it's a bridge to professional excellence.",
    author: "Omar K.",
    role: "UX Design Intern",
    rating: 5.0,
    image: MazenImage,
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section className="relative w-full py-32 bg-[#020008] overflow-hidden">
      {/* Background Polish */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(132,45,255,0.05)_0%,transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <div className="text-violet-500 font-bold uppercase tracking-[0.3em] text-[10px]">
              Success Stories
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">
              What our great <br /> <span className="text-slate-500">community</span> says.
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={prev}
              className="p-4 rounded-full border border-white/10 hover:bg-white/5 text-white transition-all group"
            >
              <ChevronLeft size={24} className="group-active:scale-90 transition-transform" />
            </button>
            <button 
              onClick={next}
              className="p-4 rounded-full border border-white/10 hover:bg-white/5 text-white transition-all group"
            >
              <ChevronRight size={24} className="group-active:scale-90 transition-transform" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[450px]">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
                
                {/* Image Section */}
                <div className="lg:col-span-2 flex justify-center lg:justify-start">
                  <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
                    <Image 
                      src={TESTIMONIALS[index].image} 
                      alt={TESTIMONIALS[index].author} 
                      fill 
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                  </div>
                </div>

                {/* Quote Section */}
                <div className="lg:col-span-3 space-y-8">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={18} className="fill-violet-500 text-violet-500" />
                    ))}
                    <span className="ml-2 text-white font-black">{TESTIMONIALS[index].rating.toFixed(1)}</span>
                  </div>

                  <Quote className="w-12 h-12 text-violet-500/20" />
                  
                  <blockquote className="text-2xl md:text-4xl font-bold text-white leading-tight italic">
                    "{TESTIMONIALS[index].quote}"
                  </blockquote>

                  <div className="pt-8 border-t border-white/5">
                    <p className="text-white font-black text-2xl">{TESTIMONIALS[index].author}</p>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">
                      {TESTIMONIALS[index].role}
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="mt-20 flex justify-center gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-1 rounded-full transition-all duration-500 ${i === index ? 'w-12 bg-violet-500' : 'w-4 bg-white/10 hover:bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}