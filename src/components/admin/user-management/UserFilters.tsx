"use client";

import React from "react";
import { Search, ChevronDown, X } from "lucide-react";
import { TabType } from "./Tabs";
import { UserStatus } from "./StatusBadge";

export interface FilterState {
  search: string;
  status: UserStatus | "All";
  university: string;
  skills: string;
  industry: string;
}

interface UserFiltersProps {
  tab: TabType;
  filters: FilterState;
  onChange: (next: FilterState) => void;
}

const STATUS_OPTIONS: (UserStatus | "All")[] = [
  "All",
  "Pending",
  "Approved",
  "Rejected",
  "Suspended",
];

const UNIVERSITIES = [
  "All Universities",
  "AUC",
  "GUC",
  "Cairo University",
  "Alexandria University",
  "Ain Shams",
  "MSA",
  "Nile University",
  "Other",
];

const INDUSTRIES = [
  "All Industries",
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "E-commerce",
  "Media",
  "Consulting",
  "Other",
];

function SelectFilter({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none h-9 pl-3 pr-8 rounded-xl border border-border bg-card text-[12px] font-medium text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
        aria-label={label}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown
        size={12}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
      />
    </div>
  );
}

export default function UserFilters({ tab, filters, onChange }: UserFiltersProps) {
  const update = (patch: Partial<FilterState>) =>
    onChange({ ...filters, ...patch });

  const hasActiveFilters =
    filters.search ||
    filters.status !== "All" ||
    filters.university !== "All Universities" ||
    filters.skills ||
    filters.industry !== "All Industries";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px] max-w-xs">
        <Search
          size={13}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search by name or email…"
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          className="w-full h-9 pl-9 pr-3 rounded-xl border border-border bg-card text-[12px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      {/* Status filter */}
      <SelectFilter
        label="Status"
        value={filters.status}
        options={STATUS_OPTIONS}
        onChange={(v) => update({ status: v as UserStatus | "All" })}
      />

      {/* Student-specific filters */}
      {tab === "students" && (
        <>
          <SelectFilter
            label="University"
            value={filters.university}
            options={UNIVERSITIES}
            onChange={(v) => update({ university: v })}
          />
          <div className="relative">
            <input
              type="text"
              placeholder="Filter by skill…"
              value={filters.skills}
              onChange={(e) => update({ skills: e.target.value })}
              className="h-9 pl-3 pr-3 rounded-xl border border-border bg-card text-[12px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all w-36"
            />
          </div>
        </>
      )}

      {/* Company-specific filters */}
      {tab === "companies" && (
        <SelectFilter
          label="Industry"
          value={filters.industry}
          options={INDUSTRIES}
          onChange={(v) => update({ industry: v })}
        />
      )}

      {/* Clear filters */}
      {hasActiveFilters && (
        <button
          onClick={() =>
            onChange({
              search: "",
              status: "All",
              university: "All Universities",
              skills: "",
              industry: "All Industries",
            })
          }
          className="flex items-center gap-1 h-9 px-3 rounded-xl border border-error/40 bg-error/10 text-[12px] font-semibold text-error hover:bg-error/20 transition-colors"
        >
          <X size={11} /> Clear
        </button>
      )}
    </div>
  );
}
