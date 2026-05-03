'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getDashboardData, type DashboardData } from '@/services/dashboard.services';
import { getLeaderboard } from '@/services/leaderboard.services';
import type { LeaderboardMe } from '@/interfaces/leaderboard';
import { useSession } from 'next-auth/react';
import WelcomeBanner from '../_components/welcome-banner';
import StatCards from '../_components/stat-cards';
import RankContextCard from '../_components/rank-context-card';
import TaskPerformanceChart from '../_components/task-performance-chart';
import TaskOverviewDonut from '../_components/task-overview-donut';
import TaskList from '../_components/task-list';
import CompletedProjects from '../_components/completed-projects';
import Phase2Card from '../_components/phase2-card';
import MissionControlWorkspace from '../_components/mission-control-workspace';

function DashboardSkeleton() {
  return (
    <div className="relative mx-auto max-w-[1400px] space-y-12 px-4 py-8 md:px-6 lg:px-10 lg:py-12 overflow-hidden">
      {/* Welcome Banner Skeleton */}
      <div className="relative h-[160px] w-full overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-md">
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/5 to-transparent" />
      </div>

      {/* Overview Group Skeleton */}
      <div className="space-y-4">
        <div className="h-4 w-24 animate-pulse rounded-full bg-muted/40" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="relative h-[160px] overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-md"
              >
                <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/5 to-transparent" />
              </div>
            ))}
          </div>
          <div className="relative h-[160px] overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-md lg:col-span-1">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/5 to-transparent" />
          </div>
        </div>
      </div>

      {/* Analytics Group Skeleton */}
      <div className="space-y-4">
        <div className="h-4 w-24 animate-pulse rounded-full bg-muted/40" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="relative h-[400px] overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-md lg:col-span-3">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/5 to-transparent" />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="relative h-[200px] overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-md">
              <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/5 to-transparent" />
            </div>
            <div className="relative h-[340px] overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-md">
              <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/5 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [me, setMe] = useState<LeaderboardMe | null>(null);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();

  useEffect(() => {
    getDashboardData()
      .then(setData)
      .catch(() => { })
      .finally(() => setLoading(false));

    getLeaderboard(1)
      .then((res) => setMe(res.me))
      .catch(() => {});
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
  const certCount = data?.certCount || 0;
  const totalProjects = data?.projects.length || 0;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className="relative mx-auto max-w-[1400px] space-y-12 px-4 py-8 md:px-6 lg:px-10 lg:py-12"
    >
      <WelcomeBanner
        userName={firstName}
        rankName={rankName}
        completedTasks={completedTasks}
        progress={progress}
      />

      {/* OVERVIEW SECTION */}
      <section className="space-y-4">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
          Overview
        </p>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <StatCards
              completedTasks={completedTasks}
              certCount={certCount}
              sprintProgress={progress}
            />
          </div>
          <div className="lg:col-span-1 flex flex-col gap-4">
            <RankContextCard me={me} />
            <Phase2Card />
          </div>
        </div>
      </section>

      {/* ANALYTICS SECTION */}
      <section className="space-y-4">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
          Analytics
        </p>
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
      </section>

      {/* MISSION CONTROL WORKSPACE (Unlocked Phase 2) */}
      <section className="space-y-4">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
          Mission Control Workspace
        </p>
        <MissionControlWorkspace />
      </section>

      {/* WORK SECTION */}
      <CompletedProjects projects={data?.projects} />
    </motion.div>
  );
}
