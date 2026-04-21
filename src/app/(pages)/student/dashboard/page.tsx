'use client';

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { getDashboardData, type DashboardData } from '@/services/dashboard.services';
import { useSession } from 'next-auth/react';
import WelcomeBanner from '../_components/WelcomeBanner';
import StatCards from '../_components/StatCards';
import TaskPerformanceChart from '../_components/TaskPerformanceChart';
import TaskOverviewDonut from '../_components/TaskOverviewDonut';
import TaskList from '../_components/TaskList';
import CompletedProjects from '../_components/CompletedProjects';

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
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#7c3aed] animate-spin" />
          <span className="text-sm text-[#6b7280]" style={{ fontFamily: 'Sora, sans-serif' }}>
            Loading dashboard...
          </span>
        </div>
      </div>
    );
  }

  const apiFirstName = data?.profile.firstName;
  const firstName = (apiFirstName && apiFirstName !== 'Student') ? apiFirstName : (session?.user?.name?.split(' ')[0] || 'Student');
  const rankName = data?.rank.currentRank.name || 'Newcomer';
  const completedTasks = data?.rank.completedTasks || 0;
  const progress = data?.rank.progress || 0;
  const totalProjects = data?.projects.length || 0;
  const certCount = data?.certCount || 0;

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      {/* 1. Welcome Banner */}
      <WelcomeBanner
        userName={firstName}
        rankName={rankName}
        completedTasks={completedTasks}
        progress={progress}
      />

      {/* 2. Stat Cards */}
      <StatCards
        completedTasks={completedTasks}
        totalProjects={totalProjects}
        certCount={certCount}
      />

      {/* 3. Two-column Grid: Chart + Task Overview / Task List */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Left — Bar Chart (spans 3 cols) */}
        <div className="lg:col-span-3">
          <TaskPerformanceChart />
        </div>

        {/* Right — Donut + Task List (spans 2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <TaskOverviewDonut
            completedTasks={completedTasks}
            totalProjects={totalProjects}
          />
          <TaskList />
        </div>
      </div>

      {/* 4. Completed Projects */}
      <CompletedProjects projects={data?.projects} />
    </div>
  );
}
