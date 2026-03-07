'use client';

import React from 'react';
import MaskHoverReveal from '@/app/_components/home/hero'
import Testimonial from '@/app/_components/home/testimonials'
import FluidPixelsEffect from '@/app/_components/common/fluid-pixels-effect';

export default function AboutPage() {
  return (
    <>
            <div className="flex justify-center">
              <MaskHoverReveal
                baseImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=faces"
                revealImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=faces&brightness=1.3&contrast=1.15"
                title="Amir"
                description="Designer & Developer"
                revealRadius={100}
                borderRadius={20}
                glowIntensity={0.5}
                enableScanline={true}
              />
            </div>


      {/* More Hover Reveal Examples */}
      <section className="w-full py-20 px-4 bg-gradient-to-b from-black to-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            My Work
          </h2>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full bg-black">
        <Testimonial />
      </section>

      {/* Contact CTA */}
      <section className="w-full py-20 px-4 bg-gradient-to-b from-black to-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Have a project in mind? I'd love to hear about it and discuss how we can
            create something amazing together.
          </p>
          <button className="px-10 py-4 bg-white text-black font-semibold rounded-lg hover:bg-slate-100 transition-colors text-lg">
            Start a Project
          </button>
        </div>
      </section>
      <FluidPixelsEffect text="About Amir" />
    </>
  );
}