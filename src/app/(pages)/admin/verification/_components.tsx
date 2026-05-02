"use client";

import React from "react";
import { motion } from "framer-motion";
import { tokens } from "@/lib/design-tokens";
import { Card } from "@/components/ui/card";
import {
  Clock,
  CheckCircle2,
  XCircle,
  Activity,
  Check,
  AlertTriangle,
  Info,
  ExternalLink,
} from "lucide-react";

/* ── TYPES ── */

export type VerificationStatus = "PENDING" | "APPROVED" | "REJECTED";
export type CompanyLevel = "+ Full" | "Basic";

export interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  status: "success" | "warning" | "error" | "pending";
}

export interface VerificationHistoryItem {
  id: string;
  companyName: string;
  status: VerificationStatus;
  date: string;
  note: string;
  adminName: string;
}

export interface CompanyApplication {
  id: string;
  companyName: string;
  email: string;
  initials: string;
  color: string;
  industry: string;
  status: VerificationStatus;
  submittedAt: string;
  website: string | null;
  level: CompanyLevel;
  checklist: ChecklistItem[];
  overview?: string;
  companySize?: string;
  headquarters?: string;
  specialties?: string;
  history?: VerificationHistoryItem[];
}

/* ── MOCK DATA ── */

export const MOCK_VERIFICATION_HISTORY: VerificationHistoryItem[] = [
  {
    id: "H-001",
    companyName: "GreenHive Co.",
    status: "APPROVED",
    date: "Apr 24",
    note: "All docs valid - 3 tasks posted since",
    adminName: "Sara",
  },
  {
    id: "H-002",
    companyName: "Pixelform",
    status: "REJECTED",
    date: "Apr 20",
    note: "Missing business registration",
    adminName: "Omar",
  },
  {
    id: "H-003",
    companyName: "FinexGroup",
    status: "PENDING",
    date: "Apr 18",
    note: "Free email used, no website provided",
    adminName: "Sara",
  },
];

