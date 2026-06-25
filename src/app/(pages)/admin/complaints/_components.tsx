"use client";

import React from "react";
import { motion } from "framer-motion";
import { tokens } from "@/lib/design-tokens";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Flag,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Eye,
  XCircle,
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Clock,
  Shield,
  User,
  Building2,
  FileText,
  Link2,
  Image as ImageIcon,
  ClipboardList,
  Paperclip,
  Ban,
  RefreshCcw,
  Circle,
  Check,
  X,
} from "lucide-react";

/* ── TYPES ── */

export type ReportStatus = "Open" | "In Review" | "Resolved" | "Rejected";
export type ReportPriority = "High" | "Medium" | "Low";
export type ReportCategory =
  | "Unfair Rejection"
  | "Inactive Mentor"
  | "Plagiarism"
  | "Task Too Difficult"
  | "Abuse"
  | "Other";

export interface ReportUser {
  name: string;
  email: string;
  initials: string;
  color: string;
  role: "student" | "company";
}

export interface ChatMessage {
  sender: string;
  initials: string;
  color: string;
  message: string;
  time: string;
  isMentor?: boolean;
}

export interface Evidence {
  name: string;
  type: "image" | "pdf" | "link";
}

export interface Report {
  id: string;
  reporter: ReportUser;
  reported: ReportUser;
  type: "S→C" | "C→S";
  category: ReportCategory;
  priority: ReportPriority;
  status: ReportStatus;
  date: string;
  description: string;
  relatedTask?: {
    title: string;
    company: string;
    mentor: string;
  };
  conversation: ChatMessage[];
  evidence: Evidence[];
}

/* ── MOCK DATA ── */

