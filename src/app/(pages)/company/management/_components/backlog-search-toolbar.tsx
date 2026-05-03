"use client";
import React, { useState } from "react";
import { Search, Filter, X, ChevronDown } from "@/lib/icons";
import { useAgileStore } from "@/store/agile-store";
import { cn } from "@/lib/utils";
import type { IssueType, IssuePriority, MoSCoWPriority } from "@/types";

const TYPES: { value: IssueType; label: string; color: string }[] = [
  { value: "story", label: "Story", color: "#7C22FF" },
  { value: "task", label: "Task", color: "#3B82F6" },
  { value: "bug", label: "Bug", color: "#EF4444" },
];
const PRIORITIES: { value: IssuePriority; label: string }[] = [
  { value: "critical", label: "🔴 Critical" },
  { value: "highest", label: "🔺 Highest" },
  { value: "high", label: "⬆ High" },
  { value: "medium", label: "➡ Medium" },
  { value: "low", label: "⬇ Low" },
];
const MOSCOW: { value: MoSCoWPriority; label: string; color: string }[] = [
  { value: "must", label: "Must", color: "#EF4444" },
  { value: "should", label: "Should", color: "#F59E0B" },
  { value: "could", label: "Could", color: "#3B82F6" },
  { value: "wont", label: "Won't", color: "#6B7280" },
];

function Pill({ label, color, onRemove }: { label: string; color?: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black bg-muted/30 border border-border/80 text-foreground/80">
      {color && <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />}
      {label}
      <button onClick={onRemove} className="text-muted-foreground/70 hover:text-foreground/80 transition-colors"><X size={10} /></button>
    </span>
  );
}

