import { getTokenCookie } from "@/lib/cookie-token";
import type { CompanyApplication, VerificationStatus } from "@/app/(pages)/admin/verification/_components";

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

export interface VerificationStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  successRate: number;
}

interface FetchVerificationsParams {
  search?: string;
  status?: string;
  industry?: string;
  level?: string;
  page?: number;
  limit?: number;
}

export async function getVerifications(
  params: FetchVerificationsParams = {}
): Promise<{ verifications: CompanyApplication[]; totalCount: number; totalPages: number }> {
  try {
    const query = new URLSearchParams();
    if (params.search) query.append("search", params.search);
    if (params.status && params.status !== "All") query.append("status", params.status);
    if (params.industry && params.industry !== "Industry: All") query.append("industry", params.industry);
    if (params.level && params.level !== "Level: All") query.append("level", params.level);
    if (params.page) query.append("page", params.page.toString());
    if (params.limit) query.append("limit", params.limit.toString());

    const res = await fetch(getUrl(`verifications?${query.toString()}`), {
      headers: authHeaders(),
    });

    if (!res.ok) throw new Error("Failed to fetch verifications");
    return res.json();
  } catch (error) {
    console.error(error);
    return { verifications: [], totalCount: 0, totalPages: 0 };
  }
}

export async function getVerificationStats(): Promise<VerificationStats | null> {
  try {
    const res = await fetch(getUrl("verifications/stats"), {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error("Failed to fetch verification stats");
    const data = await res.json();
    return data.stats;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function updateVerificationStatus(
  id: string,
  status: VerificationStatus,
  adminNotes?: string
): Promise<boolean> {
  try {
    const res = await fetch(getUrl(`verifications/${id}/status`), {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ status, adminNotes }),
    });
    return res.ok;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function updateChecklistItem(
  id: string,
  itemId: string,
  status: string
): Promise<boolean> {
  try {
    const res = await fetch(getUrl(`verifications/${id}/checklist`), {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ itemId, status }),
    });
    return res.ok;
  } catch (error) {
    console.error(error);
    return false;
  }
}
