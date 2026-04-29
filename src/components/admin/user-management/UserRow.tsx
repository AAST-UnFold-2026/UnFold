"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, CheckCircle2, XCircle, Ban, RotateCcw } from "lucide-react";
import { User, Student, Company } from "./data";
import StatusBadge from "./StatusBadge";
import { ActionType } from "./UserActionModal";

interface UserRowProps {
  user: User;
  index: number;
  selected: boolean;
  onSelect: (id: string, checked: boolean) => void;
  onViewProfile: (user: User) => void;
  onAction: (user: User, action: ActionType) => void;
}

function Avatar({
  initials,
  color,
}: {
  initials: string;
  color: string;
}) {
  return (
    <div
      className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[11px] font-bold shrink-0"
      style={{ background: color }}
    >
      {initials}
    </div>
  );
}

function SkillTag({ label }: { label: string }) {
  return (
    <span className="inline-block px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-semibold">
      {label}
    </span>
  );
}

export default function UserRow({
  user,
  index,
  selected,
  onSelect,
  onViewProfile,
  onAction,
}: UserRowProps) {
  const isPending = user.status === "Pending";
  const isApproved = user.status === "Approved";
  const isSuspended = user.status === "Suspended";

  return (
    <motion.tr
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className={`group transition-colors hover:bg-primary/5 ${selected ? "bg-primary/5" : ""}`}
    >
      {/* Checkbox */}
      <td className="py-3 pl-4 pr-2 w-8">
        <input
          type="checkbox"
          checked={selected}
          onChange={(e) => onSelect(user.id, e.target.checked)}
          className="w-3.5 h-3.5 rounded accent-primary cursor-pointer"
        />
      </td>

      {user.type === "student" ? (
        <StudentCells student={user as Student} />
      ) : (
        <CompanyCells company={user as Company} />
      )}

      {/* Status */}
      <td className="py-3 pr-4">
        <StatusBadge status={user.status} />
      </td>

      {/* Actions */}
      <td className="py-3 pr-4">
        <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
          {/* View */}
          <button
            onClick={() => onViewProfile(user)}
            title="View Profile"
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary text-muted-foreground text-[11px] font-semibold transition-colors"
          >
            <Eye size={11} /> View
          </button>

          {/* Approve — only if Pending */}
          {isPending && (
            <button
              onClick={() => onAction(user, "approve")}
              title="Approve"
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-success/20 hover:bg-success/30 text-success text-[11px] font-semibold transition-colors"
            >
              <CheckCircle2 size={11} /> Approve
            </button>
          )}

          {/* Reject — only if Pending */}
          {isPending && (
            <button
              onClick={() => onAction(user, "reject")}
              title="Reject"
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-error/20 hover:bg-error/30 text-error text-[11px] font-semibold transition-colors"
            >
              <XCircle size={11} /> Reject
            </button>
          )}

          {/* Suspend — only if Approved */}
          {isApproved && (
            <button
              onClick={() => onAction(user, "suspend")}
              title="Suspend"
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-warning/20 hover:bg-warning/30 text-warning text-[11px] font-semibold transition-colors"
            >
              <Ban size={11} /> Suspend
            </button>
          )}

          {/* Restore — only if Suspended or Rejected */}
          {(isSuspended || user.status === "Rejected") && (
            <button
              onClick={() => onAction(user, "restore")}
              title="Restore"
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-[11px] font-semibold transition-colors"
            >
              <RotateCcw size={11} /> Restore
            </button>
          )}
        </div>
      </td>
    </motion.tr>
  );
}

function StudentCells({ student }: { student: Student }) {
  return (
    <>
      {/* Name */}
      <td className="py-3 pr-4">
        <div className="flex items-center gap-2.5">
          <Avatar initials={student.initials} color={student.avatarColor} />
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-foreground truncate">{student.name}</p>
            <p className="text-[11px] text-muted-foreground truncate">{student.email}</p>
          </div>
        </div>
      </td>
      {/* University */}
      <td className="py-3 pr-4 text-[12px] text-muted-foreground">
        {student.university} · {student.year}
      </td>
      {/* Skills */}
      <td className="py-3 pr-4">
        <div className="flex flex-wrap gap-1 max-w-[200px]">
          {student.skills.slice(0, 3).map((s) => (
            <SkillTag key={s} label={s} />
          ))}
          {student.skills.length > 3 && (
            <span className="text-[10px] text-muted-foreground self-center">+{student.skills.length - 3}</span>
          )}
        </div>
      </td>
      {/* Projects */}
      <td className="py-3 pr-4 text-[12px] font-bold text-foreground">
        {student.projectsCount}{" "}
        <span className="font-normal text-muted-foreground">projects</span>
      </td>
    </>
  );
}

function CompanyCells({ company }: { company: Company }) {
  return (
    <>
      {/* Name */}
      <td className="py-3 pr-4">
        <div className="flex items-center gap-2.5">
          <Avatar initials={company.initials} color={company.avatarColor} />
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-foreground truncate">{company.name}</p>
            <p className="text-[11px] text-muted-foreground truncate">{company.email}</p>
          </div>
        </div>
      </td>
      {/* Industry */}
      <td className="py-3 pr-4 text-[12px] text-muted-foreground">{company.industry}</td>
      {/* Tasks */}
      <td className="py-3 pr-4 text-[12px] font-bold text-foreground">
        {company.tasksPosted}{" "}
        <span className="font-normal text-muted-foreground">tasks</span>
      </td>
    </>
  );
}
