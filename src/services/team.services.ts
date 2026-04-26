import { getTokenCookie } from "@/lib/cookie-token";

const BASE = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";

function url(path: string) {
  return `${BASE.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function headers(): Record<string, string> {
  const token = getTokenCookie();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export interface TeamMemberPayload {
  fullName: string;
  email: string;
  role: string;
  customTitle?: string;
  department?: string;
  phone?: string;
  linkedIn?: string;
}

export async function apiGetTeam(companyId: string) {
  const res = await fetch(`${url("team")}?companyId=${companyId}`, { headers: headers() });
  if (!res.ok) throw new Error(`Failed to fetch team: ${res.status}`);
  return res.json();
}

export async function apiInviteTeamMember(data: { email: string, role: string, contactEmail?: string }) {
  const res = await fetch(url("team/invite"), {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Failed to invite team member: ${res.status}`);
  }
  return res.json();
}

export async function apiJoinTeam(data: any) {
  const res = await fetch(url("team/join"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Failed to join team: ${res.status}`);
  }
  return res.json();
}

export async function apiUpdateTeamMember(id: string, data: Partial<TeamMemberPayload & { status: string }>) {
  const res = await fetch(url(`team/${id}`), {
    method: "PATCH",
    headers: headers(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Failed to update team member: ${res.status}`);
  }
  return res.json();
}

export async function apiRemoveTeamMember(id: string) {
  const res = await fetch(url(`team/${id}`), { method: "DELETE", headers: headers() });
  if (!res.ok) throw new Error(`Failed to remove team member: ${res.status}`);
  return res.json();
}
