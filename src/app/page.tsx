"use client";

// import { useRouter } from 'next/navigation';
import MaskHoverReveal from '@/app/_components/home/hero'
import Testimonial from '@/app/_components/home/testimonials'
import CompanyTicker from '@/app/_components/home/company-ticker'
import StatsSection from './_components/home/stats-section';
export default function Home() {
  // const router = useRouter();
  return (
    <>
       <div className="min-h-screen bg-[#020008] overflow-x-hidden">
      <MaskHoverReveal />
      <CompanyTicker />
      <StatsSection />
      <Testimonial />
    </div>
    </>
  );
}
