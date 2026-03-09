// src/interfaces/profile.interface.ts

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "student" | "admin" | "company" | "hr" | "mentor" | "employee";
  status: "active" | "inactive" | "suspended";
  profileImage?: string;
  bio?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  bio?: string;
  profileImage?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
}

export interface Education {
  id: string;
  institution: string;
  field: string;
  period: string;
  description?: string;
  gpa?: string;
  activities?: string[];
  createdAt?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description?: string;
  skills?: string[];
  responsibilities?: string[];
  createdAt?: string;
}

export interface Skill {
  id: string;
  name: string;
  level?: "beginner" | "intermediate" | "advanced" | "expert";
  endorsements?: number;
  createdAt?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  createdAt?: string;
}

export interface Volunteering {
  id: string;
  organization: string;
  position: string;
  cause: string;
  period: string;
  description?: string;
  createdAt?: string;
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  completionDate: string;
  certificateUrl?: string;
  skills?: string[];
  createdAt?: string;
}

export interface Extracurricular {
  id: string;
  title: string;
  organization: string;
  period: string;
  description?: string;
  role?: string;
  createdAt?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies?: string[];
  link?: string;
  githubLink?: string;
  image?: string;
  isPublic: boolean;
  startDate?: string;
  endDate?: string;
  createdAt?: string;
}

export interface Resume {
  id: string;
  userId: string;
  fileUrl: string;
  fileName: string;
  uploadDate: string;
  isDefault: boolean;
}

export interface ProfileCompletion {
  total: number;
  completed: number;
  percentage: number;
  sections: {
    education: boolean;
    experience: boolean;
    skills: boolean;
    certifications: boolean;
    volunteering: boolean;
    courses: boolean;
    extracurriculars: boolean;
    privateProjects: boolean;
    publicProjects: boolean;
  };
}

export interface StudentProfile {
  user: User;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  certifications: Certification[];
  volunteering: Volunteering[];
  courses: Course[];
  extracurriculars: Extracurricular[];
  projects: Project[];
  resumes: Resume[];
  completion: ProfileCompletion;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}