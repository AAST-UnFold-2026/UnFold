"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SprintChartData } from "@/types";

interface SprintBurnupChartProps {
  data: SprintChartData;
}

export default function SprintBurnupChart({ data }: SprintBurnupChartProps) {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const { points, maxSP, dimensions } = useMemo(() => {
    const w = 600;
    const h = 240;
    const padding = { top: 30, right: 20, bottom: 30, left: 40 };
    const innerW = w - padding.left - padding.right;
    const innerH = h - padding.top - padding.bottom;

    const maxSP = Math.max(data.totalPlannedSP * 1.2, 10); // 20% headroom for scope creep visualization
    const days = data.daysTotal;

    const points = data.dataPoints.map(p => ({
      ...p,
      cx: padding.left + (p.day / days) * innerW,
      cyScope: padding.top + innerH - (p.totalScope / maxSP) * innerH,
      cyCompleted: padding.top + innerH - (p.completedSP / maxSP) * innerH,
    }));

    return { points, maxSP, dimensions: { w, h, padding, innerW, innerH } };
  }, [data]);

  const { padding, innerW, innerH, h, w } = dimensions;

  // Generate path strings
  const scopePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.cx} ${p.cyScope}`).join(' ');
  const completedPoints = points.filter(p => !p.isFuture || p.day === data.daysElapsed);
  const completedPath = completedPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.cx} ${p.cyCompleted}`).join(' ');

  // Create area under completed path
  const completedArea = completedPoints.length > 0 
    ? `${completedPath} L ${completedPoints[completedPoints.length - 1].cx} ${padding.top + innerH} L ${completedPoints[0].cx} ${padding.top + innerH} Z`
    : '';

  const hoveredPoint = hoveredDay !== null ? points.find(p => p.day === hoveredDay) : null;

  return (
    <div className="w-full relative select-none">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(16, 185, 129)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="scopeGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0" />
          </linearGradient>
          <filter id="emeraldGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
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

        {/* Scope Area & Line */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          d={scopePath}
          fill="none"
          stroke="#3B82F6"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Completed Area */}
        {completedArea && (
          <motion.path
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            d={completedArea}
            fill="url(#completedGradient)"
          />
        )}

        {/* Completed Line */}
        {completedPath && (
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "circOut" }}
            d={completedPath}
            fill="none"
            stroke="#10B981"
            strokeWidth="3"
            filter="url(#emeraldGlow)"
          />
        )}

        {/* Today Indicator */}
        {data.daysElapsed <= data.daysTotal && (
          <g transform={`translate(${points[data.daysElapsed].cx}, 0)`}>
            <line y1={padding.top - 10} y2={h - padding.bottom} stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="4 4" />
            <text y={padding.top - 15} fill="currentColor" fillOpacity="0.5" fontSize="8" fontWeight="900" textAnchor="middle" className="uppercase tracking-widest">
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
              
              {/* Scope Dot */}
              <circle cx={hoveredPoint.cx} cy={hoveredPoint.cyScope} r="4" fill="#0D0A1A" stroke="#3B82F6" strokeWidth="2" />
              
              {/* Completed Dot */}
              {!hoveredPoint.isFuture && (
                <circle cx={hoveredPoint.cx} cy={hoveredPoint.cyCompleted} r="5" fill="#10B981" stroke="#0D0A1A" strokeWidth="2" filter="url(#emeraldGlow)" />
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
              top: `max(10px, ${Math.min(hoveredPoint.cyScope, hoveredPoint.cyCompleted) - 60}px)`,
            }}
          >
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-border/30">
              <span className="text-[10px] font-black text-muted-foreground/70 uppercase tracking-widest">Day {hoveredPoint.day}</span>
              <span className="text-[10px] font-black text-foreground/80">{hoveredPoint.date}</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-[11px] font-bold text-muted-foreground">Scope</span>
                </div>
                <span className="text-[12px] font-black text-muted-foreground">{hoveredPoint.totalScope} <span className="text-[9px] text-muted-foreground/50">SP</span></span>
              </div>
              {!hoveredPoint.isFuture && (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[11px] font-bold text-foreground">Completed</span>
                  </div>
                  <span className="text-[12px] font-black text-foreground">{hoveredPoint.completedSP} <span className="text-[9px] text-muted-foreground/70">SP</span></span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
