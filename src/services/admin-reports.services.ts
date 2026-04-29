import { getTokenCookie } from "@/lib/cookie-token";
import type { Report } from "@/app/(pages)/admin/complaints/_components";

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

export type ReportStats = {
  totalReports: number;
  openReports: number;
  highPriority: number;
  resolvedReports: number;
};

export type GetReportsParams = {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
  category?: string;
  status?: string;
  priority?: string;
};

export type GetReportsResponse = {
  success: boolean;
  reports: Report[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
};

/* ── API Calls ── */

export async function getReports(params: GetReportsParams = {}): Promise<GetReportsResponse> {
  try {
    const query = new URLSearchParams();
    if (params.page) query.append("page", params.page.toString());
    if (params.limit) query.append("limit", params.limit.toString());
    if (params.search) query.append("search", params.search);
    if (params.type && params.type !== "All Types") query.append("type", params.type);
    if (params.category && params.category !== "All Categories") query.append("category", params.category);
    if (params.status && params.status !== "All Status") query.append("status", params.status);
    if (params.priority && params.priority !== "All Priority") query.append("priority", params.priority);

    const res = await fetch(getUrl(`reports?${query.toString()}`), {
      headers: authHeaders(),
    });
    
    if (!res.ok) throw new Error("Failed to fetch reports");
    return await res.json();
  } catch (error) {
    console.error("Error fetching reports:", error);
    return { success: false, reports: [], totalCount: 0, totalPages: 0, currentPage: 1 };
  }
}

export async function getReportStats(): Promise<ReportStats | null> {
  try {
    const res = await fetch(getUrl("reports/stats"), {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error("Failed to fetch report stats");
    const data = await res.json();
    return data.stats;
  } catch (error) {
    console.error("Error fetching report stats:", error);
    return null;
  }
}

export async function updateReportStatus(id: string, updates: { status?: string, priority?: string, adminNotes?: string }) {
  try {
    const res = await fetch(getUrl(`reports/${id}`), {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error("Failed to update report");
    return await res.json();
  } catch (error) {
    console.error("Error updating report:", error);
    return null;
  }
}
