import Hero from '@/app/(marketing)/_components/sections/hero';
import CompanyTicker from '@/app/(marketing)/_components/sections/company-ticker';
import EcosystemGrid from '@/app/(marketing)/_components/sections/ecosystem-grid';
import LatestTasks from '@/app/(marketing)/_components/sections/latest-tasks';
import HowItWorks from '@/app/(marketing)/_components/sections/how-it-works';
import GithubAtsSection from '@/app/(marketing)/_components/sections/github-ats-section';
import GamificationSection from '@/app/(marketing)/_components/sections/gamification-section';
import Testimonial from '@/app/(marketing)/_components/sections/testimonials';
import BottomCTA from '@/app/(marketing)/_components/sections/bottom-cta';

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-marketing-bg">
      <Hero />
      <EcosystemGrid />
      <CompanyTicker />
      <HowItWorks />
      <LatestTasks />
      <GithubAtsSection />
      <GamificationSection />
      <Testimonial />
      <BottomCTA />
    </div>
  );
}
