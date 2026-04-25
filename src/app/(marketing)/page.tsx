import Hero from '@/app/(marketing)/home/hero';
import CompanyTicker from '@/app/(marketing)/home/company-ticker';
import StatsSection from '@/app/(marketing)/home/stats-section';
import UnifiedFeatureSection from '@/app/(marketing)/home/unified-feature-section';
import HowItWorks from '@/app/(marketing)/home/how-it-works';
import LatestTasks from '@/app/(marketing)/home/latest-tasks';
import BrowseSections from '@/app/(marketing)/home/browse-sections';
import Testimonial from '@/app/(marketing)/home/testimonials';
import BottomCTA from '@/app/(marketing)/home/bottom-cta';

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
