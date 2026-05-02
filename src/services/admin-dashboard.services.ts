import { getTokenCookie } from "@/lib/cookie-token";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";

function getUrl(path: string) {
  return `${API_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function authHeaders(): Record<string, string> {
  const token = getTokenCookie();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/* ── Types ── */

export type AdminStats = {
  totalStudents: number;
  totalCompanies: number;
  activeToday: number;
  totalTasks: number;
  totalApplications: number;
  acceptedApplications: number;
  rejectedApplications: number;
  pendingApplications: number;
  pendingApprovals: number;
};

export type PendingUser = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  createdAt: string;
};

export type RecentTask = {
  _id: string;
  title: string;
  company: { firstName: string; lastName: string; avatarUrl?: string } | null;
  status: string;
  applicationsCount: number;
  createdAt: string;
};

export type MonthlyRegistration = {
  month: string; // "2026-01"
  count: number;
};

export type AdminDashboardData = {
  stats: AdminStats;
  pendingUsers: PendingUser[];
  recentTasks: RecentTask[];
  monthlyRegistrations: MonthlyRegistration[];
};

/* ── Default fallback ── */

const DEFAULTS: AdminDashboardData = {
  stats: {
    totalStudents: 0,
    totalCompanies: 0,
    activeToday: 0,
    totalTasks: 0,
    totalApplications: 0,
    acceptedApplications: 0,
    rejectedApplications: 0,
    pendingApplications: 0,
    pendingApprovals: 0,
  },
  pendingUsers: [],
  recentTasks: [],
  monthlyRegistrations: [],
};

/* ── Fetcher ── */

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  try {
    const res = await fetch(getUrl("users/dashboard"), {
      headers: authHeaders(),
    });
    if (!res.ok) return DEFAULTS;
    const data = await res.json();
    return {
      stats: data.stats ?? DEFAULTS.stats,
      pendingUsers: data.pendingUsers ?? [],
      recentTasks: data.recentTasks ?? [],
      monthlyRegistrations: data.monthlyRegistrations ?? [],
    };
  } catch {
    return DEFAULTS;
  }
}
