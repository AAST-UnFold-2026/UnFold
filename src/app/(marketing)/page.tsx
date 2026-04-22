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
    <div className="min-h-screen bg-[#020008] overflow-x-hidden">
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
