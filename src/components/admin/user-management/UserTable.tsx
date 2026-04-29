"use client";

import React from "react";
import { Users } from "lucide-react";
import { User } from "./data";
import { TabType } from "./Tabs";
import UserRow from "./UserRow";
import { ActionType } from "./UserActionModal";

interface UserTableProps {
  tab: TabType;
  users: User[];
  selectedIds: Set<string>;
  onSelectOne: (id: string, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onViewProfile: (user: User) => void;
  onAction: (user: User, action: ActionType) => void;
  onBulkApprove: () => void;
  onBulkReject: () => void;
  onBulkSuspend: () => void;
}

const STUDENT_HEADERS = ["Student", "University", "Skills", "Projects", "Status", "Actions"];
const COMPANY_HEADERS = ["Company", "Industry", "Tasks Posted", "Status", "Actions"];

function EmptyState() {
  return (
    <tr>
      <td colSpan={7} className="py-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Users size={24} className="text-primary/50" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">No users found</p>
            <p className="text-[12px] text-muted-foreground mt-0.5">
              Try adjusting your filters or search query.
            </p>
          </div>
        </div>
      </td>
    </tr>
  );
}

function SkeletonRow({ cols }: { cols: number }) {
  return (
    <tr className="animate-pulse">
      <td className="py-3 pl-4 pr-2">
        <div className="w-3.5 h-3.5 bg-border rounded" />
      </td>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="py-3 pr-4">
          <div className="h-4 bg-primary/10 rounded-lg w-3/4" />
        </td>
      ))}
    </tr>
  );
}

export default function UserTable({
  tab,
  users,
  selectedIds,
  onSelectOne,
  onSelectAll,
  onViewProfile,
  onAction,
  onBulkApprove,
  onBulkReject,
  onBulkSuspend,
}: UserTableProps) {
  const headers = tab === "students" ? STUDENT_HEADERS : COMPANY_HEADERS;
  const allSelected = users.length > 0 && users.every((u) => selectedIds.has(u.id));
  const someSelected = selectedIds.size > 0;
  const colCount = headers.length + 1; // +1 for checkbox col

  return (
    <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
      {/* Bulk action bar */}
      {someSelected && (
        <div className="flex items-center gap-3 px-5 py-3 bg-primary/5 border-b border-border">
          <span className="text-[12px] font-bold text-primary">
            {selectedIds.size} selected
          </span>
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={onBulkApprove}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-success/20 text-success text-[11px] font-bold hover:bg-success/30 transition-colors"
            >
              ✓ Approve Selected
            </button>
            <button
              onClick={onBulkReject}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-error/20 text-error text-[11px] font-bold hover:bg-error/30 transition-colors"
            >
              ✕ Reject Selected
            </button>
            <button
              onClick={onBulkSuspend}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-warning/20 text-warning text-[11px] font-bold hover:bg-warning/30 transition-colors"
            >
              ⊘ Suspend Selected
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {/* Select all */}
              <th className="py-3 pl-4 pr-2 w-8">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  className="w-3.5 h-3.5 rounded accent-primary cursor-pointer"
                />
              </th>
              {headers.map((h) => (
                <th
                  key={h}
                  className="text-left text-[10px] font-bold text-muted-foreground uppercase tracking-wide pb-3 pr-4"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.length === 0 ? (
              <EmptyState />
            ) : (
              users.map((user, i) => (
                <UserRow
                  key={user.id}
                  user={user}
                  index={i}
                  selected={selectedIds.has(user.id)}
                  onSelect={onSelectOne}
                  onViewProfile={onViewProfile}
                  onAction={onAction}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
