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

// ─── Types ───────────────────────────────────────────────────────────────────

export interface RoleSlot {
  role: string;
  count: number;
  skills: string[];
  description: string;
  tasks?: string[];
  responsibilities?: string;
  learningOutcomes?: string[];
}

export interface TeamMember {
  userId: {
    _id: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
    profileImage?: string;
    skills?: string[];
  };
  role: string;
  joinedAt: string;
}

export interface ProjectApplication {
  _id: string;
  studentId: {
    _id: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
    profileImage?: string;
    skills?: string[];
    completedTasks?: number;
    bio?: string;
  };
  desiredRole: string;
  coverLetter: string;
  status: 'pending' | 'accepted' | 'rejected';
  feedback: string;
  appliedAt: string;
  reviewedAt?: string;
}

export interface BigProject {
  _id: string;
  companyId: { _id: string; firstName: string; lastName: string; profileImage?: string; industry?: string };
  mentorId: { _id: string; firstName: string; lastName: string; avatarUrl?: string; profileImage?: string };
  title: string;
  description: string;
  techStack: string[];
  requiredRoles: RoleSlot[];
  maxTeamSize: number;
  status: 'draft' | 'recruiting' | 'active' | 'completed' | 'archived';
  applications: ProjectApplication[];
  teamMembers: TeamMember[];
  conversationId?: string;
  applicationDeadline?: string;
  startDate?: string;
  endDate?: string;
  difficulty: string;
  tags: string[];
  projectTarget?: string;
  benefits?: string[];
  scoreReward?: number;
  certificateReward?: boolean;
  agileBoardState?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Phase2Status {
  completedTasks: number;
  threshold: number;
  unlocked: boolean;
  progress: number;
}

// ─── API Functions ───────────────────────────────────────────────────────────

export async function apiGetPhase2Status(): Promise<Phase2Status> {
  const res = await fetch(getUrl("big-projects/phase2-status"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch phase 2 status: ${res.status}`);
  return res.json();
}

export async function apiGetBigProjects(filters?: { status?: string }): Promise<BigProject[]> {
  const params = new URLSearchParams();
  if (filters?.status) params.append("status", filters.status);
  const res = await fetch(`${getUrl("big-projects")}?${params.toString()}`, { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch big projects: ${res.status}`);
  return res.json();
}

export async function apiGetBigProjectById(id: string): Promise<BigProject> {
  const res = await fetch(getUrl(`big-projects/${id}`), { headers: authHeaders() });
  if (!res.ok) throw new Error(`Failed to fetch project: ${res.status}`);
  return res.json();
}

export async function apiCreateBigProject(data: Partial<BigProject>): Promise<BigProject> {
  const res = await fetch(getUrl("big-projects"), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.message || `Failed to create project: ${res.status}`);
  }
  return res.json();
}

export async function apiApplyToBigProject(projectId: string, data: { desiredRole: string; coverLetter?: string }) {
  const res = await fetch(getUrl(`big-projects/${projectId}/apply`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Failed to apply: ${res.status}`);
  }
  return res.json();
}

export async function apiReviewApplication(projectId: string, appId: string, data: { status: 'accepted' | 'rejected'; feedback?: string }): Promise<BigProject> {
  const res = await fetch(getUrl(`big-projects/${projectId}/applications/${appId}`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Failed to review application: ${res.status}`);
  return res.json();
}

export async function apiActivateBigProject(projectId: string) {
  const res = await fetch(getUrl(`big-projects/${projectId}/activate`), {
    method: "POST",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to activate project: ${res.status}`);
  return res.json();
}

export async function apiUpdateBigProject(projectId: string, data: Partial<BigProject>): Promise<BigProject> {
  const res = await fetch(getUrl(`big-projects/${projectId}`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Failed to update project: ${res.status}`);
  return res.json();
}
