"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink, Github, Briefcase, GraduationCap, Globe } from "lucide-react";
import { User, Student, Company } from "./data";
import StatusBadge from "./StatusBadge";

interface ProfileModalProps {
  user: User | null;
  onClose: () => void;
}

function Avatar({
  initials,
  color,
  size = 56,
}: {
  initials: string;
  color: string;
  size?: number;
}) {
  return (
    <div
      className="rounded-2xl flex items-center justify-center text-white font-bold shrink-0"
      style={{ width: size, height: size, background: color, fontSize: size * 0.35 }}
    >
      {initials}
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="inline-block px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-[11px] font-semibold">
      {label}
    </span>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{title}</h4>
      {children}
    </div>
  );
}

/** Prevent NetworkError for placeholder "#" mock links */
function handleMockLink(e: React.MouseEvent<HTMLAnchorElement>, href?: string) {
  if (!href || href === "#") {
    e.preventDefault();
    alert("No file attached to this profile (mock data).");
  }
}

function StudentProfile({ student }: { student: Student }) {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Avatar initials={student.initials} color={student.avatarColor} size={64} />
        <div className="flex-1 min-w-0">
          <p className="text-base font-bold text-foreground truncate">{student.name}</p>
          <p className="text-[12px] text-muted-foreground truncate">{student.email}</p>
          <div className="flex items-center gap-2 mt-1.5">
            <StatusBadge status={student.status} size="sm" />
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <GraduationCap size={11} />
              {student.university} · {student.year}
            </span>
          </div>
        </div>
      </div>

      <div className="h-px bg-primary/10" />

      {/* Skills */}
      <Section title="Skills">
        <div className="flex flex-wrap gap-1.5">
          {student.skills.map((s) => (
            <Tag key={s} label={s} />
          ))}
        </div>
      </Section>

      {/* Documents */}
      <Section title="Documents">
        <div className="flex flex-wrap gap-2">
          {student.cv && (
            <a
              href={student.cv}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border hover:bg-primary/10 text-[12px] font-semibold text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleMockLink(e, student.cv)}
            >
              <Download size={12} /> Download CV
            </a>
          )}
          {student.portfolio && (
            <a
              href={student.portfolio}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border hover:bg-primary/10 text-[12px] font-semibold text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleMockLink(e, student.portfolio)}
            >
              <Github size={12} /> View Portfolio
            </a>
          )}
        </div>
      </Section>

      {/* Projects */}
      {student.projects && student.projects.length > 0 && (
        <Section title={`Projects (${student.projectsCount})`}>
          <div className="space-y-2">
            {student.projects.map((p) => (
              <div
                key={p.title}
                className="p-3 rounded-xl bg-surface-sunken border border-border hover:border-primary/50 transition-colors"
              >
                <p className="text-[12px] font-bold text-foreground">{p.title}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{p.description}</p>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function CompanyProfile({ company }: { company: Company }) {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Avatar initials={company.initials} color={company.avatarColor} size={64} />
        <div className="flex-1 min-w-0">
          <p className="text-base font-bold text-foreground truncate">{company.name}</p>
          <p className="text-[12px] text-muted-foreground truncate">{company.email}</p>
          <div className="flex items-center gap-2 mt-1.5">
            <StatusBadge status={company.status} size="sm" />
            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
              <Briefcase size={11} />
              {company.industry}
            </span>
          </div>
        </div>
      </div>

      <div className="h-px bg-primary/10" />

      {/* Description */}
      <Section title="About">
        <p className="text-[12px] text-foreground leading-relaxed">{company.description}</p>
      </Section>

      {/* Stats */}
      <Section title="Activity">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-primary/10 text-center">
            <p className="text-xl font-bold text-primary" className="font-mono">
              {company.tasksPosted}
            </p>
            <p className="text-[10px] text-muted-foreground font-medium mt-0.5">Tasks Posted</p>
          </div>
          <div className="p-3 rounded-xl bg-success/10 text-center">
            <p className="text-xl font-bold text-success" className="font-mono">
              Active
            </p>
            <p className="text-[10px] text-muted-foreground font-medium mt-0.5">Platform Status</p>
          </div>
        </div>
      </Section>

      {/* Website */}
      {company.website && (
        <Section title="Website">
          <a
            href={company.website}
            className="flex items-center gap-1.5 text-[12px] font-semibold text-primary hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handleMockLink(e, company.website)}
          >
            <Globe size={12} /> {company.website}
            <ExternalLink size={10} />
          </a>
        </Section>
      )}
    </div>
  );
}

export default function ProfileModal({ user, onClose }: ProfileModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [user, onClose]);

  return (
    <AnimatePresence>
      {user && (
        <>
          {/* Backdrop */}
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
            className="fixed z-50 right-0 top-0 h-full w-full max-w-[420px] bg-card shadow-2xl overflow-y-auto"
            style={{ boxShadow: "-8px 0 40px color-mix(in srgb, var(--primary) 12%, transparent)" }}
          >
            {/* Close */}
            <div className="sticky top-0 bg-card/95 backdrop-blur z-10 flex items-center justify-between px-6 py-4 border-b border-border">
              <p className="text-[13px] font-bold text-foreground">
                {user.type === "student" ? "Student Profile" : "Company Profile"}
              </p>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <X size={14} />
              </button>
            </div>

            <div className="p-6">
              {user.type === "student" ? (
                <StudentProfile student={user as Student} />
              ) : (
                <CompanyProfile company={user as Company} />
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
