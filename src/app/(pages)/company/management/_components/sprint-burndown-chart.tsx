"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SprintChartData } from "@/types";

interface SprintBurndownChartProps {
  data: SprintChartData;
}

export default function SprintBurndownChart({ data }: SprintBurndownChartProps) {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const { points, maxSP, dimensions } = useMemo(() => {
    const w = 600;
    const h = 240;
    const padding = { top: 20, right: 20, bottom: 30, left: 40 };
    const innerW = w - padding.left - padding.right;
    const innerH = h - padding.top - padding.bottom;

    const maxSP = Math.max(data.totalPlannedSP, 10); // Ensure at least 10 scale
    const days = data.daysTotal;

    const points = data.dataPoints.map(p => ({
      ...p,
      cx: padding.left + (p.day / days) * innerW,
      cyIdeal: padding.top + innerH - (p.idealRemaining / maxSP) * innerH,
      cyActual: padding.top + innerH - (p.actualRemaining / maxSP) * innerH,
    }));

    return { points, maxSP, dimensions: { w, h, padding, innerW, innerH } };
  }, [data]);

  const { padding, innerW, innerH, h, w } = dimensions;

  // Generate path strings
  const idealPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.cx} ${p.cyIdeal}`).join(' ');
  const actualPoints = points.filter(p => !p.isFuture || p.day === data.daysElapsed);
  const actualPath = actualPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.cx} ${p.cyActual}`).join(' ');

  // Create area under actual path for a subtle glow effect
  const actualArea = actualPoints.length > 0 
    ? `${actualPath} L ${actualPoints[actualPoints.length - 1].cx} ${padding.top + innerH} L ${actualPoints[0].cx} ${padding.top + innerH} Z`
    : '';

  const hoveredPoint = hoveredDay !== null ? points.find(p => p.day === hoveredDay) : null;

  return (
    <div className="w-full relative select-none">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="glowGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(124, 34, 255)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="rgb(124, 34, 255)" stopOpacity="0" />
          </linearGradient>
          <filter id="blurGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Y Axis Grid Lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = padding.top + innerH - (innerH * ratio);
          return (
            <g key={i}>
              <line x1={padding.left} y1={y} x2={padding.left + innerW} y2={y} stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" strokeDasharray={ratio === 0 ? "none" : "4 4"} />
              <text x={padding.left - 10} y={y + 4} fill="currentColor" fillOpacity="0.4" fontSize="10" fontWeight="800" textAnchor="end" className="font-mono">
                {Math.round(maxSP * ratio)}
              </text>
            </g>
          );
        })}

        {/* X Axis Labels */}
        {points.filter((_, i) => i % Math.max(1, Math.floor(data.daysTotal / 7)) === 0 || i === data.daysTotal).map(p => (
          <text key={p.day} x={p.cx} y={h - 5} fill="currentColor" fillOpacity="0.4" fontSize="9" fontWeight="800" textAnchor="middle" className="uppercase tracking-widest">
            D{p.day}
          </text>
        ))}

        {/* Ideal Burndown Line */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          d={idealPath}
          fill="none"
          stroke="#F59E0B"
          strokeOpacity="0.4"
          strokeWidth="2"
          strokeDasharray="6 6"
        />

        {/* Actual Burndown Area Glow */}
        {actualArea && (
          <motion.path
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            d={actualArea}
            fill="url(#glowGradient)"
          />
        )}

        {/* Actual Burndown Line */}
        {actualPath && (
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "circOut" }}
            d={actualPath}
            fill="none"
            stroke="#7C22FF"
            strokeWidth="3"
            filter="url(#blurGlow)"
          />
        )}

        {/* Today Indicator */}
        {data.daysElapsed <= data.daysTotal && (
          <g transform={`translate(${points[data.daysElapsed].cx}, 0)`}>
            <line y1={padding.top} y2={h - padding.bottom} stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="4 4" />
            <text y={padding.top - 5} fill="currentColor" fillOpacity="0.5" fontSize="8" fontWeight="900" textAnchor="middle" className="uppercase tracking-widest">
              Today
            </text>
          </g>
        )}

        {/* Interactive Hover Area */}
        {points.map(p => (
          <rect
            key={p.day}
            x={p.cx - (innerW / data.daysTotal) / 2}
            y={0}
            width={innerW / data.daysTotal}
            height={h}
            fill="transparent"
            onMouseEnter={() => setHoveredDay(p.day)}
            onMouseLeave={() => setHoveredDay(null)}
            className="cursor-crosshair"
          />
        ))}

        {/* Hover Crosshairs & Dots */}
        <AnimatePresence>
          {hoveredPoint && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {/* Vertical line */}
              <line x1={hoveredPoint.cx} y1={padding.top} x2={hoveredPoint.cx} y2={h - padding.bottom} stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
              
              {/* Ideal Dot */}
              <circle cx={hoveredPoint.cx} cy={hoveredPoint.cyIdeal} r="4" fill="#0D0A1A" stroke="#F59E0B" strokeWidth="2" />
              
              {/* Actual Dot */}
              {!hoveredPoint.isFuture && (
                <circle cx={hoveredPoint.cx} cy={hoveredPoint.cyActual} r="5" fill="#7C22FF" stroke="#0D0A1A" strokeWidth="2" filter="url(#blurGlow)" />
              )}
            </motion.g>
          )}
        </AnimatePresence>
      </svg>

      {/* HTML Tooltip */}
      <AnimatePresence>
        {hoveredPoint && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute z-50 pointer-events-none p-3 rounded-xl bg-background/90 backdrop-blur-md border border-border/50 shadow-2xl shadow-foreground/10 min-w-[140px]"
            style={{
              left: `max(10px, min(calc(100% - 150px), ${hoveredPoint.cx + 15}px))`,
              top: `max(10px, ${Math.min(hoveredPoint.cyActual, hoveredPoint.cyIdeal) - 60}px)`,
            }}
          >
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-border/30">
              <span className="text-[10px] font-black text-muted-foreground/70 uppercase tracking-widest">Day {hoveredPoint.day}</span>
              <span className="text-[10px] font-black text-foreground/80">{hoveredPoint.date}</span>
            </div>
            <div className="space-y-1.5">
              {!hoveredPoint.isFuture && (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-[11px] font-bold text-foreground">Actual</span>
                  </div>
                  <span className="text-[12px] font-black text-foreground">{hoveredPoint.actualRemaining} <span className="text-[9px] text-muted-foreground/70">SP</span></span>
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-[11px] font-bold text-muted-foreground">Ideal</span>
                </div>
                <span className="text-[12px] font-black text-muted-foreground">{hoveredPoint.idealRemaining} <span className="text-[9px] text-muted-foreground/50">SP</span></span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
