"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Building2 } from "lucide-react";

export type TabType = "students" | "companies";

interface TabsProps {
  activeTab: TabType;
  onChange: (tab: TabType) => void;
  studentCount?: number;
  companyCount?: number;
}

const TABS: { id: TabType; label: string; Icon: React.ElementType }[] = [
  { id: "students", label: "Students", Icon: GraduationCap },
  { id: "companies", label: "Companies", Icon: Building2 },
];

export default function Tabs({
  activeTab,
  onChange,
  studentCount,
  companyCount,
}: TabsProps) {
  const counts: Record<TabType, number | undefined> = {
    students: studentCount,
    companies: companyCount,
  };

  return (
    <div className="inline-flex items-center bg-primary/10 rounded-xl p-1 gap-1">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const count = counts[tab.id];
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 outline-none"
            style={{
              color: isActive ? "var(--primary)" : "var(--muted-foreground)",
            }}
          >
            {isActive && (
              <motion.div
                layoutId="um-tab-pill"
                className="absolute inset-0 rounded-lg bg-card shadow-sm"
                transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
              />
            )}
            <tab.Icon size={14} className="relative z-10 shrink-0" />
            <span className="relative z-10">{tab.label}</span>
            {count !== undefined && (
              <span
                className="relative z-10 min-w-[18px] h-[18px] rounded-full text-[10px] font-bold flex items-center justify-center px-1"
                style={{
                  background: isActive ? "color-mix(in srgb, var(--primary) 10%, transparent)" : "var(--border)",
                  color: isActive ? "var(--primary)" : "var(--muted-foreground)",
                }}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
