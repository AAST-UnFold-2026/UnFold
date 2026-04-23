import Hero from '@/app/(marketing)/home/hero';
import CompanyTicker from '@/app/(marketing)/home/company-ticker';
import StatsSection from '@/app/(marketing)/home/stats-counter';
import UnifiedFeatureSection from '@/app/(marketing)/home/unified-feature-section/unified-feature-section';
import HowItWorks from '@/app/(marketing)/home/how-it-works';
import LatestTasks from '@/app/(marketing)/home/latest-tasks';
import WhyUnfold from '@/app/(marketing)/home/why-unfold';
import Testimonial from '@/app/(marketing)/home/testimonials';
import BottomCTA from '@/app/(marketing)/home/bottom-cta';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Hero />
      <CompanyTicker />
      <LatestTasks />
      <WhyUnfold />
      <UnifiedFeatureSection />
      <HowItWorks />
      <StatsSection />
      <Testimonial />
      <BottomCTA />
    </div>
  );
}