export const MOCK_COMPANIES: CompanyApplication[] = [
  {
    id: "CMP-101",
    companyName: "TechNova Inc.",
    email: "hr@technova.com",
    initials: "TN",
    color: "#6366F1", // Indigo
    industry: "Technology",
    status: "PENDING",
    submittedAt: "Apr 28, 2026",
    website: "technova.com",
    level: "+ Full",
    checklist: [
      {
        id: "c1",
        label: "Valid company email",
        description: "hr@technova.com — domain matches website + Trusted",
        status: "success",
      },
      {
        id: "c2",
        label: "Website exists & reachable",
        description: "technova.com — live and indexed",
        status: "success",
      },
      {
        id: "c3",
        label: "Documents uploaded",
        description: "Business reg. + Tax doc + Company ID",
        status: "success",
      },
      {
        id: "c4",
        label: "Industry matches description",
        description: "Technology — confirmed from registration",
        status: "success",
      },
      {
        id: "c5",
        label: "No suspicious activity",
        description: "1 previous rejected attempt — review carefully",
        status: "warning",
      },
    ],
    overview: "TechNova is a leading provider of innovative cloud solutions, focusing on scalable infrastructure for startups.",
    companySize: "51-200 employees",
    headquarters: "San Francisco, CA",
    specialties: "Cloud Computing, Infrastructure, SaaS",
  },
  {
    id: "CMP-102",
    companyName: "GreenHive Co.",
    email: "contact@greenhive.io",
    initials: "GH",
    color: "#10B981", // Emerald
    industry: "Marketing",
    status: "APPROVED",
    submittedAt: "Apr 24, 2026",
    website: "greenhive.io",
    level: "+ Full",
    checklist: [
      { id: "c1", label: "Valid company email", description: "Verified", status: "success" },
      { id: "c2", label: "Website exists & reachable", description: "Verified", status: "success" },
      { id: "c3", label: "Documents uploaded", description: "Verified", status: "success" },
      { id: "c4", label: "Industry matches description", description: "Verified", status: "success" },
      { id: "c5", label: "No suspicious activity", description: "Clean record", status: "success" },
    ],
    overview: "GreenHive specializes in eco-friendly digital marketing strategies for sustainable brands.",
    companySize: "11-50 employees",
    headquarters: "Austin, TX",
    specialties: "Digital Marketing, SEO, Sustainability",
  },
  {
    id: "CMP-103",
    companyName: "FinexGroup",
    email: "admin@gmail.com",
    initials: "FX",
    color: "#EF4444", // Red
    industry: "Finance",
    status: "PENDING",
    submittedAt: "Apr 27, 2026",
    website: null,
    level: "Basic",
    checklist: [
      {
        id: "c1",
        label: "Valid company email",
        description: "admin@gmail.com — Generic email provider used",
        status: "error",
      },
      {
        id: "c2",
        label: "Website exists & reachable",
        description: "No website provided",
        status: "error",
      },
      {
        id: "c3",
        label: "Documents uploaded",
        description: "Business reg. uploaded",
        status: "success",
      },
      {
        id: "c4",
        label: "Industry matches description",
        description: "Finance — loosely matches",
        status: "warning",
      },
      {
        id: "c5",
        label: "No suspicious activity",
        description: "New registration, no history",
        status: "pending",
      },
    ],
    overview: "FinexGroup is a financial technology company aiming to democratize investing.",
    companySize: "1-10 employees",
    headquarters: "New York, NY",
    specialties: "Fintech, Trading, Blockchain",
  },
  {
    id: "CMP-104",
    companyName: "Volta Labs",
    email: "ops@voltalabs.ai",
    initials: "VL",
    color: "#F59E0B", // Amber
    industry: "AI / Tech",
    status: "PENDING",
    submittedAt: "Apr 29, 2026",
    website: "voltalabs.ai",
    level: "+ Full",
    checklist: [
      { id: "c1", label: "Valid company email", description: "Verified", status: "success" },
      { id: "c2", label: "Website exists & reachable", description: "Verified", status: "success" },
      { id: "c3", label: "Documents uploaded", description: "Pending review", status: "pending" },
      { id: "c4", label: "Industry matches description", description: "Verified", status: "success" },
      { id: "c5", label: "No suspicious activity", description: "Clean record", status: "success" },
    ],
    overview: "Volta Labs develops AI-driven automation tools for enterprise logistics.",
    companySize: "201-500 employees",
    headquarters: "Boston, MA",
    specialties: "AI, Logistics, Enterprise",
  },
  {
    id: "CMP-105",
    companyName: "Pixelform",
    email: "hello@pixelform.design",
    initials: "PX",
    color: "#3B82F6", // Blue
    industry: "Design",
    status: "REJECTED",
    submittedAt: "Apr 20, 2026",
    website: "pixelform.design",
    level: "Basic",
    checklist: [
      { id: "c1", label: "Valid company email", description: "Verified", status: "success" },
      { id: "c2", label: "Website exists & reachable", description: "Verified", status: "success" },
      { id: "c3", label: "Documents uploaded", description: "Missing critical tax docs", status: "error" },
      { id: "c4", label: "Industry matches description", description: "Verified", status: "success" },
      { id: "c5", label: "No suspicious activity", description: "Clean record", status: "success" },
    ],
    overview: "Pixelform is a boutique design agency crafting premium digital experiences.",
    companySize: "11-50 employees",
    headquarters: "London, UK",
    specialties: "UI/UX, Branding, Web Design",
  },
  {
    id: "CMP-106",
    companyName: "Streamr Analytics",
    email: "team@streamr.com",
    initials: "SR",
    color: "#8B5CF6", // Violet
    industry: "Data / Tech",
    status: "PENDING",
    submittedAt: "Apr 29, 2026",
    website: "streamr.com",
    level: "+ Full",
    checklist: [
      { id: "c1", label: "Valid company email", description: "Verified", status: "success" },
      { id: "c2", label: "Website exists & reachable", description: "Verified", status: "success" },
      { id: "c3", label: "Documents uploaded", description: "Pending review", status: "pending" },
      { id: "c4", label: "Industry matches description", description: "Verified", status: "success" },
      { id: "c5", label: "No suspicious activity", description: "Clean record", status: "success" },
    ],
    overview: "Streamr Analytics provides real-time data streaming infrastructure.",
    companySize: "51-200 employees",
    headquarters: "Seattle, WA",
    specialties: "Data Engineering, Streaming, Analytics",
  },
];

/* ── CONFIG ── */

export const STATUS_CONFIG: Record<
  VerificationStatus,
  { color: string; bg: string; dot: string; label: string }
> = {
  PENDING: {
    color: tokens.colors.semantic.warning.light,
    bg: tokens.colors.semantic.warning.light + "15",
    dot: tokens.colors.semantic.warning.light,
    label: "PENDING",
  },
  APPROVED: {
    color: tokens.colors.semantic.success.light,
    bg: tokens.colors.semantic.success.light + "15",
    dot: tokens.colors.semantic.success.light,
    label: "APPROVED",
  },
  REJECTED: {
    color: tokens.colors.semantic.error.light,
    bg: tokens.colors.semantic.error.light + "15",
    dot: tokens.colors.semantic.error.light,
    label: "REJECTED",
  },
};

