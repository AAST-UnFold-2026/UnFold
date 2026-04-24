'use client';

import React from 'react';
import Hero from './hero';
import CompanyTicker from './company-ticker';
import WhyUnFold from './why-unfold';
import UnifiedFeatureSection from './unified-feature-section/unified-feature-section';
import GitHubCVSection from './github-cv-section';
import GamificationSection from './gamification-section';
import HowItWorks from './how-it-works';
import StatsCounter from './stats-counter';
import Testimonials from './testimonials';
import BottomCTA from './bottom-cta';

/**
 * UnFold — Modular Marketing Landing (HyperSaaS Standard)
 * 
 * This is the primary marketing experience, optimized for narrative clarity,
 * performance, and conversion. It assembles independent sections into a
 * cohesive story of student-to-professional evolution.
 */
export default function HomeLanding() {
  return (
    <main className="relative bg-black">
      <Hero />
      <CompanyTicker />
      <WhyUnFold />
      <UnifiedFeatureSection />
      <GitHubCVSection />
      <GamificationSection />
      <HowItWorks />
      <StatsCounter />
      <Testimonials />
      <BottomCTA />
    </main>
  );
}
