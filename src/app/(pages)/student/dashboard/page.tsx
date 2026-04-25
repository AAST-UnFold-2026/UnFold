'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getDashboardData, type DashboardData } from '@/services/dashboard.services';
import { useSession } from 'next-auth/react';
import WelcomeBanner from '../_components/welcome-banner';
import StatCards from '../_components/stat-cards';
import TaskPerformanceChart from '../_components/task-performance-chart';
import TaskOverviewDonut from '../_components/task-overview-donut';
import TaskList from '../_components/task-list';
import CompletedProjects from '../_components/completed-projects';

function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-4 py-6 md:px-6 lg:px-8 lg:py-8">
      <div className="h-[148px] w-full animate-pulse rounded-2xl border border-border bg-card" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-[148px] animate-pulse rounded-2xl border border-border bg-card"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
        <div className="h-[340px] animate-pulse rounded-2xl border border-border bg-card lg:col-span-3" />
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div className="h-[170px] animate-pulse rounded-2xl border border-border bg-card" />
          <div className="h-[300px] animate-pulse rounded-2xl border border-border bg-card" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-[180px] animate-pulse rounded-2xl border border-border bg-card"
          />
        ))}
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  useEffect(() => {
    getDashboardData()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <DashboardSkeleton />;
  }

  const apiFirstName = data?.profile.firstName;
  const firstName =
    apiFirstName && apiFirstName !== 'Student'
      ? apiFirstName
      : session?.user?.name?.split(' ')[0] || 'Student';
  const rankName = data?.rank.currentRank.name || 'Newcomer';
  const completedTasks = data?.rank.completedTasks || 0;
  const progress = data?.rank.progress || 0;
  const totalProjects = data?.projects.length || 0;
  const certCount = data?.certCount || 0;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className="relative mx-auto max-w-[1400px] space-y-10 px-4 py-8 md:px-6 lg:px-10 lg:py-12"
    >
      {/* ── Page Background Glows ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute top-[20%] -right-[5%] h-[30%] w-[30%] rounded-full bg-violet-500/5 blur-[100px]" />
      </div>
      <WelcomeBanner
        userName={firstName}
        rankName={rankName}
        completedTasks={completedTasks}
        progress={progress}
      />

      <StatCards
        completedTasks={completedTasks}
        totalProjects={totalProjects}
        certCount={certCount}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
        <div className="lg:col-span-3">
          <TaskPerformanceChart />
        </div>
        <div className="flex flex-col gap-6 lg:col-span-2">
          <TaskOverviewDonut
            completedTasks={completedTasks}
            totalProjects={totalProjects}
          />
          <TaskList />
        </div>
      </div>

      <CompletedProjects projects={data?.projects} />
    </motion.div>
  );
}
