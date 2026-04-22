'use client';

<<<<<<< Updated upstream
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
=======
import React, { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import {
  ChevronDown,
  Plus,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  MoreHorizontal,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
>>>>>>> Stashed changes

/* ─────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────── */
const domainData = [
  { label: "Algorithms & Data Structures", emoji: "🧮", pct: 92, color: "#7c3aed", tagBg: "rgba(124,58,237,0.12)", tagText: "#7c3aed" },
  { label: "System Design",                emoji: "🌐", pct: 85, color: "#0ea5e9", tagBg: "rgba(14,165,233,0.12)", tagText: "#0369a1" },
  { label: "Cybersecurity",                emoji: "🔒", pct: 78, color: "#22c55e", tagBg: "rgba(34,197,94,0.12)",  tagText: "#15803d" },
  { label: "Machine Learning",             emoji: "🤖", pct: 70, color: "#ef4444", tagBg: "rgba(239,68,68,0.12)", tagText: "#ef4444" },
  { label: "Cloud & DevOps",               emoji: "☁️", pct: 88, color: "#f59e0b", tagBg: "rgba(245,158,11,0.12)", tagText: "#b45309" },
];

const taskRows = [
  { name: "Implement BFS/DFS",    done: true,  tag: "Algo",     color: "#7c3aed" },
  { name: "Design REST API",      done: true,  tag: "System",   color: "#0ea5e9" },
  { name: "SQL Injection Lab",    done: true,  tag: "Security", color: "#22c55e" },
  { name: "Train CNN Model",      done: false, tag: "ML",       color: "#f59e0b" },
  { name: "Deploy to AWS Lambda", done: false, tag: "DevOps",   color: "#0ea5e9" },
];

const barHeights = [149, 219, 94, 131, 202, 298, 181, 149, 68, 195, 259, 184];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const projects = [
  { emoji: "🧮", name: "LeetCode 150",         sub: "Algorithms & Data Structures", pct: 92, color: "#7c3aed" },
  { emoji: "🌐", name: "Distributed Chat App",  sub: "System Design",                pct: 85, color: "#0ea5e9" },
  { emoji: "🔒", name: "Pen Testing Project",   sub: "Cybersecurity",                pct: 78, color: "#22c55e" },
];

/* ─────────────────────────────────────────────────────
   DONUT CHART (SVG)
───────────────────────────────────────────────────── */
function DonutChart() {
  const cx = 60, cy = 60, r = 48, stroke = 14;
  const circ = 2 * Math.PI * r;
  const segments = [
    { pct: 72, color: "#7c3aed" },
    { pct: 20, color: "#0ea5e9" },
    { pct:  8, color: "#ef4444" },
    { pct:  0, color: "var(--border)" },
  ];
  let offset = 0;
  const arcs = segments.map((s) => {
    const dasharray = (s.pct / 100) * circ;
    const dashoffset = circ - dasharray;
    const rotate = offset * 3.6 - 90;
    offset += s.pct;
    return { ...s, dasharray, dashoffset, rotate };
  });

  return (
    <svg width={120} height={120} viewBox="0 0 120 120">
      {arcs.map((arc, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={arc.color}
          strokeWidth={stroke}
          strokeDasharray={`${arc.dasharray} ${circ}`}
          strokeDashoffset={arc.dashoffset}
          transform={`rotate(${arc.rotate} ${cx} ${cy})`}
          strokeLinecap="butt"
        />
      ))}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--foreground)" fontFamily="JetBrains Mono, monospace">18/25</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontSize={9} fill="var(--muted-foreground)" fontFamily="Inter, sans-serif">tasks</text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────
   SIDEBAR NAV ITEM
───────────────────────────────────────────────────── */
function SideItem({
  label, dotColor, active, indent, sub,
  expanded, onToggle, children,
}: {
  label: string; dotColor?: string; active?: boolean; indent?: boolean; sub?: boolean;
  expanded?: boolean; onToggle?: () => void; children?: React.ReactNode;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className={cn(
          "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 text-left",
          active
            ? "bg-primary/10 text-primary font-semibold border-l-[3px] border-primary pl-2"
            : sub
            ? "font-normal pl-6"
            : indent
            ? "font-medium pl-5"
            : "font-medium"
        )}
        style={
          active
            ? {}
            : { color: sub || indent ? "var(--muted-foreground)" : "var(--foreground)" }
        }
      >
        {dotColor && !sub && (
          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: dotColor }} />
        )}
        <span className="flex-1 text-[13px]">{label}</span>
        {children && (
          <ChevronDown
            size={12}
            className={cn("transition-transform duration-200", expanded && "rotate-180")}
            style={{ color: "var(--muted-foreground)" }}
          />
        )}
      </button>
      <AnimatePresence>
        {expanded && children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   STAT CARD
───────────────────────────────────────────────────── */
function StatCard({ emoji, value, valueSub, label }: { emoji: string; value: string; valueSub?: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-start justify-between">
        <span className="text-2xl">{emoji}</span>
        <button className="text-primary text-xs font-semibold flex items-center gap-0.5 hover:underline">
          View details <ArrowUpRight size={12} />
        </button>
      </div>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="text-3xl font-bold" style={{ color: "var(--foreground)", fontFamily: "JetBrains Mono, monospace" }}>
          {value}
        </span>
        {valueSub && (
          <span className="text-xl font-medium" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>
            {valueSub}
          </span>
        )}
      </div>
      <p className="text-xs font-medium uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>{label}</p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────────────── */
export default function StudentDashboard() {
<<<<<<< Updated upstream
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
=======
  const [progressExpanded, setProgressExpanded] = useState(true);
  const [animatedBars, setAnimatedBars] = useState(false);
  const [animatedProgress, setAnimatedProgress] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setAnimatedBars(true), 400);
    const t2 = setTimeout(() => setAnimatedProgress(true), 300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <ProtectedRoute requiredRoles={["student"]}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Sora:wght@400;500;600;700;800&display=swap');

        .dashboard-root {
          font-family: 'Sora', 'Inter', sans-serif;
          background: var(--background);
          min-height: calc(100vh - 64px);
          color: var(--foreground);
        }
        .dash-sidebar {
          background: var(--surface-raised);
          border-right: 1px solid var(--border);
          width: 212px;
          min-width: 212px;
          flex-shrink: 0;
        }
        .bar-fill {
          transition: width 1.1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .dash-scroll::-webkit-scrollbar { width: 6px; }
        .dash-scroll::-webkit-scrollbar-track { background: transparent; }
        .dash-scroll::-webkit-scrollbar-thumb { background: var(--border); border-radius: 6px; }
        .dash-scroll::-webkit-scrollbar-thumb:hover { background: var(--muted-foreground); }
      `}</style>

      <div className="dashboard-root">
        <div className="flex" style={{ minHeight: "calc(100vh - 64px)" }}>

          {/* ── LEFT SIDEBAR ── */}
          <aside className="dash-sidebar hidden lg:flex flex-col py-6 px-3 gap-1 sticky top-16 self-start h-[calc(100vh-64px)] overflow-y-auto dash-scroll">
            <div className="px-3 mb-5">
              <span className="text-primary font-bold text-sm tracking-widest uppercase" style={{ fontFamily: "JetBrains Mono, monospace" }}>devFLOW</span>
            </div>

            <SideItem label="Dashboard" dotColor="#7c3aed" active />
            <SideItem label="My Repos"  dotColor="#3b82f6" />
            <SideItem
              label="Progress"
              dotColor="#22c55e"
              expanded={progressExpanded}
              onToggle={() => setProgressExpanded(!progressExpanded)}
            >
              <SideItem label="Pull Requests" sub indent />
              <SideItem label="Commit Log"    sub indent />
              <SideItem label="Test Coverage" sub indent />
            </SideItem>

            <div className="my-3 px-3">
              <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>Workspace</p>
            </div>

            <SideItem label="Sprints"     dotColor="#f59e0b" />
            <SideItem label="Bug Tracker" dotColor="#ef4444" />
            <SideItem label="Messages"    dotColor="#ec4899" />
            <SideItem label="Goals"       dotColor="#3b82f6" />
          </aside>

          {/* ── MAIN CONTENT ── */}
          <main className="flex-1 min-w-0 px-6 py-6 pb-12 space-y-6 max-w-[1200px]">

            {/* ── Welcome Banner ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="relative rounded-2xl overflow-hidden p-7 text-white shadow-lg"
              style={{ background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)" }}
            >
              <div
                className="absolute right-0 top-0 h-full w-1/3 opacity-20 pointer-events-none"
                style={{ background: "radial-gradient(circle at 80% 50%, #a78bfa, transparent 70%)" }}
              />
              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-white mb-1.5">
                    Welcome Back, Ali 👋
                  </h1>
                  <p className="text-white/75 text-sm font-medium max-w-lg">
                    You&apos;ve completed <span className="text-white font-bold">72%</span> of your sprint goals this week.
                    Keep pushing — you&apos;re in the top tier of your cohort.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <span className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d" }}>
                    🏆 Top 10% in Cohort
                  </span>
                  <span className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ background: "#dbeafe", color: "#1e40af", border: "1px solid #93c5fd" }}>
                    📋 3 PRs Due Today
                  </span>
                </div>
              </div>
            </motion.div>

            {/* ── Stat Cards Row ── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard emoji="✅" value="18" valueSub="/25" label="Tasks Completed" />
              <StatCard emoji="⏳" value="5"  valueSub="/7"  label="Pending Tasks" />
              <StatCard emoji="🏅" value="4"               label="Achievements Earned" />
            </div>

            {/* ── Domain Progress + Task Overview + Tasks ── */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">

              {/* Domain Progress Bars */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl p-6 shadow-sm"
                style={{ background: "var(--card)", border: "1px solid var(--border)" }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-base" style={{ color: "var(--foreground)", fontSize: "inherit" }}>Task Performance by Domain</h2>
                  <button
                    className="text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1 transition-colors"
                    style={{ color: "var(--muted-foreground)", background: "var(--muted)", border: "none" }}
                  >
                    This Sprint <ChevronDown size={12} />
                  </button>
                </div>

                <div className="space-y-5">
                  {domainData.map((d, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium flex items-center gap-1.5" style={{ color: "var(--foreground)" }}>
                          <span>{d.emoji}</span> {d.label}
                        </span>
                        <span className="text-sm font-semibold" style={{ color: d.color, fontFamily: "JetBrains Mono, monospace" }}>{d.pct}%</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
                        <div
                          className="h-full rounded-full bar-fill"
                          style={{
                            width: animatedProgress ? `${d.pct}%` : "0%",
                            background: d.color,
                            transitionDelay: `${i * 80}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right column: Donut + Task List */}
              <div className="flex flex-col gap-4">

                {/* Task Overview Donut */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="rounded-2xl p-5 shadow-sm"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-sm" style={{ color: "var(--foreground)" }}>Task Overview</h2>
                    <button
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-colors"
                      style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <div className="flex items-center gap-5">
                    <DonutChart />
                    <div className="space-y-2 flex-1">
                      {[
                        { label: "Completed (18)", color: "#7c3aed" },
                        { label: "In Progress (5)", color: "#0ea5e9" },
                        { label: "Overdue (2)",     color: "#ef4444" },
                        { label: "Not Started",     color: "var(--border)" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: item.color }} />
                          <span className="text-xs" style={{ color: "var(--foreground)" }}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Tasks List */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="rounded-2xl p-5 shadow-sm flex-1"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-sm" style={{ color: "var(--foreground)" }}>Tasks</h2>
                    <button
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-colors"
                      style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {taskRows.map((t, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors group"
                        style={{ background: "var(--muted)" }}
                      >
                        {t.done ? (
                          <CheckCircle2 size={16} className="shrink-0 text-[#22c55e]" />
                        ) : (
                          <Circle size={16} className="shrink-0" style={{ color: "var(--border)" }} />
                        )}
                        <span
                          className={cn("flex-1 text-xs", t.done ? "line-through" : "font-medium")}
                          style={{
                            fontFamily: "JetBrains Mono, monospace",
                            color: t.done ? "var(--muted-foreground)" : "var(--foreground)",
                          }}
                        >
                          {t.name}
                        </span>
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                          style={{
                            background: `${t.color}18`,
                            color: t.color,
                          }}
                        >
                          {t.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* ── Bar Chart ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="rounded-2xl p-6 shadow-sm"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>Tasks Completion Rates</h2>
                  <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>Performance metrics across the year</p>
                </div>
                <button
                  className="text-xs font-medium px-4 py-1.5 rounded-full flex items-center gap-1 transition-colors"
                  style={{ color: "var(--foreground)", background: "var(--muted)", border: "1px solid var(--border)" }}
                >
                  Monthly <ChevronDown size={12} />
                </button>
              </div>

              <div className="flex items-end gap-2 h-[200px] px-2">
                {barHeights.map((h, i) => {
                  const maxH = 298;
                  const pct = animatedBars ? (h / maxH) * 100 : 0;
                  const isActive = i === 5;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 relative">
                      <div
                        className="relative w-full max-w-[36px] rounded-t-lg transition-all duration-[1100ms] ease-out group/bar"
                        style={{
                          height: `${pct}%`,
                          background: isActive ? "#7c3aed" : "var(--muted)",
                          transitionDelay: `${i * 50}ms`,
                          boxShadow: isActive ? "0 0 16px rgba(124,58,237,0.3)" : "none",
                        }}
                      >
                        <div
                          className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity text-[9px] font-bold px-2 py-0.5 rounded pointer-events-none whitespace-nowrap"
                          style={{ background: "var(--foreground)", color: "var(--background)" }}
                        >
                          {Math.round(h / 3)}%
                        </div>
                      </div>
                      <span
                        className="text-[10px] font-semibold"
                        style={{
                          fontFamily: "JetBrains Mono, monospace",
                          color: isActive ? "#7c3aed" : "var(--muted-foreground)",
                        }}
                      >
                        {months[i]}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between mt-3 px-2">
                {[0, 20, 40, 60, 80].reverse().map((v) => (
                  <span key={v} className="text-[10px]" style={{ fontFamily: "JetBrains Mono, monospace", color: "var(--muted-foreground)" }}>{v}</span>
                ))}
              </div>
            </motion.div>

            {/* ── Completed Projects ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-base" style={{ color: "var(--foreground)" }}>Completed Projects</h2>
                <button
                  className="text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1 transition-colors"
                  style={{ color: "var(--muted-foreground)", background: "var(--muted)" }}
                >
                  All Time <ChevronDown size={12} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {projects.map((p, i) => (
                  <div
                    key={i}
                    className="rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow group"
                    style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 group-hover:scale-105 transition-transform"
                        style={{ background: `${p.color}15` }}
                      >
                        {p.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate" style={{ color: "var(--foreground)" }}>{p.name}</p>
                        <p className="text-[11px] truncate" style={{ color: "var(--muted-foreground)" }}>{p.sub}</p>
                      </div>
                      <button className="transition-colors opacity-0 group-hover:opacity-100" style={{ color: "var(--muted-foreground)" }}>
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-medium" style={{ color: "var(--muted-foreground)" }}>Completion</span>
                        <span className="text-[10px] font-bold" style={{ color: p.color, fontFamily: "JetBrains Mono, monospace" }}>{p.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
                        <div
                          className="h-full rounded-full bar-fill"
                          style={{
                            width: animatedProgress ? `${p.pct}%` : "0%",
                            background: p.color,
                            transitionDelay: `${200 + i * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </main>
        </div>
      </div>
    </ProtectedRoute>
>>>>>>> Stashed changes
  );
}
