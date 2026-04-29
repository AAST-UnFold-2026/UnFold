"use client";

import React from "react";

export type UserStatus = "Pending" | "Approved" | "Rejected" | "Suspended";

const STATUS_CONFIG: Record<
  UserStatus,
  { color: string; bg: string; dot: string; label: string }
> = {
  Pending: {
    color: "var(--warning)", bg: "color-mix(in srgb, var(--warning) 20%, transparent)", dot: "var(--warning)",
    label: "Pending",
  },
  Approved: {
    color: "var(--success)", bg: "color-mix(in srgb, var(--success) 20%, transparent)", dot: "var(--success)",
    label: "Approved",
  },
  Rejected: {
    color: "var(--error)", bg: "color-mix(in srgb, var(--error) 20%, transparent)", dot: "var(--error)",
    label: "Rejected",
  },
  Suspended: {
    color: "var(--muted-foreground)", bg: "var(--muted)", dot: "var(--muted-foreground)",
    label: "Suspended",
  },
};

interface StatusBadgeProps {
  status: UserStatus;
  size?: "sm" | "md";
}

export default function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  const px = size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold rounded-full ${px}`}
      style={{ color: cfg.color, background: cfg.bg }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ background: cfg.dot }}
      />
      {cfg.label}
    </span>
  );
}
