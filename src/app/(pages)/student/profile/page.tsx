"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import {
  Briefcase,
  ChevronRight,
  Edit3,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  HeartHandshake,
  ExternalLink,
  FileText,
  Zap,
  Github,
  Pencil,
  Check,
  X,
  Camera,
  Plus,
  Trash2,
  Award,
  Link2,
  Trophy,
  Shield,
  Star,
  Crown,
  Target,
  Flame,
  Lock,
  Globe,
  Sword,
} from '@/lib/icons';
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  getProfile, updateProfile as apiUpdateProfile, uploadAvatar as apiUploadAvatar,
  getSkills as apiGetSkills, updateSkills as apiUpdateSkills,
  getEducation as apiGetEducation, updateEducation as apiUpdateEducation,
  getExperience as apiGetExperience, updateExperience as apiUpdateExperience,
  getCertifications as apiGetCertifications, updateCertifications as apiUpdateCertifications,
  getVolunteering as apiGetVolunteering, updateVolunteering as apiUpdateVolunteering,
  getLanguages as apiGetLanguages, updateLanguages as apiUpdateLanguages,
  getMilitary as apiGetMilitary, updateMilitary as apiUpdateMilitary,
  getRank as apiGetRank, incrementRank as apiIncrementRank, resetRank as apiResetRank,
  getProjects as apiGetProjects, updateProjects as apiUpdateProjects,
  resolveAvatarUrl,
} from "@/services/profile.services";
import Cropper from 'react-easy-crop';
import getCroppedImg from '@/lib/crop-image';
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const graduatePerson = "/assets/graduatePerson.jpg";

/* ─── Magnet button with electric effect ─── */
function MagnetButton({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.4;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.4;
    setOffset({ x, y });
  }, []);

  const handleEnter = useCallback(() => setHovering(true), []);
  const handleLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    setHovering(false);
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`${className} ${hovering ? "ats-electric-hover" : ""}`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: offset.x === 0 && offset.y === 0 ? "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" : "transform 0.12s ease-out",
      }}
    >
      {children}
      <style jsx>{`
        @keyframes electricPulse {
          0%, 100% { box-shadow: 0 0 12px var(--primary), 0 0 30px var(--primary), inset 0 0 12px var(--primary); opacity: 0.8; }
          50% { box-shadow: 0 0 20px var(--primary), 0 0 50px var(--primary), 0 0 80px var(--primary), inset 0 0 20px var(--primary); opacity: 1; }
        }
        @keyframes electricSweep {
          0% { transform: translateX(-100%) skewX(-15deg); }
          100% { transform: translateX(200%) skewX(-15deg); }
        }
        .ats-electric-hover {
          animation: electricPulse 1.5s ease-in-out infinite;
        }
      `}</style>
    </button>
  );
}

/* ─── Reusable modal ─── */
function ProfileModal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handleEsc); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-modal flex items-start justify-center overflow-y-auto bg-background/80 backdrop-blur-md p-4 pt-5vh" onClick={onClose}>
      <div className="relative w-full max-w-2xl rounded-2xl border border-border bg-card shadow-modal animate-in fade-in slide-in-from-bottom-4 duration-normal" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-border px-7 py-5">
          <h2 className="font-display text-xl font-black uppercase tracking-[0.2em] text-foreground">{title}</h2>
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition hover:bg-muted hover:text-foreground"><X className="h-5 w-5" /></button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-7 py-6">{children}</div>
      </div>
    </div>
  );
}

/* ─── Data ─── */
type SectionSummary = {
  id: string;
  title: string;
  href: string;
  storageKey: string;
  icon: React.ReactNode;
  hint: string;
  optional?: boolean;
};

const sections: SectionSummary[] = [
  {
    id: "experience",
    title: "Experience",
    href: "/student/profile",
    storageKey: "profile.experience",
    icon: <Briefcase className="h-5 w-5" />,
    hint: "Add internships, jobs, or freelance work.",
  },
  {
    id: "education",
    title: "Education",
    href: "/profile/education",
    storageKey: "profile.education",
    icon: <GraduationCap className="h-5 w-5" />,
    hint: "Keep your degree, GPA, and timeline updated.",
  },
  {
    id: "volunteering",
    title: "Volunteering",
    href: "/profile/volunteering",
    storageKey: "profile.volunteering",
    icon: <HeartHandshake className="h-5 w-5" />,
    hint: "Highlight community work and leadership.",
  },
  {
    id: "certifications",
    title: "Licenses & Certifications",
    href: "#certifications",
    storageKey: "profile.certs",
    icon: <Award className="h-5 w-5" />,
    hint: "Show your professional certifications.",
  },
  {
    id: "languages",
    title: "Languages",
    href: "#languages",
    storageKey: "profile.languages",
    icon: <Globe className="h-5 w-5" />,
    hint: "List languages you speak and proficiency levels.",
  },
  {
    id: "military",
    title: "Military Service",
    href: "#military",
    storageKey: "profile.military",
    icon: <Sword className="h-5 w-5" />,
    hint: "Document your military experience and rank.",
    optional: true,
  },
];

const profileTabs = ["Resume", "Career", "Rank", "More"] as const;

const defaultSkills = [
  "React.js", "Next.js", "CSS", "Tailwind", "Problem Solving", "Version Control", "Rest APIs",
  "Communication", "Figma", "Docker", "Python", "Django", "Express", "SQL", "Kotlin",
  "Testing", "MongoDB", "Node.js", "Redux", "Git", "TypeScript", "JavaScript", "Flutter", "Firebase",
];

type EducationEntry = { school: string; degree: string; fieldOfStudy: string; startMonth: string; startYear: string; endMonth: string; endYear: string; grade: string; activities: string; description: string; skills: string[] };
type ExperienceEntry = { company: string; role: string; employmentType: string; location: string; startMonth: string; startYear: string; endMonth: string; endYear: string; description: string; skills: string[] };
type CertificationEntry = { name: string; organization: string; issueMonth: string; issueYear: string; expirationMonth: string; expirationYear: string; credentialId: string; credentialUrl: string; skills: string[] };
type LanguageEntry = { language: string; proficiency: "native" | "fluent" | "intermediate" | "basic" };
type MilitaryEntry = { branch: string; rank: string; role?: string; startMonth: string; startYear: string; endMonth?: string; endYear?: string; description?: string };
type VolunteeringEntry = { id?: string | null; organization: string; role: string; period: string; description: string };

const months = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const years = Array.from({ length: 30 }, (_, i) => String(new Date().getFullYear() - i));

const suggestedSkills = ["React.js", "AngularJS", "Java", "Cascading Style Sheets (CSS)", "REST APIs", "Node.js", "TypeScript", "Python", "Docker", "Git"];

/* ─── Rank tier system ─── */
type RankTier = {
  name: string;
  tasksRequired: number;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  glowColor: string;
  description: string;
};

const rankTiers: RankTier[] = [
  { name: "Newcomer", tasksRequired: 0, icon: <Target className="h-6 w-6" />, color: "text-muted-foreground", gradient: "bg-linear-to-br from-muted to-muted/50", glowColor: "var(--border)", description: "Every journey starts with a single step." },
  { name: "Explorer", tasksRequired: 5, icon: <Zap className="h-6 w-6" />, color: "text-primary", gradient: "bg-linear-to-br from-primary/20 to-primary/40", glowColor: "var(--primary)", description: "You're finding your rhythm. Keep pushing." },
  { name: "Evaluation", tasksRequired: 10, icon: <Shield className="h-6 w-6" />, color: "text-primary", gradient: "bg-linear-to-br from-primary/30 to-primary/50", glowColor: "var(--primary)", description: "Proven skills. Ready for real challenges." },
  { name: "Validation", tasksRequired: 25, icon: <Zap className="h-6 w-6" />, color: "text-primary", gradient: "bg-linear-to-br from-primary/40 to-primary/60", glowColor: "var(--primary)", description: "Expertise confirmed. Pursuing mastery." },
  { name: "Specialist", tasksRequired: 40, icon: <Star className="h-6 w-6" />, color: "text-primary", gradient: "bg-linear-to-br from-primary/50 to-primary/70", glowColor: "var(--primary)", description: "Deep expertise. Others look up to you." },
  { name: "Expert", tasksRequired: 60, icon: <Award className="h-6 w-6" />, color: "text-primary", gradient: "bg-linear-to-br from-primary/60 to-primary/80", glowColor: "var(--primary)", description: "Mastery in action. Top 10% performer." },
  { name: "Mastery", tasksRequired: 80, icon: <Trophy className="h-6 w-6" />, color: "text-primary", gradient: "bg-linear-to-br from-primary/70 to-primary/90", glowColor: "var(--primary)", description: "Top of your field. Shaping the future." },
  { name: "Legend", tasksRequired: 100, icon: <Crown className="h-6 w-6" />, color: "text-white", gradient: "bg-linear-to-br from-primary to-accent shadow-[0_0_20px_var(--primary)]", glowColor: "var(--primary)", description: "Legendary. You've conquered it all." },
];

function getCurrentRank(tasks: number): { current: RankTier; currentIndex: number; next: RankTier | null; progress: number } {
  let currentIndex = 0;
  for (let i = rankTiers.length - 1; i >= 0; i--) {
    if (tasks >= rankTiers[i].tasksRequired) { currentIndex = i; break; }
  }
  const current = rankTiers[currentIndex];
  const next = currentIndex < rankTiers.length - 1 ? rankTiers[currentIndex + 1] : null;
  const progress = next
    ? Math.min(100, ((tasks - current.tasksRequired) / (next.tasksRequired - current.tasksRequired)) * 100)
    : 100;
  return { current, currentIndex, next, progress };
}

const defaultEducation: EducationEntry[] = [
  {
    school: "Arab Academy for Science, Technology and Maritime Transport",
    degree: "Bachelor's",
    fieldOfStudy: "Computer Science",
    startMonth: "September", startYear: "2022",
    endMonth: "June", endYear: "2026",
    grade: "", activities: "", description: "", skills: [],
  },
  {
    school: "Lama International Schools",
    degree: "High School",
    fieldOfStudy: "",
    startMonth: "", startYear: "2005",
    endMonth: "", endYear: "2022",
    grade: "", activities: "", description: "", skills: [],
  },
];

const defaultExperience: ExperienceEntry[] = [
  {
    company: "Tech Corp",
    role: "Frontend Developer Intern",
    employmentType: "Internship",
    location: "Cairo, Egypt",
    startMonth: "June", startYear: "2024",
    endMonth: "September", endYear: "2024",
    description: "Built reusable React components and integrated REST APIs for the customer dashboard.",
    skills: ["React.js", "REST APIs", "TypeScript"],
  },
];

const defaultCertifications: CertificationEntry[] = [];
const defaultLanguages: LanguageEntry[] = [];
const defaultMilitary: MilitaryEntry[] = [];
const defaultVolunteering: VolunteeringEntry[] = [];

