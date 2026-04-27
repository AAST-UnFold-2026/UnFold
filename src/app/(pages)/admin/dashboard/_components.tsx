"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, TrendingDown } from "lucide-react";

/* ── TYPES ── */
export type StatCardProps = { icon: string; value: string; label: string; sub?: string; trend?: string; trendUp?: boolean; action?: string };
export type ApprovalRow = { initials: string; color: string; name: string; type: string; typeColor: string; email: string; submitted: string; status: string; statusColor: string; };

/* ── DATA ── */
export const STATS: StatCardProps[] = [
  { icon: "🎓", value: "1,248", label: "Total Students",      sub: "148 active today",  trend: "+12%", trendUp: true,  action: "View all" },
  { icon: "🏢", value: "342",   label: "Total Companies",     sub: "7 pending approval", trend: "+8%",  trendUp: true,  action: "Review" },
  { icon: "✅", value: "4,891", label: "Tasks Completed",     sub: "5 awaiting approval",trend: "+29%", trendUp: true,  action: "Approve" },
  { icon: "💼", value: "187",   label: "Internships / Jobs",  sub: "70% conversion rate",trend: "+22%", trendUp: true,  action: "Details" },
];

export const BAR_DATA = [45, 62, 38, 55, 72, 88, 65, 52, 30, 68, 80, 58];
export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export const APPROVALS: ApprovalRow[] = [
  { initials:"AK", color:"#7c3aed", name:"Ahmed Karim",   type:"Student",  typeColor:"#7c3aed", email:"ahmed.k@uni.edu",       submitted:"Today 9:14 AM",  status:"Pending",  statusColor:"#f59e0b" },
  { initials:"TN", color:"#0ea5e9", name:"TechNova Ltd",  type:"Company",  typeColor:"#0ea5e9", email:"hr@technova.io",         submitted:"Today 8:02 AM",  status:"Pending",  statusColor:"#f59e0b" },
  { initials:"SM", color:"#22c55e", name:"Sara Mostafa",  type:"Student",  typeColor:"#7c3aed", email:"sara.m@college.edu",     submitted:"Yesterday",      status:"Approved", statusColor:"#22c55e" },
  { initials:"PM", color:"#f59e0b", name:"Pixel Masters",  type:"Company",  typeColor:"#0ea5e9", email:"jobs@pixelmasters.com",  submitted:"Apr 19",         status:"Rejected", statusColor:"#ef4444" },
  { initials:"OR", color:"#ef4444", name:"Omar Rashad",   type:"Student",  typeColor:"#7c3aed", email:"o.rashad@tech.edu",      submitted:"Apr 20",         status:"Pending",  statusColor:"#f59e0b" },
];

export const TASKS = [
  { name:"Backtracking Algorithm",   company:"Posted by TechNova • 48 applicants", status:"Live",    statusColor:"#22c55e" },
  { name:"Sorting Visualizer",       company:"Posted by CloudSoft • 29 applicants", status:"Live",    statusColor:"#22c55e" },
  { name:"URL Shortener",            company:"Posted by Pixel Masters • 25 applicants",status:"Live",  statusColor:"#22c55e" },
  { name:"Network Packet Sniffer",   company:"Posted by Secure.io • Pending review", status:"Pending", statusColor:"#f59e0b" },
  { name:"Routing Algorithm Sim",    company:"Posted by Algorithmia • Pending review",status:"Pending", statusColor:"#f59e0b" },
];

export const MATCHING = [
  { label:"Applications",         value:674,  color:"#7c3aed", pct:85 },
  { label:"Accepted Students",    value:342,  color:"#0ea5e9", pct:70 },
  { label:"Task Completion Rate", value:"79%",color:"#22c55e", pct:79 },
  { label:"Internship Conversion",value:"78%",color:"#f59e0b", pct:78 },
  { label:"Job Offers",           value:187,  color:"#ef4444", pct:60 },
];

export const ANALYTICS_ROWS = [
  { metric:"New Registrations",  thisMonth:124, lastMonth:98,  change:"+26.5%", up:true },
  { metric:"Tasks Published",    thisMonth:87,  lastMonth:72,  change:"+20.8%", up:true },
  { metric:"Internships Filled", thisMonth:34,  lastMonth:29,  change:"+21.4%", up:true },
  { metric:"Complaints Filed",   thisMonth:8,   lastMonth:5,   change:"+60%",   up:false },
];

/* ── STAT CARD ── */
export function StatCard({ icon, value, label, sub, trend, trendUp, action }: StatCardProps) {
  return (
    <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }}
      className="bg-white rounded-2xl p-5 shadow-sm border border-[#e9e3ff] hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        {trend && (
          <span className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${trendUp ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"}`}>
            {trendUp ? <TrendingUp size={10}/> : <TrendingDown size={10}/>} {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-[#1a0050] mb-0.5" style={{ fontFamily:"JetBrains Mono, monospace" }}>{value}</p>
      <p className="text-xs font-semibold text-[#6b7280] uppercase tracking-wide mb-2">{label}</p>
      {sub && <p className="text-[11px] text-[#9ca3af]">{sub}{action && <button className="ml-1 text-[#7c3aed] font-semibold hover:underline">{action}</button>}</p>}
    </motion.div>
  );
}

/* ── BAR CHART ── */
export function BarChart({ animated }: { animated: boolean }) {
  const max = Math.max(...BAR_DATA);
  return (
    <div className="flex items-end gap-1.5 h-[140px] px-1">
      {BAR_DATA.map((v, i) => {
        const pct = animated ? (v / max) * 100 : 0;
        const isMain = i === 5;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="relative w-full rounded-t-md transition-all duration-700 group/bar"
              style={{ height:`${pct}%`, background: isMain ? "#7c3aed" : i % 2===0 ? "#c4b5fd" : "#a5f3fc", transitionDelay:`${i*40}ms` }}>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 bg-[#1a0050] text-white text-[9px] font-bold px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap">{v}%</div>
            </div>
            <span className={`text-[9px] font-semibold ${isMain ? "text-[#7c3aed]" : "text-[#9ca3af]"}`}>{MONTHS[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ── DONUT ── */
export function DonutChart() {
  const cx=60,cy=60,r=48,stroke=13;
  const circ = 2*Math.PI*r;
  const segs=[{pct:38,color:"#7c3aed"},{pct:22,color:"#0ea5e9"},{pct:28,color:"#22c55e"},{pct:12,color:"#f59e0b"}];
  let offset=0;
  const arcs=segs.map(s=>{ const da=(s.pct/100)*circ; const rot=offset*3.6-90; offset+=s.pct; return {...s,da,rot}; });
  return (
    <svg width={120} height={120} viewBox="0 0 120 120">
      {arcs.map((a,i)=>(
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={a.color} strokeWidth={stroke}
          strokeDasharray={`${a.da} ${circ}`} strokeDashoffset={circ-a.da}
          transform={`rotate(${a.rot} ${cx} ${cy})`} strokeLinecap="butt"/>
      ))}
      <text x={cx} y={cy-5} textAnchor="middle" fontSize={16} fontWeight={700} fill="#1a0050" fontFamily="JetBrains Mono,monospace">94%</text>
      <text x={cx} y={cy+10} textAnchor="middle" fontSize={9} fill="#9ca3af" fontFamily="Inter,sans-serif">success</text>
    </svg>
  );
}
