import { getTokenCookie } from "@/lib/cookie-token";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5001";

function getUrl(path: string) {
  return `${API_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

/** Resolves a potentially-relative avatar URL from the backend to a full URL */
export function resolveAvatarUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("blob:")) {
    return url;
  }
  // Relative path like /uploads/avatars/xyz.png — prepend backend origin
  return `${BACKEND_URL.replace(/\/+$/, "")}${url.startsWith("/") ? url : "/" + url}`;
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

/* ── Profile (contact / bio) ── */

export async function getProfile() {
  const res = await fetch(getUrl("profile"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile failed: ${res.status}`);
  return res.json();
}

export async function updateProfile(data: {
  firstName?: string;
  lastName?: string;
  username?: string;
  title?: string;
  bio?: string;
  location?: string;
  phone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  industry?: string;
  overview?: string;
  website?: string;
  companySize?: string;
  headquarters?: string;
  specialties?: string;
  locations?: { title: string; address: string; mapQuery: string }[];
  commitments?: { title: string; description: string; iconName: string }[];
  testimonials?: { quote: string; authorName: string; authorTitle: string; authorAvatar?: string | null }[];
}) {
  const res = await fetch(getUrl("profile"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`PUT /profile failed: ${res.status}`);
  return res.json();
}

/* ── Avatar ── */

export async function uploadAvatar(file: File) {
  const token = getToken();
  const formData = new FormData();
  formData.append("avatar", file);

  console.log('Uploading file to profile/avatar:', file.name);

  const res = await fetch(getUrl("profile/avatar"), {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  if (!res.ok) {
    let errorMsg = `Upload failed: ${res.status}`;
    try {
      const errorData = await res.json();
      errorMsg = errorData.message || errorMsg;
    } catch { }
    throw new Error(errorMsg);
  }

  const data = await res.json();
  console.log('Upload response:', data);
  // Resolve the avatar URL to an absolute URL for the frontend
  return { avatarUrl: resolveAvatarUrl(data.avatarUrl) ?? data.avatarUrl } as { avatarUrl: string };
}

export async function deleteAvatar() {
  const res = await fetch(getUrl("profile/avatar"), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE /profile/avatar failed: ${res.status}`);
}

/* ── CV ── */

export async function uploadCv(file: File) {
  const token = getToken();
  const formData = new FormData();
  formData.append("cv", file);

  const res = await fetch(getUrl("profile/cv"), {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  if (!res.ok) {
    let errorMsg = `Upload failed: ${res.status}`;
    try {
      const errorData = await res.json();
      errorMsg = errorData.message || errorMsg;
    } catch { }
    throw new Error(errorMsg);
  }

  return res.json() as Promise<{ cvUrl: string }>;
}

export async function deleteCv() {
  const res = await fetch(getUrl("profile/cv"), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE /profile/cv failed: ${res.status}`);
}

/* ── Skills ── */

export async function getSkills() {
  const res = await fetch(getUrl("profile/skills"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/skills failed: ${res.status}`);
  return res.json() as Promise<{ skills: string[] }>;
}

export async function updateSkills(skills: string[]) {
  const res = await fetch(getUrl("profile/skills"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ skills }),
  });
  if (!res.ok) throw new Error(`PUT /profile/skills failed: ${res.status}`);
  return res.json() as Promise<{ skills: string[] }>;
}

/* ── Education ── */

export type EducationPayload = {
  id?: string | null;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  grade: string;
  activities: string;
  description: string;
  skills: string[];
};

export async function getEducation() {
  const res = await fetch(getUrl("profile/education"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/education failed: ${res.status}`);
  return res.json() as Promise<{ education: EducationPayload[] }>;
}

export async function updateEducation(education: EducationPayload[]) {
  const res = await fetch(getUrl("profile/education"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ education }),
  });
  if (!res.ok) throw new Error(`PUT /profile/education failed: ${res.status}`);
  return res.json() as Promise<{ education: EducationPayload[] }>;
}

export async function deleteEducationEntry(id: string) {
  const res = await fetch(getUrl(`profile/education/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE /profile/education/${id} failed: ${res.status}`);
}

/* ── Experience ── */

export type ExperiencePayload = {
  id?: string | null;
  company: string;
  role: string;
  employmentType: string;
  location: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  description: string;
  skills: string[];
};

export async function getExperience() {
  const res = await fetch(getUrl("profile/experience"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/experience failed: ${res.status}`);
  return res.json() as Promise<{ experience: ExperiencePayload[] }>;
}

export async function updateExperience(experience: ExperiencePayload[]) {
  const res = await fetch(getUrl("profile/experience"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ experience }),
  });
  if (!res.ok) throw new Error(`PUT /profile/experience failed: ${res.status}`);
  return res.json() as Promise<{ experience: ExperiencePayload[] }>;
}

export async function deleteExperienceEntry(id: string) {
  const res = await fetch(getUrl(`profile/experience/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE /profile/experience/${id} failed: ${res.status}`);
}

/* ── Courses ── */

export type CoursePayload = {
  id?: string | null;
  title: string;
  provider: string;
  completionDate: string;
  certificateUrl: string;
};

export async function getCourses() {
  const res = await fetch(getUrl("profile/courses"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/courses failed: ${res.status}`);
  return res.json() as Promise<{ courses: CoursePayload[] }>;
}

export async function updateCourses(courses: CoursePayload[]) {
  const res = await fetch(getUrl("profile/courses"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ courses }),
  });
  if (!res.ok) throw new Error(`PUT /profile/courses failed: ${res.status}`);
  return res.json() as Promise<{ courses: CoursePayload[] }>;
}

export async function deleteCourseEntry(id: string) {
  const res = await fetch(getUrl(`profile/courses/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE /profile/courses/${id} failed: ${res.status}`);
}

/* ── Volunteering ── */

export type VolunteeringPayload = {
  id?: string | null;
  organization: string;
  role: string;
  period: string;
  description: string;
};

export async function getVolunteering() {
  const res = await fetch(getUrl("profile/volunteering"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/volunteering failed: ${res.status}`);
  return res.json() as Promise<{ volunteering: VolunteeringPayload[] }>;
}

export async function updateVolunteering(volunteering: VolunteeringPayload[]) {
  const res = await fetch(getUrl("profile/volunteering"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ volunteering }),
  });
  if (!res.ok) throw new Error(`PUT /profile/volunteering failed: ${res.status}`);
  return res.json() as Promise<{ volunteering: VolunteeringPayload[] }>;
}

export async function deleteVolunteeringEntry(id: string) {
  const res = await fetch(getUrl(`profile/volunteering/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE /profile/volunteering/${id} failed: ${res.status}`);
}

/* ── Certifications ── */

export type CertificationPayload = {
  id?: string | null;
  name: string;
  organization: string;
  issueMonth: string;
  issueYear: string;
  expirationMonth: string;
  expirationYear: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
};

export async function getCertifications() {
  const res = await fetch(getUrl("profile/certifications"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/certifications failed: ${res.status}`);
  return res.json() as Promise<{ certifications: CertificationPayload[] }>;
}

export async function updateCertifications(certifications: CertificationPayload[]) {
  const res = await fetch(getUrl("profile/certifications"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ certifications }),
  });
  if (!res.ok) throw new Error(`PUT /profile/certifications failed: ${res.status}`);
  return res.json() as Promise<{ certifications: CertificationPayload[] }>;
}

export async function deleteCertificationEntry(id: string) {
  const res = await fetch(getUrl(`profile/certifications/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE /profile/certifications/${id} failed: ${res.status}`);
}

/* ── Languages ── */

export type LanguagePayload = {
  language: string;
  proficiency: "native" | "fluent" | "intermediate" | "basic";
};

/* ── Projects ── */

export type ProjectPayload = {
  id?: string | null;
  name: string;
  description: string;
  repoUrl: string;
  deploymentUrl: string;
  topTechnology: string;
};

export async function getProjects() {
  const res = await fetch(getUrl("profile/projects"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/projects failed: ${res.status}`);
  return res.json() as Promise<{ success?: boolean; projects: ProjectPayload[] }>;
}

export async function updateProjects(projects: ProjectPayload[]) {
  const res = await fetch(getUrl("profile/projects"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ projects }),
  });
  if (!res.ok) throw new Error(`PUT /profile/projects failed: ${res.status}`);
  return res.json() as Promise<{ success?: boolean; projects: ProjectPayload[] }>;
}

export async function deleteProjectEntry(id: string) {
  const res = await fetch(getUrl(`profile/projects/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok && res.status !== 204) throw new Error(`DELETE /profile/projects/${id} failed: ${res.status}`);
}

export async function getLanguages() {
  const res = await fetch(getUrl("profile/languages"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/languages failed: ${res.status}`);
  return res.json() as Promise<{ success: boolean; languages: LanguagePayload[] }>;
}

export async function updateLanguages(languages: LanguagePayload[]) {
  const res = await fetch(getUrl("profile/languages"), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ languages }),
  });
  if (!res.ok) throw new Error(`POST /profile/languages failed: ${res.status}`);
  return res.json() as Promise<{ success: boolean; languages: LanguagePayload[] }>;
}

/* ── Military Service ── */

export type MilitaryPayload = {
  status: 'Completed' | 'Exempted' | 'Postponed';
};

export async function getMilitary() {
  const res = await fetch(getUrl("profile/military"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/military failed: ${res.status}`);
  return res.json() as Promise<{ success: boolean; military: MilitaryPayload | null }>;
}

export async function updateMilitary(status: 'Completed' | 'Exempted' | 'Postponed') {
  const res = await fetch(getUrl("profile/military"), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error(`POST /profile/military failed: ${res.status}`);
  return res.json() as Promise<{ success: boolean; military: MilitaryPayload }>;
}

/* ── Rank ── */

export type RankResponse = {
  completedTasks: number;
  currentRank: { name: string; tasksRequired: number; tier: number };
  nextRank: { name: string; tasksRequired: number; tier: number } | null;
  progress: number;
};

export async function getRank() {
  const res = await fetch(getUrl("profile/rank"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/rank failed: ${res.status}`);
  return res.json() as Promise<RankResponse>;
}

export async function incrementRank() {
  const res = await fetch(getUrl("profile/rank/increment"), {
    method: "POST",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(`POST /profile/rank/increment failed: ${res.status}`);
  return res.json() as Promise<RankResponse>;
}

export async function resetRank() {
  const res = await fetch(getUrl("profile/rank/reset"), {
    method: "POST",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(`POST /profile/rank/reset failed: ${res.status}`);
  return res.json() as Promise<RankResponse>;
}
export async function updatePassword(data: { currentPassword: string; newPassword: string }) {
  const res = await fetch(getUrl("auth/update-password"), {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Password update failed: ${res.status}`);
  }
  return res.json();
}

/* ── Badges ── */

export async function getBadges() {
  const res = await fetch(getUrl("profile/badges"), { headers: authHeaders() });
  if (!res.ok) throw new Error(`GET /profile/badges failed: ${res.status}`);
  return res.json() as Promise<{ success: boolean; badges: any[] }>;
}
