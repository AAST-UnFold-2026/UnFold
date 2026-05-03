"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap, Calendar, Target, Clock } from "@/lib/icons";
import { useAgileStore } from "@/store/agile-store";
import { cn } from "@/lib/utils";

const DURATION_PRESETS = [
  { days: 7, label: "1 Week", desc: "Short burst sprint" },
  { days: 14, label: "2 Weeks", desc: "Standard sprint (recommended)" },
  { days: 21, label: "3 Weeks", desc: "Extended sprint" },
  { days: 28, label: "4 Weeks", desc: "Monthly cycle" },
];

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function CreateSprintModal() {
  const { isCreateSprintModalOpen, closeCreateSprint, createSprint, currentProjectId, currentSprints } = useAgileStore();

  const sprints = currentSprints();
  const nextNum = sprints.length + 1;
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: `Sprint ${nextNum}`,
    goal: "",
    durationDays: 14,
    customDays: 14,
    isCustom: false,
    startDate: today,
  });

  useEffect(() => {
    if (isCreateSprintModalOpen) {
      const n = sprints.length + 1;
      setForm(f => ({ ...f, name: `Sprint ${n}`, startDate: today }));
    }
  }, [isCreateSprintModalOpen]);

  if (!isCreateSprintModalOpen) return null;

  const duration = form.isCustom ? form.customDays : form.durationDays;
  const endDate = form.startDate ? addDays(form.startDate, duration) : "";

  const handleSubmit = () => {
    createSprint(currentProjectId, {
      name: form.name,
      goal: form.goal || undefined,
      durationDays: duration,
      startDate: form.startDate || undefined,
    });
  };

  const inputCls = "w-full bg-muted/10 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all";
  const labelCls = "text-[10px] font-black text-muted-foreground/70 uppercase tracking-[0.2em] mb-1.5 block";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={closeCreateSprint} />
        <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }} transition={{ type: "spring", damping: 28, stiffness: 300 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-background border border-border/50 shadow-2xl shadow-foreground/10">

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-primary/15 blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="relative px-8 pt-8 pb-6 border-b border-border/30 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-foreground">Create Sprint</h2>
              <p className="text-[11px] text-muted-foreground/70 mt-0.5">Configure your sprint cadence</p>
            </div>
            <button onClick={closeCreateSprint} className="w-9 h-9 rounded-xl bg-muted/10 hover:bg-muted/30 flex items-center justify-center text-muted-foreground/70 hover:text-foreground transition-all">
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="px-8 py-6 space-y-6">
            <div>
              <label className={labelCls}>Sprint Name</label>
              <input className={inputCls} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>

            <div>
              <label className={labelCls}>Sprint Goal (optional)</label>
              <textarea className={cn(inputCls, "resize-none h-20")} placeholder="What does this sprint aim to achieve?" value={form.goal}
                onChange={e => setForm(f => ({ ...f, goal: e.target.value }))} />
            </div>

            <div>
              <label className={labelCls}>Duration</label>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {DURATION_PRESETS.map(p => (
                  <button key={p.days} onClick={() => setForm(f => ({ ...f, durationDays: p.days, isCustom: false }))}
                    className={cn("p-3 rounded-xl border text-left transition-all", !form.isCustom && form.durationDays === p.days ? "border-primary/60 bg-primary/10" : "border-border/50 bg-muted/10 hover:border-border/80")}>
                    <div className={cn("text-[12px] font-black", !form.isCustom && form.durationDays === p.days ? "text-primary" : "text-foreground/80")}>{p.label}</div>
                    <div className="text-[10px] text-muted-foreground/50 mt-0.5">{p.desc}</div>
                  </button>
                ))}
                <button onClick={() => setForm(f => ({ ...f, isCustom: true }))}
                  className={cn("p-3 rounded-xl border text-left transition-all col-span-2", form.isCustom ? "border-primary/60 bg-primary/10" : "border-border/50 bg-muted/10 hover:border-border/80")}>
                  <div className={cn("text-[12px] font-black", form.isCustom ? "text-primary" : "text-foreground/80")}>Custom Duration</div>
                  {form.isCustom && (
                    <div className="flex items-center gap-2 mt-2">
                      <input type="number" min={1} max={90} value={form.customDays}
                        onChange={e => setForm(f => ({ ...f, customDays: parseInt(e.target.value) || 1 }))}
                        className="w-20 bg-muted/30 border border-border/80 rounded-lg px-3 py-1.5 text-sm text-foreground outline-none focus:border-primary/60" />
                      <span className="text-[11px] text-muted-foreground/70">days</span>
                    </div>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Start Date (optional)</label>
                <input type="date" className={inputCls} value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
              </div>
              <div>
                <label className={labelCls}>End Date (auto-calculated)</label>
                <div className={cn(inputCls, "flex items-center gap-2 opacity-60 cursor-not-allowed")}>
                  <Calendar size={14} className="text-primary shrink-0" />
                  <span>{endDate ? formatDate(endDate) : "—"}</span>
                </div>
              </div>
            </div>

            {/* Preview pill */}
            <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex items-center gap-3">
              <Clock size={18} className="text-emerald-400 shrink-0" />
              <div>
                <p className="text-[11px] font-black text-emerald-400 uppercase tracking-widest">Sprint Preview</p>
                <p className="text-[12px] text-muted-foreground mt-0.5">
                  <span className="text-foreground font-bold">{form.name}</span>
                  {" · "}{duration} days
                  {form.startDate && <> · <span>{formatDate(form.startDate)}</span> → <span>{formatDate(endDate)}</span></>}
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-8 py-5 border-t border-border/30 flex items-center justify-end gap-3">
            <button onClick={closeCreateSprint} className="px-5 py-2.5 rounded-xl bg-muted/10 hover:bg-muted/30 text-muted-foreground/70 hover:text-foreground text-[11px] font-black uppercase tracking-widest transition-all">Cancel</button>
            <button onClick={handleSubmit} disabled={!form.name.trim()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-foreground text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-primary/30 disabled:opacity-40">
              <Zap size={14} /> Create Sprint
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
