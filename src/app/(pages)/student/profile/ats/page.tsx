"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useReactToPrint } from "react-to-print";
import {
  ArrowLeft,
  Download,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Briefcase,
  GraduationCap,
  Award,
  Zap,
  ChevronDown,
  ChevronUp,
  Eye,
  ExternalLink,
  Link2,
  Target,
  BarChart3,
  Shield,
  Clock,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import {
  getProfile,
  getSkills as apiGetSkills,
  getEducation as apiGetEducation,
  getExperience as apiGetExperience,
  getCertifications as apiGetCertifications,
  getLanguages as apiGetLanguages,
  getMilitary as apiGetMilitary,
  getVolunteering as apiGetVolunteering,
  getProjects as apiGetProjects,
  updateProjects as apiUpdateProjects,
  VolunteeringPayload,
} from "@/services/profile.services";

/* ────────────────────── Types ────────────────────── */
type EducationEntry = { school: string; degree: string; fieldOfStudy: string; startMonth: string; startYear: string; endMonth: string; endYear: string; grade: string; activities: string; description: string; skills: string[] };
type ExperienceEntry = { company: string; role: string; employmentType: string; location: string; startMonth: string; startYear: string; endMonth: string; endYear: string; description: string; skills: string[] };
type CertificationEntry = { name: string; organization: string; issueMonth: string; issueYear: string; expirationMonth: string; expirationYear: string; credentialId: string; credentialUrl: string; skills: string[] };
type MilitaryEntry = { branch: string; rank: string; role?: string; startMonth: string; startYear: string; endMonth?: string; endYear?: string; description?: string };
type LanguageEntry = { language: string; proficiency: "native" | "fluent" | "intermediate" | "basic" };
type VolunteeringEntry = VolunteeringPayload;
type GitHubProjectEntry = {
  name: string;
  description: string;
  repoUrl: string;
  deploymentUrl: string;
  topTechnology: string;
};

type GitHubFetchDebug = {
  ok: boolean;
  step: "input" | "profile-fetch" | "parse-pinned" | "repo-fetch" | "done";
  message: string;
  username?: string;
  hasToken: boolean;
  profileStatus?: number;
  pinnedCount?: number;
  projectsCount?: number;
  rateLimited?: boolean;
};

function sanitizeProjects(input: unknown): GitHubProjectEntry[] {
  if (!Array.isArray(input)) return [];

  return input
    .map((item) => {
      const record = (item ?? {}) as Record<string, unknown>;
      return {
        name: String(record.name ?? "").trim(),
        description: String(record.description ?? "").trim(),
        repoUrl: String(record.repoUrl ?? "").trim(),
        deploymentUrl: String(record.deploymentUrl ?? "").trim(),
        topTechnology: String(record.topTechnology ?? "").trim(),
      };
    })
    .filter((project) => project.name.length > 0 && project.repoUrl.length > 0);
}

function projectsEqual(a: GitHubProjectEntry[], b: GitHubProjectEntry[]): boolean {
  if (a.length !== b.length) return false;
  return JSON.stringify(a) === JSON.stringify(b);
}

function normalizeGitHubInput(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.)?(githup|gitub|githb|githbub)\.com\//i, "github.com/")
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "");
}