export const MOCK_REPORTS: Report[] = [
  {
    id: "RPT-041",
    reporter: {
      name: "Sara Hassan",
      email: "sara@student.com",
      initials: "SH",
      color: tokens.colors.accent.appLight,
      role: "student",
    },
    reported: {
      name: "TechNova Ltd",
      email: "hr@technova.io",
      initials: "TN",
      color: "#F59E0B",
      role: "company",
    },
    type: "S→C",
    category: "Unfair Rejection",
    priority: "High",
    status: "Open",
    date: "Apr 26, 2026",
    description:
      'My submission for the "URL Shortener" task was rejected without any feedback. I completed all requirements before the deadline. The mentor never responded to my messages. This seems unfair.',
    relatedTask: {
      title: "URL Shortener",
      company: "TechNova Ltd",
      mentor: "James R.",
    },
    conversation: [
      {
        sender: "Sara Hassan",
        initials: "SH",
        color: tokens.colors.accent.appLight,
        message:
          "Hi James, I just submitted my task! Please review when you have time!",
        time: "Apr 24, 10:15 am",
      },
      {
        sender: "James R. (Mentor)",
        initials: "JR",
        color: tokens.colors.accent["60"],
        message: "Got it, will check soon.",
        time: "Apr 24, 11:02 am",
        isMentor: true,
      },
      {
        sender: "Sara Hassan",
        initials: "SH",
        color: tokens.colors.accent.appLight,
        message:
          "It's been 3 days and the task was rejected. No feedback given. 😞",
        time: "Apr 27, 09:41 am",
      },
    ],
    evidence: [
      { name: "screenshot_1.png", type: "image" },
      { name: "submission.pdf", type: "pdf" },
      { name: "github link", type: "link" },
    ],
  },
  {
    id: "RPT-040",
    reporter: {
      name: "Mohamed Karim",
      email: "mk@student.com",
      initials: "MK",
      color: "#F97316",
      role: "student",
    },
    reported: {
      name: "DataSoft",
      email: "info@datasoft.io",
      initials: "DS",
      color: "#3B82F6",
      role: "company",
    },
    type: "S→C",
    category: "Inactive Mentor",
    priority: "High",
    status: "In Review",
    date: "Apr 27, 2026",
    description:
      "The assigned mentor has not responded to any messages for over 2 weeks. My task deadline is approaching and I need guidance.",
    conversation: [],
    evidence: [{ name: "chat_logs.pdf", type: "pdf" }],
  },
  {
    id: "RPT-039",
    reporter: {
      name: "NexCorp HR",
      email: "hr@nexcorp.com",
      initials: "NK",
      color: "#10B981",
      role: "company",
    },
    reported: {
      name: "Lara Ahmed",
      email: "lara@student.com",
      initials: "LA",
      color: "#EC4899",
      role: "student",
    },
    type: "C→S",
    category: "Plagiarism",
    priority: "Medium",
    status: "In Review",
    date: "Apr 26, 2026",
    description:
      "The student's submission appears to be copied from an open-source project without attribution.",
    conversation: [],
    evidence: [
      { name: "comparison.pdf", type: "pdf" },
      { name: "github link", type: "link" },
    ],
  },
  {
    id: "RPT-038",
    reporter: {
      name: "Youssef Salem",
      email: "ys@student.com",
      initials: "YS",
      color: "#8B5CF6",
      role: "student",
    },
    reported: {
      name: "CloudInc",
      email: "ops@cloudinc.io",
      initials: "CI",
      color: "#06B6D4",
      role: "company",
    },
    type: "S→C",
    category: "Task Too Difficult",
    priority: "Medium",
    status: "Open",
    date: "Apr 25, 2026",
    description:
      "The task requirements are far beyond junior level. It requires 3+ years of experience in distributed systems.",
    conversation: [],
    evidence: [],
  },
  {
    id: "RPT-037",
    reporter: {
      name: "Fatima Zahra",
      email: "fz@student.com",
      initials: "FZ",
      color: "#EF4444",
      role: "student",
    },
    reported: {
      name: "DataSoft",
      email: "info@datasoft.io",
      initials: "DS",
      color: "#3B82F6",
      role: "company",
    },
    type: "S→C",
    category: "Abuse",
    priority: "High",
    status: "Open",
    date: "Apr 24, 2026",
    description:
      "Received inappropriate and unprofessional messages from the company representative during the review call.",
    conversation: [],
    evidence: [
      { name: "recording.mp4", type: "link" },
      { name: "screenshot.png", type: "image" },
    ],
  },
  {
    id: "RPT-036",
    reporter: {
      name: "Ahmed Omar",
      email: "ao@student.com",
      initials: "AO",
      color: "#F59E0B",
      role: "student",
    },
    reported: {
      name: "TechNova Ltd",
      email: "hr@technova.io",
      initials: "TA",
      color: "#F97316",
      role: "company",
    },
    type: "S→C",
    category: "Unfair Rejection",
    priority: "Low",
    status: "Resolved",
    date: "Apr 22, 2026",
    description:
      "Task was rejected despite meeting all criteria listed in the brief.",
    conversation: [],
    evidence: [],
  },
  {
    id: "RPT-035",
    reporter: {
      name: "RoboVision HR",
      email: "hr@robovision.ai",
      initials: "RV",
      color: "#6366F1",
      role: "company",
    },
    reported: {
      name: "Nour Yasser",
      email: "ny@student.com",
      initials: "NY",
      color: "#F43F5E",
      role: "student",
    },
    type: "C→S",
    category: "Plagiarism",
    priority: "Medium",
    status: "Rejected",
    date: "Apr 20, 2026",
    description:
      "Suspected plagiarism but upon review the code was original with similar patterns.",
    conversation: [],
    evidence: [],
  },
  {
    id: "RPT-033",
    reporter: {
      name: "Hana Mostafa",
      email: "hm@student.com",
      initials: "HM",
      color: "#A855F7",
      role: "student",
    },
    reported: {
      name: "CloudInc",
      email: "ops@cloudinc.io",
      initials: "CV",
      color: "#06B6D4",
      role: "company",
    },
    type: "S→C",
    category: "Inactive Mentor",
    priority: "Low",
    status: "Resolved",
    date: "Apr 18, 2026",
    description: "Mentor was unresponsive for one week. Issue resolved after escalation.",
    conversation: [],
    evidence: [],
  },
];

/* ── HELPERS ── */

export const STATUS_CONFIG: Record<
  ReportStatus,
  { color: string; bg: string }
> = {
  Open: {
    color: tokens.colors.semantic.error.light,
    bg: tokens.colors.semantic.error.light + "15",
  },
  "In Review": {
    color: tokens.colors.semantic.warning.light,
    bg: tokens.colors.semantic.warning.light + "15",
  },
  Resolved: {
    color: tokens.colors.semantic.success.light,
    bg: tokens.colors.semantic.success.light + "15",
  },
  Rejected: {
    color: "#6B7280",
    bg: "rgba(107,114,128,0.15)",
  },
};

export const PRIORITY_CONFIG: Record<
  ReportPriority,
  { color: string; bg: string }
