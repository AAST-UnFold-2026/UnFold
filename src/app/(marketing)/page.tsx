import Hero from '@/app/(marketing)/_components/sections/hero';
import CompanyTicker from '@/app/(marketing)/_components/sections/company-ticker';
import StatsSection from '@/app/(marketing)/_components/sections/stats-section';
import UnifiedFeatureSection from '@/app/(marketing)/_components/sections/unified-feature-section';
import HowItWorks from '@/app/(marketing)/_components/sections/how-it-works';
import LatestTasks from '@/app/(marketing)/_components/sections/latest-tasks';
import BrowseSections from '@/app/(marketing)/_components/sections/browse-sections';
import Testimonial from '@/app/(marketing)/_components/sections/testimonials';
import BottomCTA from '@/app/(marketing)/_components/sections/bottom-cta';

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      <Hero />
      <CompanyTicker />
      <LatestTasks />
      <BrowseSections />
      <UnifiedFeatureSection />
      <HowItWorks />
      <StatsSection />
      <Testimonial />
      <BottomCTA />
    </div>
  );
}
