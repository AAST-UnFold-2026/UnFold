import { getTokenCookie } from "@/lib/cookie-token";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";

function getUrl(path: string) {
  return `${API_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function getToken(): string | null {
  return getTokenCookie();
}

function authHeaders(extra?: Record<string, string>): Record<string, string> {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

export interface TaskRubric {
  criterion: string;
  weight: number;
  description: string;
}

export interface TaskData {
  title: string;
  description: string;
  careerField: string;
  storyPoints: number;
  tags: string[];
  rubric: TaskRubric[];
  deadline: string;
  education?: string;
  certifications?: string;
  languages?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

export async function apiCreateTask(taskData: TaskData) {
  const res = await fetch(getUrl("tasks"), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(taskData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to create task: ${res.status}`);
  }

  return res.json();
}

export async function apiGetTasks(filters?: { 
  careerField?: string; 
  status?: string; 
  companyId?: string;
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}) {
  const params = new URLSearchParams();
  if (filters?.careerField) params.append("careerField", filters.careerField);
  if (filters?.status) params.append("status", filters.status);
  if (filters?.companyId) params.append("companyId", filters.companyId);
  if (filters?.search) params.append("search", filters.search);
  if (filters?.sort) params.append("sort", filters.sort);
  if (filters?.page) params.append("page", filters.page.toString());
  if (filters?.limit) params.append("limit", filters.limit.toString());

  const res = await fetch(`${getUrl("tasks")}?${params.toString()}`, {
    headers: authHeaders(),
  });

  if (!res.ok) throw new Error(`Failed to fetch tasks: ${res.status}`);
  return res.json();
}

export async function apiGetTaskById(id: string) {
  const res = await fetch(getUrl(`tasks/${id}`), {
    headers: authHeaders(),
  });

  if (!res.ok) throw new Error(`Failed to fetch task: ${res.status}`);
  return res.json();
}

export async function apiUpdateTask(id: string, taskData: Partial<TaskData>) {
  const res = await fetch(getUrl(`tasks/${id}`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(taskData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update task: ${res.status}`);
  }

  return res.json();
}

export async function apiDeleteTask(id: string) {
  const res = await fetch(getUrl(`tasks/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to delete task: ${res.status}`);
  }

  return res.json();
}

export async function apiGetAdminTasks(filters?: { 
  status?: string; 
  search?: string;
  careerField?: string;
}) {
  const params = new URLSearchParams();
  if (filters?.status) params.append("status", filters.status);
  if (filters?.search) params.append("search", filters.search);
  if (filters?.careerField) params.append("careerField", filters.careerField);

  const res = await fetch(`${getUrl("tasks/admin")}?${params.toString()}`, {
    headers: authHeaders(),
  });

  if (!res.ok) throw new Error(`Failed to fetch admin tasks: ${res.status}`);
  return res.json();
}

export async function apiUpdateTaskStatusAdmin(id: string, status: string) {
  const res = await fetch(getUrl(`tasks/${id}/status`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update task status: ${res.status}`);
  }

  return res.json();
}

export async function apiApplyToTask(taskId: string, data: { 
  firstName: string; 
  lastName: string; 
  email: string; 
  phone?: string; 
  bio?: string; 
  cvUrl?: string; 
  linkedin?: string;
  github?: string;
  portfolio?: string;
  yearsOfExperience?: number;
  availability?: string;
  education?: string;
  experiences?: any[];
  certifications?: any[];
  customResponses?: any;
}) {
  const res = await fetch(getUrl(`tasks/${taskId}/apply`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to apply for task: ${res.status}`);
  }

  return res.json();
}

export async function apiGetAppliedTasks() {
  const res = await fetch(getUrl("tasks/applied"), {
    headers: authHeaders(),
  });

  if (!res.ok) throw new Error(`Failed to fetch applied tasks: ${res.status}`);
  return res.json();
}

export async function apiGetApplicationsForTask(taskId: string) {
  const res = await fetch(getUrl(`tasks/${taskId}/applications`), {
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to fetch applications: ${res.status}`);
  return res.json();
}

export async function apiGetCompanyApplications() {
  const res = await fetch(getUrl("tasks/all-applications"), {
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to fetch company applications: ${res.status}`);
  return res.json();
}

export async function apiUpdateApplicationStatus(applicationId: string, status: 'Accepted' | 'Rejected', feedback?: string) {
  const res = await fetch(getUrl(`tasks/applications/${applicationId}/status`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status, feedback }),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update status: ${res.status}`);
  }
  return res.json();
}

export async function apiUpdateSubmissionStatus(applicationId: string, status: 'Approved' | 'Rejected', feedback?: string) {
  const res = await fetch(getUrl(`tasks/applications/${applicationId}/submission-status`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status, feedback }),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to update submission status: ${res.status}`);
  }
  return res.json();
}

export async function apiSubmitTask(taskId: string, submissionUrl: string, submissionNotes?: string) {
  const res = await fetch(getUrl(`tasks/${taskId}/submit`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ 
      submissionUrl, 
      submissionNotes: submissionNotes || '' 
    }),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to submit task: ${res.status}`);
  }
  return res.json();
}

export async function apiSubmitWork(applicationId: string, data: { submissionUrl?: string; submissionNotes?: string }) {
  const res = await fetch(getUrl(`tasks/applications/${applicationId}/submit`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to submit work: ${res.status}`);
  }
  return res.json();
}

export async function apiCheckAI(applicationId: string): Promise<{ aiPercentage: number; label: 'Low' | 'Medium' | 'High'; method: 'ml' | 'statistical'; checkedAt: string }> {
  const res = await fetch(getUrl(`tasks/applications/${applicationId}/ai-check`), {
    method: "POST",
    headers: authHeaders(),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `AI check failed: ${res.status}`);
  }
  return res.json();
}

export async function apiGetPlatformStats(): Promise<{ tasks: number; students: number; companies: number }> {
  const res = await fetch(getUrl("tasks/stats"), {
    headers: authHeaders(),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch stats: ${res.status}`);
  }
  return res.json();
}
