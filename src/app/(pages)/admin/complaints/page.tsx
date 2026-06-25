"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Flag,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Eye,
  XCircle,
  Download,
  Search,
  ChevronDown,
  Loader2,
  ClipboardList,
} from "lucide-react";
import { tokens } from "@/lib/design-tokens";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Breadcrumb from "@/components/navigation/breadcrumb";
import { getReports, getReportStats, updateReportStatus, type ReportStats } from "@/services/admin-reports.services";
import { exportToPdf } from '@/lib/exportPdf';
import {
  STATUS_CONFIG,
  PRIORITY_CONFIG,
  ReportStatCard,
  TypeBadge,
  Pagination,
  ReportDetailPanel,
  type Report,
  type ReportPriority,
  type ReportStatus,
} from "./_components";

const ITEMS_PER_PAGE = 8;

const TYPE_OPTIONS = ["All Types", "S→C", "C→S"] as const;
const CATEGORY_OPTIONS = [
  "All Categories",
  "Unfair Rejection",
  "Inactive Mentor",
  "Plagiarism",
  "Task Too Difficult",
  "Abuse",
  "Other",
] as const;
const STATUS_OPTIONS = [
  "All Status",
  "Open",
  "In Review",
  "Resolved",
  "Rejected",
] as const;
const PRIORITY_OPTIONS = [
  "All Priority",
  "High",
  "Medium",
  "Low",
] as const;

