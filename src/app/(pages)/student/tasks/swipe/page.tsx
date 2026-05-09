"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Flame, ArrowLeft, List } from "@/lib/icons";
import { SwipeDeck } from "./_components/swipe-deck";

export default function SwipeTasksPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground selection:bg-primary/30">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] animate-pulse rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] animate-pulse rounded-full bg-violet-600/10 blur-[120px] [animation-delay:700ms]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 pb-24 pt-28 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/30 px-4 py-1.5 backdrop-blur-md">
              <Flame size={12} className="text-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/60">
                Discover Mode
              </span>
            </div>
            <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-[0.9] tracking-[-0.04em]">
              <span className="text-foreground">Swipe to</span>{" "}
              <span className="bg-gradient-to-r from-primary via-violet-500 to-foreground bg-clip-text text-transparent">
                discover
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-sm font-medium leading-relaxed text-muted-foreground md:text-base">
              One task at a time. Swipe right to apply, swipe left to skip. Your skipped
              tasks stay hidden on this device.
            </p>
          </div>

          <Link
            href="/student/tasks"
            className="group flex items-center gap-2 rounded-2xl border border-border bg-card px-5 py-3 text-[11px] font-black uppercase tracking-[0.25em] text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <List size={14} />
            <span>List view</span>
            <ArrowLeft
              size={14}
              className="rotate-180 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        {/* Deck */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16"
        >
          <SwipeDeck />
        </motion.div>
      </div>
    </div>
  );
}