function extractGitHubUsername(raw: string): string {
  const normalized = normalizeGitHubInput(raw);
  const withoutAt = normalized.replace(/^@/, "");

  if (/^github\.com\//i.test(withoutAt)) {
    const value = withoutAt.replace(/^github\.com\//i, "").split("/").filter(Boolean)[0] ?? "";
    return value.replace(/^@/, "").trim();
  }

  if (/^[a-zA-Z0-9-]+$/.test(withoutAt)) {
    return withoutAt;
  }

  const firstPart = withoutAt.split("/").filter(Boolean)[0] ?? "";
  if (/^[a-zA-Z0-9-]+$/.test(firstPart)) {
    return firstPart;
  }

  return "";
}

function getGitHubProfileUrl(raw: string): string {
  const username = extractGitHubUsername(raw);
  return username ? `https://github.com/${username}` : "";
}

interface ProfileData {
  username: string;
  firstName: string;
  lastName: string;
  title: string;
  bio: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  skills: string[];
  languages: LanguageEntry[];
  projects: GitHubProjectEntry[];
  military: MilitaryEntry[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  certifications: CertificationEntry[];
  volunteering: VolunteeringEntry[];
}

/* ────────────────────── Helpers ────────────────────── */
/** Split description into bullet points (by newline, dash, or •) */
function toBullets(desc: string): string[] {
  if (!desc) return [];
  return desc
    .split(/\n|(?:^|\n)\s*[-•]\s*/g)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Check if cert is expired */
function isCertExpired(cert: CertificationEntry): boolean {
  if (!cert.expirationYear) return false;
  const expDate = new Date(
    parseInt(cert.expirationYear),
    cert.expirationMonth ? new Date(`${cert.expirationMonth} 1`).getMonth() : 11
  );
  return expDate < new Date();
}

/** Keyword density: count how many target keywords appear in the resume text */
function analyzeKeywords(data: ProfileData): { found: string[]; missing: string[]; density: number } {
  const allText = [
    data.bio,
    ...data.skills,
    ...data.experience.flatMap((e) => [e.role, e.description, e.company, ...e.skills]),
    ...data.education.flatMap((e) => [e.degree, e.fieldOfStudy, ...e.skills]),
    ...data.certifications.flatMap((c) => [c.name, c.organization, ...c.skills]),
    ...data.projects.flatMap((p) => [p.name, p.description, p.topTechnology]),
  ].join(" ").toLowerCase();

  // Common ATS power keywords companies look for
  const targetKeywords = [
    ...data.skills.map((s) => s.toLowerCase()),
    ...data.experience.flatMap((e) => e.skills.map((s) => s.toLowerCase())),
    ...data.certifications.flatMap((c) => c.skills.map((s) => s.toLowerCase())),
  ];
  const unique = [...new Set(targetKeywords)].filter(Boolean);
  const found = unique.filter((kw) => allText.includes(kw));
  const missing = unique.filter((kw) => !allText.includes(kw));
  const density = unique.length > 0 ? Math.round((found.length / unique.length) * 100) : 0;
  return { found, missing, density };
}

/* ────────────────────── ATS Tips (Advanced) ────────────────────── */
function getAtsTips(data: ProfileData): { type: "success" | "warning" | "tip"; text: string; category: string }[] {
  const tips: { type: "success" | "warning" | "tip"; text: string; category: string }[] = [];

  /* ── Contact & Header ── */
  if (data.email) tips.push({ type: "success", text: "Contact email is provided.", category: "Contact" });
  else tips.push({ type: "warning", text: "Add a contact email — ATS requires it to route your application.", category: "Contact" });
  if (data.phone) tips.push({ type: "success", text: "Phone number is present — recruiters need this for callbacks.", category: "Contact" });
  else tips.push({ type: "warning", text: "Add a phone number — 95% of recruiters filter by contact completeness.", category: "Contact" });
  if (data.linkedin) tips.push({ type: "success", text: "LinkedIn URL included — HR teams cross-reference this.", category: "Contact" });
  else tips.push({ type: "warning", text: "Add your LinkedIn URL — 87% of recruiters check LinkedIn profiles.", category: "Contact" });
  if (data.github) tips.push({ type: "success", text: "GitHub profile linked — great for technical credibility.", category: "Contact" });
  if (data.projects.length > 0) tips.push({ type: "success", text: `${data.projects.length} pinned GitHub projects imported with links and technologies.`, category: "Portfolio" });
  else if (data.github) tips.push({ type: "warning", text: "No pinned GitHub projects detected. Pin your strongest repos to boost ATS trust.", category: "Portfolio" });
  if (data.location) tips.push({ type: "success", text: "Location specified — helps match with geo-based job filters.", category: "Contact" });

  /* ── Summary ── */
  if (data.bio && data.bio.length > 80) tips.push({ type: "success", text: "Professional summary is well-written — strong keyword density area.", category: "Summary" });
  else if (data.bio && data.bio.length > 30) tips.push({ type: "warning", text: "Summary is too short — expand to 2-3 sentences with role-specific keywords.", category: "Summary" });
  else tips.push({ type: "warning", text: "Add a professional summary. ATS weights the top section heavily for keyword matching.", category: "Summary" });

  /* ── Experience ── */
  if (data.experience.length >= 2) tips.push({ type: "success", text: `${data.experience.length} experience entries — meets most job requirements.`, category: "Experience" });
  else if (data.experience.length === 1) tips.push({ type: "warning", text: "Only 1 experience entry — add internships, freelance, or volunteer work.", category: "Experience" });
  else tips.push({ type: "warning", text: "No work experience listed — this is a critical gap for ATS ranking.", category: "Experience" });

  const descWithBullets = data.experience.filter((e) => e.description && e.description.includes("\n")).length;
  const descWithMetrics = data.experience.filter((e) => e.description && /\d+%|\d+x|\$\d+/i.test(e.description)).length;
  if (descWithBullets === data.experience.length && data.experience.length > 0) tips.push({ type: "success", text: "All experience entries use bullet points — ATS-friendly format.", category: "Experience" });
  else if (data.experience.some((e) => e.description && !e.description.includes("\n"))) tips.push({ type: "warning", text: "Use bullet points in experience descriptions — ATS parses them better than paragraphs.", category: "Experience" });
  if (descWithMetrics > 0) tips.push({ type: "success", text: `${descWithMetrics} entries include quantified metrics — recruiters prioritize measurable impact.`, category: "Experience" });
  else if (data.experience.length > 0) tips.push({ type: "warning", text: "Add metrics to descriptions: \"Reduced load time by 40%\" or \"Managed $50K budget\".", category: "Experience" });
  if (data.experience.some((e) => !e.description)) tips.push({ type: "warning", text: "Some experience entries have no description — ATS can't score empty sections.", category: "Experience" });
  if (data.experience.some((e) => e.skills.length > 0)) tips.push({ type: "success", text: "Skills tagged to experience entries — boosts keyword relevance score.", category: "Experience" });

  /* ── Skills ── */
  if (data.skills.length >= 10) tips.push({ type: "success", text: `${data.skills.length} skills listed — strong keyword coverage for ATS matching.`, category: "Skills" });
  else if (data.skills.length >= 5) tips.push({ type: "warning", text: `${data.skills.length} skills listed — aim for 10-15 to maximize ATS keyword hits.`, category: "Skills" });
  else tips.push({ type: "warning", text: "Too few skills listed — ATS compares your skills against the job description. Add at least 8-10.", category: "Skills" });

  /* ── Education ── */
  if (data.education.length >= 1) tips.push({ type: "success", text: "Education section is complete.", category: "Education" });
  else tips.push({ type: "warning", text: "No education entries — many ATS systems auto-reject without a degree.", category: "Education" });
  if (data.education.some((e) => e.grade)) tips.push({ type: "success", text: "GPA included — good signal for recent graduates.", category: "Education" });
  if (data.education.some((e) => e.activities)) tips.push({ type: "success", text: "Activities listed in education — shows leadership & engagement.", category: "Education" });

  /* ── Certifications ── */
  if (data.certifications.length >= 2) tips.push({ type: "success", text: `${data.certifications.length} certifications — verified expertise signals strongly to ATS.`, category: "Certifications" });
  else if (data.certifications.length === 1) tips.push({ type: "success", text: "1 certification listed — consider adding more from your field.", category: "Certifications" });
  else tips.push({ type: "warning", text: "No certifications listed — they directly match ATS \"required certifications\" filters.", category: "Certifications" });

  const certsWithUrl = data.certifications.filter((c) => c.credentialUrl).length;
  const certsWithId = data.certifications.filter((c) => c.credentialId).length;
  if (certsWithUrl > 0) tips.push({ type: "success", text: `${certsWithUrl} cert(s) have verification links — HR can verify instantly.`, category: "Certifications" });
  else if (data.certifications.length > 0) tips.push({ type: "warning", text: "Add credential URLs to certifications — recruiters verify credentials online.", category: "Certifications" });
  if (certsWithId > 0) tips.push({ type: "success", text: `${certsWithId} cert(s) have credential IDs — adds authenticity.`, category: "Certifications" });
  const expiredCerts = data.certifications.filter(isCertExpired);
  if (expiredCerts.length > 0) tips.push({ type: "warning", text: `${expiredCerts.length} certification(s) appear expired — renew or remove to avoid red flags.`, category: "Certifications" });
  const certsWithSkills = data.certifications.filter((c) => c.skills.length > 0).length;
  if (certsWithSkills > 0) tips.push({ type: "success", text: `${certsWithSkills} cert(s) have associated skills — reinforces keyword density.`, category: "Certifications" });

  /* ── Volunteering ── */
  if (data.volunteering.length >= 1) tips.push({ type: "success", text: `${data.volunteering.length} volunteering entry(ies) — demonstrates community engagement & social impact.`, category: "Volunteering" });
  if (data.volunteering.length > 0 && data.experience.length < 2) tips.push({ type: "success", text: "Volunteering entries strengthen your profile when work experience is limited.", category: "Volunteering" });

  /* ── Pro Tips ── */
  tips.push({ type: "tip", text: "Use action verbs: Built, Led, Developed, Improved, Delivered, Designed, Architected.", category: "Formatting" });
  tips.push({ type: "tip", text: "Quantify achievements: \"Improved load time by 40%\" beats \"Improved performance\".", category: "Formatting" });
  tips.push({ type: "tip", text: "Mirror keywords from the job posting — ATS scores by keyword match percentage.", category: "Strategy" });
  tips.push({ type: "tip", text: "Keep resume to 1 page for < 5 years experience, 2 pages for 5-15 years.", category: "Formatting" });
  tips.push({ type: "tip", text: "Avoid headers/footers — most ATS parsers skip them, losing critical contact info.", category: "Formatting" });
  tips.push({ type: "tip", text: "Use standard section titles: \"Experience\", \"Education\", \"Skills\" — ATS expects them.", category: "Strategy" });
  tips.push({ type: "tip", text: "Include the exact job title from the posting in your summary or experience.", category: "Strategy" });

  return tips;
}

/* ────────────────────── Template 1: FAANG/Google Style (Industry Standard) ────────────────────── */
function ClassicTemplate({ data }: { data: ProfileData }) {
  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: "'Calibri', 'Arial', sans-serif" }}>
      {/* Header - Clean, simple, professional */}
      <div className="border-b border-black pb-2 mb-4">
        <h1 className="text-[28px] font-bold tracking-wide uppercase text-center">{(data.firstName + " " + data.lastName).trim() || "Your Name"}</h1>
        {(data.title || data.experience[0]?.role) && (
          <p className="text-center text-[13px] text-gray-600 font-normal tracking-[0.06em] mt-1">{data.title || data.experience[0].role}</p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mt-2 text-[11px] text-gray-600">
          {data.email && <span className="flex items-center gap-1"><Mail size={10} className="inline-block" />{data.email}</span>}
          {data.phone && <><span className="text-gray-400">|</span><span className="flex items-center gap-1"><Phone size={10} className="inline-block" />{data.phone}</span></> }
          {data.linkedin && <><span className="text-gray-400">|</span><a href={data.linkedin.startsWith("http") ? data.linkedin : `https://${data.linkedin}`} className="flex items-center gap-1 underline text-blue-700 hover:text-blue-900"><Linkedin size={10} className="inline-block" />linkedin.com/{data.linkedin.split("/").pop()}</a></> }
          {data.github && <><span className="text-gray-400">|</span><a href={getGitHubProfileUrl(data.github) || "#"} className="flex items-center gap-1 underline text-blue-700 hover:text-blue-900"><Github size={10} className="inline-block" />github.com/{extractGitHubUsername(data.github) || data.github}</a></> }
        </div>
      </div>

      {/* Summary */}
      {data.bio && (
        <div className="mb-5">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-2">Professional Summary</h2>
          <p className="text-[11.5px] leading-[1.6] text-gray-700">{data.bio}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-3">Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-[12px]">{exp.role}</span>
                  {exp.company && <span className="text-[11.5px] text-gray-600"> — {exp.company}</span>}
                </div>
                <span className="text-[10.5px] text-gray-500 shrink-0 ml-4">
                  {exp.startMonth} {exp.startYear} – {exp.endMonth ? `${exp.endMonth} ${exp.endYear}` : "Present"}
                </span>
              </div>
              {exp.location && <p className="text-[10.5px] text-gray-500">{exp.location} · {exp.employmentType}</p>}
              {exp.description && (
                <ul className="mt-1.5 space-y-0.5">
                  {toBullets(exp.description).map((bullet, j) => (
                    <li key={j} className="text-[11px] leading-normal text-gray-700 flex gap-1.5">
                      <span className="shrink-0 mt-1.25 h-1 w-1 rounded-full bg-gray-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {exp.skills.length > 0 && <p className="text-[10px] text-gray-500 mt-1"><span className="font-semibold">Key Skills:</span> {exp.skills.join(", ")}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-3">Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-[12px]">{edu.school}</span>
                </div>
                <span className="text-[10.5px] text-gray-500 shrink-0 ml-4">
                  {edu.startYear} – {edu.endYear}
                </span>
              </div>
              <p className="text-[11px] text-gray-600">{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}</p>
              {edu.grade && <p className="text-[10.5px] text-gray-500">GPA: {edu.grade}</p>}
              {edu.activities && <p className="text-[10.5px] text-gray-500"><span className="font-semibold">Activities:</span> {edu.activities}</p>}
              {edu.description && <p className="text-[10.5px] text-gray-500 mt-0.5">{edu.description}</p>}
              {edu.skills.length > 0 && <p className="text-[10px] text-gray-500 mt-0.5"><span className="font-semibold">Relevant Skills:</span> {edu.skills.join(", ")}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-2">Technical Skills</h2>
          <p className="text-[11px] leading-[1.7] text-gray-700">{data.skills.join("  ·  ")}</p>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-2">Projects</h2>
          {data.projects.map((project, i) => (
            <div key={`${project.repoUrl}-${i}`} className="mb-2.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href={project.repoUrl} className="text-[11.5px] font-bold text-blue-700 underline">{project.name}</a>
              </div>
              {project.description && <p className="mt-0.5 text-[10.5px] leading-[1.5] text-gray-600">{project.description}</p>}
              {project.topTechnology && <p className="mt-0.5 text-[10px] font-bold text-gray-700">Technologies used: <span className="font-semibold">{project.topTechnology}</span></p>}
              <div className="mt-0.5 flex items-center gap-2 text-[10px] text-gray-500">
                {project.deploymentUrl && <><span>•</span><a href={project.deploymentUrl} className="underline">Live Demo</a></>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Military */}
      {data.military.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-3">Military Service</h2>
          {data.military.map((mil, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-[12px]">{mil.rank}{mil.role ? ` — ${mil.role}` : ""}</span>
                </div>
                <span className="text-[10.5px] text-gray-500 shrink-0 ml-4">
                  {mil.startMonth} {mil.startYear} – {mil.endMonth ? `${mil.endMonth} ${mil.endYear}` : "Present"}
                </span>
              </div>
              <p className="text-[11px] text-gray-600">{mil.branch}</p>
              {mil.description && <p className="text-[10.5px] text-gray-600 mt-1">{mil.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-3">Licenses & Certifications</h2>
          {data.certifications.map((cert, i) => (
            <div key={i} className="mb-2.5">
              <div className="flex items-baseline gap-1">
                <span className="font-bold text-[12px]">{cert.name}</span>
                <span className="text-[11px] text-gray-600"> — {cert.organization}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 text-[10px] text-gray-500">
                {cert.issueYear && <span>Issued {cert.issueMonth} {cert.issueYear}</span>}
                {cert.expirationYear && (
                  <span className={isCertExpired(cert) ? "text-red-500 font-medium" : ""}>
                    {isCertExpired(cert) ? "Expired" : "Expires"} {cert.expirationMonth} {cert.expirationYear}
                  </span>
                )}
                {cert.credentialId && <span>ID: {cert.credentialId}</span>}
              </div>
              {cert.credentialUrl && (
                <a href={cert.credentialUrl} className="inline-flex items-center gap-1 text-[10px] text-blue-700 underline hover:text-blue-900 mt-0.5">
                  <ExternalLink className="h-2.5 w-2.5" />Verify Credential
                </a>
              )}
              {cert.skills.length > 0 && <p className="text-[9.5px] text-gray-400 mt-0.5">Skills: {cert.skills.join(", ")}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Volunteering */}
      {data.volunteering.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-3">Volunteering</h2>
          {data.volunteering.map((vol, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-[12px]">{vol.role}</span>
                  {vol.organization && <span className="text-[11.5px] text-gray-600"> — {vol.organization}</span>}
                </div>
                <span className="text-[10.5px] text-gray-500 shrink-0 ml-4">{vol.period}</span>
              </div>
              {vol.description && <p className="text-[10.5px] text-gray-600 mt-1">{vol.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <div>
          <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] border-b border-gray-300 pb-1 mb-2">Languages</h2>
          <p className="text-[11px] leading-[1.7] text-gray-700">{data.languages.map(l => `${l.language} (${l.proficiency})`).join("  ·  ")}</p>
        </div>
      )}
    </div>
  );
}

/* ────────────────────── Template 2: Modern ────────────────────── */
function ModernTemplate({ data }: { data: ProfileData }) {
  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: "'Inter', 'Helvetica Neue', sans-serif" }}>
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-[26px] font-extrabold text-[#2d2d7f]">{(data.firstName + " " + data.lastName).trim() || "Your Name"}</h1>
        {(data.title || data.experience[0]?.role) && (
          <p className="text-[13px] font-semibold text-[#6366f1] mt-0.5 tracking-wide">{data.title || data.experience[0].role}</p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-[11px] text-gray-500">
          {data.email && <span className="flex items-center gap-1"><Mail size={10} className="inline-block" />{data.email}</span>}
          {data.phone && <><span className="text-gray-300">|</span><span className="flex items-center gap-1"><Phone size={10} className="inline-block" />{data.phone}</span></>}
          {data.linkedin && <><span className="text-gray-300">|</span><a href={data.linkedin.startsWith("http") ? data.linkedin : `https://${data.linkedin}`} className="flex items-center gap-1 underline text-[#6366f1] hover:text-[#4f46e5]"><Linkedin size={10} className="inline-block" />linkedin.com/{data.linkedin.split("/").pop()}</a></>}
          {data.github && <><span className="text-gray-300">|</span><a href={getGitHubProfileUrl(data.github) || "#"} className="flex items-center gap-1 underline text-[#6366f1] hover:text-[#4f46e5]"><Github size={10} className="inline-block" />github.com/{extractGitHubUsername(data.github) || data.github}</a></>}
        </div>
        <div className="h-0.75 w-full bg-linear-to-r from-[#6366f1] to-[#a855f7] rounded-full mt-3" />
      </div>

      {/* Summary */}
      {data.bio && (
        <div className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-1.5">Summary</h2>
          <p className="text-[11.5px] leading-[1.65] text-gray-700">{data.bio}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-2.5">Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="mb-4 pl-3 border-l-2 border-[#e0e0ff]">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-[12px] text-gray-900">{exp.role}</span>
                  {exp.company && <span className="text-[11.5px] text-[#6366f1]"> @ {exp.company}</span>}
                </div>
                <span className="text-[10px] text-gray-400 shrink-0 ml-3 font-medium">
                  {exp.startMonth?.slice(0, 3)} {exp.startYear} – {exp.endMonth ? `${exp.endMonth?.slice(0, 3)} ${exp.endYear}` : "Present"}
                </span>
              </div>
              {exp.location && <p className="text-[10px] text-gray-400 mt-0.5">{exp.location} · {exp.employmentType}</p>}
              {exp.description && (
                <ul className="mt-1.5 space-y-0.5">
                  {toBullets(exp.description).map((bullet, j) => (
                    <li key={j} className="text-[11px] leading-[1.55] text-gray-700 flex gap-1.5">
                      <span className="shrink-0 mt-1.25 h-1 w-1 rounded-full bg-[#6366f1]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {exp.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {exp.skills.map((s) => (
                    <span key={s} className="rounded-full bg-[#f0f0ff] px-2 py-0.5 text-[9px] font-medium text-[#6366f1]">{s}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-2.5">Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="mb-3 pl-3 border-l-2 border-[#e0e0ff]">
              <span className="font-bold text-[12px]">{edu.school}</span>
              <p className="text-[11px] text-gray-600">{edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ""}<span className="text-gray-400 ml-2">{edu.startYear} – {edu.endYear}</span></p>
              {edu.grade && <p className="text-[10px] text-gray-500">GPA: {edu.grade}</p>}
              {edu.activities && <p className="text-[10px] text-gray-400 mt-0.5">{edu.activities}</p>}
              {edu.description && <p className="text-[10px] text-gray-500 mt-0.5">{edu.description}</p>}
              {edu.skills.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {edu.skills.map((s) => (
                    <span key={s} className="rounded-full bg-[#f0f0ff] px-1.5 py-0.5 text-[8.5px] font-medium text-[#6366f1]">{s}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-2">Technical Skills</h2>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((s) => (
              <span key={s} className="rounded-full border border-[#ddd5ff] bg-[#faf8ff] px-2.5 py-0.75 text-[10px] font-medium text-gray-700">{s}</span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-2.5">Projects</h2>
          {data.projects.map((project, i) => (
            <div key={`${project.repoUrl}-${i}`} className="mb-3 pl-3 border-l-2 border-[#e0e0ff]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href={project.repoUrl} className="text-[11.5px] font-bold text-[#4f46e5] underline">{project.name}</a>
              </div>
              {project.description && <p className="mt-0.5 text-[10.5px] leading-[1.55] text-gray-600">{project.description}</p>}
              {project.topTechnology && <p className="mt-0.5 text-[9.8px] font-bold text-[#4338ca]">Technologies used: <span className="font-semibold">{project.topTechnology}</span></p>}
              <div className="mt-1 flex items-center gap-2 text-[9.5px] text-gray-500">
                {project.deploymentUrl && <><span>•</span><a href={project.deploymentUrl} className="underline text-[#6366f1]">Live Demo</a></>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Military */}
      {data.military.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-2.5">Military Service</h2>
          {data.military.map((mil, i) => (
            <div key={i} className="mb-3 pl-3 border-l-2 border-[#e0e0ff]">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-[12px] text-gray-900">{mil.rank}</span>
                  {mil.role && <span className="text-[11.5px] text-[#6366f1]"> — {mil.role}</span>}
                </div>
                <span className="text-[10px] text-gray-400 shrink-0 ml-3 font-medium">
                  {mil.startMonth} {mil.startYear} – {mil.endMonth ? `${mil.endMonth} ${mil.endYear}` : "Present"}
                </span>
              </div>
              <p className="text-[10px] text-gray-500 mt-0.5">{mil.branch}</p>
              {mil.description && <p className="text-[10.5px] text-gray-600 mt-1">{mil.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-2.5">Licenses & Certifications</h2>
          {data.certifications.map((cert, i) => (
            <div key={i} className="mb-3 pl-3 border-l-2 border-[#e0e0ff]">
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold text-[11.5px]">{cert.name}</span>
                <span className="text-[10.5px] text-gray-500">· {cert.organization}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 text-[9.5px] text-gray-400">
                {cert.issueYear && <span>Issued {cert.issueMonth} {cert.issueYear}</span>}
                {cert.expirationYear && (
                  <span className={isCertExpired(cert) ? "text-red-400 font-medium" : ""}>
                    {isCertExpired(cert) ? "Expired" : "Expires"} {cert.expirationMonth} {cert.expirationYear}
                  </span>
                )}
                {cert.credentialId && <span className="font-mono">ID: {cert.credentialId}</span>}
              </div>
              {cert.credentialUrl && (
                <a href={cert.credentialUrl} className="inline-flex items-center gap-1 text-[9.5px] text-[#6366f1] underline hover:text-[#4f46e5] mt-0.5">
                  <Link2 className="h-2.5 w-2.5" />Verify Credential
                </a>
              )}
              {cert.skills.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {cert.skills.map((s) => (
                    <span key={s} className="rounded-full bg-[#f0f0ff] px-1.5 py-0.5 text-[8.5px] font-medium text-[#6366f1]">{s}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Volunteering */}
      {data.volunteering.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-2.5">Volunteering</h2>
          {data.volunteering.map((vol, i) => (
            <div key={i} className="mb-3 pl-3 border-l-2 border-[#e0e0ff]">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-[12px] text-gray-900">{vol.role}</span>
                  {vol.organization && <span className="text-[11.5px] text-[#6366f1]"> — {vol.organization}</span>}
                </div>
                <span className="text-[10px] text-gray-400 shrink-0 ml-3 font-medium">{vol.period}</span>
              </div>
              {vol.description && <p className="text-[10.5px] text-gray-600 mt-1">{vol.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <div>
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#6366f1] mb-2">Languages</h2>
          <div className="flex flex-wrap gap-1.5">
            {data.languages.map((l) => (
              <span key={l.language} className="rounded-full border border-[#ddd5ff] bg-[#faf8ff] px-2.5 py-0.75 text-[10px] font-medium text-gray-700">{l.language} — {l.proficiency}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ────────────────────── Template 3: Minimal ────────────────────── */
function MinimalTemplate({ data }: { data: ProfileData }) {
  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: "'Helvetica Neue', 'Arial', sans-serif" }}>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[24px] font-light tracking-[0.05em] text-gray-900">{(data.firstName + " " + data.lastName).trim() || "Your Name"}</h1>
        {(data.title || data.experience[0]?.role) && (
          <p className="text-[11.5px] text-gray-500 mt-0.5 tracking-[0.08em]">{data.title || data.experience[0].role}</p>
        )}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 text-[10.5px] text-gray-500">
          {data.email && <span className="flex items-center gap-1"><Mail size={9} className="inline-block" />{data.email}</span>}
          {data.phone && <><span className="mx-1 text-gray-300">·</span><span className="flex items-center gap-1"><Phone size={9} className="inline-block" />{data.phone}</span></>}
          {data.linkedin && <><span className="mx-1 text-gray-300">·</span><a href={data.linkedin.startsWith("http") ? data.linkedin : `https://${data.linkedin}`} className="flex items-center gap-1 underline text-gray-600 hover:text-gray-900"><Linkedin size={9} className="inline-block" />linkedin.com/{data.linkedin.split("/").pop()}</a></>}
          {data.github && <><span className="mx-1 text-gray-300">·</span><a href={getGitHubProfileUrl(data.github) || "#"} className="flex items-center gap-1 underline text-gray-600 hover:text-gray-900"><Github size={9} className="inline-block" />github.com/{extractGitHubUsername(data.github) || data.github}</a></>}
        </div>
        <div className="h-px w-full bg-gray-200 mt-3" />
      </div>

      {/* Summary */}
      {data.bio && (
        <div className="mb-5">
          <p className="text-[11px] leading-[1.7] text-gray-600 italic">{data.bio}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-3">Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline">
                <span className="text-[12px] font-medium text-gray-900">{exp.role}{exp.company ? ` — ${exp.company}` : ""}</span>
                <span className="text-[9.5px] text-gray-400 font-medium shrink-0 ml-3">
                  {exp.startMonth?.slice(0, 3)} {exp.startYear} – {exp.endMonth ? `${exp.endMonth?.slice(0, 3)} ${exp.endYear}` : "Present"}
                </span>
              </div>
              {exp.description && (
                <ul className="mt-1 space-y-0.5">
                  {toBullets(exp.description).map((bullet, j) => (
                    <li key={j} className="text-[10.5px] leading-[1.6] text-gray-600 flex gap-1.5">
                      <span className="shrink-0 text-gray-300 mt-px">–</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {exp.skills.length > 0 && <p className="text-[9.5px] text-gray-400 mt-0.5">{exp.skills.join(" · ")}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-3">Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="mb-2.5">
              <div className="flex justify-between items-baseline">
                <span className="text-[11.5px] font-medium">{edu.school}</span>
                <span className="text-[9.5px] text-gray-400 shrink-0 ml-3">{edu.startYear} – {edu.endYear}</span>
              </div>
              <p className="text-[10.5px] text-gray-500">{edu.degree}{edu.fieldOfStudy ? ` — ${edu.fieldOfStudy}` : ""}</p>
              {edu.grade && <p className="text-[10px] text-gray-400">GPA: {edu.grade}</p>}
              {edu.activities && <p className="text-[9.5px] text-gray-400 mt-0.5">{edu.activities}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-2">Technical Skills</h2>
          <p className="text-[10.5px] text-gray-600 leading-[1.8]">{data.skills.join("  ·  ")}</p>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-2.5">Projects</h2>
          {data.projects.map((project, i) => (
            <div key={`${project.repoUrl}-${i}`} className="mb-2">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href={project.repoUrl} className="text-[10.5px] font-medium text-gray-700 underline">{project.name}</a>
              </div>
              {project.description && <p className="mt-0.5 text-[9.8px] leading-[1.6] text-gray-500">{project.description}</p>}
              {project.topTechnology && <p className="mt-0.5 text-[9px] font-bold text-gray-600">Technologies used: <span className="font-semibold">{project.topTechnology}</span></p>}
              <p className="text-[9px] text-gray-400 mt-0.5">
                {project.deploymentUrl && <><span className="mx-1.5">·</span><a href={project.deploymentUrl} className="underline">Live Demo</a></>}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Military */}
      {data.military.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-2.5">Military Service</h2>
          {data.military.map((mil, i) => (
            <div key={i} className="mb-2.5">
              <div className="flex justify-between items-baseline">
                <span className="text-[11px] font-medium text-gray-700">{mil.rank}{mil.role ? ` — ${mil.role}` : ""}</span>
                <span className="text-[9px] text-gray-400 shrink-0 ml-3">{mil.startMonth} {mil.startYear}–{mil.endMonth ? `${mil.endMonth} ${mil.endYear}` : "Present"}</span>
              </div>
              <p className="text-[10px] text-gray-500">{mil.branch}</p>
              {mil.description && <p className="text-[9.5px] text-gray-400 mt-0.5">{mil.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div className="mb-5">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-2.5">Certifications</h2>
          {data.certifications.map((cert, i) => (
            <div key={i} className="mb-2.5">
              <div className="flex items-baseline gap-1">
                <span className="text-[11px] font-medium text-gray-700">{cert.name}</span>
                <span className="text-[10px] text-gray-400">— {cert.organization}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[9.5px] text-gray-400">
                {cert.issueYear && <span>{cert.issueMonth} {cert.issueYear}</span>}
                {cert.expirationYear && (
                  <span className={isCertExpired(cert) ? "text-red-400" : ""}>
                    {isCertExpired(cert) ? "Expired" : "→"} {cert.expirationMonth} {cert.expirationYear}
                  </span>
                )}
                {cert.credentialId && <span className="font-mono">#{cert.credentialId}</span>}
                {cert.credentialUrl && (
                  <a href={cert.credentialUrl} className="inline-flex items-center gap-0.5 underline text-gray-500 hover:text-gray-800">
                    <ExternalLink className="h-2.5 w-2.5" />verify
                  </a>
                )}
              </div>
              {cert.skills.length > 0 && <p className="text-[9px] text-gray-400 mt-0.5">{cert.skills.join(" · ")}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <div>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-2">Languages</h2>
          <p className="text-[10.5px] text-gray-600 leading-[1.8]">{data.languages.map(l => `${l.language} (${l.proficiency})`).join("  ·  ")}</p>
        </div>
      )}
    </div>
  );
}




/* ────────────────────── Template config ────────────────────── */
const templates = [
  {
    id: "classic",
    name: "Classic",
    description: "FAANG Standard — Used by Google, Apple, Microsoft. Most trusted format globally.",
    preview: "border-b-2 border-gray-900",
    accent: "from-gray-700 to-gray-900",
    icon: <FileText className="h-5 w-5" />,
  },
  {
    id: "modern",
    name: "Modern",
    description: "Clean Professional — Indigo accents, contemporary yet refined.",
    preview: "border-b-[3px] border-indigo-500",
    accent: "from-indigo-500 to-purple-500",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Ultra Professional — Minimal design, maximum clarity and impact.",
    preview: "border-b border-gray-200",
    accent: "from-gray-400 to-gray-600",
    icon: <Eye className="h-5 w-5" />,
  },
] as const;

type TemplateId = (typeof templates)[number]["id"];

/* ────────────────────── Main page ────────────────────── */
export default function ATSResumePage() {
  const router = useRouter();
  const { data: session } = useSession();
  const printRef = useRef<HTMLDivElement>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>("classic");
  const [loading, setLoading] = useState(true);
  const [exportingPDF, setExportingPDF] = useState(false);
  const [tipsOpen, setTipsOpen] = useState(true);
  const [projectsPayloadText, setProjectsPayloadText] = useState("[]");
  const [projectsSaveStatus, setProjectsSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [projectsSource, setProjectsSource] = useState<"none" | "database" | "github">("none");
  const [githubDebug, setGithubDebug] = useState<GitHubFetchDebug | null>(null);
  const latestProjectsRef = useRef<GitHubProjectEntry[]>([]);
  const [profileData, setProfileData] = useState<ProfileData>({
    username: "",
    firstName: "",
    lastName: "",
    title: "",
    bio: "",
    location: "",
    phone: "",
    email: "",
    linkedin: "",
    github: "",
    skills: [],
    languages: [],
    projects: [],
    military: [],
    education: [],
    experience: [],
    certifications: [],
    volunteering: [],
  });

  /* Load profile data from API */
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [profileRes, skillsRes, eduRes, expRes, certsRes, langRes, milRes, volRes, projectsRes] = await Promise.allSettled([
          getProfile(),
          apiGetSkills(),
          apiGetEducation(),
          apiGetExperience(),
          apiGetCertifications(),
          apiGetLanguages(),
          apiGetMilitary(),
          apiGetVolunteering(),
          apiGetProjects(),
        ]);
        if (cancelled) return;

        const p = profileRes.status === "fulfilled" ? profileRes.value : null;
        const sk = skillsRes.status === "fulfilled" ? skillsRes.value?.skills ?? [] : [];
        const ed = eduRes.status === "fulfilled" ? eduRes.value?.education ?? [] : [];
        const ex = expRes.status === "fulfilled" ? expRes.value?.experience ?? [] : [];
        const ce = certsRes.status === "fulfilled" ? certsRes.value?.certifications ?? [] : [];
        const lg = langRes.status === "fulfilled" ? langRes.value?.languages ?? [] : [];
        const mi = milRes.status === "fulfilled" ? milRes.value?.military ?? [] : [];
        const vo = volRes.status === "fulfilled" ? volRes.value?.volunteering ?? [] : [];
        const dbProjects = projectsRes.status === "fulfilled"
          ? sanitizeProjects(projectsRes.value?.projects ?? [])
          : [];

        if (dbProjects.length > 0) {
          setProjectsSource("database");
          setProjectsPayloadText(JSON.stringify(dbProjects, null, 2));
        }

        setProfileData({
          username: p?.username ?? session?.user?.name ?? "",
          firstName: p?.firstName ?? session?.user?.name?.split(" ")[0] ?? "",
          lastName: p?.lastName ?? session?.user?.name?.split(" ").slice(1).join(" ") ?? "",
          title: p?.title ?? "",
          bio: p?.bio ?? "",
          location: p?.location ?? "",
          phone: p?.phone ?? "",
          email: p?.email ?? session?.user?.email ?? "",
          linkedin: p?.linkedin ?? "",
          github: p?.github ?? "",
          skills: sk,
          languages: lg,
          projects: dbProjects,
          military: mi,
          education: ed,
          experience: ex,
          certifications: ce,
          volunteering: vo,
        });
      } catch {
        /* fall back to defaults */
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [session]);

  useEffect(() => {
    latestProjectsRef.current = profileData.projects;
  }, [profileData.projects]);

  useEffect(() => {
    let cancelled = false;

    const githubRaw = profileData.github?.trim();
    if (!githubRaw) {
      setProfileData((prev) => ({ ...prev, projects: [] }));
      return;
    }

    const username = extractGitHubUsername(githubRaw);

    if (!username) {
      setGithubDebug({
        ok: false,
        step: "input",
        message: "GitHub username could not be parsed from profile field",
        hasToken: false,
      });
      return;
    }

    async function syncPinnedProjects() {
      try {
        const response = await fetch(`/api/github/pinned?username=${encodeURIComponent(username)}&fresh=1`, {
          cache: "no-store",
        });
        if (!response.ok) return;

        const payload = await response.json();
        if (payload?.debug) {
          setGithubDebug(payload.debug as GitHubFetchDebug);
        }
        const projects = sanitizeProjects(payload?.projects ?? []);
        if (!cancelled && projects.length > 0) {
          const hasChanges = !projectsEqual(projects, latestProjectsRef.current);

          setProjectsSource("github");
          setProjectsPayloadText(JSON.stringify(projects, null, 2));

          if (hasChanges) {
            setProfileData((prev) => ({ ...prev, projects }));

            // Persist extracted projects automatically for the current user when changed.
            try {
              const saveRes = await apiUpdateProjects(projects);
              const savedProjects = sanitizeProjects(saveRes?.projects ?? projects);
              if (!cancelled) {
                setProfileData((prev) => ({ ...prev, projects: savedProjects }));
                setProjectsPayloadText(JSON.stringify(savedProjects, null, 2));
                setProjectsSource("database");
                setProjectsSaveStatus("saved");
              }
            } catch {
              // Keep github data in-memory even if DB save fails.
            }
          }
        }
      } catch {
        setGithubDebug({
          ok: false,
          step: "repo-fetch",
          message: "Network error while calling /api/github/pinned",
          username,
          hasToken: false,
        });
        // ignore github fetch errors and keep resume generation uninterrupted
      }
    }

    void syncPinnedProjects();

    const intervalId = window.setInterval(() => {
      void syncPinnedProjects();
    }, 60000);

    const onFocus = () => {
      void syncPinnedProjects();
    };

    window.addEventListener("focus", onFocus);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      window.removeEventListener("focus", onFocus);
    };
  }, [profileData.github]);

  async function handleSaveProjectsToDatabase() {
    setProjectsSaveStatus("saving");
    try {
      const parsed = JSON.parse(projectsPayloadText);
      const projects = sanitizeProjects(parsed);
      const response = await apiUpdateProjects(projects);
      const saved = sanitizeProjects(response?.projects ?? projects);
      setProfileData((prev) => ({ ...prev, projects: saved }));
      setProjectsPayloadText(JSON.stringify(saved, null, 2));
      setProjectsSource("database");
      setProjectsSaveStatus("saved");
    } catch {
      setProjectsSaveStatus("error");
    }
  }

  /* ── PDF export via react-to-print ── */
  const handleExportPDF = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${`${profileData.firstName || ""} ${profileData.lastName || ""}`.trim() || profileData.username || "Resume"}-ATS-Resume`,
    pageStyle: `
      @page { size: A4; margin: 0.6in 0.7in; }
      @media print {
        html, body { background: #fff !important; }
        body {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        #ats-print-root {
          width: 100% !important;
          max-width: 100% !important;
          min-height: auto !important;
          overflow: visible !important;
          box-shadow: none !important;
        }
        #ats-print-root h2,
        #ats-print-root h3 {
          break-after: avoid-page;
          page-break-after: avoid;
        }
        #ats-print-root p,
        #ats-print-root li {
          orphans: 3;
          widows: 3;
        }
      }
    `,
    preserveAfterPrint: false,
    onBeforePrint: async () => {
      setExportingPDF(true);
      try {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      } catch {
        // ignore font readiness errors and continue printing
      }
    },
    onAfterPrint: () => {
      setExportingPDF(false);
    },
  });

  /* Tips */
  const tips = getAtsTips(profileData);
  const successCount = tips.filter((t) => t.type === "success").length;
  const warningCount = tips.filter((t) => t.type === "warning").length;
  const score = Math.min(100, Math.round((successCount / (successCount + warningCount || 1)) * 100));
  const keywords = analyzeKeywords(profileData);

  /* Cert stats */
  const totalCerts = profileData.certifications.length;
  const certsWithLinks = profileData.certifications.filter((c) => c.credentialUrl).length;
  const certsWithIds = profileData.certifications.filter((c) => c.credentialId).length;
  const expiredCerts = profileData.certifications.filter(isCertExpired).length;

  /* Template component */
  function SelectedTemplate() {
    const props = { data: profileData };
    switch (selectedTemplate) {
      case "classic": return <ClassicTemplate {...props} />;
      case "modern": return <ModernTemplate {...props} />;
      case "minimal": return <MinimalTemplate {...props} />;
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-violet-50/30">
      {/* ── Top bar ── */}
      <div className="sticky top-0 z-50 border-b border-gray-200/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-350 items-center justify-between px-6 py-3">
          <button
            onClick={() => router.push("/profile")}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Profile
          </button>

          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${score >= 70 ? "bg-emerald-50 text-emerald-600" : score >= 40 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"}`}>
              <Zap className="h-3.5 w-3.5" />
              ATS Score: {score}%
            </div>
            {totalCerts > 0 && (
              <div className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                <Shield className="h-3.5 w-3.5" />
                {certsWithLinks}/{totalCerts} Verified
              </div>
            )}
          </div>

          <button
            onClick={() => { void handleExportPDF(); }}
            disabled={exportingPDF}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all ${exportingPDF ? "cursor-not-allowed bg-violet-400" : "bg-linear-to-r from-[#7c3aed] to-[#6d28d9] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30"}`}
          >
            {exportingPDF ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/90 border-t-transparent" />
                Preparing PDF...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Save as PDF
              </>
            )}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex h-[60vh] items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
            <p className="text-sm text-gray-500">Loading your profile data...</p>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-350 px-6 py-8">
          <div className="flex gap-8">
            {/* ──────── Left panel: Template selector + Tips ──────── */}
            <div className="w-85 shrink-0 space-y-6">
              {/* Template selector */}
              <div className="rounded-2xl border border-gray-200/60 bg-white p-5 shadow-sm">
                <h3 className="mb-4 text-sm font-bold text-gray-900">Choose Template</h3>
                <div className="space-y-2.5">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTemplate(t.id)}
                      className={`group w-full rounded-xl border-2 p-3.5 text-left transition-all ${
                        selectedTemplate === t.id
                          ? "border-violet-500 bg-violet-50/50 shadow-md shadow-violet-100/50"
                          : "border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br ${t.accent} text-white`}>
                          {t.icon}
                        </div>
                        <div>
                          <p className={`text-sm font-bold ${selectedTemplate === t.id ? "text-violet-700" : "text-gray-800"}`}>{t.name}</p>
                          <p className="text-[11px] leading-tight text-gray-400 mt-0.5">{t.description}</p>
                        </div>
                      </div>
                      {/* Mini preview bar */}
                      <div className={`mt-2.5 h-1 w-full rounded-full ${t.preview}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* ATS Tips */}
              <div className="rounded-2xl border border-gray-200/60 bg-white shadow-sm overflow-hidden">
                <button
                  onClick={() => setTipsOpen(!tipsOpen)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-500">
                      <Lightbulb className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">ATS Tips & Analysis</h3>
                      <p className="text-[11px] text-gray-400">{successCount} passed · {warningCount} to improve</p>
                    </div>
                  </div>
                  {tipsOpen ? <ChevronUp className="h-4 w-4 text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
                </button>

                {tipsOpen && (
                  <div className="border-t border-gray-100 px-5 pb-5 pt-3">
                    {/* Score bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-semibold text-gray-600">ATS Compatibility</span>
                        <span className={`text-[11px] font-bold ${score >= 70 ? "text-emerald-600" : score >= 40 ? "text-amber-600" : "text-red-500"}`}>{score}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${score >= 70 ? "bg-linear-to-r from-emerald-400 to-emerald-500" : score >= 40 ? "bg-linear-to-r from-amber-400 to-amber-500" : "bg-linear-to-r from-red-400 to-red-500"}`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2 max-h-100 overflow-y-auto pr-1">
                      {tips.map((tip, i) => (
                        <div
                          key={i}
                          className={`flex gap-2.5 rounded-lg p-2.5 text-[11px] leading-normal ${
                            tip.type === "success" ? "bg-emerald-50/70 text-emerald-700" :
                            tip.type === "warning" ? "bg-amber-50/70 text-amber-700" :
                            "bg-blue-50/50 text-blue-700"
                          }`}
                        >
                          {tip.type === "success" && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />}
                          {tip.type === "warning" && <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />}
                          {tip.type === "tip" && <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5" />}
                          <span>{tip.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quick stats */}
              <div className="rounded-2xl border border-gray-200/60 bg-white p-5 shadow-sm">
                <h3 className="text-sm font-bold text-gray-900 mb-3">Resume Summary</h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: "Experience", count: profileData.experience.length, icon: <Briefcase className="h-3.5 w-3.5" />, color: "text-violet-500 bg-violet-50" },
                    { label: "Education", count: profileData.education.length, icon: <GraduationCap className="h-3.5 w-3.5" />, color: "text-blue-500 bg-blue-50" },
                    { label: "Skills", count: profileData.skills.length, icon: <Zap className="h-3.5 w-3.5" />, color: "text-amber-500 bg-amber-50" },
                    { label: "Certifications", count: profileData.certifications.length, icon: <Award className="h-3.5 w-3.5" />, color: "text-emerald-500 bg-emerald-50" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-gray-100 p-3 text-center">
                      <div className={`mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg ${stat.color}`}>{stat.icon}</div>
                      <p className="text-lg font-bold text-gray-900">{stat.count}</p>
                      <p className="text-[10px] text-gray-400 font-medium">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects API Card */}
              <div className="rounded-2xl border border-gray-200/60 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-gray-900">Projects Source</h3>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${projectsSource === "github" ? "bg-blue-50 text-blue-600" : projectsSource === "database" ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-500"}`}>
                    {projectsSource === "github" ? "GitHub Extracted" : projectsSource === "database" ? "Database Saved" : "No Data"}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mb-2">
                  If GitHub extraction fails, paste projects payload below and save directly to your profile database.
                </p>
                <p className="text-[10px] text-gray-400 mb-2">
                  API: <span className="font-semibold">PUT /profile/projects</span>
                </p>
                <textarea
                  value={projectsPayloadText}
                  onChange={(e) => {
                    setProjectsPayloadText(e.target.value);
                    if (projectsSaveStatus !== "idle") setProjectsSaveStatus("idle");
                  }}
                  className="h-44 w-full rounded-lg border border-gray-200 bg-gray-50 p-2.5 text-[10px] font-mono text-gray-700 outline-none focus:border-violet-300"
                  spellCheck={false}
                />
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleSaveProjectsToDatabase}
                    disabled={projectsSaveStatus === "saving"}
                    className={`rounded-lg px-3 py-2 text-[11px] font-semibold text-white ${projectsSaveStatus === "saving" ? "bg-violet-300" : "bg-violet-600 hover:bg-violet-700"}`}
                  >
                    {projectsSaveStatus === "saving" ? "Saving..." : "Save Projects To DB"}
                  </button>
                  {projectsSaveStatus === "saved" && <span className="text-[10px] text-emerald-600 font-semibold">Saved successfully</span>}
                  {projectsSaveStatus === "error" && <span className="text-[10px] text-red-500 font-semibold">Invalid JSON or API error</span>}
                </div>
                <div className="mt-3 rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                  <p className="text-[10px] font-semibold text-gray-700 mb-1">Required project object shape:</p>
                  <pre className="overflow-x-auto text-[9px] leading-4 text-gray-600">{`{
  "name": "E-Commerce Platform",
  "description": "Built scalable storefront with auth and payments",
  "repoUrl": "https://github.com/username/repo",
  "deploymentUrl": "https://repo.vercel.app",
  "topTechnology": "Next.js, React, MongoDB, Mongoose, JWT"
}`}</pre>
                </div>
              </div>

              {/* GitHub Debug Card */}
              <div className="rounded-2xl border border-gray-200/60 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-gray-900">GitHub Fetch Debug</h3>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${githubDebug?.ok ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                    {githubDebug?.ok ? "OK" : "Needs Attention"}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mb-2">Use this to diagnose why projects didn’t load from GitHub.</p>
                <div className="rounded-lg border border-gray-100 bg-gray-50 p-2.5 text-[10px] text-gray-600 space-y-1">
                  <p><span className="font-semibold text-gray-700">Username:</span> {githubDebug?.username || extractGitHubUsername(profileData.github) || "-"}</p>
                  <p><span className="font-semibold text-gray-700">Step:</span> {githubDebug?.step || "-"}</p>
                  <p><span className="font-semibold text-gray-700">Message:</span> {githubDebug?.message || "No debug data yet. Refresh ATS page."}</p>
                  <p><span className="font-semibold text-gray-700">Has Token:</span> {githubDebug?.hasToken ? "Yes" : "No"}</p>
                  <p><span className="font-semibold text-gray-700">Profile Status:</span> {githubDebug?.profileStatus ?? "-"}</p>
                  <p><span className="font-semibold text-gray-700">Pinned Count:</span> {githubDebug?.pinnedCount ?? "-"}</p>
                  <p><span className="font-semibold text-gray-700">Projects Returned:</span> {githubDebug?.projectsCount ?? profileData.projects.length}</p>
                  <p><span className="font-semibold text-gray-700">Rate Limited:</span> {githubDebug?.rateLimited ? "Yes" : "No"}</p>
                </div>
              </div>

              {/* Keyword Analysis */}
              <div className="rounded-2xl border border-gray-200/60 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-500">
                    <Target className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Keyword Density</h3>
                    <p className="text-[10px] text-gray-400">Skills matched across your resume</p>
                  </div>
                </div>
                {/* Keyword score bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-500 font-medium">{keywords.found.length} / {keywords.found.length + keywords.missing.length} keywords found</span>
                    <span className={`text-[10px] font-bold ${keywords.density >= 80 ? "text-emerald-600" : keywords.density >= 50 ? "text-amber-600" : "text-red-500"}`}>{keywords.density}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${keywords.density >= 80 ? "bg-emerald-500" : keywords.density >= 50 ? "bg-amber-500" : "bg-red-500"}`}
                      style={{ width: `${keywords.density}%` }}
                    />
                  </div>
                </div>
                {/* Top keywords */}
                {keywords.found.length > 0 && (
                  <div className="mb-2">
                    <p className="text-[10px] font-semibold text-gray-500 mb-1.5">Matched Keywords</p>
                    <div className="flex flex-wrap gap-1">
                      {keywords.found.slice(0, 12).map((kw) => (
                        <span key={kw} className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-medium text-emerald-600">{kw}</span>
                      ))}
                      {keywords.found.length > 12 && <span className="text-[9px] text-gray-400 px-1 py-0.5">+{keywords.found.length - 12} more</span>}
                    </div>
                  </div>
                )}
              </div>

              {/* Certification Overview */}
              {totalCerts > 0 && (
                <div className="rounded-2xl border border-gray-200/60 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-500">
                      <Shield className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">Certification Health</h3>
                      <p className="text-[10px] text-gray-400">Credential verification status</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <Award className="h-3.5 w-3.5 text-gray-400" />
                        <span className="text-[11px] text-gray-600">Total Certificates</span>
                      </div>
                      <span className="text-[11px] font-bold text-gray-900">{totalCerts}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <Link2 className="h-3.5 w-3.5 text-blue-400" />
                        <span className="text-[11px] text-gray-600">With Verification Link</span>
                      </div>
                      <span className={`text-[11px] font-bold ${certsWithLinks === totalCerts ? "text-emerald-600" : "text-amber-600"}`}>{certsWithLinks}/{totalCerts}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-3.5 w-3.5 text-violet-400" />
                        <span className="text-[11px] text-gray-600">With Credential ID</span>
                      </div>
                      <span className={`text-[11px] font-bold ${certsWithIds === totalCerts ? "text-emerald-600" : "text-amber-600"}`}>{certsWithIds}/{totalCerts}</span>
                    </div>
                    {expiredCerts > 0 && (
                      <div className="flex items-center justify-between rounded-lg bg-red-50 px-3 py-2">
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-red-400" />
                          <span className="text-[11px] text-red-600">Expired</span>
                        </div>
                        <span className="text-[11px] font-bold text-red-600">{expiredCerts}</span>
                      </div>
                    )}
                  </div>
                  {certsWithLinks < totalCerts && (
                    <p className="mt-2.5 text-[10px] text-amber-600 bg-amber-50 rounded-lg px-3 py-2">
                      Add verification links to {totalCerts - certsWithLinks} cert(s) — recruiters verify online.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* ──────── Right panel: Resume preview ──────── */}
            <div className="flex-1 min-w-0">
              <div className="rounded-2xl border border-gray-200/60 bg-white shadow-lg shadow-gray-200/50 overflow-hidden">
                {/* Preview header */}
                <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 px-6 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-amber-400" />
                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-[11px] text-gray-400 font-medium">
                      resume_{profileData.username?.replace(/\s+/g, "_").toLowerCase() || "draft"}.pdf
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400">A4 Preview</span>
                </div>

                {/* A4 paper preview */}
                <div className="flex justify-center bg-gray-100/50 p-8">
                  <div
                    id="ats-print-root"
                    ref={printRef}
                    className="w-full max-w-[210mm] bg-white shadow-xl"
                    style={{
                      minHeight: "297mm",
                      padding: "20mm 22mm",
                    }}
                  >
                    <SelectedTemplate />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
