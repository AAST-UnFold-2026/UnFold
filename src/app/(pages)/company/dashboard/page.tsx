"use client";

import React, { useState } from "react";
import { ProtectedRoute } from "@/components/protected-route";
import {
  Building2,
  Users,
  Briefcase,
  Plus,
  LayoutDashboard,
  BarChart3,
  MessageSquare,
  Calendar,
  Settings,
  MoreVertical,
  ChevronRight,
  TrendingUp,
  Clock,
  ArrowUpRight,
  Star,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

import { useSession } from "next-auth/react";

export default function CompanyDashboard() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <ProtectedRoute requiredRoles={["company"]}>
      <div className="min-h-screen bg-[#020008] text-white selection:bg-purple-500/30 selection:text-purple-200">

        <div className="pt-24 pb-20 px-6 max-w-[1728px] mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-8">

          {/* Left Sidebar - Frame 14267 equivalent */}
          <aside className="hidden lg:flex flex-col gap-6">
            <Card className="bg-white/[0.03] border-white/5 backdrop-blur-xl rounded-[30px] p-4 h-fit sticky top-28 shadow-2xl overflow-hidden group/sidebar">
              {/* Sidebar Background Glow */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none group-hover/sidebar:bg-purple-500/20 transition-colors duration-500" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 px-4 pb-2">Main Menu</p>
                <NavButton
                  isActive={activeTab === "dashboard"}
                  onClick={() => setActiveTab("dashboard")}
                  icon={<LayoutDashboard size={18} />}
                  label="Dashboard"
                />
                <NavButton
                  isActive={activeTab === "analytics"}
                  onClick={() => setActiveTab("analytics")}
                  icon={<BarChart3 size={18} />}
                  label="Analytics"
                  suffix={<ChevronRight size={14} className="ml-auto opacity-40" />}
                />
              </div>

              <div className="my-6 h-px bg-white/5 mx-2" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 px-4 pb-2">Management</p>
                <SubNavButton icon={<Users size={16} />} label="Applicants" count={12} />
                <SubNavButton icon={<Briefcase size={16} />} label="Tasks" count={6} />
                <SubNavButton icon={<FileText size={16} />} label="Reports" />
              </div>

              <div className="my-6 h-px bg-white/5 mx-2" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 px-4 pb-2">Community</p>
                <SubNavButton icon={<MessageSquare size={16} />} label="Messages" />
                <SubNavButton icon={<Calendar size={16} />} label="Events" />
              </div>
            </Card>
          </aside>

          {/* Main Content Area */}
          <main className="space-y-8">
            {/* Hero Welcome Section - Frame 14270 equivalent */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden bg-purple-600 rounded-[30px] p-8 md:p-12 shadow-2xl group"
            >
              {/* Abstract decorative elements */}
              <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-white/10 to-transparent pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-[60px] pointer-events-none group-hover:scale-110 transition-transform duration-700" />

              <div className="relative z-10 max-w-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white flex items-center gap-3">
                    Welcome Back, {session?.user?.name || session?.user?.firstName || "Company"} <span className="animate-wave origin-bottom-right items-center">👋</span>
                  </h1>
                </div>
                <p className="text-white/80 text-lg font-medium leading-relaxed">
                  You’ve reached 90% of your hiring goals this month! Keep scaling your team with top-tier emerging talent.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/company/post-task">
                    <Button className="bg-white hover:bg-slate-100 text-purple-600 font-bold px-8 h-12 rounded-full transition-all hover:translate-y-[-2px] hover:shadow-lg">
                      <Plus size={18} className="mr-2" />
                      Post New Task
                    </Button>
                  </Link>
                  <Button variant="outline" className="border-white/20 hover:bg-white/10 text-white font-medium px-8 h-12 rounded-full backdrop-blur-sm">
                    View Reports
                  </Button>
                </div>
              </div>

              {/* Stats overlay */}
              <div className="hidden xl:flex absolute top-12 right-12 flex-col items-end gap-1">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 shadow-lg">
                  <TrendingUp size={16} className="text-emerald-400" />
                  <span className="font-bold text-sm text-white">+12.5% Activity</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Metrics Grid - Middle Frames */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <MetricCard
                label="Tasks Completed"
                value="20/25"
                progress={80}
                icon={<Briefcase className="text-purple-400" />}
                className="bg-white/[0.02] border-white/5"
              />
              <MetricCard
                label="Pending Review"
                value="12"
                icon={<Clock className="text-amber-400" />}
                className="bg-white/[0.02] border-white/5"
              />
              <MetricCard
                label="Badges Awarded"
                value="156"
                icon={<Star className="text-emerald-400" />}
                className="bg-white/[0.02] border-white/5"
              />
            </div>

            {/* Main Analytics Chart Section - Frame 14275 equivalent */}
            <Card className="bg-white/[0.02] border-white/5 backdrop-blur-xl rounded-[30px] p-8">
              <div className="flex items-center justify-between mb-10">
                <div className="space-y-1">
                  <CardTitle className="text-2xl font-bold tracking-tight text-white">Task Completion Rates</CardTitle>
                  <CardDescription className="text-slate-500 font-medium">Performance metrics across the current year</CardDescription>
                </div>
                <Button variant="outline" className="bg-white/[0.03] border-white/10 hover:bg-white/5 text-slate-300 rounded-full px-6 h-10 text-xs font-bold uppercase tracking-wider">
                  Monthly <ChevronRight size={14} className="ml-2 rotate-90" />
                </Button>
              </div>

              {/* Mock Bar Chart using CSS/Framer */}
              <div className="h-[300px] flex items-end justify-between gap-1 group/chart">
                {[149, 219, 94, 131, 202, 298, 181, 149, 68, 195, 259, 184].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: height }}
                      transition={{ duration: 1, delay: i * 0.05, ease: "circOut" }}
                      className={cn(
                        "w-full max-w-[40px] rounded-t-xl transition-all duration-300 relative group/bar mt-auto",
                        i === 5 ? "bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]" : "bg-white/10 group-hover/chart:bg-white/[0.15]"
                      )}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity bg-white text-black text-[10px] font-bold px-2 py-1 rounded pointer-events-none">
                        {Math.round(height / 3)}%
                      </div>
                    </motion.div>
                    <span className={cn(
                      "text-[10px] font-bold tracking-wider",
                      i === 5 ? "text-purple-400" : "text-slate-500"
                    )}>
                      {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </main>

          {/* Right Sidebar - Performance/Tasks - Frame 14271/14276 equivalents */}
          <aside className="space-y-6">
            <Card className="bg-white/[0.03] border-white/5 backdrop-blur-xl rounded-[30px] p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Best Performers</h3>
                <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white hover:bg-white/5 rounded-full h-8 w-8">
                  <MoreVertical size={18} />
                </Button>
              </div>

              <div className="space-y-4">
                <PerformerItem name="Omar Khalid" score={98} />
                <PerformerItem name="Sarah Smith" score={95} />
                <PerformerItem name="Ahmed Ali" score={92} />
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <h3 className="text-lg font-bold text-white mb-6">Recent Tasks</h3>
                <div className="space-y-3">
                  <TaskItem title="Pathfinding Algorithm" status="completed" />
                  <TaskItem title="CPU Scheduling" status="in-progress" />
                  <TaskItem title="Packet Sniffer" status="review" />
                  <TaskItem title="Sorting Visualizer" status="review" />
                </div>
                <Button variant="ghost" className="w-full mt-6 text-purple-400 hover:text-purple-300 hover:bg-purple-500/5 font-bold text-xs uppercase tracking-widest rounded-xl py-6 border border-purple-500/10 transition-all">
                  View All Activity
                </Button>
              </div>
            </Card>

            {/* Newsletter/Support Mockup */}
            <div className="bg-linear-to-br from-purple-500/20 to-transparent rounded-[30px] p-6 border border-white/5 backdrop-blur-sm">
              <h4 className="font-bold text-white mb-2">Need help?</h4>
              <p className="text-slate-400 text-sm mb-4">Our dedicated team is ready to assist you with talent acquisition.</p>
              <Button className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl h-10 text-xs font-bold">
                Contact Support
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </ProtectedRoute>
  );
}

// Sub-components for cleaner structure

function NavButton({ icon, label, isActive, onClick, suffix }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 font-bold text-sm",
        isActive
          ? "bg-purple-600 text-white shadow-[0_10px_20px_rgba(147,51,234,0.3)] translate-x-1"
          : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
      )}
    >
      {icon}
      <span>{label}</span>
      {suffix}
    </button>
  );
}

