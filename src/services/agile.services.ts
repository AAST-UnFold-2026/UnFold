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

// ─── Projects ─────────────────────────────────────────────────────────────────

export const apiGetAgileProjects = async () => {
  const res = await fetch(getUrl("agile/projects"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch agile projects: ${res.status}`);
  return res.json();
};

export const apiGetAgileProjectById = async (projectId: string) => {
  const res = await fetch(getUrl(`agile/projects/${projectId}`), { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch agile project: ${res.status}`);
  return res.json();
};

// ─── Sprints ──────────────────────────────────────────────────────────────────

export const apiGetSprints = async (projectId: string) => {
  const res = await fetch(getUrl(`agile/projects/${projectId}/sprints`), { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch sprints: ${res.status}`);
  return res.json();
};

// ─── Epics ────────────────────────────────────────────────────────────────────

export const apiGetEpics = async (projectId: string) => {
  const res = await fetch(getUrl(`agile/projects/${projectId}/epics`), { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch epics: ${res.status}`);
  return res.json();
};

// ─── Tasks ────────────────────────────────────────────────────────────────────

export const apiGetAgileTasks = async (filters: { bigProjectId?: string; projectId?: string; status?: string; assignee?: string } = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, val]) => {
    if (val) params.append(key, String(val));
  });
  const res = await fetch(`${getUrl("agile")}?${params.toString()}`, { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch agile tasks: ${res.status}`);
  return res.json();
};

export const apiGetProjectTasks = async (projectId: string) => {
  const res = await fetch(getUrl(`agile/projects/${projectId}/tasks`), { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch project tasks: ${res.status}`);
  return res.json();
};

export const apiCreateAgileTask = async (projectId: string, data: any) => {
  const res = await fetch(getUrl(`agile/projects/${projectId}/tasks`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to create task: ${res.status}`);
  }
  return res.json();
};

export const apiUpdateAgileTask = async (taskId: string, data: any) => {
  const res = await fetch(getUrl(`agile/tasks/${taskId}`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update task: ${res.status}`);
  }
  return res.json();
};

export const apiDeleteAgileTask = async (taskId: string) => {
  const res = await fetch(getUrl(`agile/tasks/${taskId}`), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to delete task: ${res.status}`);
  }
  return res.json();
};

export const apiAddComment = async (taskId: string, text: string) => {
  const res = await fetch(getUrl(`agile/tasks/${taskId}/comments`), {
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

// ─── Submission Workflow ──────────────────────────────────────────────────────

export const apiSubmitTaskWork = async (taskId: string, data: { description?: string; attachments?: string[] }) => {
  const res = await fetch(getUrl(`agile/tasks/${taskId}/submit`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to submit task: ${res.status}`);
  }
  return res.json();
};

export const apiReviewTaskSubmission = async (taskId: string, data: { feedback?: string; approved: boolean }) => {
  const res = await fetch(getUrl(`agile/tasks/${taskId}/review`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to review task: ${res.status}`);
  }
  return res.json();
};
