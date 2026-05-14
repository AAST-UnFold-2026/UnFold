"use client";

import React from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import {
  MapPin,
  Clock,
  Calendar,
  Users,
  Zap,
  Building2,
} from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { SwipeTask } from "./types";

interface Props {
  task: SwipeTask;
  depth: number;
  isTop: boolean;
  onSwipe: (direction: "left" | "right") => void;
  onTap?: () => void;
}

const SWIPE_THRESHOLD = 120;
const VELOCITY_THRESHOLD = 500;

const LEVEL_CFG = {
  Easy: { color: "text-success", border: "border-success/30", bg: "bg-success/10" },
  Medium: { color: "text-warning", border: "border-warning/30", bg: "bg-warning/10" },
  Hard: { color: "text-error", border: "border-error/30", bg: "bg-error/10" },
} as const;

export function SwipeCard({ task, depth, isTop, onSwipe, onTap }: Props) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);

  const rotate = useTransform(x, [-300, 0, 300], [-15, 0, 15]);
  const acceptOpacity = useTransform(x, [40, 160], [0, 1]);
  const passOpacity = useTransform(x, [-160, -40], [1, 0]);
  const cardOpacity = useTransform(x, [-400, -200, 0, 200, 400], [0, 1, 1, 1, 0]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    const offsetX = info.offset.x;
    const velocityX = info.velocity.x;
    if (offsetX > SWIPE_THRESHOLD || velocityX > VELOCITY_THRESHOLD) {
      onSwipe("right");
    } else if (offsetX < -SWIPE_THRESHOLD || velocityX < -VELOCITY_THRESHOLD) {
      onSwipe("left");
    }
  }

  // Stack offsets for cards behind the top card
  const stackY = depth * 14;
  const stackScale = 1 - depth * 0.05;
  const stackOpacity = depth === 0 ? 1 : 1 - depth * 0.15;

  return (
    <motion.div
      className={cn(
        "absolute inset-0 select-none",
        isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
      )}
      style={{
        x: isTop ? x : 0,
        rotate: isTop && !reduced ? rotate : 0,
        opacity: isTop ? cardOpacity : stackOpacity,
        zIndex: 100 - depth,
      }}
      initial={{ y: stackY + 30, scale: stackScale, opacity: 0 }}
      animate={{ y: stackY, scale: stackScale, opacity: stackOpacity }}
      exit={{
        x: x.get() > 0 ? 600 : x.get() < 0 ? -600 : 0,
        opacity: 0,
        rotate: x.get() > 0 ? 25 : x.get() < 0 ? -25 : 0,
        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
      }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      drag={isTop && !reduced ? "x" : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.6}
      onDragEnd={handleDragEnd}
      onClick={onTap}
    >
      <div
        className="relative h-full w-full overflow-hidden rounded-[36px] border border-border bg-card shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)]"
        style={{ touchAction: isTop ? "pan-y" : "auto" }}
      >
        {/* Decorative grid */}
        <div className="pointer-events-none absolute right-5 top-5 opacity-10">
          <div className="grid grid-cols-5 gap-1">
            {Array.from({ length: 25 }).map((_, i) => (
              <div key={i} className="h-0.5 w-0.5 rounded-full bg-foreground" />
            ))}
          </div>
        </div>

        {/* Glossy overlay */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/[0.04] via-transparent to-transparent" />

        {/* PASS / ACCEPT stamps */}
        {isTop && !reduced && (
          <>
            <motion.div
              style={{ opacity: acceptOpacity }}
              className="pointer-events-none absolute left-8 top-10 z-20 -rotate-12 rounded-2xl border-4 border-success/80 px-5 py-2"
            >
              <span className="text-2xl font-black uppercase tracking-[0.3em] text-success">
                Accept
              </span>
            </motion.div>
            <motion.div
              style={{ opacity: passOpacity }}
              className="pointer-events-none absolute right-8 top-10 z-20 rotate-12 rounded-2xl border-4 border-error/80 px-5 py-2"
            >
              <span className="text-2xl font-black uppercase tracking-[0.3em] text-error">
                Pass
              </span>
            </motion.div>
          </>
        )}

        <div className="relative z-10 flex h-full flex-col gap-6 p-8 md:p-10">
          {/* Header: company identity */}
          <div className="flex items-center gap-5">
            <div
              className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[24px] shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${task.accentColor}, ${task.accentColor}dd)`,
                boxShadow: `0 18px 40px -12px ${task.accentColor}55`,
              }}
            >
              {task.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={task.logoUrl}
                  alt={task.company}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              ) : task.companyInitials ? (
                <div className="flex h-full w-full items-center justify-center text-2xl font-black text-foreground">
                  {task.companyInitials}
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-foreground">
                  <Building2 size={28} />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-lg font-black tracking-tight text-foreground">
                {task.company}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] font-bold text-muted-foreground/70">
                <span className="flex items-center gap-1.5">
                  <MapPin size={11} className="text-primary" /> {task.location}
                </span>
                <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
                <span className="flex items-center gap-1.5">
                  <Clock size={11} className="text-primary" /> {task.postedTime}
                </span>
              </div>
            </div>
          </div>

          {/* Category + level pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-2xl border border-border/60 bg-muted px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
              {task.category}
            </span>
            <span
              className={cn(
                "flex items-center gap-1.5 rounded-2xl border bg-muted/30 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em]",
                LEVEL_CFG[task.level].border,
                LEVEL_CFG[task.level].color
              )}
            >
              <Zap size={11} /> {task.level}
            </span>
          </div>

          {/* Title + description */}
          <div className="flex-1 space-y-4 overflow-hidden">
            <h2 className="text-3xl font-black leading-[0.95] tracking-tight text-foreground md:text-4xl">
              {task.title}
            </h2>
            <p className="line-clamp-5 text-sm font-medium leading-relaxed text-muted-foreground md:text-base">
              {task.description}
            </p>
          </div>

          {/* Skills */}
          {task.skills.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {task.skills.slice(0, 5).map((skill, i) => (
                <span
                  key={`${skill}-${i}`}
                  className="rounded-xl border border-border/50 bg-muted px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
              {task.skills.length > 5 && (
                <span className="rounded-xl border border-border/40 bg-muted/40 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/50">
                  +{task.skills.length - 5}
                </span>
              )}
            </div>
          )}

          {/* Footer: stats */}
          <div className="grid grid-cols-2 gap-3 rounded-3xl border border-border bg-muted/40 p-4">
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground/50">
                Deadline
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-sm font-black text-foreground">
                <Calendar size={13} className="text-primary" /> {task.deadline}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground/50">
                Applied
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-sm font-black text-foreground">
                <Users size={13} className="text-primary" /> {task.applicants}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
