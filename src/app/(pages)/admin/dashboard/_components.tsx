import { TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import { tokens } from "@/lib/design-tokens";
import { Card } from "@/components/ui/card";

/* ── TYPES ── */
export type StatCardProps = { icon: React.ReactNode; value: string; label: string; sub?: string; trend?: string; trendUp?: boolean; action?: string };
export type ApprovalRow = { initials: string; color: string; name: string; type: string; typeColor: string; email: string; submitted: string; status: string; statusColor: string; };

/* ── STATIC DATA (no backend source yet) ── */
export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export const MATCHING = [
  { label:"Applications",         value:0,    color:tokens.colors.accent.appLight, pct:0 },
  { label:"Accepted Students",    value:0,    color:tokens.colors.accent["60"], pct:0 },
  { label:"Task Completion Rate", value:"0%", color:tokens.colors.semantic.success.light, pct:0 },
  { label:"Pending Applications", value:0,    color:tokens.colors.semantic.warning.light, pct:0 },
  { label:"Rejected",             value:0,    color:tokens.colors.semantic.error.light, pct:0 },
];

export const ANALYTICS_ROWS = [
  { metric:"New Registrations",  thisMonth:0, lastMonth:0,  change:"—", up:true },
  { metric:"Tasks Published",    thisMonth:0, lastMonth:0,  change:"—", up:true },
  { metric:"Applications",       thisMonth:0, lastMonth:0,  change:"—", up:true },
  { metric:"Accepted",           thisMonth:0, lastMonth:0,  change:"—", up:true },
];

/* ── STAT CARD ── */
export function StatCard({ icon, value, label, sub, trend, trendUp, action }: StatCardProps) {
  return (
    <motion.div 
      initial={{ opacity:0, y:16 }} 
      animate={{ opacity:1, y:0 }} 
      transition={{ duration:0.4, ease: tokens.motion.easing.default }}
      whileHover={{ y: -2 }}
    >
      <Card className="group relative overflow-hidden p-5 hover:shadow-shadow-primary/20 transition-all duration-300 border-border bg-card shadow-sm hover:border-primary/40">
        {/* Dynamic Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-5 bg-primary"
        />

        <div className="flex items-start justify-between mb-3 relative z-10">
          <span className="text-2xl">{icon}</span>
          {trend && (
            <span className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.4em] px-2 py-1 rounded-full ${trendUp ? "bg-success/10 text-success" : "bg-error/10 text-error"}`}>
              {trendUp ? <TrendingUp size={10}/> : <TrendingDown size={10}/>} {trend}
            </span>
          )}
        </div>
        <div className="relative z-10">
          <p className="text-2xl font-black text-foreground mb-1 font-display tracking-tight">{value}</p>
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-3">{label}</p>
          {sub && (
            <p className="text-[10px] text-muted-foreground/60 font-black uppercase tracking-[0.2em]">
              {sub}
              {action && <button className="ml-1 text-primary font-black hover:underline uppercase tracking-widest">{action}</button>}
            </p>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

/* ── BAR CHART ── */
export function BarChart({ animated, data }: { animated: boolean; data?: number[] }) {
  const barData = data && data.length > 0 ? data : [0,0,0,0,0,0,0,0,0,0,0,0];
  const max = Math.max(...barData, 1); // avoid division by zero
  return (
    <div className="flex items-end gap-1.5 h-[140px] px-1">
      {barData.map((v, i) => {
        const pct = animated ? (v / max) * 100 : 0;
        const isMain = v === Math.max(...barData);
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="relative w-full rounded-t-md transition-all duration-700 group/bar"
              style={{ 
                height:`${pct}%`, 
                background: isMain ? tokens.colors.accent.appLight : i % 2 === 0 ? "rgba(124, 34, 255, 0.2)" : "rgba(124, 34, 255, 0.1)", 
                transitionDelay:`${i*40}ms` 
              }}>
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 bg-foreground text-background text-[9px] font-black px-2 py-1 rounded pointer-events-none whitespace-nowrap shadow-md uppercase tracking-widest transition-all translate-y-1 group-hover/bar:translate-y-0">{v}</div>
            </div>
            <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${isMain ? "text-primary" : "text-muted-foreground/30"}`}>{MONTHS[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ── DONUT ── */
export function DonutChart({ segments }: { segments?: { pct: number; color: string }[] }) {
  const cx=60,cy=60,r=48,stroke=13;
  const circ = 2*Math.PI*r;
  const segs = segments && segments.length > 0 ? segments : [
    {pct:25,color:tokens.colors.accent.appLight},
    {pct:25,color:tokens.colors.accent["60"]},
    {pct:25,color:tokens.colors.semantic.success.light},
    {pct:25,color:tokens.colors.semantic.warning.light}
  ];
  const total = segs.reduce((s, x) => s + x.pct, 0) || 1;
  let offset=0;
  const arcs=segs.map(s=>{ const normPct = (s.pct / total) * 100; const da=(normPct/100)*circ; const rot=offset*3.6-90; offset+=normPct; return {...s,da,rot}; });
  const successRate = total > 0 ? Math.round((segs[0]?.pct / total) * 100) : 0;
  return (
    <svg width={120} height={120} viewBox="0 0 120 120">
      {arcs.map((a,i)=>(
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={a.color} strokeWidth={stroke}
          strokeDasharray={`${a.da} ${circ}`} strokeDashoffset={circ-a.da}
          transform={`rotate(${a.rot} ${cx} ${cy})`} strokeLinecap="butt"/>
      ))}
      <text x={cx} y={cy-2} textAnchor="middle" fontSize={18} fontWeight={900} fill="currentColor" className="text-foreground" fontFamily="var(--font-display)">{successRate}%</text>
      <text x={cx} y={cy+12} textAnchor="middle" fontSize={8} fontWeight={800} fill="currentColor" className="text-muted-foreground uppercase tracking-[0.4em]" fontFamily="var(--font-body)">success</text>
    </svg>
  );
}
