import { getTokenCookie } from "@/lib/cookie-token";
import { resolveAvatarUrl } from "@/services/profile.services";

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

export type DashboardProfile = {
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  email: string;
  bio: string;
};

export type DashboardRank = {
  completedTasks: number;
  currentRank: { name: string; tasksRequired: number; tier: number };
  nextRank: { name: string; tasksRequired: number; tier: number } | null;
  progress: number;
};

export type DashboardProject = {
  _id: string;
  title: string;
  description: string;
  status: "planning" | "in-progress" | "completed" | "on-hold";
  progress: number;
  tags: string[];
  topTechnology: string;
  repoUrl?: string;
  deploymentUrl?: string;
  createdAt?: string;
  pinned?: boolean;
};

export type DashboardData = {
  profile: DashboardProfile;
  rank: DashboardRank;
  projects: DashboardProject[];
  skills: string[];
  certCount: number;
};

/* ── Fetch helpers (silent failures return defaults) ── */

async function fetchJSON<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(getUrl(path), { headers: authHeaders() });
    if (!res.ok) return fallback;
    return await res.json();
  } catch {
    return fallback;
  }
}

/* ── Main dashboard fetcher ── */

export async function getDashboardData(): Promise<DashboardData> {
  const [profileRes, rankRes, projectsRes, skillsRes, certsRes] =
    await Promise.all([
      fetchJSON<DashboardProfile>("profile", {
        firstName: "Student",
        lastName: "",
        avatarUrl: null,
        email: "",
        bio: "",
      }),
      fetchJSON<DashboardRank>("profile/rank", {
        completedTasks: 0,
        currentRank: { name: "Newcomer", tasksRequired: 0, tier: 0 },
        nextRank: { name: "Explorer", tasksRequired: 5, tier: 1 },
        progress: 0,
      }),
      fetchJSON<{ success?: boolean; projects: DashboardProject[] }>(
        "projects",
        { projects: [] }
      ),
      fetchJSON<{ skills: string[] }>("profile/skills", { skills: [] }),
      fetchJSON<{ certifications: { _id: string }[] }>(
        "profile/certifications",
        { certifications: [] }
      ),
    ]);

  return {
    profile: {
      ...profileRes,
      avatarUrl: resolveAvatarUrl(profileRes.avatarUrl),
    },
    rank: rankRes,
    projects: projectsRes.projects ?? [],
    skills: skillsRes.skills ?? [],
    certCount: certsRes.certifications?.length ?? 0,
  };
}