> = {
  High: {
    color: tokens.colors.semantic.error.light,
    bg: tokens.colors.semantic.error.light + "15",
  },
  Medium: {
    color: tokens.colors.semantic.warning.light,
    bg: tokens.colors.semantic.warning.light + "15",
  },
  Low: {
    color: tokens.colors.semantic.success.light,
    bg: tokens.colors.semantic.success.light + "15",
  },
};

/* ── STAT CARD ── */

export function ReportStatCard({
  icon,
  iconBg,
  value,
  label,
}: {
  icon: React.ReactNode;
  iconBg: string;
  value: number;
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: tokens.motion.easing.default }}
      whileHover={{ y: -2 }}
    >
      <Card className="group relative overflow-hidden p-5 hover:shadow-shadow-primary/20 transition-all duration-300 border-border bg-card shadow-sm hover:border-primary/40">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-5 bg-primary"
        />
        <div className="flex items-center gap-4 relative z-10">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: iconBg }}
          >
            {icon}
          </div>
          <div>
            <p className="text-2xl font-black text-foreground font-display tracking-tight">
              {value}
            </p>
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mt-0.5">
              {label}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

/* ── TYPE BADGE ── */

export function TypeBadge({ type }: { type: "S→C" | "C→S" }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1 rounded-lg"
      style={{
        background:
          type === "S→C"
            ? tokens.colors.accent["10"]
            : tokens.colors.semantic.warning.light + "15",
        color:
          type === "S→C"
            ? tokens.colors.accent.appLight
            : tokens.colors.semantic.warning.light,
      }}
    >
      {type === "S→C" ? (
        <User size={10} aria-hidden="true" />
      ) : (
        <Building2 size={10} aria-hidden="true" />
      )}
      {type}
    </span>
  );
}

