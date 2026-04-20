import Hero from '@/app/_components/home/hero';
import CompanyTicker from '@/app/_components/home/company-ticker';
import StatsSection from '@/app/_components/home/stats-section';
import UnifiedFeatureSection from '@/app/_components/home/unified-feature-section';
import HowItWorks from '@/app/_components/home/how-it-works';
import LatestTasks from '@/app/_components/home/latest-tasks';
import BrowseSections from '@/app/_components/home/browse-sections';
import Testimonial from '@/app/_components/home/testimonials';

import BottomCTA from '@/app/_components/home/bottom-cta';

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
