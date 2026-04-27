"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, CheckCircle2, XCircle, Plus, Edit2, MoreHorizontal, HelpCircle } from "lucide-react";
import {
  StatCard, BarChart, DonutChart,
  STATS, APPROVALS, TASKS, MATCHING, ANALYTICS_ROWS,
} from "./_components";

/* ─── tiny helpers ─── */
const Badge = ({ label, color, bg }: { label:string; color:string; bg:string }) => (
  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ color, background: bg }}>{label}</span>
);

const SectionCard = ({ title, action, children, className="" }: { title:string; action?:React.ReactNode; children:React.ReactNode; className?:string }) => (
  <div className={`bg-white rounded-2xl border border-[#e9e3ff] shadow-sm p-5 ${className}`}>
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-bold text-[#1a0050] text-sm">{title}</h2>
      {action}
    </div>
    {children}
  </div>
);

/* ─── Page ─── */
export default function AdminDashboard() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 350); return () => clearTimeout(t); }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        .admin-dash { font-family:'Inter',sans-serif; }
        .bar-grow { transition: width 0.9s cubic-bezier(0.16,1,0.3,1); }
      `}</style>

      <div className="admin-dash p-6 space-y-6 max-w-[1400px] mx-auto">

        {/* ── PAGE HEADER ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-xl font-bold text-[#1a0050] flex items-center gap-2">
              Admin Dashboard <HelpCircle size={16} className="text-[#9ca3af]" />
            </h1>
            <p className="text-xs text-[#9ca3af] mt-0.5">Welcome back, Admin — here&apos;s what&apos;s happening today</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#e5e7eb] text-sm font-medium text-[#374151] hover:bg-[#f3f4f6] transition-colors">
              📤 Export Report
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors shadow-sm">
              <Plus size={14} /> Add New Task
            </button>
          </div>
        </div>

        {/* ── WELCOME BANNER ── */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
          className="relative rounded-2xl overflow-hidden p-6 text-white"
          style={{ background:"linear-gradient(135deg,#4c1d95 0%,#7c3aed 60%,#6d28d9 100%)" }}>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none"
            style={{ background:"radial-gradient(circle at 80% 50%,#a78bfa,transparent 70%)" }} />
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-1">Welcome Back, Admin! 👋</h2>
            <p className="text-white/70 text-sm mb-4">
              You have <span className="text-white font-bold">12 pending approvals</span> and{" "}
              <span className="text-white font-bold">3 new complaints</span> awaiting your review.
              Platform activity is up 18% this month — keep it up!
            </p>
            <div className="flex gap-8">
              {[{v:"94%",l:"Success Rate"},{v:"248",l:"Active Users"},{v:"+18%",l:"Growth"}].map((s,i)=>(
                <div key={i} className={`px-4 py-2 rounded-xl text-center ${i===2?"bg-green-400/20":i===1?"bg-white/10":"bg-white/10"}`}>
                  <p className="text-lg font-bold text-white">{s.v}</p>
                  <p className="text-[10px] text-white/60 font-medium">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── STAT CARDS ── */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {STATS.map((s, i) => <StatCard key={i} {...s} />)}
        </div>

        {/* ── CHARTS ROW ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-5">
          {/* Bar chart */}
          <SectionCard title="Tasks Completion Rates"
            action={
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-3 text-[10px] text-[#6b7280]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#7c3aed] inline-block"/>Tasks</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#a5f3fc] inline-block"/>Applications</span>
                </div>
                <button className="text-[11px] text-[#6b7280] bg-[#f3f4f6] px-2.5 py-1 rounded-lg flex items-center gap-1">Monthly <ChevronDown size={10}/></button>
              </div>
            }>
            <BarChart animated={animated} />
          </SectionCard>

          {/* Donut */}
          <SectionCard title="Total Performers"
            action={<button className="text-[11px] text-[#7c3aed] font-semibold">More →</button>}>
            <div className="flex flex-col items-center gap-4">
              <DonutChart />
              <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 w-full">
                {[{l:"Students",v:"38%",c:"#7c3aed"},{l:"Companies",v:"22%",c:"#0ea5e9"},{l:"Tasks",v:"28%",c:"#22c55e"},{l:"Badges",v:"12%",c:"#f59e0b"}].map((x,i)=>(
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background:x.c }}/>
                    <span className="text-[11px] text-[#6b7280]">{x.l}</span>
                    <span className="text-[11px] font-bold text-[#374151] ml-auto">{x.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </div>

        {/* ── PENDING APPROVALS ── */}
        <SectionCard title="🕐 Pending User Approvals"
          action={
            <div className="flex items-center gap-2">
              <button className="text-[11px] text-[#6b7280] bg-[#f3f4f6] px-2.5 py-1 rounded-lg flex items-center gap-1">All Users <ChevronDown size={10}/></button>
              <button className="text-[11px] text-[#7c3aed] font-semibold">View All →</button>
            </div>
          }>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#f3f4f6]">
                  {["Name","Type","Email","Submitted","Status","Actions"].map(h=>(
                    <th key={h} className="text-left text-[10px] font-bold text-[#9ca3af] uppercase tracking-wide pb-2 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f9fafb]">
                {APPROVALS.map((row, i) => (
                  <tr key={i} className="hover:bg-[#f9fafb] transition-colors group">
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0" style={{ background:row.color }}>{row.initials}</div>
                        <span className="text-[13px] font-medium text-[#1a0050]">{row.name}</span>
                      </div>
                    </td>
                    <td className="py-2.5 pr-4">
                      <Badge label={row.type} color={row.typeColor} bg={row.typeColor+"18"} />
                    </td>
                    <td className="py-2.5 pr-4 text-[12px] text-[#6b7280]">{row.email}</td>
                    <td className="py-2.5 pr-4 text-[12px] text-[#9ca3af]">{row.submitted}</td>
                    <td className="py-2.5 pr-4">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ color:row.statusColor, background:row.statusColor+"18" }}>{row.status}</span>
                    </td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-1.5">
                        <button className="w-6 h-6 rounded-md bg-[#f0fdf4] hover:bg-green-100 flex items-center justify-center transition-colors"><CheckCircle2 size={13} className="text-green-500"/></button>
                        <button className="w-6 h-6 rounded-md bg-[#fff7ed] hover:bg-red-50 flex items-center justify-center transition-colors"><XCircle size={13} className="text-red-400"/></button>
                        <button className="w-6 h-6 rounded-md bg-[#f3f4f6] hover:bg-[#e5e7eb] flex items-center justify-center transition-colors"><Plus size={12} className="text-[#9ca3af]"/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* ── BOTTOM ROW 1: Task Queue + Badge System + Matching ── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

          {/* Task Queue */}
          <SectionCard title="📋 Task Queue"
            action={<button className="text-[10px] bg-[#f3f4f6] px-2.5 py-1 rounded-lg text-[#6b7280]">All</button>}>
            <div className="space-y-2.5">
              {TASKS.map((t, i) => (
                <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#f9fafb] transition-colors">
                  <div className="w-2 h-2 rounded-full mt-1 shrink-0" style={{ background:t.statusColor }}/>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-[#1a0050] truncate">{t.name}</p>
                    <p className="text-[10px] text-[#9ca3af] truncate">{t.company}</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style={{ color:t.statusColor, background:t.statusColor+"18" }}>{t.status}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#9ca3af] mt-3 pt-3 border-t border-[#f3f4f6]">
              3/5 Completed · <button className="text-[#7c3aed] font-semibold">3 awaiting review</button>
            </p>
          </SectionCard>

          {/* Badge System */}
          <SectionCard title="🏅 Badge System"
            action={<button className="text-[11px] text-[#7c3aed] font-semibold px-2.5 py-1 bg-[#f3f0ff] rounded-lg">Manage</button>}>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[{e:"🏆",l:"Top Performer",n:"528 awarded"},{e:"🚀",l:"Fast Finisher",n:"47 awarded"},{e:"💡",l:"Innovator",n:"35 awarded"},{e:"🤝",l:"Team Player",n:"33 awarded"},{e:"⭐",l:"Star Intern",n:"41 awarded"},{e:"🆕",l:"New Badge",n:"7 days left",isNew:true}].map((b,i)=>(
                <div key={i} className={`flex flex-col items-center gap-1 p-2 rounded-xl text-center ${b.isNew?"border-2 border-dashed border-[#c4b5fd] bg-[#f5f3ff]":"bg-[#f9fafb]"}`}>
                  <span className="text-xl">{b.e}</span>
                  <p className="text-[9px] font-bold text-[#374151] leading-tight">{b.l}</p>
                  <p className="text-[8px] text-[#9ca3af]">{b.n}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#6b7280]">Auto-assign accuracy</span>
              <span className="font-bold text-[#7c3aed]">92%</span>
            </div>
            <div className="h-1.5 bg-[#e5e7eb] rounded-full mt-1.5 overflow-hidden">
              <div className="h-full bg-[#7c3aed] rounded-full bar-grow" style={{ width: animated ? "92%" : "0%" }}/>
            </div>
          </SectionCard>

          {/* Matching Overview */}
          <SectionCard title="💛 Matching Overview"
            action={<button className="text-[11px] text-[#7c3aed] font-semibold">Details →</button>}>
            <div className="space-y-3">
              {MATCHING.map((m, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-[#374151]">{m.label}</span>
                    <span className="text-[12px] font-bold" style={{ color:m.color }}>{m.value}</span>
                  </div>
                  <div className="h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
                    <div className="h-full rounded-full bar-grow transition-all duration-700" style={{ width: animated ? `${m.pct}%`:"0%", background:m.color, transitionDelay:`${i*80}ms` }}/>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[#f3f4f6] flex items-center justify-between">
              <span className="text-[11px] text-[#6b7280]">Overall success rate</span>
              <span className="text-base font-bold text-[#7c3aed]" style={{ fontFamily:"JetBrains Mono,monospace" }}>94%</span>
            </div>
          </SectionCard>
        </div>

        {/* ── BOTTOM ROW 2: Analytics + Content + Complaints ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px_300px] gap-5">

          {/* Platform Analytics */}
          <SectionCard title="📊 Platform Analytics"
            action={<button className="text-[10px] text-[#6b7280] bg-[#f3f4f6] px-2.5 py-1 rounded-lg flex items-center gap-1">This Month <ChevronDown size={10}/></button>}>
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[{v:"1,248",l:"Total Students",c:"#7c3aed"},{v:"342",l:"Companies",c:"#0ea5e9"},{v:"4,891",l:"Tasks Done",c:"#22c55e"}].map((s,i)=>(
                <div key={i} className="rounded-xl p-3 text-center" style={{ background:s.c+"12" }}>
                  <p className="text-lg font-bold" style={{ color:s.c, fontFamily:"JetBrains Mono,monospace" }}>{s.v}</p>
                  <p className="text-[10px] text-[#6b7280] font-medium mt-0.5">{s.l}</p>
                  <div className="h-1 rounded-full mt-2 overflow-hidden bg-[#e5e7eb]">
                    <div className="h-full rounded-full bar-grow" style={{ width: animated?"75%":"0%", background:s.c }}/>
                  </div>
                </div>
              ))}
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#f3f4f6]">
                  {["Metric","This Month","Last Month","Change","Trend"].map(h=>(
                    <th key={h} className="text-left text-[10px] font-bold text-[#9ca3af] uppercase tracking-wide pb-2 pr-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f9fafb]">
                {ANALYTICS_ROWS.map((row, i) => (
                  <tr key={i} className="hover:bg-[#f9fafb] transition-colors">
                    <td className="py-2 pr-3 text-[12px] font-medium text-[#374151]">{row.metric}</td>
                    <td className="py-2 pr-3 text-[12px] font-bold text-[#1a0050]">{row.thisMonth}</td>
                    <td className="py-2 pr-3 text-[12px] text-[#9ca3af]">{row.lastMonth}</td>
                    <td className="py-2 pr-3">
                      <span className={`text-[11px] font-bold ${row.up?"text-green-600":"text-red-500"}`}>{row.change}</span>
                    </td>
                    <td className="py-2">
                      <div className="flex gap-0.5">
                        {[3,5,4,6,5,4].map((h,j)=>(
                          <div key={j} className="w-2 rounded-sm" style={{ height:`${h*4}px`, background: row.up?"#7c3aed":"#ef4444", opacity:0.3+j*0.1 }}/>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>

          {/* Content Management */}
          <SectionCard title="✏️ Content Management"
            action={<button className="text-[11px] text-[#7c3aed] font-semibold">Edit →</button>}>
            <div className="space-y-2.5">
              {[{title:"Career Roadmap — Frontend",sub:"Last updated 2 days ago",icon:"🖥️"},{title:"Career Roadmap — Backend",sub:"Last updated 4 days ago",icon:"⚙️"},{title:"Career Page Hero Content",sub:"Last updated 1 week ago",icon:"🌟"}].map((c,i)=>(
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f9fafb] transition-colors group">
                  <span className="text-lg">{c.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-[#1a0050] truncate">{c.title}</p>
                    <p className="text-[10px] text-[#9ca3af]">{c.sub}</p>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity text-[#9ca3af] hover:text-[#7c3aed]"><Edit2 size={12}/></button>
                </div>
              ))}
            </div>
            <button className="mt-3 w-full py-2 rounded-xl border border-dashed border-[#c4b5fd] text-[12px] text-[#7c3aed] font-semibold hover:bg-[#f5f3ff] transition-colors">
              + Add New Content
            </button>
          </SectionCard>

          {/* Complaints */}
          <SectionCard title="⚠️ Complaints"
            action={<span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-500">3 New</span>}>
            <div className="space-y-3">
              {[{a:"AK",ac:"#7c3aed",n:"Ahmed K. — TechNova",msg:"Student submitted incomplete work and requirements changed after acceptance.",time:"2 hours ago",status:"Under Review",sc:"#f59e0b"},{a:"PM",ac:"#0ea5e9",n:"Pixel Masters — Sara M.",msg:"Student submitted incomplete work and missed the deadline without notice.",time:"5 hours ago",status:"Resolved",sc:"#22c55e"},{a:"OR",ac:"#ef4444",n:"Omar R. — CloudSoft",msg:"Company has not responded to messages for 2 weeks.",time:"1 day ago",status:"Escalated",sc:"#ef4444"}].map((c,i)=>(
                <div key={i} className="p-3 rounded-xl bg-[#f9fafb] hover:bg-[#f3f4f6] transition-colors">
                  <div className="flex items-start gap-2.5 mb-1.5">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0" style={{ background:c.ac }}>{c.a}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold text-[#1a0050]">{c.n}</p>
                      <p className="text-[10px] text-[#6b7280] mt-0.5 line-clamp-2">{c.msg}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-[#9ca3af]">{c.time}</span>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ color:c.sc, background:c.sc+"18" }}>{c.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

      </div>
    </>
  );
}
