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

/* ── Mock Data ── */
export const MOCK_STUDENTS: Student[] = [
  {
    id: "s1", type: "student", initials: "NH", avatarColor: "#7c3aed",
    name: "Nour Eldeen Hassan", email: "nour@auc.egypt.edu",
    university: "AUC", year: "3rd Year",
    skills: ["React", "Figma", "UI/UX"], projectsCount: 3, status: "Pending",
    cv: "#", portfolio: "https://github.com",
    projects: [
      { title: "E-commerce Dashboard", description: "A fully responsive admin dashboard." },
      { title: "Design System", description: "Component library built with Figma tokens." },
    ],
  },
  {
    id: "s2", type: "student", initials: "SA", avatarColor: "#0ea5e9",
    name: "Sara Mohamed Ali", email: "sara.ali@guc.edu.eg",
    university: "GUC", year: "4th Year",
    skills: ["Python", "ML", "Data Science"], projectsCount: 2, status: "Approved",
    cv: "#", portfolio: "https://github.com",
    projects: [{ title: "Sentiment Analyzer", description: "NLP model for Arabic text." }],
  },
  {
    id: "s3", type: "student", initials: "AK", avatarColor: "#ef4444",
    name: "Ahmed Karim", email: "ahmed.k@eng.cu.edu.eg",
    university: "Cairo University", year: "2nd Year",
    skills: ["JavaScript", "Node.js"], projectsCount: 1, status: "Rejected",
    cv: "#",
  },
  {
    id: "s4", type: "student", initials: "LT", avatarColor: "#22c55e",
    name: "Layla Taha", email: "layla@alexu.edu.eg",
    university: "Alexandria University", year: "4th Year",
    skills: ["Flutter", "Firebase", "Mobile"], projectsCount: 4, status: "Approved",
    cv: "#", portfolio: "https://github.com",
    projects: [
      { title: "Delivery Tracker", description: "Flutter app with real-time Firebase tracking." },
      { title: "Auth Module", description: "Reusable auth with Firebase and Google sign-in." },
    ],
  },
  {
    id: "s5", type: "student", initials: "OS", avatarColor: "#f59e0b",
    name: "Omar Sherif", email: "omar.s@msa.edu.eg",
    university: "MSA", year: "3rd Year",
    skills: ["SQL", "Database", "System Design"], projectsCount: 2, status: "Suspended",
    cv: "#",
  },
  {
    id: "s6", type: "student", initials: "MF", avatarColor: "#a855f7",
    name: "Mariam Fathy", email: "mariam@nile.edu.eg",
    university: "Nile University", year: "1st Year",
    skills: ["HTML", "CSS"], projectsCount: 0, status: "Pending",
    cv: "#",
  },
  {
    id: "s7", type: "student", initials: "YG", avatarColor: "#14b8a6",
    name: "Youssef Gamal", email: "y.gamal@eng.cu.edu.eg",
    university: "Cairo University", year: "4th Year",
    skills: ["TypeScript", "React", "CSS"], projectsCount: 5, status: "Approved",
    cv: "#", portfolio: "https://github.com",
    projects: [
      { title: "Job Board", description: "A full-stack job listing platform." },
      { title: "Chat App", description: "Real-time chat with WebSockets." },
      { title: "Portfolio Builder", description: "Drag-and-drop portfolio creator." },
    ],
  },
  {
    id: "s8", type: "student", initials: "DM", avatarColor: "#ec4899",
    name: "Dina Mahmoud", email: "dina.m@auc.egypt.edu",
    university: "AUC", year: "2nd Year",
    skills: ["Java", "Spring Boot", "REST API"], projectsCount: 1, status: "Pending",
    cv: "#",
  },
  {
    id: "s9", type: "student", initials: "KA", avatarColor: "#6366f1",
    name: "Khaled Ashraf", email: "k.ashraf@guc.edu.eg",
    university: "GUC", year: "3rd Year",
    skills: ["C++", "Algorithms", "Competitive"], projectsCount: 3, status: "Approved",
    cv: "#", portfolio: "https://github.com",
  },
  {
    id: "s10", type: "student", initials: "RI", avatarColor: "#0891b2",
    name: "Rana Ibrahim", email: "rana@alexu.edu.eg",
    university: "Alexandria University", year: "4th Year",
    skills: ["DevOps", "Docker", "Kubernetes"], projectsCount: 2, status: "Rejected",
    cv: "#",
  },
];

export const MOCK_COMPANIES: Company[] = [
  {
    id: "c1", type: "company", initials: "TN", avatarColor: "#0ea5e9",
    name: "TechNova Ltd", email: "hr@technova.io",
    industry: "Technology",
    description: "We build SaaS products for global enterprises, specializing in AI-driven analytics.",
    website: "https://technova.io",
    tasksPosted: 12, status: "Pending",
  },
  {
    id: "c2", type: "company", initials: "PM", avatarColor: "#f59e0b",
    name: "Pixel Masters", email: "jobs@pixelmasters.com",
    industry: "Media",
    description: "Creative design agency focused on branding, motion graphics, and digital experiences.",
    website: "https://pixelmasters.com",
    tasksPosted: 8, status: "Rejected",
  },
  {
    id: "c3", type: "company", initials: "CS", avatarColor: "#22c55e",
    name: "CloudSoft", email: "talent@cloudsoft.dev",
    industry: "Technology",
    description: "Cloud infrastructure company providing scalable backend solutions.",
    website: "https://cloudsoft.dev",
    tasksPosted: 15, status: "Approved",
  },
  {
    id: "c4", type: "company", initials: "SI", avatarColor: "#ef4444",
    name: "Secure.io", email: "careers@secure.io",
    industry: "Technology",
    description: "Cybersecurity startup specializing in penetration testing and threat intelligence.",
    website: "https://secure.io",
    tasksPosted: 5, status: "Approved",
  },
  {
    id: "c5", type: "company", initials: "FM", avatarColor: "#8b5cf6",
    name: "FinMark Capital", email: "hr@finmark.eg",
    industry: "Finance",
    description: "Fintech company building next-gen payment solutions for MENA markets.",
    website: "https://finmark.eg",
    tasksPosted: 3, status: "Pending",
  },
  {
    id: "c6", type: "company", initials: "AL", avatarColor: "#14b8a6",
    name: "Algorithmia", email: "join@algorithmia.ai",
    industry: "Technology",
    description: "AI & machine learning consultancy building custom models for enterprises.",
    website: "https://algorithmia.ai",
    tasksPosted: 9, status: "Suspended",
  },
  {
    id: "c7", type: "company", initials: "HB", avatarColor: "#f43f5e",
    name: "HealthBridge", email: "work@healthbridge.co",
    industry: "Healthcare",
    description: "Digital health platform connecting patients with certified healthcare providers.",
    website: "https://healthbridge.co",
    tasksPosted: 4, status: "Approved",
  },
  {
    id: "c8", type: "company", initials: "ED", avatarColor: "#f97316",
    name: "EduPath", email: "talent@edupath.io",
    industry: "Education",
    description: "EdTech startup building adaptive learning experiences for K-12 students.",
    website: "https://edupath.io",
    tasksPosted: 6, status: "Pending",
  },
];
