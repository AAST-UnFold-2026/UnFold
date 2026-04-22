import Hero from '@/app/(pages)/home/hero';
import CompanyTicker from '@/app/(pages)/home/company-ticker';
import StatsSection from '@/app/(pages)/home/stats-section';
import UnifiedFeatureSection from '@/app/(pages)/home/unified-feature-section';
import HowItWorks from '@/app/(pages)/home/how-it-works';
import LatestTasks from '@/app/(pages)/home/latest-tasks';
import BrowseSections from '@/app/(pages)/home/browse-sections';
import Testimonial from '@/app/(pages)/home/testimonials';

import BottomCTA from '@/app/(pages)/home/bottom-cta';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020008] overflow-x-hidden">
      {/* 1. Hero Section: Unfold Your Career */}
      <Hero />

      {/* 2. Social Proof: Trusted Brands Ticker */}
      <CompanyTicker />

      {/* 3. The Product: Live Feed of Opportunities */}
      <LatestTasks />

      {/* 4. Value Proposition: Bento Grid */}
      <BrowseSections />

      {/* 5. Deep Dive: Connected Pipelines */}
      <UnifiedFeatureSection />

      {/* 6. Step-by-Step: Interactive Mockups */}
      <HowItWorks />

      {/* 7. Success Metrics: Stats Section */}
      <StatsSection />

      {/* 8. Social Proof: Community Testimonials */}
      <Testimonial />

      {/* 9. Final Push: Bottom CTA */}
      <BottomCTA />
    </main>
  );
}
