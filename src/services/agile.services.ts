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

export const apiGetAgileTasks = async (filters: any = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, val]) => {
    if (val) params.append(key, String(val));
  });

  const res = await fetch(`${getUrl("agile")}?${params.toString()}`, {
    headers: authHeaders(),
  });

  if (!res.ok) throw new Error(`Failed to sync agile signals: ${res.status}`);
  return res.json();
};

export const apiCreateAgileTask = async (data: any) => {
  const res = await fetch(getUrl("agile"), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to launch task: ${res.status}`);
  }

  return res.json();
};

export const apiUpdateAgileTask = async (id: string, data: any) => {
  const res = await fetch(getUrl(`agile/${id}`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update task vector: ${res.status}`);
  }

  return res.json();
};

export const apiDeleteAgileTask = async (id: string) => {
  const res = await fetch(getUrl(`agile/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to decommission task: ${res.status}`);
  }

  return res.json();
};

export const apiAddComment = async (id: string, text: string) => {
  const res = await fetch(getUrl(`agile/${id}/comments`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to add comment: ${res.status}`);
  }

  return res.json();
};
