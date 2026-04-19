import Hero from '@/app/_components/home/hero';
import CompanyTicker from '@/app/_components/home/company-ticker';
import StatsSection from '@/app/_components/home/stats-section';
import ForStudentsSection from '@/app/_components/home/student-section/student-section';
import ForCompanySection from '@/app/_components/home/company-section';
import HowItWorks from '@/app/_components/home/how-it-works';
import LatestTasks from '@/app/_components/home/latest-tasks';
import BrowseSections from '@/app/_components/home/browse-sections';
import Testimonial from '@/app/_components/home/testimonials';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020008] overflow-x-hidden">
      {/* 1. Hero Section: Unfold Your Career */}
      <Hero />

      {/* 2. For Students: 3-Card Layout */}
      <ForStudentsSection />

      {/* 3. For Companies: 3-Card Layout */}
      <ForCompanySection />

      {/* 4. How It Works: Interactive Slideshow */}
      <HowItWorks />

      {/* 5. Social Proof: Trusted Brands Ticker */}
      <section className="py-20 bg-[#020008] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px]">
            Trusted by students and companies worldwide
          </p>
        </div>
        <CompanyTicker />
      </section>

      {/* 6. Success Metrics: Stats Section */}
      <StatsSection />

      {/* 7. Opportunities: Latest Tasks */}
      <LatestTasks />

      {/* 8. Discovery: Browse By Location & Category */}
      <BrowseSections />

      {/* 9. Social Proof: Community Testimonials */}
      <Testimonial />
    </main>
  );
}
