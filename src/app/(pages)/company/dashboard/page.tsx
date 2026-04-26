"use client";

import React, { useState, useEffect } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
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
  FileText,
  Loader2
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useSession } from "next-auth/react";
import Odometer from "@/components/common/odometer";
import { apiGetTasks } from "@/services/task.services";
import { playClick, playTick } from "@/utils/audio";

export default function CompanyDashboard() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.id) {
      fetchTasks();
    }
  }, [session]);

  const fetchTasks = async () => {
    try {
      const data = await apiGetTasks({ companyId: session?.user?.id });
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute requiredRoles={["company"]}>
      <div className="selection:bg-primary/30 selection:text-primary">

        <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr_300px] gap-8">

          {/* Left Sidebar */}
          <aside className="hidden lg:flex flex-col gap-6">
            <Card className="bg-card/40 border-border backdrop-blur-xl rounded-3xl p-4 h-fit sticky top-28 shadow-2xl overflow-hidden group/sidebar">
              {/* Sidebar Background Glow */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/10 rounded-full blur-[80px] pointer-events-none group-hover/sidebar:bg-primary/20 transition-colors duration-500" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 px-4 pb-2">Main Menu</p>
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

              <div className="my-6 h-px bg-border/40 mx-2" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 px-4 pb-2">Management</p>
                <SubNavButton icon={<Users size={16} />} label="Applicants" count={12} />
                <SubNavButton icon={<Briefcase size={16} />} label="Tasks" count={tasks.length} />
                <SubNavButton icon={<FileText size={16} />} label="Reports" />
              </div>

              <div className="my-6 h-px bg-border/40 mx-2" />

              <div className="relative space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 px-4 pb-2">Community</p>
                <SubNavButton icon={<MessageSquare size={16} />} label="Messages" />
                <SubNavButton icon={<Calendar size={16} />} label="Events" />
              </div>
            </Card>
          </aside>

          {/* Main Content Area */}
          <main className="space-y-8">
            {/* ── Executive Command Header ── */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-3xl border border-border bg-card/30 p-8 shadow-2xl backdrop-blur-xl group"
            >
              {/* Subtle Industrial Background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--primary-foreground),transparent)] opacity-[0.03] pointer-events-none" />
              <div className="absolute top-0 right-0 h-full w-1/2 bg-linear-to-l from-primary/5 to-transparent pointer-events-none" />
              
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                      <Building2 size={16} className="text-primary" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
                      Operational Status: <span className="text-success">Active</span>
                    </span>
                  </div>
                  
                  <div>
                    <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight text-foreground leading-tight">
                      Welcome Back, <span className="text-primary italic">{session?.user?.firstName || "Disha"}</span>
                    </h1>
                    <p className="mt-2 text-sm font-medium text-muted-foreground max-w-xl leading-relaxed">
                      Your talent acquisition pipeline is operating at <span className="text-foreground font-bold italic">90% efficiency</span>. New candidate surges detected in the technical segment.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="hidden xl:flex items-center gap-6 px-6 py-3 rounded-2xl bg-muted/20 border border-border/40 mr-2">
                    <div className="text-center">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-0.5">Pipeline</p>
                      <p className="text-lg font-display font-black text-foreground">12.5% <span className="text-[10px] text-success">↑</span></p>
                    </div>
                    <div className="h-8 w-px bg-border/40" />
                    <div className="text-center">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-0.5">Active Tasks</p>
                      <p className="text-lg font-display font-black text-foreground">{tasks.length}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link href="/company/post-task">
                      <Button 
                        onClick={() => playClick()}
                        onMouseEnter={() => playTick()}
                        className="h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 shadow-lg shadow-primary/20 transition-all active:scale-95"
                      >
                        <Plus size={18} className="mr-2" strokeWidth={3} />
                        Post Task
                      </Button>
                    </Link>
                    <Button 
                      variant="outline"
                      onClick={() => playClick()}
                      onMouseEnter={() => playTick()}
                      className="h-12 rounded-xl border-border/40 px-6 font-bold shadow-sm transition-all active:scale-95"
                    >
                      Insights
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <MetricCard
                label="Tasks Completed"
                value={20}
                total={25}
                progress={80}
                icon={<Briefcase className="text-primary" />}
              />
              <MetricCard
                label="Pending Review"
                value={12}
                icon={<Clock className="text-warning" />}
              />
              <MetricCard
                label="Badges Awarded"
                value={156}
                icon={<Star className="text-success" />}
              />
            </div>

            {/* Main Analytics Chart Section */}
            <Card className="bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-8">
              <div className="flex items-center justify-between mb-10">
                <div className="space-y-1">
                  <CardTitle className="text-2xl font-display font-black tracking-tight text-foreground uppercase">Task Completion Rates</CardTitle>
                  <CardDescription className="text-muted-foreground font-medium">Performance metrics across the current year</CardDescription>
                </div>
                <Button variant="outline" className="bg-muted/20 border-border hover:bg-muted/40 text-foreground rounded-full px-6 h-10 text-[10px] font-black uppercase tracking-[0.4em]">
                  Monthly <ChevronRight size={14} className="ml-2 rotate-90" />
                </Button>
              </div>

              {/* Mock Bar Chart */}
              <div className="h-[300px] flex items-end justify-between gap-1 group/chart">
                {[149, 219, 94, 131, 202, 298, 181, 149, 68, 195, 259, 184].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: height }}
                      transition={{ duration: 1, delay: i * 0.05, ease: "circOut" }}
                      className={cn(
                        "w-full max-w-[40px] rounded-t-xl transition-all duration-300 relative group/bar mt-auto",
                        i === 5 ? "bg-primary shadow-[0_0_20px_rgba(var(--primary),0.3)]" : "bg-muted/40 group-hover/chart:bg-muted/60"
                      )}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity bg-foreground text-background text-[10px] font-bold px-2 py-1 rounded pointer-events-none">
                        {Math.round(height / 3)}%
                      </div>
                    </motion.div>
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-[0.4em]",
                      i === 5 ? "text-primary" : "text-muted-foreground/60"
                    )}>
                      {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </main>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            <Card className="bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-display font-black text-foreground uppercase tracking-tight">Best Performers</h3>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-muted/20 rounded-full h-8 w-8">
                  <MoreVertical size={18} />
                </Button>
              </div>

              <div className="space-y-4">
                <PerformerItem name="Omar Khalid" score={98} />
                <PerformerItem name="Sarah Smith" score={95} />
                <PerformerItem name="Ahmed Ali" score={92} />
              </div>

              <div className="mt-8 pt-6 border-t border-border/40">
                <h3 className="text-lg font-display font-black text-foreground mb-6 uppercase tracking-tight">Recent Tasks</h3>
                <div className="space-y-3">
                  {loading ? (
                    <div className="flex justify-center py-4">
                      <Loader2 size={20} className="animate-spin text-muted-foreground/20" />
                    </div>
                  ) : tasks.length > 0 ? (
                    tasks.slice(0, 4).map((task) => (
                      <TaskItem key={task._id} title={task.title} status="review" />
                    ))
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">No recent activity</p>
                    </div>
                  )}
                </div>
                <Button
                  variant="ghost"
                  onClick={() => playClick()}
                  onMouseEnter={() => playTick()}
                  className="w-full mt-6 text-primary hover:text-primary/80 hover:bg-primary/5 font-black text-[10px] uppercase tracking-[0.4em] rounded-xl py-6 border border-primary/10 transition-all"
                >
                  View All Activity
                </Button>
              </div>
            </Card>

            {/* Support Card */}
            <div className="bg-linear-to-br from-primary/10 to-transparent rounded-[30px] p-6 border border-border/40 backdrop-blur-sm">
              <h4 className="font-bold text-foreground mb-2">Need help?</h4>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">Our dedicated team is ready to assist you with talent acquisition.</p>
              <Button
                onClick={() => playClick()}
                onMouseEnter={() => playTick()}
                className="w-full bg-muted/20 hover:bg-muted/40 text-foreground border border-border rounded-xl h-10 text-[10px] font-black uppercase tracking-[0.4em]"
              >
                Contact Support
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </ProtectedRoute>
  );
}