export default function BacklogSearchToolbar() {
  const { backlogFilter, setBacklogFilter, clearBacklogFilter, getEpicsForProject } = useAgileStore();
  const [showFilters, setShowFilters] = useState(false);
  const epics = getEpicsForProject();

  const hasFilters = backlogFilter.searchText || backlogFilter.types.length > 0 ||
    backlogFilter.priorities.length > 0 || backlogFilter.epicIds.length > 0 ||
    (backlogFilter.moscowPriorities?.length ?? 0) > 0;

  const toggleType = (t: IssueType) => {
    const cur = backlogFilter.types;
    setBacklogFilter({ types: cur.includes(t) ? cur.filter(x => x !== t) : [...cur, t] });
  };
  const togglePriority = (p: IssuePriority) => {
    const cur = backlogFilter.priorities;
    setBacklogFilter({ priorities: cur.includes(p) ? cur.filter(x => x !== p) : [...cur, p] });
  };
  const toggleMoscow = (m: MoSCoWPriority) => {
    const cur = backlogFilter.moscowPriorities ?? [];
    setBacklogFilter({ moscowPriorities: cur.includes(m) ? cur.filter(x => x !== m) : [...cur, m] });
  };
  const toggleEpic = (id: string) => {
    const cur = backlogFilter.epicIds;
    setBacklogFilter({ epicIds: cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id] });
  };

  return (
    <div className="mb-4 space-y-2">
      {/* Search row */}
      <div className="flex items-center gap-2">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50" />
          <input
            className="w-full bg-card/40 border border-border/50 rounded-xl pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all backdrop-blur-md"
            placeholder="Search stories, tasks, bugs…"
            value={backlogFilter.searchText}
            onChange={e => setBacklogFilter({ searchText: e.target.value })}
          />
        </div>
        <button onClick={() => setShowFilters(f => !f)}
          className={cn("flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[11px] font-black uppercase tracking-widest transition-all",
            showFilters || hasFilters ? "bg-primary/10 border-primary/40 text-primary" : "bg-card/40 border-border/50 text-muted-foreground hover:text-foreground hover:border-border")}>
          <Filter size={13} />
          Filters
          {hasFilters && <span className="w-4 h-4 rounded-full bg-primary text-foreground text-[9px] flex items-center justify-center">!</span>}
          <ChevronDown size={12} className={cn("transition-transform", showFilters && "rotate-180")} />
        </button>
        {hasFilters && (
          <button onClick={clearBacklogFilter} className="px-3 py-2.5 rounded-xl border border-border/50 bg-card/40 text-[10px] font-black text-muted-foreground hover:text-foreground uppercase tracking-widest transition-all">
            Clear
          </button>
        )}
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="p-4 rounded-2xl bg-card/30 border border-border/40 backdrop-blur-md space-y-4">
          <div className="grid grid-cols-3 gap-4">
            {/* Type */}
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2">Type</p>
              <div className="flex flex-col gap-1.5">
                {TYPES.map(t => (
                  <label key={t.value} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="sr-only" checked={backlogFilter.types.includes(t.value)} onChange={() => toggleType(t.value)} />
                    <div className={cn("w-4 h-4 rounded border flex items-center justify-center transition-all", backlogFilter.types.includes(t.value) ? "border-transparent" : "border-border/80 bg-muted/10")} style={backlogFilter.types.includes(t.value) ? { backgroundColor: t.color } : {}}>
                      {backlogFilter.types.includes(t.value) && <svg width="8" height="6" viewBox="0 0 8 6"><path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>}
                    </div>
                    <span className="text-[11px] font-bold text-foreground/70 group-hover:text-foreground transition-colors">{t.label}</span>
                    <span className="w-2 h-2 rounded-full ml-auto" style={{ backgroundColor: t.color }} />
                  </label>
                ))}
              </div>
            </div>

            {/* Priority */}
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2">Priority</p>
              <div className="flex flex-col gap-1.5">
                {PRIORITIES.map(p => (
                  <label key={p.value} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="sr-only" checked={backlogFilter.priorities.includes(p.value)} onChange={() => togglePriority(p.value)} />
                    <div className={cn("w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0", backlogFilter.priorities.includes(p.value) ? "bg-primary border-primary" : "border-border/80 bg-muted/10")}>
                      {backlogFilter.priorities.includes(p.value) && <svg width="8" height="6" viewBox="0 0 8 6"><path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>}
                    </div>
                    <span className="text-[11px] font-bold text-foreground/70 group-hover:text-foreground">{p.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* MoSCoW */}
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2">MoSCoW</p>
              <div className="flex flex-col gap-1.5">
                {MOSCOW.map(m => (
                  <label key={m.value} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="sr-only" checked={(backlogFilter.moscowPriorities ?? []).includes(m.value)} onChange={() => toggleMoscow(m.value)} />
                    <div className={cn("w-4 h-4 rounded border flex items-center justify-center transition-all shrink-0", (backlogFilter.moscowPriorities ?? []).includes(m.value) ? "border-transparent" : "border-border/80 bg-muted/10")} style={(backlogFilter.moscowPriorities ?? []).includes(m.value) ? { backgroundColor: m.color } : {}}>
                      {(backlogFilter.moscowPriorities ?? []).includes(m.value) && <svg width="8" height="6" viewBox="0 0 8 6"><path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>}
                    </div>
                    <span className="text-[11px] font-bold" style={{ color: m.color }}>{m.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Epics filter */}
          {epics.length > 0 && (
            <div>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2">Epic</p>
              <div className="flex flex-wrap gap-2">
                {epics.map(e => (
                  <button key={e.id} onClick={() => toggleEpic(e.id)}
                    className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-black transition-all", backlogFilter.epicIds.includes(e.id) ? "border-transparent text-foreground" : "border-border/50 text-muted-foreground hover:border-border/80 bg-muted/10")}
                    style={backlogFilter.epicIds.includes(e.id) ? { backgroundColor: e.color + "33", borderColor: e.color + "60", color: e.color } : {}}>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: e.color }} />
                    {e.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Active filter pills */}
      {hasFilters && (
        <div className="flex flex-wrap gap-1.5">
          {backlogFilter.searchText && <Pill label={`"${backlogFilter.searchText}"`} onRemove={() => setBacklogFilter({ searchText: "" })} />}
          {backlogFilter.types.map(t => { const d = TYPES.find(x => x.value === t); return <Pill key={t} label={d?.label ?? t} color={d?.color} onRemove={() => toggleType(t)} />; })}
          {backlogFilter.priorities.map(p => { const d = PRIORITIES.find(x => x.value === p); return <Pill key={p} label={d?.label ?? p} onRemove={() => togglePriority(p)} />; })}
          {(backlogFilter.moscowPriorities ?? []).map(m => { const d = MOSCOW.find(x => x.value === m); return <Pill key={m} label={d?.label ?? m} color={d?.color} onRemove={() => toggleMoscow(m)} />; })}
          {backlogFilter.epicIds.map(id => { const e = epics.find(x => x.id === id); return <Pill key={id} label={e?.title ?? id} color={e?.color} onRemove={() => toggleEpic(id)} />; })}
        </div>
      )}
    </div>
  );
}
