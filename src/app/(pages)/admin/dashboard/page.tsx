"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, CheckCircle2, XCircle, Plus, Edit2, HelpCircle, GraduationCap, Building2, ClipboardList, Target, Download, Clock, Award, Trophy, Rocket, Lightbulb, HeartHandshake, Star, PlusCircle, Heart, BarChart2, Monitor, Settings, AlertTriangle } from "@/lib/icons";
import { StatCard, BarChart, DonutChart, ANALYTICS_ROWS } from "./_components";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { tokens } from "@/lib/design-tokens";
import { getAdminDashboardData, AdminDashboardData } from "@/services/admin-dashboard.services";

/* ─── Page ─── */
export default function AdminDashboard() {
  const [animated, setAnimated] = useState(false);
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 350);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    getAdminDashboardData().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <div className="admin-dash p-6 flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Derived stats arrays
  const STATS = [
    { icon: <GraduationCap size={24} />, value: data.stats.totalStudents.toString(), label: "Total Students", sub: "Active today: ", action: data.stats.activeToday.toString(), trend: "+12%", trendUp: true },
    { icon: <Building2 size={24} />, value: data.stats.totalCompanies.toString(), label: "Total Companies", sub: "Pending verifications: ", action: data.stats.pendingApprovals.toString(), trend: "+4%", trendUp: true },
    { icon: <ClipboardList size={24} />, value: data.stats.totalTasks.toString(), label: "Active Tasks", sub: "Across all fields", trend: "-2%", trendUp: false },
    { icon: <Target size={24} />, value: data.stats.totalApplications.toString(), label: "Applications", sub: "Avg completion rate: ", action: "94%", trend: "+18%", trendUp: true },
  ];

  const totalMatching = data.stats.acceptedApplications + data.stats.rejectedApplications + data.stats.pendingApplications || 1;
  const acceptedPct = Math.round((data.stats.acceptedApplications / totalMatching) * 100);
  const pendingPct = Math.round((data.stats.pendingApplications / totalMatching) * 100);
  const rejectedPct = Math.round((data.stats.rejectedApplications / totalMatching) * 100);

  const MATCHING = [
    { label: "Total Applications", value: data.stats.totalApplications, color: tokens.colors.accent.appLight, pct: 100 },
    { label: "Accepted", value: data.stats.acceptedApplications, color: tokens.colors.accent["60"], pct: acceptedPct },
    { label: "Pending", value: data.stats.pendingApplications, color: tokens.colors.semantic.warning.light, pct: pendingPct },
    { label: "Rejected", value: data.stats.rejectedApplications, color: tokens.colors.semantic.error.light, pct: rejectedPct },
  ];

  const donutSegments = [
    { pct: acceptedPct, color: tokens.colors.accent["60"] },
    { pct: pendingPct, color: tokens.colors.semantic.warning.light },
    { pct: rejectedPct, color: tokens.colors.semantic.error.light }
  ].filter(s => s.pct > 0);

  // Pad or slice monthly registrations for the BarChart
  const barData = data.monthlyRegistrations.slice(-12).map(m => m.count);

  return (
    <>
      <div className="admin-dash p-6 space-y-6 max-w-[1400px] mx-auto">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-display font-black text-foreground flex items-center gap-2 tracking-tight">
              Admin Dashboard <HelpCircle size={18} className="text-muted-foreground/40" />
            </h1>
            <p className="text-[10px] font-black text-muted-foreground mt-1 uppercase tracking-[0.4em]">Welcome back, Admin — here&apos;s what&apos;s happening today</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Button variant="outline" size="sm" className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-11 border-border bg-transparent hover:bg-surface-raised flex items-center">
              <Download size={14} className="mr-1.5" /> Export Report
            </Button>
            <Link href="/admin/tasks">
              <Button size="sm" className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-11 bg-primary shadow-shadow-primary hover:scale-[1.02] active:scale-[0.98]">
                <Plus size={14} className="mr-1" /> Add New Task
              </Button>
            </Link>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: tokens.motion.easing.default }}
          className="relative rounded-3xl overflow-hidden p-8 border border-border bg-card shadow-shadow-primary/5 group"
        >
          {/* ── Animated Background Layers ── */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Mesh Glows */}
            <div 
              className="absolute inset-0 opacity-[0.08] dark:opacity-[0.12] transition-opacity duration-1000"
              style={{
                background: `
                  radial-gradient(at 0% 0%, var(--primary) 0, transparent 50%),
                  radial-gradient(at 100% 0%, ${tokens.colors.accent.DEFAULT} 0, transparent 50%),
                  radial-gradient(at 100% 100%, var(--primary) 0, transparent 50%),
                  radial-gradient(at 0% 100%, ${tokens.colors.accent.DEFAULT} 0, transparent 50%)
                `,
                filter: 'blur(80px)',
              }}
            />
            {/* Dot Grid */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" 
              style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
            />
          </div>

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">System Status: Optimal</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-black mb-2 tracking-tight text-foreground">Welcome Back, Admin!</h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-xl font-medium leading-relaxed">
                You have <span className="text-foreground font-black">{data.stats.pendingApprovals} pending approvals</span> and{" "}
                <span className="text-foreground font-black">3 new complaints</span> awaiting your review.
                Platform activity is up <span className="text-primary font-black">+18.4%</span> this month.
              </p>
              <div className="flex gap-3">
                {[{ v: "94%", l: "Accuracy" }, { v: data.stats.activeToday.toString(), l: "Active" }, { v: "+18%", l: "Growth" }].map((s, i) => (
                  <div key={i} className="px-4 py-2.5 rounded-2xl bg-surface-sunken border border-border/50 text-center min-w-[90px]">
                    <p className="text-lg font-black text-foreground font-display tracking-tight">{s.v}</p>
                    <p className="text-[9px] text-muted-foreground/50 font-black uppercase tracking-[0.4em] mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Element: Mini Stats Graph */}
            <div className="hidden xl:block shrink-0">
              <div className="relative h-[120px] w-[220px] rounded-2xl border border-border bg-background/50 backdrop-blur-sm p-4 flex flex-col justify-between shadow-elevated">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Real-time Traffic</span>
                  <span className="text-[10px] font-black text-primary">Live</span>
                </div>
                <div className="flex items-end gap-1 h-[40px]">
                  {[3,5,4,6,8,5,7,9,6,8,5].map((h, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ height: 0 }}
                      animate={{ height: `${h * 4}px` }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="flex-1 bg-primary/20 rounded-t-sm" 
                    />
                  ))}
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl font-black text-foreground font-display tracking-tight">1.2k</span>
                  <span className="text-[9px] font-black text-green-500">+4.2%</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── STAT CARDS ── */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {STATS.map((s, i) => <StatCard key={i} {...s} />)}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
          {/* Bar chart */}
          <Card className="p-6 border-border shadow-sm bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground">User Registrations</h2>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary inline-block" />Users</span>
                </div>
                <button className="text-[10px] font-black text-muted-foreground bg-surface-sunken px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-border transition-colors uppercase tracking-[0.4em]">Monthly <ChevronDown size={10} /></button>
              </div>
            </div>
            <BarChart animated={animated} data={barData} />
          </Card>

          {/* Donut */}
          <Card className="p-6 border-border shadow-sm bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground">Application Outcomes</h2>
              <button className="text-[10px] text-primary font-black uppercase tracking-[0.4em] hover:underline">More →</button>
            </div>
            <div className="flex flex-col items-center gap-6">
              <DonutChart segments={donutSegments} />
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 w-full">
                {[
                  { l: "Accepted", v: `${acceptedPct}%`, c: tokens.colors.accent["60"] },
                  { l: "Pending", v: `${pendingPct}%`, c: tokens.colors.semantic.warning.light },
                  { l: "Rejected", v: `${rejectedPct}%`, c: tokens.colors.semantic.error.light },
                ].map((x, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: x.c }} />
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">{x.l}</span>
                    <span className="text-[11px] font-black text-foreground ml-auto">{x.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* ── PENDING APPROVALS ── */}
        <Card className="p-6 border-border shadow-sm bg-card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground flex items-center gap-1.5"><Clock size={12} /> Pending User Approvals</h2>
            <div className="flex items-center gap-3">
              <button className="text-[10px] font-black text-muted-foreground bg-surface-sunken px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-border transition-colors uppercase tracking-[0.4em]">All Users <ChevronDown size={10} /></button>
              <button className="text-[10px] text-primary font-black uppercase tracking-[0.4em] hover:underline">View All →</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Name", "Type", "Email", "Submitted", "Status", "Actions"].map(h => (
                    <th key={h} className="text-left text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] pb-4 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.pendingUsers.map((user) => (
                  <tr key={user._id} className="hover:bg-surface-sunken transition-colors group">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-black shrink-0 shadow-sm" style={{ background: user.role === 'company' ? tokens.colors.accent["60"] : tokens.colors.accent.appLight }}>
                          {user.firstName?.[0]}{user.lastName?.[0]}
                        </div>
                        <span className="text-[13px] font-bold text-foreground">{user.firstName} {user.lastName}</span>
                      </div>
                    </td>
                    <td className="py-4 pr-4">
                      <Badge variant="outline" className="text-[10px] font-black uppercase tracking-[0.4em] px-2 py-0.5 border-border bg-surface-sunken text-muted-foreground">
                        {user.role}
                      </Badge>
                    </td>
                    <td className="py-4 pr-4 text-[12px] font-medium text-muted-foreground/70">{user.email}</td>
                    <td className="py-4 pr-4 text-[12px] font-medium text-muted-foreground/50">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="py-4 pr-4">
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] px-2 py-0.5 rounded-full" style={{ color: tokens.colors.semantic.warning.light, background: tokens.colors.semantic.warning.light + "15" }}>Pending</span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <button className="w-8 h-8 rounded-xl bg-green-500/10 hover:bg-green-500/20 flex items-center justify-center transition-all hover:scale-110"><CheckCircle2 size={14} className="text-green-500" /></button>
                        <button className="w-8 h-8 rounded-xl bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center transition-all hover:scale-110"><XCircle size={14} className="text-red-400" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {data.pendingUsers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-muted-foreground text-xs font-medium uppercase tracking-widest">No pending approvals</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* ── BOTTOM ROW 1: Task Queue + Badge System + Matching ── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Task Queue */}
          <Card className="p-6 border-border shadow-sm bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground flex items-center gap-1.5"><ClipboardList size={12} /> Recent Tasks</h2>
              <Link href="/admin/tasks">
                <button className="text-[10px] font-black text-muted-foreground bg-surface-sunken px-3 py-1.5 rounded-lg uppercase tracking-[0.4em] hover:bg-border transition-colors">All</button>
              </Link>
            </div>
            <div className="space-y-3">
              {data.recentTasks.map((t) => (
                <div key={t._id} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-surface-sunken transition-all group">
                  <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: t.status === 'open' ? tokens.colors.semantic.success.light : tokens.colors.semantic.error.light }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-bold text-foreground truncate">{t.title}</p>
                    <p className="text-[10px] font-black text-muted-foreground mt-0.5 truncate uppercase tracking-[0.4em]">{t.company?.firstName} {t.company?.lastName}</p>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] px-2 py-0.5 rounded-full shrink-0" style={{ color: tokens.colors.accent.appLight, background: tokens.colors.accent.appLight + "15" }}>{t.applicationsCount} APPS</span>
                </div>
              ))}
              {data.recentTasks.length === 0 && (
                <p className="text-center text-muted-foreground text-xs font-medium uppercase tracking-widest py-4">No tasks yet</p>
              )}
            </div>
          </Card>

          {/* Badge System */}
          <Card className="p-6 border-border shadow-sm bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground flex items-center gap-1.5"><Award size={12} /> Badge System</h2>
              <button className="text-[10px] font-black text-primary uppercase tracking-[0.4em] px-3 py-1.5 bg-primary/5 rounded-lg hover:bg-primary/10 transition-all">Manage</button>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { e: <Trophy size={24} />, l: "Top Performer", n: "528 awarded" },
                { e: <Rocket size={24} />, l: "Fast Finisher", n: "47 awarded" },
                { e: <Lightbulb size={24} />, l: "Innovator", n: "35 awarded" },
                { e: <HeartHandshake size={24} />, l: "Team Player", n: "33 awarded" },
                { e: <Star size={24} />, l: "Star Intern", n: "41 awarded" },
                { e: <PlusCircle size={24} />, l: "New Badge", n: "7 days left", isNew: true }
              ].map((b, i) => (
                <div key={i} className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl text-center transition-all hover:scale-105 ${b.isNew ? "border-2 border-dashed border-primary/30 bg-primary/5" : "bg-surface-sunken border border-transparent hover:border-border"}`}>
                  <span className="text-2xl">{b.e}</span>
                  <p className="text-[9px] font-black text-foreground leading-tight uppercase tracking-[0.4em]">{b.l}</p>
                  <p className="text-[8px] font-black text-muted-foreground/60 uppercase tracking-widest">{b.n}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.4em]">
              <span className="text-muted-foreground">Auto-assign accuracy</span>
              <span className="text-primary">92%</span>
            </div>
            <div className="h-1.5 bg-surface-sunken rounded-full mt-2.5 overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration- industrial" style={{ width: animated ? "92%" : "0%" }} />
            </div>
          </Card>

          {/* Matching Overview */}
          <Card className="p-6 border-border shadow-sm bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground flex items-center gap-1.5"><Heart size={12} className="text-primary" /> Matching Overview</h2>
              <button className="text-[10px] text-primary font-black uppercase tracking-[0.4em] hover:underline">Details →</button>
            </div>
            <div className="space-y-4">
              {MATCHING.map((m, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">{m.label}</span>
                    <span className="text-[11px] font-black" style={{ color: m.color }}>{m.value}</span>
                  </div>
                  <div className="h-1.5 bg-surface-sunken rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration- industrial" style={{ width: animated ? `${m.pct}%` : "0%", background: m.color, transitionDelay: `${i * 80}ms` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Acceptance rate</span>
              <span className="text-lg font-black text-primary font-display tracking-tight">{acceptedPct}%</span>
            </div>
          </Card>
        </div>




        {/* ── BOTTOM ROW 2: Analytics + Content + Complaints ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px_320px] gap-6">

          {/* Platform Analytics */}
          <Card className="p-6 border-border shadow-sm bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground flex items-center gap-1.5"><BarChart2 size={12} /> Platform Analytics</h2>
              <button className="text-[10px] font-black text-muted-foreground bg-surface-sunken px-3 py-1.5 rounded-lg flex items-center gap-1 uppercase tracking-[0.4em]">This Month <ChevronDown size={10} /></button>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { v: data.stats.totalStudents.toString(), l: "Total Students", c: tokens.colors.accent.appLight },
                { v: data.stats.totalCompanies.toString(), l: "Companies", c: tokens.colors.accent["60"] },
                { v: data.stats.acceptedApplications.toString(), l: "Tasks Done", c: tokens.colors.semantic.success.light }
              ].map((s, i) => (
                <div key={i} className="rounded-2xl p-4 text-center border border-border bg-surface-sunken">
                  <p className="text-xl font-black font-display" style={{ color: s.c }}>{s.v}</p>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mt-1">{s.l}</p>
                  <div className="h-1 rounded-full mt-3 overflow-hidden bg-muted">
                    <div className="h-full rounded-full transition-all duration- industrial" style={{ width: animated ? "75%" : "0%", background: s.c }} />
                  </div>
                </div>
              ))}
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Metric", "This Month", "Last Month", "Change", "Trend"].map(h => (
                    <th key={h} className="text-left text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] pb-4 pr-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ANALYTICS_ROWS.map((row, i) => (
                  <tr key={i} className="hover:bg-surface-sunken transition-colors">
                    <td className="py-3 pr-3 text-[12px] font-bold text-foreground">{row.metric}</td>
                    <td className="py-3 pr-3 text-[12px] font-black text-foreground">{row.thisMonth}</td>
                    <td className="py-3 pr-3 text-[12px] font-medium text-muted-foreground">{row.lastMonth}</td>
                    <td className="py-3 pr-3">
                      <span className={`text-[11px] font-black uppercase tracking-wider ${row.up ? "text-green-600" : "text-red-500"}`}>{row.change}</span>
                    </td>
                    <td className="py-3">
                      <div className="flex gap-0.5 items-end h-6">
                        {[3, 5, 4, 6, 5, 4].map((h, j) => (
                          <div key={j} className="w-1.5 rounded-sm" style={{ height: `${h * 4}px`, background: row.up ? tokens.colors.accent.appLight : tokens.colors.semantic.error.light, opacity: 0.3 + j * 0.1 }} />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Content Management */}
          <Card className="p-6 border-border shadow-sm bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground flex items-center gap-1.5"><Edit2 size={12} /> Content Management</h2>
              <button className="text-[10px] text-primary font-black uppercase tracking-[0.4em] hover:underline">Edit →</button>
            </div>
            <div className="space-y-3">
              {[
                { title: "Career Roadmap — Frontend", sub: "Last updated 2 days ago", icon: <Monitor size={20} /> },
                { title: "Career Roadmap — Backend", sub: "Last updated 4 days ago", icon: <Settings size={20} /> },
                { title: "Career Page Hero Content", sub: "Last updated 1 week ago", icon: <Star size={20} /> }
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-sunken transition-all group border border-transparent hover:border-border">
                  <span className="text-xl">{c.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-bold text-foreground truncate">{c.title}</p>
                    <p className="text-[10px] font-black text-muted-foreground mt-0.5 uppercase tracking-[0.4em]">{c.sub}</p>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground/30 hover:text-primary"><Edit2 size={12} /></button>
                </div>
              ))}
            </div>
            <Button variant="outline" className="mt-4 w-full py-2.5 rounded-xl border-dashed border-primary/30 text-[10px] text-primary font-black uppercase tracking-[0.4em] hover:bg-primary/5 hover:border-primary/50 transition-all">
              + Add New Content
            </Button>
          </Card>

          {/* Complaints */}
          <Card className="p-6 border-border shadow-sm bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground flex items-center gap-1.5"><AlertTriangle size={12} /> Complaints</h2>
              <Badge variant="destructive" className="text-[9px] font-black uppercase tracking-[0.4em] rounded-full bg-red-500/10 text-red-500 border-red-500/20">3 New</Badge>
            </div>
            <div className="space-y-4">
              {[
                { a: "AK", ac: tokens.colors.accent.appLight, n: "Ahmed K. — TechNova", msg: "Student submitted incomplete work and requirements changed after acceptance.", time: "2 hours ago", status: "Under Review", sc: tokens.colors.semantic.warning.light },
                { a: "PM", ac: tokens.colors.accent["60"], n: "Pixel Masters — Sara M.", msg: "Student submitted incomplete work and missed the deadline without notice.", time: "5 hours ago", status: "Resolved", sc: tokens.colors.semantic.success.light },
                { a: "OR", ac: tokens.colors.semantic.error.light, n: "Omar R. — CloudSoft", msg: "Company has not responded to messages for 2 weeks.", time: "1 day ago", status: "Escalated", sc: tokens.colors.semantic.error.light }
              ].map((c, i) => (
                <div key={i} className="p-4 rounded-2xl bg-surface-sunken border border-border hover:bg-muted transition-all group">
                  <div className="flex items-start gap-3 mb-2.5">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-black shrink-0 shadow-sm" style={{ background: c.ac }}>{c.a}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-black text-foreground uppercase tracking-tight">{c.n}</p>
                      <p className="text-[10px] font-medium text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{c.msg}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">{c.time}</span>
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] px-2 py-0.5 rounded-full" style={{ color: c.sc, background: c.sc + "15" }}>{c.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </>
  );
}
