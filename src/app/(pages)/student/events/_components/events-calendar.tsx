"use client";
import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ChevronDown, Calendar as CalIcon, Briefcase, Clock, MapPin, FileCheck, AlertCircle, Sparkles, Users, Plus, Trash2, CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/utils";

type EventType = "job_fair" | "deadline" | "interview" | "workshop" | "application";
type EventStatus = "upcoming" | "today" | "past" | "completed";
interface CalEvent { id: string; title: string; subtitle: string; date: Date; time: string; type: EventType; location?: string; status: EventStatus; }

const CFG: Record<EventType, { label: string; color: string; bg: string; border: string; icon: React.ElementType }> = {
  job_fair: { label: "Job Fair", color: "var(--primary)", bg: "color-mix(in srgb,var(--primary) 12%,transparent)", border: "color-mix(in srgb,var(--primary) 25%,transparent)", icon: Users },
  deadline: { label: "Deadline", color: "var(--warning)", bg: "color-mix(in srgb,var(--warning) 12%,transparent)", border: "color-mix(in srgb,var(--warning) 25%,transparent)", icon: AlertCircle },
  interview: { label: "Interview", color: "var(--success)", bg: "color-mix(in srgb,var(--success) 12%,transparent)", border: "color-mix(in srgb,var(--success) 25%,transparent)", icon: Briefcase },
  workshop: { label: "Workshop", color: "#3B82F6", bg: "rgba(59,130,246,.12)", border: "rgba(59,130,246,.25)", icon: Sparkles },
  application: { label: "Application", color: "var(--accent)", bg: "color-mix(in srgb,var(--accent) 12%,transparent)", border: "color-mix(in srgb,var(--accent) 25%,transparent)", icon: FileCheck },
};

const MO = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MOS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dim = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const fdow = (y: number, m: number) => new Date(y, m, 1).getDay();
const same = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

function seed(): CalEvent[] {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth(), d = n.getDate(), td = new Date(y, m, d);
  const r: Omit<CalEvent, "id" | "status">[] = [
    { title: "AAST Career Fair 2026", subtitle: "Arab Academy", date: new Date(y, m, d + 2), time: "09:00 AM", type: "job_fair", location: "Main Campus" },
    { title: "UI Redesign — Final", subtitle: "Vodafone Egypt", date: new Date(y, m, d + 4), time: "11:59 PM", type: "deadline" },
    { title: "Frontend Interview", subtitle: "Instabug", date: new Date(y, m, d + 5), time: "02:00 PM", type: "interview", location: "Google Meet" },
    { title: "Tech Talent Summit", subtitle: "Startups Assoc.", date: new Date(y, m, d + 7), time: "10:00 AM", type: "job_fair", location: "Nile University" },
    { title: "React Workshop", subtitle: "GDG Cairo", date: new Date(y, m, d + 9), time: "06:00 PM", type: "workshop", location: "Zoom" },
    { title: "Application Review", subtitle: "Bosta", date: new Date(y, m, d + 1), time: "10:00 AM", type: "application" },
    { title: "Portfolio Deadline", subtitle: "UnFold Sprint", date: new Date(y, m, d), time: "06:00 PM", type: "deadline" },
    { title: "Mock Interview", subtitle: "Career Services", date: new Date(y, m, d), time: "03:00 PM", type: "interview", location: "Room 204" },
    { title: "Hackathon Kickoff", subtitle: "MLH × AAST", date: new Date(y, m, d + 12), time: "08:00 AM", type: "workshop", location: "Innovation Hub" },
    { title: "App Submitted", subtitle: "Swvl — Design", date: new Date(y, m, d - 2), time: "09:30 AM", type: "application" },
    { title: "Dashboard Milestone", subtitle: "Banque Misr", date: new Date(y, m, d + 14), time: "11:59 PM", type: "deadline" },
    { title: "Career Mixer", subtitle: "Flat6Labs", date: new Date(y, m, d + 18), time: "05:00 PM", type: "job_fair", location: "Greek Campus" },
  ];
  return r.map((e, i) => { let s: EventStatus = "upcoming"; if (same(e.date, td)) s = "today"; else if (e.date < td) s = "past"; return { ...e, id: `e${i}`, status: s }; });
}