function SubNavButton({ icon, label, count }: any) {
  return (
    <button className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-slate-500 hover:text-purple-400 hover:bg-purple-500/5 transition-all duration-200 group">
      <span className="group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-[13px] font-semibold">{label}</span>
      {count !== undefined && (
        <span className="ml-auto text-[10px] font-bold bg-white/10 px-2 py-0.5 rounded-full text-slate-300">
          {count}
        </span>
      )}
    </button>
  );
}

function MetricCard({ label, value, icon, progress }: any) {
  return (
    <Card className="bg-white/[0.03] border-white/5 backdrop-blur-xl rounded-[30px] p-6 group hover:border-white/10 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-white/5 rounded-2xl border border-white/5 group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-600 hover:text-white rounded-full">
          <ArrowUpRight size={18} />
        </Button>
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-bold tracking-tight text-white">{value}</p>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{label}</p>
      </div>
      {progress && (
        <div className="mt-6 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-purple-500"
          />
        </div>
      )}
    </Card>
  );
}

function PerformerItem({ name, score }: any) {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-500 to-indigo-600 border border-white/10 flex items-center justify-center font-bold text-xs ring-0 group-hover:ring-4 ring-purple-500/20 transition-all">
        {name.split(' ').map((n: string) => n[0]).join('')}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm text-white truncate">{name}</p>
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-tighter">Engagement Score</p>
      </div>
      <div className="text-right">
        <span className="text-sm font-bold text-emerald-400">{score}%</span>
      </div>
    </div>
  );
}

function TaskItem({ title, status }: any) {
  const statusColors: any = {
    completed: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    "in-progress": "text-blue-400 bg-blue-400/10 border-blue-400/20",
    review: "text-amber-400 bg-amber-400/10 border-amber-400/20"
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-purple-500 group-hover:scale-150 transition-transform" />
        <span className="text-xs font-bold text-slate-300 truncate max-w-[120px]">{title}</span>
      </div>
      <span className={cn("text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg border", statusColors[status])}>
        {status}
      </span>
    </div>
  );
}