/* ── PAGINATION ── */

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-surface-sunken transition-colors disabled:opacity-30"
      >
        <ChevronLeft size={14} />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-black transition-all ${
            page === currentPage
              ? "bg-primary text-white shadow-sm"
              : "text-muted-foreground hover:bg-surface-sunken"
          }`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-surface-sunken transition-colors disabled:opacity-30"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

/* ── DETAIL PANEL ── */

export function ReportDetailPanel({
  report,
  onClose,
}: {
  report: Report;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: tokens.motion.easing.default }}
    >
      <Card className="p-0 border-border shadow-sm bg-card sticky top-20 overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-2">
              <Flag size={12} className="text-primary" aria-hidden="true" />
              Report Details — #{report.id}
            </h3>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
                Category
              </span>
              <span className="text-[12px] font-bold text-foreground">
                {report.category}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
                Status
              </span>
              <span
                className="text-[10px] font-black uppercase tracking-[0.4em] px-2 py-0.5 rounded-full"
                style={{
                  color: STATUS_CONFIG[report.status].color,
                  background: STATUS_CONFIG[report.status].bg,
                }}
              >
                ● {report.status}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
                Priority
              </span>
              <span
                className="text-[10px] font-black uppercase tracking-[0.4em] px-2 py-0.5 rounded-full"
                style={{
                  color: PRIORITY_CONFIG[report.priority].color,
                  background: PRIORITY_CONFIG[report.priority].bg,
                }}
              >
                ● {report.priority}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
                Submitted
              </span>
              <span className="text-[12px] font-medium text-muted-foreground">
                {report.date}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="p-5 border-b border-border">
          <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-3">
            Description
          </h4>
          <div className="p-3 rounded-xl bg-surface-sunken border border-border">
            <p className="text-[12px] font-medium text-muted-foreground leading-relaxed">
              {report.description}
            </p>
          </div>
        </div>

        {/* Users Involved */}
        <div className="p-5 border-b border-border">
          <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-3 flex items-center gap-1.5">
            <User size={12} aria-hidden="true" /> Users Involved
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                label: `Reporter · ${report.reporter.role === "student" ? "Student" : "Company"}`,
                user: report.reporter,
              },
              {
                label: `Reported · ${report.reported.role === "student" ? "Student" : "Company"}`,
                user: report.reported,
              },
            ].map((u, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-surface-sunken border border-border"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-black shrink-0"
                    style={{ background: u.user.color }}
                  >
                    {u.user.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-foreground truncate">
                      {u.user.name}
                    </p>
                    <p className="text-[9px] text-muted-foreground truncate">
                      {u.user.email}
                    </p>
                  </div>
                </div>
                <button className="text-[9px] font-black text-primary uppercase tracking-[0.4em] hover:underline">
                  View Profile →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Related Task */}
        {report.relatedTask && (
          <div className="p-5 border-b border-border">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-3 flex items-center gap-1.5">
              <ClipboardList size={12} aria-hidden="true" /> Related Task
            </h4>
            <div className="p-3 rounded-xl bg-surface-sunken border border-border">
              <p className="text-[12px] font-bold text-foreground">
                {report.relatedTask.title}
              </p>
              <p className="text-[10px] font-medium text-muted-foreground mt-1">
                Build a full-stack URL shortener with analytics dashboard
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-1">
                  <Building2 size={10} aria-hidden="true" />{" "}
                  {report.relatedTask.company}
                </span>
                <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-1">
                  <User size={10} aria-hidden="true" /> Mentor: {report.relatedTask.mentor}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Conversation Timeline */}
        {report.conversation.length > 0 && (
          <div className="p-5 border-b border-border">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-3 flex items-center gap-1.5">
              <MessageSquare size={12} aria-hidden="true" /> Conversation Timeline
            </h4>
            <div className="space-y-3">
              {report.conversation.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 ${msg.isMentor ? "justify-end" : ""}`}
                >
                  {!msg.isMentor && (
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-black shrink-0"
                      style={{ background: msg.color }}
                    >
                      {msg.initials}
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] ${
                      msg.isMentor
                        ? "bg-primary/10 border-primary/20"
                        : "bg-surface-sunken"
                    } border border-border rounded-xl p-3`}
                  >
                    <p className="text-[10px] font-bold text-foreground mb-1">
                      {msg.sender}
                    </p>
                    <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">
                      {msg.message}
                    </p>
                    <p className="text-[9px] font-black text-muted-foreground/50 mt-1.5 uppercase tracking-[0.2em]">
                      {msg.time}
                    </p>
                  </div>
                  {msg.isMentor && (
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-black shrink-0"
                      style={{ background: msg.color }}
                    >
                      {msg.initials}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Evidence */}
        {report.evidence.length > 0 && (
          <div className="p-5 border-b border-border">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-3 flex items-center gap-1.5">
              <Paperclip size={12} aria-hidden="true" /> Evidence
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {report.evidence.map((e, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-surface-sunken border border-border hover:border-primary/30 transition-all cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                    {e.type === "image" ? (
                      <ImageIcon size={16} aria-hidden="true" />
                    ) : e.type === "pdf" ? (
                      <FileText size={16} aria-hidden="true" />
                    ) : (
                      <Link2 size={16} aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-[8px] font-black text-muted-foreground uppercase tracking-[0.2em] text-center truncate w-full">
                    {e.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Admin Action Panel */}
        <div className="p-5">
          <h4 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
            <Shield size={16} className="text-primary" aria-hidden="true" />
            Admin Action Panel
          </h4>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {[
              { label: "Warn User", icon: <AlertTriangle size={14} />, variant: "warning" as const },
              {
                label: "Suspend User",
                icon: <Ban size={14} />,
                variant: "warning" as const,
              },
              { label: "Ban User", icon: <Circle size={14} />, variant: "danger" as const },
              {
                label: "Reassign Task",
                icon: <RefreshCcw size={14} />,
                variant: "warning" as const,
              },
              { label: "Reject Report", icon: <X size={14} />, variant: "neutral" as const },
              {
                label: "Mark Resolved",
                icon: <Check size={14} />,
                variant: "success" as const,
              },
            ].map((action, i) => {
              const colorMap = {
                warning: {
                  border: "border-amber-500/30",
                  text: "text-amber-600",
                  hover: "hover:bg-amber-500/10",
                },
                danger: {
                  border: "border-red-500/30",
                  text: "text-red-500",
                  hover: "hover:bg-red-500/10",
                },
                success: {
                  border: "border-green-500/30",
                  text: "text-green-600",
                  hover: "hover:bg-green-500/10",
                },
                neutral: {
                  border: "border-border",
                  text: "text-muted-foreground",
                  hover: "hover:bg-surface-sunken",
                },
              };
              const c = colorMap[action.variant];
              return (
                <button
                  key={i}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border ${c.border} ${c.text} ${c.hover} text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98]`}
                >
                  <span>{action.icon}</span>
                  {action.label}
                </button>
              );
            })}
          </div>

          {/* Admin Notes */}
          <div>
            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] block mb-2">
              Admin Notes (optional)
            </label>
            <textarea
              placeholder="Write the reason for your decision..."
              className="w-full h-20 p-3 rounded-xl bg-surface-sunken border border-border text-[12px] font-medium text-foreground placeholder:text-muted-foreground/40 resize-none focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