/* ── Popover ─────────────────────────────────────────────────────────────── */
function Popover({ open, onClose, children, align = "left" }: { open: boolean; onClose: () => void; children: React.ReactNode; align?: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!open) return; const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); }; document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h); }, [open, onClose]);
  return (<AnimatePresence>{open && (<motion.div ref={ref} initial={{ opacity: 0, y: -6, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: .97 }} transition={{ duration: .18, ease: [.16, 1, .3, 1] }} className={cn("absolute top-full mt-2 z-50 rounded-2xl border p-2 min-w-[240px] shadow-2xl bg-popover text-popover-foreground", align === "right" ? "right-0" : "left-0")} style={{ boxShadow: "var(--shadow-floating)" }}>{children}</motion.div>)}</AnimatePresence>);
}

/* ── Add Event Slide-Over ─────────────────────────────────────────────────────── */
function AddSlideOver({ date, onAdd, onClose }: { date: Date; onAdd: (e: Omit<CalEvent, "id" | "status">) => void; onClose: () => void }) {
  const [title, setTitle] = useState(""); const [sub, setSub] = useState(""); const [time, setTime] = useState("09:00 AM"); const [type, setType] = useState<EventType>("deadline"); const [loc, setLoc] = useState("");
  const submit = () => { if (!title.trim()) return; onAdd({ title: title.trim(), subtitle: sub.trim() || "Personal", date, time, type, location: loc.trim() || undefined }); onClose(); };
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex justify-end bg-background/60 backdrop-blur-md">
      <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", bounce: 0, duration: 0.4 }} className="w-full max-w-md h-full border-l bg-card shadow-2xl p-6 md:p-8 flex flex-col relative">
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold tracking-tight text-foreground">
            New Event <span className="text-primary ml-2 text-sm font-semibold">{date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
          </h3>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground transition-colors"><X size={16} /></motion.button>
        </div>

        <div className="space-y-5 flex-1 overflow-y-auto pr-2">
          <div>
            <label className="text-[13px] font-semibold text-foreground mb-1.5 block">Event Title <span className="text-primary">*</span></label>
            <input placeholder="e.g. Technical Interview" value={title} onChange={e => setTitle(e.target.value)} className="w-full h-10 rounded-xl border bg-muted/30 px-3 text-[14px] text-foreground focus:border-primary/60 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all" autoFocus />
          </div>
          <div>
            <label className="text-[13px] font-semibold text-foreground mb-1.5 block">Subtitle / Company</label>
            <input placeholder="e.g. Stripe" value={sub} onChange={e => setSub(e.target.value)} className="w-full h-10 rounded-xl border bg-muted/30 px-3 text-[14px] text-foreground focus:border-primary/60 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[13px] font-semibold text-foreground mb-1.5 block">Time</label>
              <input placeholder="09:00 AM" value={time} onChange={e => setTime(e.target.value)} className="w-full h-10 rounded-xl border bg-muted/30 px-3 text-[14px] text-foreground focus:border-primary/60 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all" />
            </div>
            <div>
              <label className="text-[13px] font-semibold text-foreground mb-1.5 block">Type</label>
              <div className="relative">
                <select value={type} onChange={e => setType(e.target.value as EventType)} className="w-full h-10 rounded-xl border bg-muted/30 px-3 text-[14px] text-foreground focus:border-primary/60 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all appearance-none cursor-pointer">
                  {Object.entries(CFG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>
          <div>
            <label className="text-[13px] font-semibold text-foreground mb-1.5 block">Location</label>
            <input placeholder="e.g. Google Meet" value={loc} onChange={e => setLoc(e.target.value)} className="w-full h-10 rounded-xl border bg-muted/30 px-3 text-[14px] text-foreground focus:border-primary/60 focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all" />
          </div>
        </div>

        <div className="flex gap-3 pt-6 mt-auto">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onClose} className="flex-1 h-11 rounded-xl border bg-transparent text-[14px] font-semibold text-foreground hover:bg-muted transition-colors">Cancel</motion.button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={submit} disabled={!title.trim()} className="flex-1 h-11 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 text-[14px] font-semibold disabled:opacity-40 transition-opacity" style={{ boxShadow: "var(--shadow-primary), inset 0 1px 0 rgba(255, 255, 255, 0.2)" }}>Add Event</motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Event Card ──────────────────────────────────────────────────────────── */
function Card({ ev, i, onComplete, onDelete }: { ev: CalEvent; i: number; onComplete: (id: string) => void; onDelete: (id: string) => void }) {
  const c = CFG[ev.type]; const Icon = c.icon; const done = ev.status === "completed";
  return (
    <motion.div layout initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }} transition={{ duration: .4, delay: i * .04, ease: [.16, 1, .3, 1] }} className={cn("group relative rounded-2xl border p-4 transition-all duration-300 bg-card hover:border-primary/30 hover:shadow-md", done && "opacity-60")}>
      <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full transition-colors" style={{ background: done ? "var(--muted-foreground)" : c.color }} />
      <div className="flex items-start gap-3 pl-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors" style={{ background: c.bg, border: `1px solid ${c.border}` }}><Icon size={16} style={{ color: c.color }} /></div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1 min-w-0">
            <span className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider truncate shrink-0" style={{ background: c.bg, color: c.color }}>{c.label}</span>
            <div className="flex shrink-0 items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => onComplete(ev.id)} title={done ? "Mark pending" : "Complete"} className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-muted transition-colors" style={{ color: done ? "var(--muted-foreground)" : "var(--success)" }}>{done ? <X size={13} /> : <CheckCircle2 size={13} />}</motion.button>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => onDelete(ev.id)} title="Delete" className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-muted transition-colors text-destructive"><Trash2 size={13} /></motion.button>
            </div>
          </div>
          <h4 className={cn("mt-1.5 text-[14px] font-semibold leading-snug truncate", done && "line-through text-muted-foreground")} style={{ color: done ? "" : "var(--foreground)" }}>{ev.title}</h4>
          <p className="mt-0.5 text-[12px] truncate text-muted-foreground">{ev.subtitle}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Clock size={12} />{ev.time}</span>
            <span className="inline-flex items-center gap-1.5"><CalIcon size={12} />{ev.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
            {ev.location && <span className="inline-flex items-center gap-1.5 min-w-0 truncate"><MapPin size={12} className="shrink-0" />{ev.location}</span>}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main ────────────────────────────────────────────────────────────────── */
export default function EventsCalendar() {
  const now = new Date();
  const [events, setEvents] = useState<CalEvent[]>(seed);
  const [cM, setCM] = useState(now.getMonth());
  const [cY, setCY] = useState(now.getFullYear());
  const [sel, setSel] = useState<number | null>(null);
  const [showMo, setShowMo] = useState(false);
  const [showYr, setShowYr] = useState(false);
  const [modal, setModal] = useState(false);
  const td = now;

  const addEvent = useCallback((e: Omit<CalEvent, "id" | "status">) => {
    const id = `e${Date.now()}`; const today = new Date(); let s: EventStatus = "upcoming"; if (same(e.date, today)) s = "today"; else if (e.date < today) s = "past";
    setEvents(p => [...p, { ...e, id, status: s }]);
  }, []);
  const completeEvent = useCallback((id: string) => {
    const today = new Date();
    setEvents(p => p.map(e => {
      if (e.id !== id) return e;
      if (e.status === "completed") {
        let s: EventStatus = "upcoming"; if (same(e.date, today)) s = "today"; else if (e.date < today) s = "past";
        return { ...e, status: s };
      }
      return { ...e, status: "completed" as EventStatus };
    }));
  }, []);
  const deleteEvent = useCallback((id: string) => setEvents(p => p.filter(e => e.id !== id)), []);

  const prev = () => { if (cM === 0) { setCM(11); setCY(y => y - 1); } else setCM(m => m - 1); setSel(null); };
  const next = () => { if (cM === 11) { setCM(0); setCY(y => y + 1); } else setCM(m => m + 1); setSel(null); };
  const goToday = () => { setCM(now.getMonth()); setCY(now.getFullYear()); setSel(now.getDate()); };

  const byDay = useMemo(() => { const m = new Map<number, CalEvent[]>(); events.forEach(e => { if (e.date.getMonth() === cM && e.date.getFullYear() === cY) { const d = e.date.getDate(); if (!m.has(d)) m.set(d, []); m.get(d)!.push(e); } }); return m; }, [cM, cY, events]);

  const sideEv = useMemo(() => {
    if (sel !== null) return events.filter(e => same(e.date, new Date(cY, cM, sel)));
    return [...events].filter(e => e.status !== "past").sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [sel, cM, cY, events]);

  const isToday = (d: number) => td.getDate() === d && td.getMonth() === cM && td.getFullYear() === cY;

  // Build fixed 6-row grid (42 cells)
  const fd = fdow(cY, cM); const dm = dim(cY, cM); const pdm = dim(cM === 0 ? cY - 1 : cY, cM === 0 ? 11 : cM - 1);
  const cells: { day: number; cur: boolean }[] = [];
  for (let i = fd - 1; i >= 0; i--)cells.push({ day: pdm - i, cur: false });
  for (let d = 1; d <= dm; d++)cells.push({ day: d, cur: true });
  while (cells.length < 42) cells.push({ day: cells.length - fd - dm + 1, cur: false });

  const curYr = now.getFullYear(); const years = Array.from({ length: 12 }, (_, i) => curYr - 4 + i);
  const modalDate = sel ? new Date(cY, cM, sel) : new Date(cY, cM, td.getDate());

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, ease: [.16, 1, .3, 1] }} className="relative mx-auto max-w-[1400px] w-full px-4 py-6 md:px-6 lg:px-8 lg:py-8">

      {/* ── Background Elements Removed for Performance & Cleanliness ── */}

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 shadow-elevated"><CalIcon size={24} className="text-primary" /></div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/80 mb-0.5">Workspace</p>
            <h2 className="font-display text-2xl font-black tracking-tight text-foreground">Events &amp; Deadlines</h2>
          </div>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={() => setModal(true)} className="flex items-center justify-center h-11 px-6 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 text-[14px] font-bold gap-2 transition-all hover:brightness-110" style={{ boxShadow: "var(--shadow-primary), inset 0 1px 0 rgba(255, 255, 255, 0.2)" }}><Plus size={16} />New Event</motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start w-full min-w-0">
        {/* Calendar */}
        <div className="lg:col-span-9 w-full min-w-0">
          <div className="rounded-2xl border bg-card overflow-hidden shadow-elevated relative transition-all">
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <div className="p-5 md:p-7">
              {/* Nav */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={prev} className="flex h-9 w-9 items-center justify-center rounded-xl border bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"><ChevronLeft size={16} /></motion.button>
                  {/* Month */}
                  <div className="relative">
                    <button onClick={() => { setShowMo(v => !v); setShowYr(false); }} className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-[15px] font-bold transition-colors hover:bg-muted text-foreground">{MO[cM]}<ChevronDown size={14} className={cn("transition-transform text-muted-foreground", showMo && "rotate-180")} /></button>
                    <Popover open={showMo} onClose={() => setShowMo(false)}>
                      <div className="grid grid-cols-3 gap-1 w-[240px]">
                        {MOS.map((l, i) => <button key={l} onClick={() => { setCM(i); setSel(null); setShowMo(false); }} className={cn("rounded-lg px-2 py-2.5 text-[13px] font-semibold transition-all hover:scale-[1.03] active:scale-95", i !== cM && "hover:bg-muted text-muted-foreground hover:text-foreground")} style={{ background: i === cM ? "var(--primary)" : "transparent", color: i === cM ? "var(--primary-foreground)" : "" }}>{l}</button>)}
                      </div>
                    </Popover>
                  </div>
                  {/* Year */}
                  <div className="relative">
                    <button onClick={() => { setShowYr(v => !v); setShowMo(false); }} className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-[15px] font-bold transition-colors hover:bg-muted text-primary">{cY}<ChevronDown size={14} className={cn("transition-transform text-muted-foreground", showYr && "rotate-180")} /></button>
                    <Popover open={showYr} onClose={() => setShowYr(false)} align="left">
                      <div className="grid grid-cols-3 gap-1 w-[240px]">
                        {years.map(y => <button key={y} onClick={() => { setCY(y); setSel(null); setShowYr(false); }} className={cn("rounded-lg px-2 py-2.5 text-[13px] font-semibold transition-all hover:scale-[1.03] active:scale-95", y !== cY && "hover:bg-muted text-muted-foreground hover:text-foreground")} style={{ background: y === cY ? "var(--primary)" : "transparent", color: y === cY ? "var(--primary-foreground)" : y === curYr ? "var(--primary)" : "" }}>{y}</button>)}
                      </div>
                    </Popover>
                  </div>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={next} className="flex h-9 w-9 items-center justify-center rounded-xl border bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"><ChevronRight size={16} /></motion.button>
                </div>
                <button
                  disabled={cM === td.getMonth() && cY === td.getFullYear() && sel === td.getDate()}
                  onClick={goToday}
                  className={cn(
                    "rounded-xl px-5 py-2 text-[12px] font-bold uppercase tracking-wider transition-all",
                    cM === td.getMonth() && cY === td.getFullYear() && sel === td.getDate()
                      ? "bg-muted/40 text-muted-foreground/50 border border-transparent cursor-not-allowed"
                      : "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95"
                  )}
                  style={cM === td.getMonth() && cY === td.getFullYear() && sel === td.getDate() ? {} : { boxShadow: "var(--shadow-primary), inset 0 1px 0 rgba(255, 255, 255, 0.2)" }}
                >
                  Today
                </button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 mb-3">
                {DOW.map(d => <div key={d} className="py-2 text-center text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">{d}</div>)}
              </div>

              {/* Fixed 6-row grid */}
              <AnimatePresence mode="wait">
                <motion.div key={`${cM}-${cY}`} initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="grid grid-cols-7 border rounded-2xl overflow-hidden bg-card" style={{ gridTemplateRows: "repeat(6, 72px)" }}>
                  {cells.map((cell, i) => {
                    const de = cell.cur ? byDay.get(cell.day) || [] : [];
                    const t = cell.cur && isToday(cell.day); const s = cell.cur && sel === cell.day;
                    return (
                      <motion.button key={`c${i}`} disabled={!cell.cur} onClick={() => cell.cur && setSel(p => p === cell.day ? null : cell.day)}
                        whileHover={cell.cur && !s ? { backgroundColor: "color-mix(in srgb,var(--primary) 4%,transparent)" } : {}}
                        whileTap={cell.cur ? { scale: 0.94 } : {}}
                        className={cn("relative flex flex-col items-center justify-center h-[72px] transition-colors duration-200 border-b border-r", !cell.cur && "bg-muted/30")}
                        style={{
                          color: !cell.cur ? "var(--muted-foreground)" : s ? "var(--primary-foreground)" : t ? "var(--primary)" : "var(--foreground)",
                          opacity: cell.cur ? 1 : .4, fontWeight: t || s ? 700 : 500, cursor: cell.cur ? "pointer" : "default",
                        }}>
                        {s && (
                          <motion.div layoutId="active-day" className="absolute inset-0 z-0" style={{ background: "var(--primary)", boxShadow: "var(--shadow-primary)" }} transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                        )}
                        {t && !s && (
                          <div className="absolute inset-0 z-0 border-2 border-primary/40 bg-primary/10" />
                        )}
                        <span className="relative z-10 text-[14px] leading-none">{cell.day}</span>
                        {de.length > 0 && <div className="absolute bottom-[12px] left-1/2 -translate-x-1/2 flex gap-[4px] z-10">{de.slice(0, 3).map((ev, j) => <span key={j} className="h-1.5 w-1.5 rounded-full" style={{ background: s ? "var(--primary-foreground)" : CFG[ev.type].color }} />)}</div>}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {/* Legend */}
              <div className="mt-6 flex flex-wrap gap-5 justify-center sm:justify-start">
                {Object.entries(CFG).map(([k, c]) => <div key={k} className="flex items-center gap-2 text-[12px] font-semibold text-muted-foreground"><span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.label}</div>)}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-3 w-full min-w-[300px]">
          <div className="rounded-2xl border bg-card overflow-hidden lg:sticky lg:top-28 flex flex-col shadow-elevated relative">
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <div className="p-6">
              <div className="mb-6 flex items-center justify-between gap-2 border-b pb-5">
                <h3 className="text-[16px] font-bold truncate text-foreground tracking-tight">{sel !== null ? `${MO[cM]} ${sel}, ${cY}` : "Upcoming Events"}</h3>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full px-2 text-[11px] font-bold bg-primary/10 text-primary border border-primary/20">{sideEv.length}</span>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => setModal(true)} title="Add event" className="flex h-8 w-8 items-center justify-center rounded-xl border text-primary hover:bg-primary/10 transition-colors"><Plus size={16} /></motion.button>
                </div>
              </div>
              {sideEv.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center h-[520px] rounded-2xl border-2 border-dashed border-border/60 bg-muted/10 mx-1 mt-2">
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border bg-background shadow-sm"><CalIcon size={22} className="text-muted-foreground" /></motion.div>
                  <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.05 }} className="text-[15px] font-bold text-foreground tracking-tight">No events</motion.p>
                  <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }} className="mt-1 text-[13px] text-muted-foreground font-medium">{sel !== null ? "Nothing scheduled." : "You\u2019re all clear!"}</motion.p>
                </div>
              ) : (
                <div className="space-y-3 h-[520px] overflow-y-auto overflow-x-hidden pr-1 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  <AnimatePresence mode="popLayout">
                    {sideEv.map((ev, i) => <Card key={ev.id} ev={ev} i={i} onComplete={completeEvent} onDelete={deleteEvent} />)}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>{modal && <AddSlideOver date={modalDate} onAdd={addEvent} onClose={() => setModal(false)} />}</AnimatePresence>
    </motion.div>
  );
}
