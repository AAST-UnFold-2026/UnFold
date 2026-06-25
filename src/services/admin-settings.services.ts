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

export interface AdminProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  title: string;
  location: string;
  avatarUrl: string | null;
  role: string;
  createdAt: string;
}

/* ── Fetch Admin Profile ── */
export async function getAdminProfile(): Promise<{ success: boolean; profile: AdminProfile }> {
  const res = await fetch(getUrl("auth/admin/profile"), {
    headers: authHeaders(),
    cache: "no-store",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Failed to fetch admin profile: ${res.status}`);
  }
  return res.json();
}

/* ── Update Admin Profile ── */
export async function updateAdminProfile(data: {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  bio?: string;
  title?: string;
  location?: string;
}): Promise<{ success: boolean; message: string; profile: AdminProfile }> {
  const res = await fetch(getUrl("auth/admin/profile"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Failed to update profile: ${res.status}`);
  }
  return res.json();
}

/* ── Change Password ── */
export async function changeAdminPassword(data: {
  currentPassword: string;
  newPassword: string;
}): Promise<{ success: boolean; message: string }> {
  const res = await fetch(getUrl("auth/update-password"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Failed to change password: ${res.status}`);
  }
  return res.json();
}