// Sub-components

function NavButton({ icon, label, isActive, onClick, suffix }: any) {
  return (
    <button
      onClick={() => { onClick(); playClick(); }}
      onMouseEnter={() => playTick()}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-bold text-[14px]",
        isActive
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 translate-x-1"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
      )}
    >
      {icon}
      <span className="text-[10px] font-black uppercase tracking-[0.4em]">{label}</span>
      {suffix}
    </button>
  );
}

function SubNavButton({ icon, label, count }: any) {
  return (
    <button
      onClick={() => playClick()}
      onMouseEnter={() => playTick()}
      className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200 group"
    >
      <span className="group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-[10px] font-black uppercase tracking-[0.4em]">{label}</span>
      {count !== undefined && (
        <span className="ml-auto text-[10px] font-bold bg-muted/20 px-2 py-0.5 rounded-full text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-colors">
          {count}
        </span>
      )}
    </button>
  );
}

function MetricCard({ label, value, icon, progress, total }: any) {
  return (
    <Card className="bg-card/40 border border-border backdrop-blur-xl rounded-3xl p-6 group hover:border-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-muted/20 rounded-2xl border border-border/40 group-hover:scale-110 transition-transform duration-500 group-hover:bg-primary/10 group-hover:border-primary/20">
          {icon}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => playClick()}
          className="h-8 w-8 text-muted-foreground rounded-full transition-all"
        >
          <ArrowUpRight size={18} />
        </Button>
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-display font-black tracking-tight text-foreground flex items-baseline gap-1">
          <Odometer value={value} />
          {total && <span className="text-sm font-bold text-muted-foreground/40">/{total}</span>}
        </p>
        <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">{label}</p>
      </div>
      {progress && (
        <div className="mt-6 h-1.5 w-full bg-muted/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-primary"
          />
        </div>
      )}
    </Card>
  );
}

