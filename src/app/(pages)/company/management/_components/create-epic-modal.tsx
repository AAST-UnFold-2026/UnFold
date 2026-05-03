"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Palette } from "@/lib/icons";
import { useAgileStore } from "@/store/agile-store";
import { cn } from "@/lib/utils";

const EPIC_COLORS = [
  "#7C22FF", "#10B981", "#3B82F6", "#F59E0B", "#EC4899",
  "#6366F1", "#06B6D4", "#8B5CF6", "#F43F5E", "#14B8A6",
  "#22D3EE", "#A3E635",
];

export default function CreateEpicModal() {
  const { isCreateEpicModalOpen, closeCreateEpic, createEpic } = useAgileStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(EPIC_COLORS[0]);

  const handleSubmit = () => {
    if (!title.trim()) return;
    createEpic({ title: title.trim(), color, description: description.trim() || undefined });
    setTitle(""); setDescription(""); setColor(EPIC_COLORS[0]);
  };

  if (!isCreateEpicModalOpen) return null;

  const inputCls = "w-full bg-muted/10 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary/60 transition-all";
  const labelCls = "text-[10px] font-black text-muted-foreground/70 uppercase tracking-[0.2em] mb-1.5 block";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={closeCreateEpic} />
        <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }} transition={{ type: "spring", damping: 28, stiffness: 300 }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl bg-background border border-border/50 shadow-2xl">

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-20 blur-3xl pointer-events-none" style={{ backgroundColor: color + "40" }} />

          <div className="relative px-7 pt-7 pb-5 border-b border-border/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: color + "33" }}>
                <Palette size={16} style={{ color }} />
              </div>
              <div>
                <h2 className="text-base font-black text-foreground">Create Epic</h2>
                <p className="text-[10px] text-muted-foreground/70">Group stories into a theme</p>
              </div>
            </div>
            <button onClick={closeCreateEpic} className="w-8 h-8 rounded-xl bg-muted/10 hover:bg-muted/30 flex items-center justify-center text-muted-foreground/70 hover:text-foreground transition-all">
              <X size={14} />
            </button>
          </div>

          <div className="px-7 py-6 space-y-5">
            <div>
              <label className={labelCls}>Epic Title *</label>
              <input className={inputCls} placeholder="e.g. Authentication System, Mobile App v2" value={title}
                onChange={e => setTitle(e.target.value)} onKeyDown={e => { if (e.key === "Enter") handleSubmit(); }} />
            </div>
            <div>
              <label className={labelCls}>Description (optional)</label>
              <textarea className={cn(inputCls, "resize-none h-20")} placeholder="What does this epic cover?" value={description}
                onChange={e => setDescription(e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Epic Color</label>
              <div className="flex flex-wrap gap-2">
                {EPIC_COLORS.map(c => (
                  <button key={c} onClick={() => setColor(c)}
                    className={cn("w-8 h-8 rounded-lg transition-all", color === c ? "ring-2 ring-white/60 ring-offset-2 ring-offset-[#0D0A1A] scale-110" : "hover:scale-105")}
                    style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>

            {/* Preview */}
            {title && (
              <div className="p-3 rounded-xl border flex items-center gap-3" style={{ borderColor: color + "40", backgroundColor: color + "10" }}>
                <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: color }} />
                <span className="text-sm font-black text-foreground">{title}</span>
                <span className="text-[10px] text-muted-foreground/70 ml-auto font-bold uppercase">Preview</span>
              </div>
            )}
          </div>

          <div className="px-7 py-5 border-t border-border/30 flex gap-3 justify-end">
            <button onClick={closeCreateEpic} className="px-4 py-2 rounded-xl bg-muted/10 hover:bg-muted/30 text-muted-foreground/70 hover:text-foreground text-[11px] font-black uppercase tracking-widest transition-all">Cancel</button>
            <button onClick={handleSubmit} disabled={!title.trim()}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-foreground text-[11px] font-black uppercase tracking-widest transition-all shadow-lg disabled:opacity-40"
              style={{ backgroundColor: color, boxShadow: `0 8px 24px ${color}40` }}>
              <Plus size={14} /> Create Epic
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
