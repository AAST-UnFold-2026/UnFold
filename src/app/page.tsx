"use client";

// import { useRouter } from 'next/navigation';
import MaskHoverReveal from '@/app/_components/home/hero'
import Testimonial from '@/app/_components/home/testimonials'
import CompanyTicker from '@/app/_components/home/company-ticker'
import StatsSection from './_components/home/stats-section';
import ForStudentsSection from './_components/home/student-section';
import TaskCarousel from './_components/home/task-carousel';
export default function Home() {
  // const router = useRouter();
  return (
    <>
       <div className="min-h-screen bg-[#020008] overflow-x-hidden">
      <MaskHoverReveal />
      <ForStudentsSection />
      <TaskCarousel />
      <CompanyTicker />
      <StatsSection />
      <Testimonial />
    </div>
    </>
  );
}