/* ─── Page ─── */
export default function ProfilePage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [itemCounts, setItemCounts] = useState<Record<string, number>>({});
  const [activeTab, setActiveTab] = useState<(typeof profileTabs)[number]>("Career");
  const [isEditing, setIsEditing] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  /* ── Cropper State ── */
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

  /* ── Card-level editable state ── */
  const [skills, setSkills] = useState(defaultSkills);
  const [draftSkills, setDraftSkills] = useState(defaultSkills);
  const [newSkill, setNewSkill] = useState("");

  const [education, setEducation] = useState(defaultEducation);
  const [draftEducation, setDraftEducation] = useState(defaultEducation);

  const [experience, setExperience] = useState(defaultExperience);
  const [draftExperience, setDraftExperience] = useState(defaultExperience);

  const [certifications, setCertifications] = useState(defaultCertifications);
  const [draftCertifications, setDraftCertifications] = useState(defaultCertifications);

  const [languages, setLanguages] = useState(defaultLanguages);
  const [draftLanguages, setDraftLanguages] = useState(defaultLanguages);

  const [military, setMilitary] = useState(defaultMilitary);
  const [draftMilitary, setDraftMilitary] = useState(defaultMilitary);

  const [volunteering, setVolunteering] = useState(defaultVolunteering);
  const [draftVolunteering, setDraftVolunteering] = useState(defaultVolunteering);

  /* Modal state — which section modal is open */
  const [modalOpen, setModalOpen] = useState<"experience" | "skills" | "education" | "certifications" | "volunteering" | "languages" | "military" | null>(null);

  /* Rank state */
  const [completedTasks, setCompletedTasks] = useState(0);

  const [editableContact, setEditableContact] = useState({
    username: "mounir@gmail.com",
    title: "",
    bio: "Full Stack Software Engineer experienced in building scalable web applications across frontend and backend with a focus on clean, efficient code.",
    location: "Cairo",
    phone: "01246934462",
    email: session?.user?.email || "alimohamed2@gmail.com",
    linkedin: "www.linkedin.com/in/ali-mohamed-1b4b50326",
    github: "github.com/ali-mohamed",
  });
  const [draftContact, setDraftContact] = useState(editableContact);

  useEffect(() => setMounted(true), []);
  const isDark = resolvedTheme === "dark";

  /* Load saved data from API */
  useEffect(() => {
    let cancelled = false;
    async function fetchAll() {
      try {
        const [profileRes, skillsRes, eduRes, expRes, certsRes, volRes, langRes, milRes, rankRes] = await Promise.allSettled([
          getProfile(),
          apiGetSkills(),
          apiGetEducation(),
          apiGetExperience(),
          apiGetCertifications(),
          apiGetVolunteering(),
          apiGetLanguages(),
          apiGetMilitary(),
          apiGetRank(),
        ]);
        if (cancelled) return;

        if (profileRes.status === "fulfilled" && profileRes.value) {
          const p = profileRes.value;
          console.log('📥 Loaded profile from backend:', p);
          const contact = {
            username: p.username ?? editableContact.username,
            title: p.title ?? editableContact.title,
            bio: p.bio ?? editableContact.bio,
            location: p.location ?? editableContact.location,
            phone: p.phone ?? editableContact.phone,
            email: p.email ?? editableContact.email,
            linkedin: p.linkedin ?? editableContact.linkedin,
            github: p.github ?? editableContact.github,
          };
          console.log('📍 Contact state after load:', contact);
          setEditableContact(contact);
          setDraftContact(contact);
          if (p.avatarUrl) setAvatarUrl(resolveAvatarUrl(p.avatarUrl));
        } else if (profileRes.status === "rejected") {
          console.error('❌ Failed to load profile:', profileRes.reason);
        }

        if (skillsRes.status === "fulfilled" && skillsRes.value?.skills) {
          setSkills(skillsRes.value.skills);
          setDraftSkills(skillsRes.value.skills);
        }

        if (eduRes.status === "fulfilled" && eduRes.value?.education) {
          setEducation(eduRes.value.education);
          setDraftEducation(eduRes.value.education);
        }

        if (expRes.status === "fulfilled" && expRes.value?.experience) {
          setExperience(expRes.value.experience);
          setDraftExperience(expRes.value.experience);
        }

        if (certsRes.status === "fulfilled" && certsRes.value?.certifications) {
          setCertifications(certsRes.value.certifications);
          setDraftCertifications(certsRes.value.certifications);
        }

        if (langRes.status === "fulfilled" && langRes.value?.languages) {
          setLanguages(langRes.value.languages);
          setDraftLanguages(langRes.value.languages);
        }

        if (milRes.status === "fulfilled" && milRes.value?.military) {
          setMilitary(milRes.value.military);
          setDraftMilitary(milRes.value.military);
        }

        if (volRes.status === "fulfilled" && volRes.value?.volunteering) {
          setVolunteering(volRes.value.volunteering);
          setDraftVolunteering(volRes.value.volunteering);
        }

        /* Compute section counts */
        const counts: Record<string, number> = {};
        if (expRes.status === "fulfilled" && expRes.value?.experience) counts.experience = expRes.value.experience.length;
        if (eduRes.status === "fulfilled" && eduRes.value?.education) counts.education = eduRes.value.education.length;
        if (volRes.status === "fulfilled" && volRes.value?.volunteering) counts.volunteering = volRes.value.volunteering.length;
        if (certsRes.status === "fulfilled" && certsRes.value?.certifications) counts.certifications = certsRes.value.certifications.length;
        if (langRes.status === "fulfilled" && langRes.value?.languages) counts.languages = langRes.value.languages.length;
        if (milRes.status === "fulfilled" && milRes.value?.military) counts.military = milRes.value.military.length;
        setItemCounts(counts);

        if (rankRes.status === "fulfilled" && rankRes.value) {
          setCompletedTasks(rankRes.value.completedTasks ?? 0);
        }
      } catch (error) {
        console.error('❌ Error loading profile data:', error);
        /* fall back to defaults on network error */
      }
    }
    fetchAll();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Keep sidebar counts in sync with state */
  useEffect(() => {
    setItemCounts((prev) => ({
      ...prev,
      experience: experience.length,
      education: education.length,
      certifications: certifications.length,
    }));
  }, [experience, education, certifications]);

  const completedSections = useMemo(
    () => sections.filter((s) => !s.optional && (itemCounts[s.id] ?? 0) > 0).length,
    [itemCounts]
  );

  const requiredSectionsCount = sections.filter((s) => !s.optional).length;
  const completion = Math.round((completedSections / requiredSectionsCount) * 100);
  const fullName =
    [session?.user?.firstName, session?.user?.lastName].filter(Boolean).join(" ") ||
    session?.user?.name ||
    "Student Profile";

  const contactDetails = editableContact;

  const extractGithubUsername = (url: string) => {
    if (!url) return null;
    const match = url.match(/github\.com\/([^/?#]+)/i);
    return match ? match[1] : null;
  };

  const handleGithubBlur = async (url: string) => {
    const username = extractGithubUsername(url);
    if (!username) return;

    try {
      const response = await fetch(`/api/github/pinned?username=${encodeURIComponent(username)}`);
      const data = await response.json();
      if (data.projects && data.projects.length > 0) {
        console.log('🚀 Importing projects from GitHub:', data.projects);
        apiUpdateProjects(data.projects)
          .then(res => {
            console.log('✅ Projects saved to backend:', res);
            toast.success(`Automatically imported ${data.projects.length} projects from GitHub!`, {
              description: "Refresh the page to see them in your projects section.",
            });
          })
          .catch(err => console.error('❌ Failed to save imported projects:', err));
      }
    } catch (error) {
      console.error("Error fetching GitHub projects:", error);
    }
  };

  const getInitials = (name: string) => {
    const parts = name.split(' ').filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return parts[0] ? parts[0][0].toUpperCase() : '?';
  };

  function startEditing() {
    setDraftContact({ ...editableContact });
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftContact({ ...editableContact });
    setIsEditing(false);
  }

  function saveEditing() {
    setEditableContact({ ...draftContact });
    setIsEditing(false);
    console.log('📤 Saving profile:', draftContact);
    apiUpdateProfile(draftContact)
      .then(res => {
        console.log('✅ Profile saved successfully:', res);
      })
      .catch(err => {
        console.error('❌ Failed to save profile:', err);
        alert(`Error saving profile: ${err.message}`);
      });
  }

  function updateDraft(field: keyof typeof draftContact, value: string) {
    setDraftContact((prev) => ({ ...prev, [field]: value }));
  }

  /* Avatar upload */
  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('File size must be less than 5MB');
      return;
    }

    // Read the file and open the cropper modal
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      setImageToCrop(reader.result?.toString() || null);
      setCropModalOpen(true);
    });
    reader.readAsDataURL(file);

    // Clear the input value so the same file can be selected again
    if (avatarInputRef.current) {
      avatarInputRef.current.value = "";
    }
  }

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  async function handleCropAccept() {
    if (!imageToCrop || !croppedAreaPixels) {
      alert("Please wait for the image to load or try moving the crop area.");
      return;
    }

    try {
      const croppedImageFile = await getCroppedImg(imageToCrop, croppedAreaPixels);
      if (!croppedImageFile) throw new Error("Failed to crop image");

      // Show optimistic preview
      const previewUrl = URL.createObjectURL(croppedImageFile);
      setAvatarUrl(previewUrl);
      setCropModalOpen(false);

      // Upload to backend
      console.log('📤 Uploading avatar:', croppedImageFile.name, croppedImageFile.type, croppedImageFile.size);
      const res = await apiUploadAvatar(croppedImageFile);
      console.log('✅ Avatar uploaded successfully:', res);
      if (res.avatarUrl) {
        setAvatarUrl(res.avatarUrl);
        window.dispatchEvent(
          new CustomEvent("profile:avatar-updated", { detail: { avatarUrl: res.avatarUrl } })
        );
      }

    } catch (err: any) {
      console.error('❌ Avatar upload failed:', err);
      alert(`Upload failed: ${err.message}`);
    }
  }

  /* Skills helpers */
  function saveSkills() {
    setSkills([...draftSkills]);
    setModalOpen(null);
    console.log('💾 Saving skills:', draftSkills);
    apiUpdateSkills(draftSkills)
      .then(res => console.log('✅ Skills saved:', res))
      .catch(err => console.error('❌ Failed to save skills:', err));
  }
  function addSkill() {
    const trimmed = newSkill.trim();
    if (trimmed && !draftSkills.includes(trimmed)) {
      setDraftSkills([...draftSkills, trimmed]);
      setNewSkill("");
    }
  }

  /* Education helpers */
  function saveEducation() {
    setEducation([...draftEducation]);
    setModalOpen(null);
    console.log('💾 Saving education:', draftEducation);
    apiUpdateEducation(draftEducation)
      .then(res => console.log('✅ Education saved:', res))
      .catch(err => console.error('❌ Failed to save education:', err));
  }
  function updateEdu(idx: number, field: keyof EducationEntry, value: string | string[]) {
    setDraftEducation((prev) => prev.map((e, i) => (i === idx ? { ...e, [field]: value } : e)));
  }
  function addEducation() {
    setDraftEducation([...draftEducation, { school: "", degree: "", fieldOfStudy: "", startMonth: "", startYear: "", endMonth: "", endYear: "", grade: "", activities: "", description: "", skills: [] }]);
  }

  /* Experience helpers */
  function saveExperience() {
    setExperience([...draftExperience]);
    setModalOpen(null);
    console.log('💾 Saving experience:', draftExperience);
    apiUpdateExperience(draftExperience)
      .then(res => console.log('✅ Experience saved:', res))
      .catch(err => console.error('❌ Failed to save experience:', err));
  }
  function updateExp(idx: number, field: keyof ExperienceEntry, value: string | string[]) {
    setDraftExperience((prev) => prev.map((e, i) => (i === idx ? { ...e, [field]: value } : e)));
  }
  function addExperience() {
    setDraftExperience([...draftExperience, { company: "", role: "", employmentType: "", location: "", startMonth: "", startYear: "", endMonth: "", endYear: "", description: "", skills: [] }]);
  }

  /* Certification helpers */
  function saveCertifications() {
    setCertifications([...draftCertifications]);
    setModalOpen(null);
    console.log('💾 Saving certifications:', draftCertifications);
    apiUpdateCertifications(draftCertifications)
      .then(res => console.log('✅ Certifications saved:', res))
      .catch(err => console.error('❌ Failed to save certifications:', err));
  }
  function updateCert(idx: number, field: keyof CertificationEntry, value: string | string[]) {
    setDraftCertifications((prev) => prev.map((e, i) => (i === idx ? { ...e, [field]: value } : e)));
  }
  function addCertification() {
    setDraftCertifications([...draftCertifications, { name: "", organization: "", issueMonth: "", issueYear: "", expirationMonth: "", expirationYear: "", credentialId: "", credentialUrl: "", skills: [] }]);
  }

  /* Open a section modal */
  function openModal(section: "experience" | "skills" | "education" | "certifications" | "volunteering" | "languages" | "military") {
    if (section === "experience") { setDraftExperience([...experience]); }
    if (section === "skills") { setDraftSkills([...skills]); }
    if (section === "education") { setDraftEducation([...education]); }
    if (section === "certifications") { setDraftCertifications([...certifications]); }
    if (section === "volunteering") { setDraftVolunteering([...volunteering]); }
    if (section === "languages") { setDraftLanguages([...languages]); }
    if (section === "military") { setDraftMilitary([...military]); }
    setModalOpen(section);
  }
  function closeModal() {
    setModalOpen(null);
  }

  /* Languages helpers */
  function saveLanguages() {
    setLanguages([...draftLanguages]);
    setModalOpen(null);
    console.log('💾 Saving languages:', draftLanguages);
    apiUpdateLanguages(draftLanguages)
      .then(res => {
        if (res?.success) {
          console.log('✅ Languages saved successfully');
          setLanguages(res.languages || draftLanguages);
        } else {
          console.error('❌ Failed to save languages:', res);
        }
      })
      .catch(err => {
        console.error('❌ Error saving languages:', err);
      });
  }
  function updateLanguage(idx: number, field: keyof LanguageEntry, value: string) {
    setDraftLanguages((prev) => prev.map((e, i) => (i === idx ? { ...e, [field]: value } : e)));
  }
  function addLanguage() {
    setDraftLanguages([...draftLanguages, { language: "", proficiency: "basic" }]);
  }
  function deleteLanguage(idx: number) {
    setDraftLanguages((prev) => prev.filter((_, i) => i !== idx));
  }

  /* Military helpers */
  function saveMilitary() {
    setMilitary([...draftMilitary]);
    setModalOpen(null);
    console.log('💾 Saving military:', draftMilitary);
    apiUpdateMilitary(draftMilitary)
      .then(res => {
        if (res?.success) {
          console.log('✅ Military saved successfully');
          setMilitary(res.military || draftMilitary);
        } else {
          console.error('❌ Failed to save military:', res);
        }
      })
      .catch(err => {
        console.error('❌ Error saving military:', err);
      });
  }
  function updateMilitary(idx: number, field: keyof MilitaryEntry, value: string) {
    setDraftMilitary((prev) => prev.map((e, i) => (i === idx ? { ...e, [field]: value } : e)));
  }
  function addMilitary() {
    setDraftMilitary([...draftMilitary, { branch: "", rank: "", role: "", startMonth: "", startYear: "", endMonth: "", endYear: "", description: "" }]);
  }
  function deleteMilitary(idx: number) {
    setDraftMilitary((prev) => prev.filter((_, i) => i !== idx));
  }

  /* Volunteering helpers */
  function saveVolunteering() {
    setVolunteering([...draftVolunteering]);
    setModalOpen(null);
    console.log('💾 Saving volunteering:', draftVolunteering);
    apiUpdateVolunteering(draftVolunteering)
      .then(res => {
        if (res?.volunteering) {
          console.log('✅ Volunteering saved successfully');
          setVolunteering(res.volunteering);
        } else {
          console.error('❌ Failed to save volunteering:', res);
        }
      })
      .catch(err => {
        console.error('❌ Error saving volunteering:', err);
      });
  }
  function updateVolunteeringEntry(idx: number, field: keyof VolunteeringEntry, value: string) {
    setDraftVolunteering((prev) => prev.map((e, i) => (i === idx ? { ...e, [field]: value } : e)));
  }
  function addVolunteeringEntry() {
    setDraftVolunteering([...draftVolunteering, { organization: "", role: "", period: "", description: "" }]);
  }
  function deleteVolunteeringEntry(idx: number) {
    setDraftVolunteering((prev) => prev.filter((_, i) => i !== idx));
  }

  /* Rank helpers */
  function addTask() {
    setCompletedTasks((prev) => prev + 1);
    apiIncrementRank().then((res) => {
      if (res?.completedTasks != null) setCompletedTasks(res.completedTasks);
    }).catch(() => { });
  }
  function resetTasks() {
    setCompletedTasks(0);
    apiResetRank().catch(() => { });
  }
  const rankInfo = getCurrentRank(completedTasks);

  return (
    <ProtectedRoute requiredRoles={["student"]}>
      <AnimatePresence>
        {cropModalOpen && imageToCrop && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-cursor flex items-start justify-center bg-slate-900/40 backdrop-blur-md p-4 pt-20"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-card/95 shadow-[0_32px_128px_rgba(76,29,149,0.25)] border border-border/50 backdrop-blur-xl flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border bg-secondary px-8 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                    <Camera className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-black uppercase tracking-[0.2em] text-foreground">Update Avatar</h3>
                    <p className="mt-1 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Crop & Position</p>
                  </div>
                </div>
                <button
                  onClick={() => setCropModalOpen(false)}
                  className="rounded-full p-2.5 text-muted-foreground/80 hover:bg-secondary/20 hover:text-slate-600 transition-all hover:rotate-90 duration-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Cropper Container */}
              <div className="relative w-full h-[380px] bg-slate-950">
                <Cropper
                  image={imageToCrop}
                  crop={crop}
                  zoom={zoom}
                  aspect={1}
                  cropShape="round"
                  showGrid={false}
                  onCropChange={setCrop}
                  onCropComplete={onCropComplete}
                  onZoomChange={setZoom}
                />
                <div className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none">
                  <div className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-[10px] font-bold text-white/90 uppercase tracking-[0.2em] border border-white/10">
                    Drag to Reposition
                  </div>
                </div>
              </div>

              {/* Controls & Actions */}
              <div className="p-8 bg-secondary/50">
                <div className="flex flex-col gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Zoom Level</span>
                      <span className="text-[10px] font-black text-primary bg-secondary px-2 py-0.5 rounded-md">{Math.round(zoom * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      value={zoom}
                      min={1}
                      max={3}
                      step={0.1}
                      aria-labelledby="Zoom"
                      onChange={(e) => setZoom(Number(e.target.value))}
                      className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary transition-all"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setCropModalOpen(false)}
                      className="flex-1 rounded-xl border border-border bg-secondary/50 py-3.5 text-sm font-bold text-muted-foreground transition-all duration-normal hover:bg-secondary hover:text-foreground active:scale-95"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleCropAccept}
                      className="flex-[2] relative group overflow-hidden rounded-xl bg-primary py-3.5 text-sm font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-primary/25 transition-all duration-normal hover:shadow-floating active:scale-95"
                    >
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
                      Set Profile Picture
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex-1 bg-background text-foreground">
        {/* ── Cover banner ── */}
        <div className="relative h-64 w-full overflow-hidden pt-16">
          <div className={`absolute inset-0 transition-colors duration-1000 ${isDark ? 'bg-background' : 'bg-secondary'}`} />
          {/* Subtle cinematic glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--primary),transparent)] opacity-[0.15]" />

          {/* Precision grid */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />

          {/* Ambient orbs - more subtle */}
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
          <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-primary/5 blur-[100px]" />

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent" />
        </div>


      </div>

      {/* ── Profile card (overlaps banner) ── */}
      <div className="relative z-10 mx-auto -mt-24 max-w-7xl px-6">
        <section className="group/card relative overflow-hidden rounded-xl border border-border bg-card shadow-overlay transition-all duration-normal hover:shadow-modal">
          {/* Subtle animated border glow */}
          <div className="absolute -inset-px rounded-xl bg-linear-to-r from-primary/20 via-transparent to-primary/10 opacity-0 transition-opacity duration-normal group-hover/card:opacity-100" style={{ zIndex: -1 }} />
          {/* Gradient accent line */}
          <div className="h-1 w-full bg-linear-to-r from-primary to-primary/40" />
          {/* Decorative corner accent */}
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-linear-to-br from-primary/5 to-accent/5 blur" />
          <div className="px-6 pb-8 pt-6 sm:px-8 lg:px-7">
            {/* Avatar row - horizontal with buttons on right */}
            <div className="flex flex-row gap-6 items-start justify-between">
              <div className="group relative h-40 w-40 shrink-0 rounded-full sm:h-44 sm:w-44">
                <div className="absolute -inset-1.5 rounded-full bg-linear-to-br from-primary via-accent to-primary opacity-50 blur-md transition-all duration-normal group-hover:opacity-80 group-hover:blur-lg" />
                <div className="absolute -inset-3 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle, var(--primary), transparent 70%)", animation: "profileRingPulse 2s infinite" }} />
                <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-background shadow-[0_8px_40px_rgba(76,29,149,0.15)] transition-shadow duration-500 group-hover:shadow-[0_12px_50px_rgba(76,29,149,0.25)]">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={fullName}
                      className="h-full w-full object-cover"
                      crossOrigin="anonymous"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-primary to-accent text-5xl font-black text-white">
                      {getInitials(fullName)}
                    </div>
                  )}
                </div>
                {/* Camera overlay button */}
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-primary text-white shadow-lg transition hover:scale-110 hover:bg-primary/90"
                  aria-label="Change photo"
                >
                  <Camera className="h-4 w-4" />
                </button>
                {/* Rank badge on avatar */}
                <div className={`absolute -left-1 -top-1 flex h-9 w-9 items-center justify-center rounded-2xl ${rankInfo.current.gradient} border-2 border-background text-white shadow-lg`} title={`${rankInfo.current.name} — ${completedTasks} tasks`}>
                  <span className="scale-[0.80]">{rankInfo.current.icon}</span>
                </div>
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>

              <div className="flex flex-1 flex-col gap-4 sm:gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <h1 className="font-display text-2xl font-black leading-tight tracking-tight text-foreground sm:text-3xl">
                      {fullName}
                    </h1>
                    <button
                      type="button"
                      onClick={() => setActiveTab("Rank")}
                      className={`group inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.4em] text-primary transition-all hover:-translate-y-0.5 hover:bg-primary/20`}
                      title="View rank details"
                    >
                      <span className="scale-[0.7]">{rankInfo.current.icon}</span>
                      {rankInfo.current.name}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={isEditing ? draftContact.title : editableContact.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditableContact((prev) => ({ ...prev, title: val }));
                      setDraftContact((prev) => ({ ...prev, title: val }));
                      apiUpdateProfile({ title: val })
                        .catch(err => console.error('❌ Failed to save job title:', err));
                    }}
                    className="mt-2 w-full border-0 border-b border-transparent bg-transparent px-0 py-0.5 text-sm font-bold text-muted-foreground outline-none transition-colors placeholder:text-muted-foreground/50 hover:border-border focus:border-primary focus:text-foreground"
                    placeholder="Add your job title, e.g. Full Stack MERN Developer"
                  />
                  {isEditing ? (
                    <textarea
                      value={draftContact.bio}
                      onChange={(e) => updateDraft("bio", e.target.value)}
                      rows={3}
                      className="mt-3 w-full resize-none rounded-xl border border-border bg-secondary/20 px-3 py-2.5 text-[15px] font-medium leading-[160%] text-foreground outline-none shadow-sm transition-all focus:border-primary focus:ring-1 focus:ring-primary/20"
                    />
                  ) : (
                    <p className="mt-3 max-w-none text-[15px] font-medium leading-[165%] text-muted-foreground">
                      {contactDetails.bio}
                    </p>
                  )}
                </div>

                {!isEditing ? (
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    {/* Stat badges */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all duration-normal hover:-translate-y-0.5 hover:shadow-raised">
                        <Briefcase className="h-3 w-3" />
                        {experience.length} Experience
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all duration-normal hover:-translate-y-0.5 hover:shadow-raised">
                        <Sparkles className="h-3 w-3" />
                        {skills.length} Skills
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all duration-normal hover:-translate-y-0.5 hover:shadow-raised">
                        <GraduationCap className="h-3 w-3" />
                        {education.length} Education
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all duration-normal hover:-translate-y-0.5 hover:shadow-raised">
                        <Award className="h-3 w-3" />
                        {certifications.length} Certs
                      </span>
                    </div>

                    {/* Buttons section - right side, same row as badges */}
                    <div className="flex flex-wrap items-center justify-start gap-3 lg:justify-end">
                      <button
                        type="button"
                        onClick={startEditing}
                        className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-bold text-foreground shadow-raised transition-all hover:-translate-y-0.5 hover:bg-secondary hover:shadow-floating active:scale-95"
                      >
                        <Pencil className="h-4 w-4" />
                        Edit Info
                      </button>

                      {/* ── Magnet ATS button ── */}
                      <MagnetButton
                        className="group relative inline-flex h-12 shrink-0 items-center gap-2.5 overflow-hidden rounded-xl border border-primary/30 bg-primary px-8 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-95"
                        onClick={() => router.push("/student/profile/ats")}
                      >
                        {/* Electric sweep */}
                        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                          <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          <span className="absolute -left-full top-0 h-full w-1/2 bg-linear-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[electricSweep_0.8s_ease-out_forwards]" />
                        </span>
                        <Zap className="relative h-4 w-4 text-white" />
                        <span className="relative text-[10px] font-black uppercase tracking-[0.2em]">Generate ATS Resume</span>
                      </MagnetButton>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center sm:gap-4 sm:self-end">
                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={saveEditing}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all duration-normal hover:-translate-y-0.5 hover:shadow-floating"
                      >
                        <Check className="h-4 w-4" />
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-5 py-2.5 text-sm font-bold text-muted-foreground shadow-sm transition-all duration-normal hover:bg-secondary hover:shadow-raised"
                      >
                        <X className="h-4 w-4" />
                        Cancel
                      </button>
                    </div>

                    <MagnetButton
                      className="group relative inline-flex shrink-0 items-center gap-2.5 overflow-hidden rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all duration-normal hover:-translate-y-0.5 hover:shadow-floating active:scale-95"
                      onClick={() => router.push("/student/profile/ats")}
                    >
                      <Zap className="relative h-5 w-5 text-yellow-300 drop-shadow-[0_0_6px_rgba(250,204,21,0.8)] transition duration-normal group-hover:scale-125" />
                      <span className="relative font-black uppercase tracking-[0.2em]">Generate ATS Resume</span>
                      <FileText className="relative h-4 w-4 text-white/60 transition-all duration-normal group-hover:text-white" />
                    </MagnetButton>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Modern Animated Contact Section ── */}
          <div className="mt-8 rounded-2xl border border-border bg-card shadow-elevated  overflow-hidden">
            {/* Header with animated underline */}
            <div className="relative border-b border-border px-6 py-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Connect & Collaborate</h3>
              <div className="absolute bottom-0 left-0 h-0.5 w-12 bg-primary" />
            </div>

            {isEditing ? (
              <div className="space-y-4 bg-secondary/30 p-8">
                {/* Location */}
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-primary/60 uppercase tracking-[0.4em] px-1">Location</span>
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-normal focus-within:border-primary focus-within:shadow-raised">
                    <MapPin className="h-5 w-5 text-primary shrink-0" />
                    <input
                      type="text"
                      value={draftContact.location}
                      onChange={(e) => updateDraft("location", e.target.value)}
                      className="flex-1 bg-transparent text-sm font-bold text-foreground outline-none placeholder:text-muted-foreground/40"
                      placeholder="City, Country"
                    />
                  </div>
                </label>

                {/* Phone */}
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-primary/60 uppercase tracking-[0.4em] px-1">Phone</span>
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-normal focus-within:border-primary focus-within:shadow-raised">
                    <Phone className="h-5 w-5 text-primary shrink-0" />
                    <input
                      type="tel"
                      value={draftContact.phone}
                      onChange={(e) => updateDraft("phone", e.target.value)}
                      className="flex-1 bg-transparent text-sm font-bold text-foreground outline-none placeholder:text-muted-foreground/40"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </label>

                {/* Email */}
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-primary/60 uppercase tracking-[0.4em] px-1">Email</span>
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-normal focus-within:border-primary focus-within:shadow-raised">
                    <Mail className="h-5 w-5 text-primary shrink-0" />
                    <input
                      type="email"
                      value={draftContact.email}
                      onChange={(e) => updateDraft("email", e.target.value)}
                      className="flex-1 bg-transparent text-sm font-bold text-foreground outline-none placeholder:text-muted-foreground/40"
                      placeholder="your@email.com"
                    />
                  </div>
                </label>

                {/* LinkedIn */}
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-primary/60 uppercase tracking-[0.4em] px-1">LinkedIn</span>
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-normal focus-within:border-primary focus-within:shadow-raised">
                    <Linkedin className="h-5 w-5 text-primary shrink-0" />
                    <input
                      type="text"
                      value={draftContact.linkedin}
                      onChange={(e) => updateDraft("linkedin", e.target.value)}
                      className="flex-1 bg-transparent text-sm font-bold text-foreground outline-none placeholder:text-muted-foreground/40"
                      placeholder="linkedin.com/in/yourprofile"
                    />
                  </div>
                </label>

                {/* GitHub */}
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-primary/60 uppercase tracking-[0.4em] px-1">GitHub</span>
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-normal focus-within:border-primary focus-within:shadow-raised">
                    <Github className="h-5 w-5 text-primary shrink-0" />
                    <input
                      type="text"
                      value={draftContact.github}
                      onChange={(e) => updateDraft("github", e.target.value)}
                      onBlur={(e) => handleGithubBlur(e.target.value)}
                      className="flex-1 bg-transparent text-sm font-bold text-foreground outline-none placeholder:text-muted-foreground/40"
                      placeholder="github.com/yourprofile"
                    />
                  </div>
                </label>

              </div>
            ) : (
              <div className="bg-secondary/20 p-8">
                {/* Contact items with staggered animation */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 auto-rows-max">
                  {/* Location */}
                  <div
                    className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-normal hover:shadow-floating hover:-translate-y-1 hover:border-primary/40 cursor-default"
                  >
                    <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
                    <div className="relative flex flex-col gap-2.5">
                      <div className="relative flex items-center justify-center h-9 w-9 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all duration-normal">
                        <MapPin className="h-4.5 w-4.5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Location</p>
                        <p className="mt-1 text-sm font-bold text-foreground">{contactDetails.location}</p>
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  {contactDetails.phone && (
                    <div
                      className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-normal hover:shadow-floating hover:-translate-y-1 hover:border-primary/40 cursor-default"
                    >
                      <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
                      <div className="relative flex flex-col gap-2.5">
                        <div className="relative flex items-center justify-center h-9 w-9 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all duration-normal">
                          <Phone className="h-4.5 w-4.5 text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Phone</p>
                          <p className="mt-1 text-sm font-bold text-foreground truncate">{contactDetails.phone}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Email */}
                  {contactDetails.email && (
                    <div
                      className="group relative  overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-normal hover:shadow-floating hover:-translate-y-1 hover:border-warning/40 cursor-default"
                      style={{ animationDelay: "0.2s" }}
                    >
                      <div className="absolute inset-0 bg-linear-to-br from-warning/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
                      <div className="relative flex flex-col gap-2.5">
                        <div className="relative flex items-center justify-center h-9 w-9 rounded-lg bg-warning/10 group-hover:bg-warning/20 transition-all duration-normal">
                          <Mail className="h-4.5 w-4.5 text-warning" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-warning/60">Email</p>
                          <p className="mt-1 text-sm font-bold text-foreground truncate text-ellipsis">{contactDetails.email}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* LinkedIn */}
                  {contactDetails.linkedin && (
                    <div
                      className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-normal hover:shadow-floating hover:-translate-y-1 hover:border-primary/40 cursor-pointer"
                      style={{ animationDelay: "0.25s" }}
                      onClick={() => {
                        let url = contactDetails.linkedin;
                        if (!url.startsWith('http://') && !url.startsWith('https://')) {
                          url = `https://${url}`;
                        }
                        window.open(url, '_blank');
                      }}
                    >
                      <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
                      <div className="relative flex flex-col gap-2.5">
                        <div className="relative flex items-center justify-center h-9 w-9 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all duration-normal">
                          <Linkedin className="h-4.5 w-4.5 text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">LinkedIn</p>
                          <div className="mt-1 flex items-center gap-1">
                            <p className="text-sm font-bold text-foreground truncate flex-1">Profile</p>
                            <ExternalLink className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* GitHub */}
                  {contactDetails.github && (
                    <div
                      className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-normal hover:shadow-floating hover:-translate-y-1 hover:border-primary/40 cursor-pointer"
                      style={{ animationDelay: "0.3s" }}
                      onClick={() => {
                        let url = contactDetails.github;
                        if (!url.startsWith('http://') && !url.startsWith('https://')) {
                          url = `https://${url}`;
                        }
                        window.open(url, '_blank');
                      }}
                    >
                      <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-normal" />
                      <div className="relative flex flex-col gap-2.5">
                        <div className="relative flex items-center justify-center h-9 w-9 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all duration-normal">
                          <Github className="h-4.5 w-4.5 text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">GitHub</p>
                          <div className="mt-1 flex items-center gap-1">
                            <p className="text-sm font-bold text-foreground truncate flex-1">Profile</p>
                            <ExternalLink className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* ── Body (sidebar + main) ── */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* ── Sidebar ── */}
          <aside className="space-y-6 lg:sticky lg:top-8 lg:self-start">
            {/* Completion card */}
            <div className="group/comp relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-elevated transition-all duration-normal hover:shadow-floating">
              {/* Decorative glow */}
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-linear-to-br from-primary/5 to-accent/5 blur-2xl transition-all duration-normal group-hover/comp:scale-150" />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Completion</p>
                  <p className="mt-2 font-display text-4xl font-black tabular-nums tracking-tight text-foreground">{completion}<span className="text-xl text-muted-foreground">%</span></p>
                </div>
                {/* Circular progress ring */}
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <svg className="-rotate-90" width="64" height="64" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="var(--border)" strokeWidth="5" />
                    <circle cx="32" cy="32" r="28" fill="none" stroke="url(#progressGrad)" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 28}`} strokeDashoffset={`${2 * Math.PI * 28 * (1 - completion / 100)}`} className="transition-all duration-normal ease-out" />
                    <defs>
                      <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="var(--primary)" />
                        <stop offset="50%" stopColor="var(--accent)" />
                        <stop offset="100%" stopColor="var(--primary)" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <Sparkles className="absolute h-5 w-5 text-violet-500" />
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completion}%` }}
                  className="h-full rounded-full bg-primary shadow-lg shadow-primary/20 transition-all duration-1000 ease-out"
                />
              </div>
              <p className="mt-4 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">
                <span className="text-primary">{completedSections}</span> of {requiredSectionsCount} sections filled
              </p>
            </div>

            {/* Section links */}
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated  profile-card-reveal" style={{ animationDelay: "0.1s" }}>
              <div className="border-b border-border px-6 py-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Sections</h3>
              </div>
              <div className="divide-y divide-border/50">
                {sections.map((section) => {
                  const count = itemCounts[section.id] ?? 0;
                  const filled = count > 0;
                  const hasModal = ["experience", "education", "certifications", "languages", "military"].includes(section.id);
                  const inner = (
                    <>
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-normal ${filled
                          ? "bg-primary text-white shadow-raised"
                          : "bg-secondary text-muted-foreground/60 group-hover:bg-secondary/80"
                          }`}
                      >
                        {section.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-foreground transition duration-normal group-hover:text-primary">{section.title}</p>
                        <p className="mt-0.5 truncate text-[13px] text-muted-foreground/60">{section.hint}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {filled && (
                          <div className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                            Done
                          </div>
                        )}
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/40 transition-all duration-normal group-hover:translate-x-1 group-hover:text-primary" />
                      </div>
                    </>
                  );
                  return hasModal ? (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => openModal(section.id as "experience" | "education" | "certifications")}
                      className="group flex w-full items-center gap-4 px-6 py-4 text-left transition-all duration-normal hover:bg-secondary/50"
                    >
                      {inner}
                    </button>
                  ) : (
                    <Link
                      key={section.id}
                      href={section.href}
                      className="group flex items-center gap-4 px-6 py-4 transition-all duration-normal hover:bg-secondary/50"
                    >
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* ── Main content ── */}
          <main className="space-y-6">
            {/* ── Tab navigation ── */}
            <nav className="flex items-center gap-1.5 rounded-2xl border border-border bg-card/80 p-2 shadow-elevated backdrop-blur-md">
              {profileTabs.map((tab) => {
                const tabIcons: Record<string, React.ReactNode> = {
                  Resume: <FileText className="h-4 w-4" />,
                  Career: <Briefcase className="h-4 w-4" />,
                  Rank: <Trophy className="h-4 w-4" />,
                  More: <Sparkles className="h-4 w-4" />,
                };
                const isActive = activeTab === tab;
                return (
                  <motion.button
                    key={tab}
                    type="button"
                    whileHover={{ y: isActive ? 0 : -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(tab)}
                    className={`relative flex items-center gap-2 rounded-xl px-5 py-3 text-[10px] font-black uppercase tracking-[0.4em] transition-colors duration-300 ${isActive
                      ? "text-white"
                      : "text-muted-foreground hover:text-primary"
                      }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-xl bg-primary shadow-lg shadow-primary/25"
                        transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {tabIcons[tab]}
                      {tab}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            {/* ═══ RANK TAB ═══ */}
            {activeTab === "Rank" && (
              <>
                {/* ── Current rank hero ── */}
                <div className="relative overflow-hidden rounded-3xl border border-border bg-linear-to-br from-background via-surface-sunken to-primary/10 p-0 shadow-floating dark:via-primary/5 dark:to-primary/20">
                  {/* Animated background effects */}
                  <div className="absolute inset-0">
                    <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full blur-[100px] opacity-20 dark:opacity-40" style={{ background: `radial-gradient(circle, ${rankInfo.current.glowColor}, transparent 70%)`, animation: "pulse 3s ease-in-out infinite" }} />
                    <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full blur-[80px] opacity-10 dark:opacity-30" style={{ background: `radial-gradient(circle, ${rankInfo.current.glowColor}, transparent 70%)`, animation: "pulse 4s ease-in-out infinite", animationDelay: "1.5s" }} />
                    <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[60px]" />
                  </div>

                  <div className="relative px-8 pb-10 pt-10">
                    {/* Rank badge */}
                    <div className="flex flex-col items-center gap-6">
                      <div className="relative">
                        {/* Outer ring glow */}
                        <div className="absolute -inset-4 rounded-full opacity-30 blur-xl dark:opacity-60" style={{ background: `radial-gradient(circle, ${rankInfo.current.glowColor}, transparent 70%)` }} />
                        {/* Ring */}
                        <div className={`relative flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-br ${rankInfo.current.gradient} p-0.75 shadow-floating`}>
                          <div className="flex h-full w-full items-center justify-center rounded-full bg-background/90 backdrop-blur-sm">
                            <span className="scale-150 text-foreground">{rankInfo.current.icon}</span>
                          </div>
                        </div>
                        {/* Sparkle dots */}
                        <div className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-primary/40" style={{ animationDuration: "2s" }} />
                        <div className="absolute -bottom-0.5 -left-1 h-2 w-2 animate-ping rounded-full bg-primary/20" style={{ animationDuration: "3s", animationDelay: "0.5s" }} />
                      </div>

                      <div className="text-center">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Current Phase</p>
                        <h2 className={`mt-3 font-display text-4xl font-black uppercase tracking-tight bg-linear-to-r ${rankInfo.current.gradient} bg-clip-text text-transparent`}>
                          {rankInfo.current.name}
                        </h2>
                        <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted-foreground/80 font-medium">{rankInfo.current.description}</p>
                      </div>

                      {/* Task counter */}
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <p className="font-display text-4xl font-black tabular-nums text-foreground">{completedTasks}</p>
                          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-1">Tasks Done</p>
                        </div>
                        {rankInfo.next && (
                          <>
                            <div className="h-10 w-px bg-border" />
                            <div className="text-center">
                              <p className="font-display text-4xl font-black tabular-nums text-foreground/40">{rankInfo.next.tasksRequired - completedTasks}</p>
                              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-1">To Next Phase</p>
                            </div>
                          </>
                        )}
                      </div>

                      {/* Progress bar */}
                      {rankInfo.next && (
                        <div className="w-full max-w-sm">
                          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 mb-3">
                            <span>{rankInfo.current.name}</span>
                            <span>{rankInfo.next.name}</span>
                          </div>
                          <div className="relative h-2.5 overflow-hidden rounded-full bg-muted/30">
                            <div
                              className={`absolute inset-y-0 left-0 rounded-full bg-linear-to-r ${rankInfo.current.gradient} transition-all duration-700 ease-out`}
                              style={{ width: `${rankInfo.progress}%` }}
                            />
                          </div>
                          <p className="mt-2.5 text-center text-[11px] font-black uppercase tracking-[0.1em] text-primary/60">{Math.round(rankInfo.progress)}% to {rankInfo.next.name}</p>
                        </div>
                      )}
                      {!rankInfo.next && (
                        <p className="text-sm font-black uppercase tracking-[0.2em] text-primary/80">🏆 Maximum rank achieved!</p>
                      )}

                      {/* Action buttons */}
                      <div className="flex items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={addTask}
                          className={`group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-xl bg-primary px-8 text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-floating active:scale-95`}
                        >
                          <Plus className="relative h-4 w-4" />
                          <span className="relative">Complete Task</span>
                        </button>
                        {completedTasks > 0 && (
                          <button
                            type="button"
                            onClick={resetTasks}
                            className="h-12 px-6 rounded-xl border border-border bg-card text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all hover:bg-secondary active:scale-95"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Phase Progression ladder ── */}
                <div className="rounded-xl border border-border bg-card p-8 shadow-raised">
                  <div className="flex items-center gap-3 mb-10">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary shadow-sm">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <h2 className="text-xl font-black text-foreground uppercase tracking-[0.2em]">Phase Progression</h2>
                  </div>

                  <div className="relative space-y-4">
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-border/50" />
                    {rankTiers.map((tier, idx) => {
                      const unlocked = completedTasks >= tier.tasksRequired;
                      const isCurrent = idx === rankInfo.currentIndex;
                      return (
                        <div key={tier.name} className={cn(
                          "relative flex items-center gap-6 p-4 rounded-xl transition-all duration-normal",
                          isCurrent ? "bg-secondary/50 border border-primary/20" : "opacity-60"
                        )}>
                          <div className={cn(
                            "relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 transition-all duration-normal",
                            unlocked ? "bg-primary border-primary text-white" : "bg-card border-border text-muted-foreground/40"
                          )}>
                            {unlocked ? <Check className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <h3 className="font-bold text-foreground">{tier.name}</h3>
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/40">{tier.tasksRequired} Tasks</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{tier.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* ── Stats strip ── */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: "Phases Unlocked", value: `${rankInfo.currentIndex + 1}/${rankTiers.length}` },
                    { label: "Total Tasks", value: String(completedTasks) },
                    { label: "Phase Progress", value: `${Math.round(rankInfo.progress)}%` },
                  ].map((stat) => (
                    <div key={stat.label} className="group/stat relative overflow-hidden rounded-xl border border-border bg-card p-6 text-center shadow-raised transition-all duration-normal hover:shadow-floating">
                      <p className="text-3xl font-black tabular-nums text-foreground">{stat.value}</p>
                      <p className="mt-2 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* ═══ DEFAULT CONTENT (Resume/Career/More tabs) ═══ */}
            {activeTab !== "Rank" && (
              <div className="profile-tab-in space-y-6">

                {/* ── Experience card ── */}
                <section id="experience" className="relative overflow-hidden rounded-xl border border-border bg-card px-8 py-7 shadow-raised transition-all duration-normal hover:shadow-floating">
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary shadow-sm">
                        <Briefcase className="h-4.5 w-4.5" />
                      </div>
                      <h2 className="font-display text-lg font-black text-foreground uppercase tracking-[0.2em]">Experience</h2>
                    </div>
                    <button type="button" onClick={() => openModal("experience")} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground/60 transition-all duration-normal hover:bg-secondary hover:text-primary hover:shadow-raised" aria-label="Edit experience"><Edit3 className="h-4.5 w-4.5" /></button>
                  </div>
                  <div className="mt-6 space-y-3">
                    {experience.length === 0 && <p className="text-sm text-muted-foreground">No experience added yet.</p>}
                    {experience.map((entry, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="group/entry overflow-hidden rounded-xl border border-border bg-secondary/30 transition-all duration-normal hover:border-primary/30 hover:bg-card hover:shadow-floating"
                      >
                        <div className="flex">
                          <div className="w-1.5 shrink-0 bg-primary transition-all duration-normal group-hover/entry:w-2" />
                          <div className="flex-1 px-6 py-4">
                            <div className="flex flex-col gap-1.5">
                              <p className="text-lg font-black leading-tight text-foreground tracking-tight">{entry.role}</p>
                              <p className="text-sm font-bold text-primary">
                                {entry.company}{entry.employmentType ? ` · ${entry.employmentType}` : ""}
                              </p>
                              <p className="text-[14px] font-medium leading-4.5 text-muted-foreground">
                                {entry.startMonth && entry.startYear ? `${entry.startMonth.slice(0, 3)} ${entry.startYear}` : ""}{entry.startYear && entry.endYear ? " – " : ""}{entry.endMonth && entry.endYear ? `${entry.endMonth.slice(0, 3)} ${entry.endYear}` : entry.endYear ? entry.endYear : "Present"}
                              </p>
                              {entry.location && <p className="text-[13px] font-medium text-muted-foreground">{entry.location}</p>}
                              {entry.description && <p className="mt-1 text-[14px] leading-[160%] text-muted-foreground">{entry.description}</p>}
                              {(entry.skills ?? []).length > 0 && (
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {(entry.skills ?? []).map((s) => <span key={s} className="rounded-full bg-secondary border border-border px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{s}</span>)}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* ── Skills card ── */}
                <section id="skills" className="relative overflow-hidden rounded-xl border border-border bg-card px-8 py-7 shadow-raised transition-all duration-normal hover:shadow-floating">
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary shadow-sm">
                        <Sparkles className="h-4.5 w-4.5" />
                      </div>
                      <h2 className="font-display text-lg font-black text-foreground uppercase tracking-[0.2em]">Skills</h2>
                    </div>
                    <button type="button" onClick={() => openModal("skills")} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground/60 transition-all duration-normal hover:bg-secondary hover:text-primary hover:shadow-raised" aria-label="Edit skills"><Edit3 className="h-4.5 w-4.5" /></button>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {skills.length === 0 && <p className="text-sm text-muted-foreground">No skills added yet.</p>}
                    {skills.map((skill, idx) => (
                      <motion.span
                        key={skill}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: idx * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="cursor-default inline-flex items-center justify-center rounded-full border border-border bg-secondary px-5 py-2 text-[12px] font-black uppercase tracking-[0.2em] text-foreground shadow-sm transition-all duration-normal hover:border-primary/40 hover:bg-card hover:shadow-raised"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </section>

                {/* ── Education card ── */}
                <section id="education" className="relative overflow-hidden rounded-xl border border-border bg-card px-8 py-7 shadow-raised transition-all duration-normal hover:shadow-floating">
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary shadow-sm">
                        <GraduationCap className="h-4.5 w-4.5" />
                      </div>
                      <h2 className="font-display text-lg font-black text-foreground uppercase tracking-[0.2em]">Education</h2>
                    </div>
                    <button type="button" onClick={() => openModal("education")} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground/60 transition-all duration-normal hover:bg-secondary hover:text-primary hover:shadow-raised" aria-label="Edit education"><Edit3 className="h-4.5 w-4.5" /></button>
                  </div>
                  <div className="mt-6 space-y-3">
                    {education.length === 0 && <p className="text-sm text-muted-foreground">No education added yet.</p>}
                    {education.map((entry, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="group/entry overflow-hidden rounded-xl border border-border bg-secondary/30 transition-all duration-normal hover:border-primary/30 hover:bg-card hover:shadow-floating"
                      >
                        <div className="flex">
                          <div className="w-1.5 shrink-0 bg-primary transition-all duration-normal group-hover/entry:w-2" />
                          <div className="flex-1 px-6 py-4">
                            <div className="flex flex-col gap-1.5">
                              <p className="text-lg font-black leading-tight text-foreground tracking-tight">{entry.school}</p>
                              <p className="text-sm font-bold text-primary">
                                {entry.degree}{entry.fieldOfStudy ? `, ${entry.fieldOfStudy}` : ""}
                              </p>
                              <p className="text-[14px] font-medium leading-4.5 text-muted-foreground">
                                {entry.startYear}{entry.startYear && entry.endYear ? " – " : ""}{entry.endYear || ""}
                              </p>
                              {entry.grade && <p className="text-[13px] font-medium text-muted-foreground">Grade: {entry.grade}</p>}
                              {entry.activities && <p className="mt-1 text-[14px] leading-[160%] text-muted-foreground">{entry.activities}</p>}
                              {entry.description && <p className="mt-1 text-[14px] leading-[160%] text-muted-foreground">{entry.description}</p>}
                              {(entry.skills ?? []).length > 0 && (
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {(entry.skills ?? []).map((s) => <span key={s} className="rounded-full bg-secondary border border-border px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{s}</span>)}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* ── Licenses & Certifications card ── */}
                <section id="certifications" className="relative overflow-hidden rounded-xl border border-border bg-card px-8 py-7 shadow-raised transition-all duration-normal hover:shadow-floating">
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary shadow-sm">
                        <Award className="h-4.5 w-4.5" />
                      </div>
                      <h2 className="font-display text-lg font-black text-foreground uppercase tracking-[0.2em]">Licenses & Certifications</h2>
                    </div>
                    <button type="button" onClick={() => openModal("certifications")} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground/60 transition-all duration-normal hover:bg-secondary hover:text-primary hover:shadow-raised" aria-label="Edit certifications"><Edit3 className="h-4.5 w-4.5" /></button>
                  </div>
                  <div className="mt-6 space-y-3">
                    {certifications.length === 0 && <p className="text-sm text-muted-foreground">No certifications added yet.</p>}
                    {certifications.map((entry, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="group/entry overflow-hidden rounded-xl border border-border bg-secondary/30 transition-all duration-normal hover:border-primary/30 hover:bg-card hover:shadow-floating"
                      >
                        <div className="flex">
                          <div className="w-1.5 shrink-0 bg-primary transition-all duration-normal group-hover/entry:w-2" />
                          <div className="flex-1 px-6 py-4">
                            <div className="flex flex-col gap-1.5">
                              <p className="text-lg font-black leading-tight text-foreground tracking-tight">{entry.name}</p>
                              <p className="text-sm font-bold text-primary">{entry.organization}</p>
                              <p className="text-[13px] font-medium leading-4.5 text-muted-foreground/60">
                                {entry.issueMonth && entry.issueYear ? `Issued ${entry.issueMonth.slice(0, 3)} ${entry.issueYear}` : ""}
                                {entry.expirationYear ? ` · Expires ${entry.expirationMonth ? entry.expirationMonth.slice(0, 3) + " " : ""}${entry.expirationYear}` : ""}
                              </p>
                              {entry.credentialId && <p className="text-[12px] font-medium text-muted-foreground/40">Credential ID {entry.credentialId}</p>}
                              {entry.credentialUrl && (
                                <a href={entry.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-black uppercase tracking-[0.2em] text-primary transition-all duration-normal hover:translate-x-1">
                                  <Link2 className="h-3.5 w-3.5" /> View Credential
                                </a>
                              )}
                              {(entry.skills ?? []).length > 0 && (
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {(entry.skills ?? []).map((s) => <span key={s} className="rounded-full bg-secondary border border-border px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{s}</span>)}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* ── Languages card ── */}
                <section id="languages" className="relative overflow-hidden rounded-xl border border-border bg-card px-8 py-7 shadow-raised transition-all duration-normal hover:shadow-floating">
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary shadow-sm">
                        <Globe className="h-4.5 w-4.5" />
                      </div>
                      <h2 className="font-display text-lg font-black text-foreground uppercase tracking-[0.2em]">Languages</h2>
                    </div>
                    <button type="button" onClick={() => openModal("languages")} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground/60 transition-all duration-normal hover:bg-secondary hover:text-primary hover:shadow-raised" aria-label="Edit languages"><Edit3 className="h-4.5 w-4.5" /></button>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {languages.length === 0 && <p className="text-sm text-muted-foreground">No languages added yet.</p>}
                    {languages.map((entry, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: idx * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="cursor-default group flex items-center gap-3 rounded-full border border-border bg-secondary px-5 py-2.5 shadow-sm transition-all duration-normal hover:border-primary/40 hover:bg-card hover:shadow-raised"
                      >
                        <span className="text-sm font-black text-foreground uppercase tracking-tight">{entry.language}</span>
                        <span className="h-1 w-1 rounded-full bg-primary/40" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">{entry.proficiency}</span>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* ── Military Service card ── */}
                <section id="military" className="relative overflow-hidden rounded-xl border border-border bg-card px-8 py-7 shadow-raised transition-all duration-normal hover:shadow-floating">
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary shadow-sm">
                        <Sword className="h-4.5 w-4.5" />
                      </div>
                      <h2 className="font-display text-lg font-black text-foreground uppercase tracking-[0.2em]">Military Service</h2>
                    </div>
                    <button type="button" onClick={() => openModal("military")} className="flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground/60 transition-all duration-normal hover:bg-secondary hover:text-primary hover:shadow-raised" aria-label="Edit military service"><Edit3 className="h-4.5 w-4.5" /></button>
                  </div>
                  <div className="mt-6 space-y-3">
                    {military.length === 0 && <p className="text-sm text-muted-foreground">No military service added yet.</p>}
                    {military.map((entry, idx) => (
                      <div key={idx} className="group/entry overflow-hidden rounded-xl border border-border bg-secondary/30 transition-all duration-normal hover:border-primary/30 hover:bg-card hover:shadow-floating">
                        <div className="flex">
                          <div className="w-1.5 shrink-0 bg-primary transition-all duration-normal group-hover/entry:w-2" />
                          <div className="flex-1 px-6 py-4">
                            <div className="flex flex-col gap-1.5">
                              <p className="text-lg font-black leading-tight text-foreground tracking-tight">{entry.rank}</p>
                              <p className="text-sm font-bold text-primary">{entry.branch}</p>
                              {entry.role && <p className="text-sm font-medium text-muted-foreground">{entry.role}</p>}
                              <p className="text-[13px] font-medium text-muted-foreground/60">
                                {entry.startMonth && entry.startYear ? `${entry.startMonth.slice(0, 3)} ${entry.startYear}` : ""}{entry.startYear && entry.endYear ? " – " : ""}{entry.endMonth && entry.endYear ? `${entry.endMonth.slice(0, 3)} ${entry.endYear}` : entry.endYear ? entry.endYear : "Present"}
                              </p>
                              {entry.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.description}</p>}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* ── Momentum banner ── */}
                <div className="relative overflow-hidden rounded-xl bg-primary p-10 text-white shadow-floating">
                  {/* Cinematic accents */}
                  <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 blur-[80px]" />
                  <div className="absolute -left-10 -bottom-10 h-64 w-64 rounded-full bg-black/10 blur-[80px]" />

                  {/* Precision grid overlay */}
                  <div className="absolute inset-0 opacity-[0.05]"
                    style={{
                      backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                      backgroundSize: "40px 40px"
                    }}
                  />

                  <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                    <div className="max-w-xl">
                      <h3 className="font-display text-2xl font-black tracking-tight mb-3 uppercase">Keep the momentum going!</h3>
                      <p className="text-sm font-medium leading-relaxed text-white/80">
                        {completion === 100
                          ? "Your profile is complete — revisit sections to keep everything up to date."
                          : `You're ${completion}% done. Complete ${requiredSectionsCount - completedSections} more section${requiredSectionsCount - completedSections > 1 ? "s" : ""} to stand out.`}
                      </p>
                    </div>
                    {completion < 100 && (
                      <Link
                        href={sections.find((s) => (itemCounts[s.id] ?? 0) === 0)?.href ?? "/student/profile"}
                        className="h-14 px-10 rounded-full bg-white text-primary flex items-center gap-3 shadow-lg shadow-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all"
                      >
                        <span className="font-black uppercase tracking-[0.4em] text-[12px]">Continue</span>
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ═══════════════ MODALS ═══════════════ */}

      {/* ── Experience Modal ── */}
      <ProfileModal open={modalOpen === "experience"} onClose={closeModal} title="Edit Experience">
        <p className="mb-6 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground"><span className="text-error">*</span> Indicates required</p>
        <div className="space-y-8">
          {draftExperience.map((entry, idx) => (
            <div key={idx} className="rounded-2xl border border-border bg-muted/20 p-5">
              <div className="flex flex-col gap-4">
                <div className="flex justify-end">
                  <button type="button" onClick={() => setDraftExperience((prev) => prev.filter((_, i) => i !== idx))} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-error transition hover:bg-error/10"><Trash2 className="h-4 w-4" /></button>
                </div>
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Title <span className="text-error">*</span></span>
                  <input type="text" value={entry.role} onChange={(e) => updateExp(idx, "role", e.target.value)} placeholder="Ex: Retail Sales Manager" className="h-12 rounded-xl border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Company name <span className="text-error">*</span></span>
                  <input type="text" value={entry.company} onChange={(e) => updateExp(idx, "company", e.target.value)} placeholder="Ex: Microsoft" className="h-12 rounded-xl border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Employment type</span>
                  <select value={entry.employmentType} onChange={(e) => updateExp(idx, "employmentType", e.target.value)} className="h-12 rounded-xl border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20">
                    <option value="">Please select</option>
                    <option>Full-time</option><option>Part-time</option><option>Self-employed</option><option>Freelance</option><option>Contract</option><option>Internship</option><option>Apprenticeship</option><option>Seasonal</option>
                  </select>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Location</span>
                  <input type="text" value={entry.location} onChange={(e) => updateExp(idx, "location", e.target.value)} placeholder="Ex: London, United Kingdom" className="h-12 rounded-xl border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20" />
                </label>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Start date <span className="text-error">*</span></span>
                  <div className="flex gap-4">
                    <select value={entry.startMonth} onChange={(e) => updateExp(idx, "startMonth", e.target.value)} className="flex-1 h-12 rounded-xl border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20">
                      <option value="">Month</option>
                      {months.filter(Boolean).map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <select value={entry.startYear} onChange={(e) => updateExp(idx, "startYear", e.target.value)} className="flex-1 h-12 rounded-xl border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20">
                      <option value="">Year</option>
                      {years.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">End date</span>
                  <div className="flex gap-4">
                    <select value={entry.endMonth} onChange={(e) => updateExp(idx, "endMonth", e.target.value)} className="flex-1 h-12 rounded-xl border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20">
                      <option value="">Month</option>
                      {months.filter(Boolean).map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <select value={entry.endYear} onChange={(e) => updateExp(idx, "endYear", e.target.value)} className="flex-1 h-12 rounded-xl border border-border bg-secondary/50 px-4 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20">
                      <option value="">Year</option>
                      {years.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <label className="flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Description</span>
                  <textarea value={entry.description} onChange={(e) => updateExp(idx, "description", e.target.value)} rows={4} maxLength={2000} placeholder="Describe your role, responsibilities, and achievements…" className="resize-none rounded-xl border border-border bg-secondary/50 px-4 py-3 text-sm font-medium text-foreground outline-none transition-all focus:border-primary/50 focus:ring-2 focus:ring-primary/20" />
                  <span className="self-end text-[10px] font-bold text-muted-foreground/40">{(entry.description ?? "").length}/2,000</span>
                </label>
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-foreground">Skills</span>
                  <div className="flex flex-wrap gap-2">
                    {(entry.skills ?? []).map((s, si) => (
                      <span key={si} className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[13px] font-medium text-primary">
                        {s}
                        <button type="button" onClick={() => updateExp(idx, "skills", (entry.skills ?? []).filter((_, k) => k !== si))} className="text-error hover:text-error"><X className="h-3 w-3" /></button>
                      </span>
                    ))}
                  </div>
                  <input type="text" placeholder="Add a skill and press Enter" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const v = (e.target as HTMLInputElement).value.trim(); if (v && !(entry.skills ?? []).includes(v)) { updateExp(idx, "skills", [...(entry.skills ?? []), v]); (e.target as HTMLInputElement).value = ""; } } }} className="rounded-lg border border-border bg-background px-3 py-2 text-[14px] text-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20" />
                </div>
              </div>
            </div>
          ))}
          <button type="button" onClick={addExperience} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary transition-all hover:border-primary/50 hover:bg-secondary hover:shadow-raised">
            <Plus className="h-4 w-4" /> Add Experience
          </button>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={closeModal} className="h-12 px-8 rounded-xl border border-border bg-card text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all hover:bg-secondary">Cancel</button>
            <button type="button" onClick={saveExperience} className="h-12 px-8 rounded-xl bg-primary text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-lg shadow-primary/25 transition-all hover:brightness-105">Save Changes</button>
          </div>
        </div>
      </ProfileModal>

      {/* ── Skills Modal ── */}
      <ProfileModal open={modalOpen === "skills"} onClose={closeModal} title="Edit Skills">
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2.5">
            {draftSkills.map((skill, idx) => (
              <span key={skill} className="inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-primary/30 bg-primary/10 px-4 py-1.75 text-[14px] font-semibold leading-4.5 text-primary shadow-sm">
                {skill}
                <button type="button" onClick={() => setDraftSkills((prev) => prev.filter((_, i) => i !== idx))} className="ml-0.5 text-error transition hover:text-error" aria-label={`Remove ${skill}`}><X className="h-3.5 w-3.5" /></button>
              </span>
            ))}
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-foreground">Skill <span className="text-error">*</span></span>
            <div className="flex items-center gap-2.5">
              <input type="text" value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }} placeholder="Ex: Project Management" className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground outline-none shadow-sm transition-all focus:border-ring focus:shadow-md focus:ring-1 focus:ring-ring/20" />
              <button type="button" onClick={addSkill} className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-all hover:scale-105 hover:bg-primary/90"><Plus className="h-4 w-4" /></button>
            </div>
          </label>
          {suggestedSkills.filter((s) => !draftSkills.includes(s)).length > 0 && (
            <div className="flex flex-col gap-2 rounded-xl border border-border bg-muted/30 p-4">
              <span className="text-[13px] font-semibold text-muted-foreground">Suggested based on your profile</span>
              <div className="flex flex-wrap gap-2">
                {suggestedSkills.filter((s) => !draftSkills.includes(s)).map((s) => (
                  <button key={s} type="button" onClick={() => setDraftSkills((prev) => [...prev, s])} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-[13px] font-semibold text-muted-foreground shadow-sm transition-all hover:border-primary/50 hover:bg-primary/5 hover:text-primary hover:shadow-md">
                    <Plus className="h-3 w-3" /> {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="flex justify-end gap-3 pt-6">
            <button type="button" onClick={closeModal} className="h-12 px-8 rounded-xl border border-border bg-card text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all hover:bg-secondary">Cancel</button>
            <button type="button" onClick={saveSkills} className="h-12 px-8 rounded-xl bg-primary text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-lg shadow-primary/25 transition-all hover:brightness-105">Save Changes</button>
          </div>
        </div>
      </ProfileModal>

      {/* ── Education Modal ── */}
      <ProfileModal open={modalOpen === "education"} onClose={closeModal} title="Edit Education">
        <p className="mb-4 text-xs font-medium text-muted-foreground"><span className="text-error">*</span> Indicates required</p>
        <div className="space-y-6">
          {draftEducation.map((entry, idx) => (
            <div key={idx} className="rounded-2xl border border-border bg-muted/20 p-5">
              <div className="flex flex-col gap-4">
                <div className="flex justify-end">
                  <button type="button" onClick={() => setDraftEducation((prev) => prev.filter((_, i) => i !== idx))} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-error transition hover:bg-error/10 hover:text-error"><Trash2 className="h-4 w-4" /></button>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">School <span className="text-error">*</span></span>
                  <input type="text" value={entry.school} onChange={(e) => updateEdu(idx, "school", e.target.value)} placeholder="Ex: Boston University" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Degree</span>
                  <input type="text" value={entry.degree} onChange={(e) => updateEdu(idx, "degree", e.target.value)} placeholder="Ex: Bachelor's" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Field of study</span>
                  <input type="text" value={entry.fieldOfStudy} onChange={(e) => updateEdu(idx, "fieldOfStudy", e.target.value)} placeholder="Ex: Business" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Start date</span>
                  <div className="flex gap-3">
                    <select value={entry.startMonth} onChange={(e) => updateEdu(idx, "startMonth", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Month</option>
                      {months.filter(Boolean).map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <select value={entry.startYear} onChange={(e) => updateEdu(idx, "startYear", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Year</option>
                      {years.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">End date (or expected)</span>
                  <div className="flex gap-3">
                    <select value={entry.endMonth} onChange={(e) => updateEdu(idx, "endMonth", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Month</option>
                      {months.filter(Boolean).map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <select value={entry.endYear} onChange={(e) => updateEdu(idx, "endYear", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Year</option>
                      {years.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Grade</span>
                  <input type="text" value={entry.grade} onChange={(e) => updateEdu(idx, "grade", e.target.value)} placeholder="Ex: 3.8 GPA" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Activities and societies</span>
                  <textarea value={entry.activities} onChange={(e) => { if (e.target.value.length <= 500) updateEdu(idx, "activities", e.target.value); }} rows={3} maxLength={500} placeholder="Ex: Volleyball, Dean's List, Phi Beta Kappa" className="resize-none rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[14px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  <span className="self-end text-[12px] text-muted-foreground">{(entry.activities ?? "").length}/500</span>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Description</span>
                  <textarea value={entry.description} onChange={(e) => { if (e.target.value.length <= 1000) updateEdu(idx, "description", e.target.value); }} rows={3} maxLength={1000} placeholder="Describe your studies, achievements, and extracurricular activities…" className="resize-none rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[14px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  <span className="self-end text-[12px] text-muted-foreground">{(entry.description ?? "").length}/1,000</span>
                </label>
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-muted-foreground">Skills</span>
                  <div className="flex flex-wrap gap-2">
                    {(entry.skills ?? []).map((s, si) => (
                      <span key={si} className="inline-flex items-center gap-1 rounded-full border border-warning/30 bg-warning/10 px-3 py-1 text-[13px] font-medium text-warning">
                        {s}
                        <button type="button" onClick={() => updateEdu(idx, "skills", (entry.skills ?? []).filter((_, k) => k !== si))} className="text-error hover:text-error"><X className="h-3 w-3" /></button>
                      </span>
                    ))}
                  </div>
                  <input type="text" placeholder="Add a skill and press Enter" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const v = (e.target as HTMLInputElement).value.trim(); if (v && !(entry.skills ?? []).includes(v)) { updateEdu(idx, "skills", [...(entry.skills ?? []), v]); (e.target as HTMLInputElement).value = ""; } } }} className="rounded-lg border border-border bg-secondary/20 px-3 py-2 text-[14px] outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </div>
              </div>
            </div>
          ))}
          <button type="button" onClick={addEducation} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary transition-all hover:border-primary/50 hover:bg-secondary hover:shadow-raised">
            <Plus className="h-4 w-4" /> Add Education
          </button>
          <div className="flex justify-end gap-3 pt-6">
            <button type="button" onClick={closeModal} className="h-12 px-8 rounded-xl border border-border bg-card text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all hover:bg-secondary">Cancel</button>
            <button type="button" onClick={saveEducation} className="h-12 px-8 rounded-xl bg-primary text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-lg shadow-primary/25 transition-all hover:brightness-105">Save Changes</button>
          </div>
        </div>
      </ProfileModal>

      {/* ── Certifications Modal ── */}
      <ProfileModal open={modalOpen === "certifications"} onClose={closeModal} title="Edit Licenses & Certifications">
        <p className="mb-4 text-xs font-medium text-muted-foreground"><span className="text-error">*</span> Indicates required</p>
        <div className="space-y-6">
          {draftCertifications.map((entry, idx) => (
            <div key={idx} className="rounded-2xl border border-border bg-muted/20 p-5">
              <div className="flex flex-col gap-4">
                <div className="flex justify-end">
                  <button type="button" onClick={() => setDraftCertifications((prev) => prev.filter((_, i) => i !== idx))} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-error transition hover:bg-error/10 hover:text-error"><Trash2 className="h-4 w-4" /></button>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Name <span className="text-error">*</span></span>
                  <input type="text" value={entry.name} onChange={(e) => updateCert(idx, "name", e.target.value)} placeholder="Ex: AWS Certified Solutions Architect" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Issuing organization <span className="text-error">*</span></span>
                  <input type="text" value={entry.organization} onChange={(e) => updateCert(idx, "organization", e.target.value)} placeholder="Ex: Amazon Web Services (AWS)" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Issue date</span>
                  <div className="flex gap-3">
                    <select value={entry.issueMonth} onChange={(e) => updateCert(idx, "issueMonth", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Month</option>
                      {months.filter(Boolean).map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <select value={entry.issueYear} onChange={(e) => updateCert(idx, "issueYear", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Year</option>
                      {years.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Expiration date</span>
                  <div className="flex gap-3">
                    <select value={entry.expirationMonth} onChange={(e) => updateCert(idx, "expirationMonth", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Month</option>
                      {months.filter(Boolean).map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <select value={entry.expirationYear} onChange={(e) => updateCert(idx, "expirationYear", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Year</option>
                      {years.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Credential ID</span>
                  <input type="text" value={entry.credentialId} onChange={(e) => updateCert(idx, "credentialId", e.target.value)} placeholder="Ex: ABC123XYZ" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Credential URL</span>
                  <input type="url" value={entry.credentialUrl} onChange={(e) => updateCert(idx, "credentialUrl", e.target.value)} placeholder="https://" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-muted-foreground">Skills</span>
                  <p className="text-[12px] text-muted-foreground">Associate at least 1 skill with this certification</p>
                  <div className="flex flex-wrap gap-2">
                    {(entry.skills ?? []).map((s, si) => (
                      <span key={si} className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-[13px] font-medium text-success">
                        {s}
                        <button type="button" onClick={() => updateCert(idx, "skills", (entry.skills ?? []).filter((_, k) => k !== si))} className="text-error hover:text-error"><X className="h-3 w-3" /></button>
                      </span>
                    ))}
                  </div>
                  <input type="text" placeholder="Add a skill and press Enter" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); const v = (e.target as HTMLInputElement).value.trim(); if (v && !(entry.skills ?? []).includes(v)) { updateCert(idx, "skills", [...(entry.skills ?? []), v]); (e.target as HTMLInputElement).value = ""; } } }} className="rounded-lg border border-border bg-secondary/20 px-3 py-2 text-[14px] outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </div>
              </div>
            </div>
          ))}
          <button type="button" onClick={addCertification} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary transition-all hover:border-primary/50 hover:bg-secondary hover:shadow-raised">
            <Plus className="h-4 w-4" /> Add Certification
          </button>
          <div className="flex justify-end gap-3 pt-6">
            <button type="button" onClick={closeModal} className="h-12 px-8 rounded-xl border border-border bg-card text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all hover:bg-secondary">Cancel</button>
            <button type="button" onClick={saveCertifications} className="h-12 px-8 rounded-xl bg-primary text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-lg shadow-primary/25 transition-all hover:brightness-105">Save Changes</button>
          </div>
        </div>
      </ProfileModal>

      {/* ── Languages Modal ── */}
      <ProfileModal open={modalOpen === "languages"} onClose={closeModal} title="Edit Languages">
        <p className="mb-4 text-xs font-medium text-muted-foreground"><span className="text-error">*</span> Indicates required</p>
        <div className="space-y-4">
          {draftLanguages.map((entry, idx) => (
            <div key={idx} className="rounded-2xl border border-border bg-muted/20 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-muted-foreground">Language <span className="text-error">*</span></span>
                    <input type="text" value={entry.language} onChange={(e) => updateLanguage(idx, "language", e.target.value)} placeholder="Ex: English, Spanish, Arabic" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-muted-foreground">Proficiency</span>
                    <select value={entry.proficiency} onChange={(e) => updateLanguage(idx, "proficiency", e.target.value)} className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="native">Native</option>
                      <option value="fluent">Fluent</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="basic">Basic</option>
                    </select>
                  </label>
                </div>
                <button type="button" onClick={() => deleteLanguage(idx)} className="mt-6 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-error transition hover:bg-error/10 hover:text-error"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
          <button type="button" onClick={addLanguage} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary transition-all hover:border-primary/50 hover:bg-secondary hover:shadow-raised">
            <Plus className="h-4 w-4" /> Add Language
          </button>
          <div className="flex justify-end gap-3 pt-6">
            <button type="button" onClick={closeModal} className="h-12 px-8 rounded-xl border border-border bg-card text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all hover:bg-secondary">Cancel</button>
            <button type="button" onClick={saveLanguages} className="h-12 px-8 rounded-xl bg-primary text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-lg shadow-primary/25 transition-all hover:brightness-105">Save Changes</button>
          </div>
        </div>
      </ProfileModal>

      {/* ── Volunteering Modal ── */}
      <ProfileModal open={modalOpen === "volunteering"} onClose={closeModal} title="Edit Volunteering Experience">
        <p className="mb-4 text-xs font-medium text-muted-foreground"><span className="text-error">*</span> Indicates required</p>
        <div className="space-y-6">
          {draftVolunteering.map((entry, idx) => (
            <div key={idx} className="rounded-2xl border border-border bg-muted/20 p-5">
              <div className="flex flex-col gap-4">
                <div className="flex justify-end">
                  <button type="button" onClick={() => deleteVolunteeringEntry(idx)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-error transition hover:bg-error/10 hover:text-error"><Trash2 className="h-4 w-4" /></button>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Organization <span className="text-error">*</span></span>
                  <input type="text" value={entry.organization} onChange={(e) => updateVolunteeringEntry(idx, "organization", e.target.value)} placeholder="Ex: Red Cross, Habitat for Humanity, United Nations" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Role <span className="text-error">*</span></span>
                  <input type="text" value={entry.role} onChange={(e) => updateVolunteeringEntry(idx, "role", e.target.value)} placeholder="Ex: Project Lead, Volunteer Coordinator, Community Organizer" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Period</span>
                  <input type="text" value={entry.period} onChange={(e) => updateVolunteeringEntry(idx, "period", e.target.value)} placeholder="Ex: January 2023 - June 2023" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Description</span>
                  <textarea value={entry.description} onChange={(e) => { if (e.target.value.length <= 1000) updateVolunteeringEntry(idx, "description", e.target.value); }} rows={3} maxLength={1000} placeholder="Describe your responsibilities, achievements, and impact…" className="resize-none rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[14px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  <span className="self-end text-[12px] text-muted-foreground">{(entry.description ?? "").length}/1,000</span>
                </label>
              </div>
            </div>
          ))}
          <button type="button" onClick={addVolunteeringEntry} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary transition-all hover:border-primary/50 hover:bg-secondary hover:shadow-raised">
            <Plus className="h-4 w-4" /> Add Volunteering Experience
          </button>
          <div className="flex justify-end gap-3 pt-6">
            <button type="button" onClick={closeModal} className="h-12 px-8 rounded-xl border border-border bg-card text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all hover:bg-secondary">Cancel</button>
            <button type="button" onClick={saveVolunteering} className="h-12 px-8 rounded-xl bg-primary text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-lg shadow-primary/25 transition-all hover:brightness-105">Save Changes</button>
          </div>
        </div>
      </ProfileModal>

      {/* ── Military Modal ── */}
      <ProfileModal open={modalOpen === "military"} onClose={closeModal} title="Edit Military Service">
        <p className="mb-4 text-xs font-medium text-muted-foreground"><span className="text-error">*</span> Indicates required</p>
        <div className="space-y-6">
          {draftMilitary.map((entry, idx) => (
            <div key={idx} className="rounded-2xl border border-border bg-muted/20 p-5">
              <div className="flex flex-col gap-4">
                <div className="flex justify-end">
                  <button type="button" onClick={() => deleteMilitary(idx)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-error transition hover:bg-error/10 hover:text-error"><Trash2 className="h-4 w-4" /></button>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Branch <span className="text-error">*</span></span>
                  <input type="text" value={entry.branch} onChange={(e) => updateMilitary(idx, "branch", e.target.value)} placeholder="Ex: U.S. Army, Navy, etc." className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Rank <span className="text-error">*</span></span>
                  <input type="text" value={entry.rank} onChange={(e) => updateMilitary(idx, "rank", e.target.value)} placeholder="Ex: Sergeant, Captain, etc." className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Role</span>
                  <input type="text" value={entry.role} onChange={(e) => updateMilitary(idx, "role", e.target.value)} placeholder="Ex: Infantry Specialist" className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">Service period</span>
                  <div className="flex gap-3">
                    <select value={entry.startMonth} onChange={(e) => updateMilitary(idx, "startMonth", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Start Month</option>
                      {months.filter(Boolean).map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <select value={entry.startYear} onChange={(e) => updateMilitary(idx, "startYear", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Year</option>
                      {years.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-muted-foreground">End date (leave blank if ongoing)</span>
                  <div className="flex gap-3">
                    <select value={entry.endMonth} onChange={(e) => updateMilitary(idx, "endMonth", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">End Month</option>
                      {months.filter(Boolean).map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <select value={entry.endYear} onChange={(e) => updateMilitary(idx, "endYear", e.target.value)} className="flex-1 rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Year</option>
                      {years.map((y) => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Description</span>
                  <textarea value={entry.description} onChange={(e) => updateMilitary(idx, "description", e.target.value)} placeholder="Describe your responsibilities and achievements..." rows={3} className="rounded-lg border border-border bg-secondary/20 px-3 py-2.5 text-[15px] text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" />
                </label>
              </div>
            </div>
          ))}
          <button type="button" onClick={addMilitary} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary transition-all hover:border-primary/50 hover:bg-secondary hover:shadow-raised">
            <Plus className="h-4 w-4" /> Add Military Service
          </button>
          <div className="flex justify-end gap-3 pt-6">
            <button type="button" onClick={closeModal} className="h-12 px-8 rounded-xl border border-border bg-card text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground transition-all hover:bg-secondary">Cancel</button>
            <button type="button" onClick={saveMilitary} className="h-12 px-8 rounded-xl bg-primary text-[10px] font-black uppercase tracking-[0.4em] text-white shadow-lg shadow-primary/25 transition-all hover:brightness-105">Save Changes</button>
          </div>
        </div>
      </ProfileModal>

    </ProtectedRoute >
  );
}