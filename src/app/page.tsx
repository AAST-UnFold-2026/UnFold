import Hero from '@/app/_components/home/hero';
import CompanyTicker from '@/app/_components/home/company-ticker';
import StatsSection from '@/app/_components/home/stats-section';
import UnifiedFeatureSection from '@/app/_components/home/unified-feature-section';
import HowItWorks from '@/app/_components/home/how-it-works';
import LatestTasks from '@/app/_components/home/latest-tasks';
import BrowseSections from '@/app/_components/home/browse-sections';
import Testimonial from '@/app/_components/home/testimonials';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020008] overflow-x-hidden">
      {/* 1. Hero Section: Unfold Your Career */}
      <Hero />

      {/* 2. Social Proof: Trusted Brands Ticker */}
      <CompanyTicker />

      {/* 3. Toggleable Feature Section: Students | Companies */}
      <UnifiedFeatureSection />

      {/* 4. How It Works: Interactive Slideshow */}
      <HowItWorks />

      {/* 5. Discovery: Browse By Category */}
      <BrowseSections />

      {/* 6. Success Metrics: Stats Section */}
      <StatsSection />

      {/* 7. Opportunities: Latest Tasks */}
      <LatestTasks />

      {/* 8. Social Proof: Community Testimonials */}
      <Testimonial />
    </main>
  );
}
