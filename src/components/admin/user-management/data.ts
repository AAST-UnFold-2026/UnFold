import { UserStatus } from "./StatusBadge";

/* ── Student ── */
export interface Student {
  id: string;
  type: "student";
  initials: string;
  avatarColor: string;
  name: string;
  email: string;
  university: string;
  year: string;
  skills: string[];
  projectsCount: number;
  status: UserStatus;
  cv?: string;
  portfolio?: string;
  projects?: { title: string; description: string }[];
}

/* ── Company ── */
export interface Company {
  id: string;
  type: "company";
  initials: string;
  avatarColor: string;
  name: string;
  email: string;
  industry: string;
  description: string;
  website?: string;
  tasksPosted: number;
  status: UserStatus;
}

export type User = Student | Company;