export default function AdminReportsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All Types");
  const [categoryFilter, setCategoryFilter] = useState<string>("All Categories");
  const [statusFilter, setStatusFilter] = useState<string>("All Status");
  const [priorityFilter, setPriorityFilter] = useState<string>("All Priority");
  const [currentPage, setCurrentPage] = useState(1);
  
  const [reports, setReports] = useState<Report[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState<ReportStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  
  // Debounce search
  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const query = params.get("search");
      if (query) {
        setSearchQuery(query);
      }
    }
  }, []);

  const loadReports = async () => {
    setIsLoading(true);
    const data = await getReports({
      page: currentPage,
      limit: ITEMS_PER_PAGE,
      search: debouncedSearch,
      type: typeFilter,
      category: categoryFilter,
      status: statusFilter,
      priority: priorityFilter,
    });
    setReports(data.reports);
    setTotalCount(data.totalCount);
    setTotalPages(data.totalPages || 1);
    setIsLoading(false);

    // Auto-select the first report if none is selected so the right panel appears
    if (data.reports.length > 0 && !selectedReport) {
      setSelectedReport(data.reports[0]);
    } else if (data.reports.length === 0) {
      setSelectedReport(null);
    }
  };

  const loadStats = async () => {
    setIsStatsLoading(true);
    const data = await getReportStats();
    if (data) setStats(data);
    setIsStatsLoading(false);
  };

  useEffect(() => {
    loadReports();
  }, [currentPage, debouncedSearch, typeFilter, categoryFilter, statusFilter, priorityFilter]);

  useEffect(() => {
    loadStats();
  }, []);

  // Quick actions
  const handleUpdateStatus = async (id: string, newStatus: string) => {
    const result = await updateReportStatus(id, { status: newStatus });
    if (result) {
      loadReports();
      loadStats();
      if (selectedReport?.id === id) {
        setSelectedReport(prev => prev ? { ...prev, status: newStatus as any } : null);
      }
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* ── Breadcrumb + Header ── */}
      <div>
        <Breadcrumb
          items={[
            { label: "Admin", href: "/admin/dashboard" },
            { label: "Reports & Complaints" },
          ]}
        />
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-display font-black text-foreground tracking-tight">
                Reports &{" "}
                <span className="text-primary">Complaints</span>
              </h1>
              {!isStatsLoading && stats && (
                <Badge className="text-[9px] font-black uppercase tracking-[0.4em] rounded-full bg-primary/10 text-primary border-primary/20">
                  {stats.openReports} Open
                </Badge>
              )}
            </div>
            <p className="text-[10px] font-black text-muted-foreground mt-1 uppercase tracking-[0.4em]">Review and manage reports submitted by students and companies</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToPdf('complaints-table', 'complaints-export.pdf')}
            className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-11 border-border bg-transparent hover:bg-surface-raised flex items-center"
          >
            <Download size={14} className="mr-1" aria-hidden="true" /> Export
          </Button>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <ReportStatCard
          icon={<Flag size={20} className="text-primary" aria-hidden="true" />}
          iconBg={tokens.colors.accent["10"]}
          value={stats?.totalReports || 0}
          label="Total Reports"
        />
        <ReportStatCard
          icon={<AlertCircle size={20} className="text-red-500" aria-hidden="true" />}
          iconBg="rgba(239,68,68,0.10)"
          value={stats?.openReports || 0}
          label="Open Reports"
        />
        <ReportStatCard
          icon={<AlertTriangle size={20} className="text-amber-500" aria-hidden="true" />}
          iconBg="rgba(245,158,11,0.10)"
          value={stats?.highPriority || 0}
          label="High Priority"
        />
        <ReportStatCard
          icon={<CheckCircle2 size={20} className="text-green-500" aria-hidden="true" />}
          iconBg="rgba(16,185,129,0.10)"
          value={stats?.resolvedReports || 0}
          label="Resolved"
        />
      </div>

      {/* ── Search + Filters ── */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-3">
        <div className="flex-1 max-w-md flex items-center gap-2 bg-surface-sunken rounded-xl px-3 py-2.5 border border-border">
          <Search
            size={14}
            className="text-muted-foreground/50 shrink-0"
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Search by name or ID..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="flex-1 bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground/40 outline-none"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {[
            {
              label: "Type",
              value: typeFilter,
              options: TYPE_OPTIONS,
              onChange: setTypeFilter,
            },
            {
              label: "Category",
              value: categoryFilter,
              options: CATEGORY_OPTIONS,
              onChange: setCategoryFilter,
            },
            {
              label: "Status",
              value: statusFilter,
              options: STATUS_OPTIONS,
              onChange: setStatusFilter,
            },
            {
              label: "Priority",
              value: priorityFilter,
              options: PRIORITY_OPTIONS,
              onChange: setPriorityFilter,
            },
          ].map((f) => (
            <div key={f.label} className="relative">
              <label className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em] block mb-1">
                {f.label}
              </label>
              <div className="relative">
                <select
                  value={f.value}
                  onChange={(e) => {
                    f.onChange(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="appearance-none bg-surface-sunken border border-border rounded-lg px-3 py-1.5 pr-7 text-[11px] font-black text-foreground uppercase tracking-[0.2em] cursor-pointer focus:outline-none focus:border-primary/50 transition-colors"
                >
                  {f.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={10}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground/50 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main Content: Table + Detail Panel ── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">
        {/* ── Main Layout: Table / Grid ── */}
        <Card id="complaints-table" className="p-0 border-border shadow-sm bg-card overflow-hidden relative min-h-[400px]">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground flex items-center gap-2">
              <ClipboardList size={14} aria-hidden="true" /> All Reports
            </h2>
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
              Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
              {Math.min(currentPage * ITEMS_PER_PAGE, totalCount)} of{" "}
              {totalCount}
            </span>
          </div>

          {isLoading && reports.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 size={32} className="text-primary animate-spin" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {[
                      "ID",
                      "Reporter",
                      "Reported",
                      "Type",
                      "Category",
                      "Priority",
                      "Status",
                      "Date",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] px-4 py-3"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {reports.map((report) => (
                    <tr
                      key={report.id}
                      onClick={() => setSelectedReport(report)}
                      className={`hover:bg-surface-sunken transition-colors cursor-pointer group ${
                        selectedReport?.id === report.id
                          ? "bg-primary/5"
                          : ""
                      }`}
                    >
                      <td className="px-4 py-3">
                        <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em]">
                          #{report.id}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-black shrink-0 shadow-sm"
                            style={{ background: report.reporter.color }}
                          >
                            {report.reporter.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12px] font-bold text-foreground truncate max-w-[120px]">
                              {report.reporter.name}
                            </p>
                            <p className="text-[9px] text-muted-foreground/60 truncate max-w-[120px]">
                              {report.reporter.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[9px] font-black shrink-0 shadow-sm"
                            style={{ background: report.reported.color }}
                          >
                            {report.reported.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12px] font-bold text-foreground truncate max-w-[120px]">
                              {report.reported.name}
                            </p>
                            <p className="text-[9px] text-muted-foreground/60 truncate max-w-[120px]">
                              {report.reported.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <TypeBadge type={report.type as "S→C" | "C→S"} />
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[11px] font-medium text-foreground">
                          {report.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-full"
                          style={{
                            color: PRIORITY_CONFIG[report.priority as ReportPriority]?.color,
                            background: PRIORITY_CONFIG[report.priority as ReportPriority]?.bg,
                          }}
                        >
                          ●{" "}
                          {report.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="text-[10px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-full"
                          style={{
                            color: STATUS_CONFIG[report.status as ReportStatus]?.color,
                            background: STATUS_CONFIG[report.status as ReportStatus]?.bg,
                          }}
                        >
                          ●{" "}
                          {report.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[11px] font-medium text-muted-foreground/60">
                          {report.date}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedReport(report);
                            }}
                            className="w-7 h-7 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-all hover:scale-110"
                            title="View details"
                          >
                            <Eye
                              size={13}
                              className="text-primary"
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateStatus(report.id, "Resolved");
                            }}
                            className="w-7 h-7 rounded-lg bg-green-500/10 hover:bg-green-500/20 flex items-center justify-center transition-all hover:scale-110"
                            title="Resolve"
                          >
                            <CheckCircle2
                              size={13}
                              className="text-green-500"
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateStatus(report.id, "Rejected");
                            }}
                            className="w-7 h-7 rounded-lg bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center transition-all hover:scale-110"
                            title="Reject"
                          >
                            <XCircle
                              size={13}
                              className="text-red-400"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!isLoading && reports.length === 0 && (
                    <tr>
                      <td
                        colSpan={9}
                        className="py-12 text-center text-muted-foreground text-xs font-medium uppercase tracking-widest"
                      >
                        No reports match your filters
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-border">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
              Showing {totalCount === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1}-
              {Math.min(currentPage * ITEMS_PER_PAGE, totalCount)} of{" "}
              {totalCount} reports
            </span>
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </Card>

        {/* Detail Panel */}
        {selectedReport && (
          <ReportDetailPanel
            report={selectedReport}
            onClose={() => setSelectedReport(null)}
          />
        )}
      </div>
    </div>
  );
}