function PerformerItem({ name, score }: any) {
  return (
    <div
      className="flex items-center gap-3 group cursor-pointer"
      onMouseEnter={() => playTick()}
    >
      <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-indigo-600 border border-border/40 flex items-center justify-center font-black text-xs text-white ring-0 group-hover:ring-4 ring-primary/20 transition-all">
        {name.split(' ').map((n: string) => n[0]).join('')}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm text-foreground truncate group-hover:text-primary transition-colors">{name}</p>
        <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mt-0.5">Engagement Score</p>
      </div>
      <div className="text-right">
        <span className="text-sm font-black text-success">
          <Odometer value={score} />%
        </span>
      </div>
    </div>
  );
}

function TaskItem({ title, status }: any) {
  const statusColors: any = {
    completed: "text-success bg-success/10 border-success/20",
    "in-progress": "text-primary bg-primary/10 border-primary/20",
    review: "text-warning bg-warning/10 border-warning/20"
  };

  return (
    <div
      className="flex items-center justify-between p-3 rounded-2xl hover:bg-muted/20 border border-transparent hover:border-border/40 transition-all group"
      onMouseEnter={() => playTick()}
    >
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform" />
        <span className="text-xs font-bold text-muted-foreground group-hover:text-foreground transition-colors truncate max-w-[120px]">{title}</span>
      </div>
      <span className={cn("text-[9px] font-black uppercase tracking-[0.4em] px-2 py-1 rounded-lg border", statusColors[status])}>
        {status}
      </span>
    </div>
  );
}