/* ── COMPONENTS ── */

export function VerificationStatCard({
  icon,
  iconBg,
  value,
  label,
  trend,
}: {
  icon: React.ReactNode;
  iconBg: string;
  value: string | number;
  label: string;
  trend: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: tokens.motion.easing.default }}
      whileHover={{ y: -2 }}
    >
      <Card className="group relative overflow-hidden p-5 hover:shadow-shadow-primary/20 transition-all duration-300 border-border bg-card shadow-sm hover:border-primary/40 flex items-center justify-between">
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
        <div className="relative z-10">{trend}</div>
      </Card>
    </motion.div>
  );
}

export function StatusBadge({ status }: { status: VerificationStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border border-transparent"
      style={{
        color: config.color,
        background: config.bg,
        borderColor: config.color + "30", // Add a subtle border for dark mode
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: config.dot }}
        aria-hidden="true"
      />
      {config.label}
    </span>
  );
}

export function LevelBadge({ level }: { level: CompanyLevel }) {
  return (
    <span
      className="inline-flex items-center justify-center text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 min-w-[60px]"
    >
      {level}
    </span>
  );
}

export const ChecklistItemRow: React.FC<{ item: ChecklistItem }> = ({ item }) => {
  const config = {
    success: {
      icon: <Check size={14} className="text-green-500" />,
      bg: "bg-green-500/10",
      border: "border-green-500/20",
    },
    warning: {
      icon: <AlertTriangle size={14} className="text-amber-500" />,
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    error: {
      icon: <XCircle size={14} className="text-red-500" />,
      bg: "bg-red-500/10",
      border: "border-red-500/20",
    },
    pending: {
      icon: <Clock size={14} className="text-muted-foreground" />,
      bg: "bg-surface-sunken",
      border: "border-border",
    },
  };

  const current = config[item.status];

  return (
    <div className="flex gap-3 p-3 rounded-xl hover:bg-surface-sunken border border-transparent transition-colors">
      <div
        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${current.bg} ${current.border}`}
      >
        {current.icon}
      </div>
      <div>
        <p className="text-[12px] font-bold text-foreground">{item.label}</p>
        <p className="text-[10px] font-medium text-muted-foreground mt-0.5">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export const VerificationHistoryItemRow: React.FC<{ item: VerificationHistoryItem }> = ({ item }) => {
  return (
    <div className="flex gap-3 relative">
      {/* Timeline connector */}
      <div className="absolute left-2.5 top-6 bottom-[-16px] w-px bg-border last:hidden" />
      
      <div className="w-5 h-5 rounded-full flex flex-col items-center justify-center shrink-0 mt-1 bg-background z-10">
        <div
          className="w-2.5 h-2.5 rounded-full"
          style={{ background: STATUS_CONFIG[item.status].dot }}
        />
      </div>
      
      <div className="flex-1 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold text-foreground">
              {item.companyName} —{" "}
              <span style={{ color: STATUS_CONFIG[item.status].color }}>
                {STATUS_CONFIG[item.status].label}
              </span>
            </p>
            <p className="text-[10px] font-medium text-muted-foreground mt-1">
              Admin {item.adminName} · {item.note}
            </p>
          </div>
          <span className="text-[9px] font-black text-muted-foreground/60 uppercase tracking-[0.2em] whitespace-nowrap">
            {item.date}
          </span>
        </div>
      </div>
    </div>
  );
}

export const CompanyProfilePanel: React.FC<{ company: CompanyApplication }> = ({ company }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-surface-sunken border border-border">
          <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Company Size</p>
          <p className="text-[12px] font-bold text-foreground">{company.companySize || "Not specified"}</p>
        </div>
        <div className="p-4 rounded-xl bg-surface-sunken border border-border">
          <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">Headquarters</p>
          <p className="text-[12px] font-bold text-foreground">{company.headquarters || "Not specified"}</p>
        </div>
      </div>
      
      <div className="p-4 rounded-xl bg-surface-sunken border border-border">
        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">Company Overview</p>
        <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">
          {company.overview || "No overview provided."}
        </p>
      </div>

      <div className="p-4 rounded-xl bg-surface-sunken border border-border">
        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">Specialties</p>
        <div className="flex flex-wrap gap-2">
          {company.specialties ? (
            company.specialties.split(",").map((s, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-background border border-border text-[10px] font-bold text-foreground">
                {s.trim()}
              </span>
            ))
          ) : (
            <span className="text-[11px] font-medium text-muted-foreground">Not specified</span>
          )}
        </div>
      </div>
    </div>
  );
}
