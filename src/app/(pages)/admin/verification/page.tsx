"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  CheckCircle2,
  XCircle,
  Activity,
  Download,
  Search,
  ChevronDown,
  Eye,
  Plus,
  Shield,
  History,
  AlertCircle,
  ExternalLink,
  AlertTriangle,
  Check,
  Info,
} from "lucide-react";
import { tokens } from "@/lib/design-tokens";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Breadcrumb from "@/components/navigation/breadcrumb";
import {
  MOCK_COMPANIES,
  MOCK_VERIFICATION_HISTORY,
  VerificationStatCard,
  StatusBadge,
  LevelBadge,
  ChecklistItemRow,
  VerificationHistoryItemRow,
  CompanyProfilePanel,
  type CompanyApplication,
  type VerificationStatus,
} from "./_components";
import {
  getVerifications,
  getVerificationStats,
  updateVerificationStatus,
  type VerificationStats,
} from "@/services/admin-verification.services";

const ITEMS_PER_PAGE = 6;

const STATUS_FILTERS = ["All", "Pending", "Approved", "Rejected"] as const;
const INDUSTRY_FILTERS = [
  "Industry: All",
  "Technology",
  "Marketing",
  "Finance",
  "AI / Tech",
  "Design",
  "Data / Tech",
] as const;
const LEVEL_FILTERS = ["Level: All", "+ Full", "Basic"] as const;
const SORT_FILTERS = ["Newest First", "Oldest First"] as const;

export default function CompanyVerificationPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [industryFilter, setIndustryFilter] = useState<string>("Industry: All");
  const [levelFilter, setLevelFilter] = useState<string>("Level: All");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(ITEMS_PER_PAGE);
  const [activeTab, setActiveTab] = useState<"checklist" | "profile">("checklist");
  
  const [companies, setCompanies] = useState<CompanyApplication[]>([]);
  const [stats, setStats] = useState<VerificationStats | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedCompany, setSelectedCompany] = useState<CompanyApplication | null>(null);
  const [adminNotes, setAdminNotes] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      
      const statsRes = await getVerificationStats();
      if (statsRes) setStats(statsRes);

      const params = {
        page: currentPage,
        limit,
        search: searchQuery,
        status: statusFilter,
        industry: industryFilter,
        level: levelFilter,
      };
      
      const res = await getVerifications(params);
      setCompanies(res.verifications);
      setTotalPages(res.totalPages);
      setTotalCount(res.totalCount);
      
      setLoading(false);
    }
    const delayDebounceFn = setTimeout(() => {
      loadData();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [currentPage, limit, searchQuery, statusFilter, industryFilter, levelFilter]);

  useEffect(() => {
    if (companies.length > 0 && (!selectedCompany || !companies.find(c => c.id === selectedCompany.id))) {
      setSelectedCompany(companies[0]);
    } else if (companies.length === 0) {
      setSelectedCompany(null);
    }
  }, [companies]);

  const handleStatusUpdate = async (status: VerificationStatus) => {
    if (!selectedCompany) return;
    const success = await updateVerificationStatus(selectedCompany.id, status, adminNotes);
    if (success) {
      const statsRes = await getVerificationStats();
      if (statsRes) setStats(statsRes);
      
      const res = await getVerifications({
        page: currentPage, limit, search: searchQuery, status: statusFilter, industry: industryFilter, level: levelFilter
      });
      setCompanies(res.verifications);
      setAdminNotes("");
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* ── HEADER ── */}
      <div>
        <div className="flex items-center justify-between gap-4 flex-wrap mb-2">
          <div>
            <h1 className="text-2xl font-display font-black text-foreground tracking-tight">
              Company <span className="text-primary">Verification</span>
            </h1>
            <p className="text-[12px] font-medium text-muted-foreground mt-1">
              Review and approve companies before they can post tasks
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-11 border-border text-foreground hover:bg-surface-sunken"
            >
              <Download size={14} className="mr-1.5" aria-hidden="true" /> Export
            </Button>
            <Button
              size="sm"
              className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-11 bg-primary shadow-shadow-primary hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus size={14} className="mr-1.5" aria-hidden="true" /> Add Company
            </Button>
          </div>
        </div>
        <Badge className="text-[9px] font-black uppercase tracking-[0.4em] rounded-full bg-amber-500/10 text-amber-500 border-amber-500/20 px-3 py-1 mt-2 flex items-center gap-1.5 w-fit">
          <Clock size={10} /> {stats?.pending || 0} Pending Verifications
        </Badge>
      </div>

      {/* ── STAT CARDS ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <VerificationStatCard
          icon={<Clock size={20} className="text-amber-500" aria-hidden="true" />}
          iconBg="rgba(245,158,11,0.10)"
          value={stats?.pending || 0}
          label="PENDING"
          trend={
            <span className="text-[9px] font-black text-green-500 uppercase tracking-[0.2em] flex flex-col items-end">
              <span>↑ 3</span>
              <span className="text-muted-foreground/60">new today</span>
            </span>
          }
        />
        <VerificationStatCard
          icon={<CheckCircle2 size={20} className="text-green-500" aria-hidden="true" />}
          iconBg="rgba(16,185,129,0.10)"
          value={stats?.approved || 0}
          label="APPROVED"
          trend={
            <span className="text-[9px] font-black text-green-500 uppercase tracking-[0.2em] flex flex-col items-end">
              <span>↑ 12</span>
              <span className="text-muted-foreground/60">this month</span>
            </span>
          }
        />
        <VerificationStatCard
          icon={<XCircle size={20} className="text-red-500" aria-hidden="true" />}
          iconBg="rgba(239,68,68,0.10)"
          value={stats?.rejected || 0}
          label="REJECTED"
          trend={
            <span className="text-[9px] font-black text-red-500 uppercase tracking-[0.2em] flex flex-col items-end">
              <span>↑ 2</span>
              <span className="text-muted-foreground/60">this week</span>
            </span>
          }
        />
        <VerificationStatCard
          icon={<Activity size={20} className="text-primary" aria-hidden="true" />}
          iconBg={tokens.colors.accent["10"]}
          value={`${stats?.successRate || 0}%`}
          label="SUCCESS RATE"
          trend={
            <span className="text-[9px] font-black text-green-500 uppercase tracking-[0.2em] flex flex-col items-end">
              <span>↑ +4%</span>
              <span className="text-muted-foreground/60">vs last month</span>
            </span>
          }
        />
      </div>

      {/* ── SEARCH & FILTERS ── */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4">
        <div className="w-full max-w-sm flex items-center gap-2 bg-surface-sunken rounded-xl px-3 py-2.5 border border-border">
          <Search size={14} className="text-muted-foreground/50 shrink-0" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search company or email..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="flex-1 bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground/40 outline-none"
          />
        </div>
        
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em] mr-2">
            STATUS:
          </span>
          <div className="flex bg-surface-sunken p-1 rounded-xl border border-border">
            {STATUS_FILTERS.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setStatusFilter(s);
                  setCurrentPage(1);
                }}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                  statusFilter === s
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted-foreground hover:bg-background"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {[
            { value: industryFilter, options: INDUSTRY_FILTERS, onChange: setIndustryFilter },
            { value: levelFilter, options: LEVEL_FILTERS, onChange: setLevelFilter },
            { value: "Newest First", options: SORT_FILTERS, onChange: () => {} }, // Mock sort
          ].map((f, i) => (
            <div key={i} className="relative ml-2">
              <select
                value={f.value}
                onChange={(e) => {
                  f.onChange(e.target.value);
                  setCurrentPage(1);
                }}
                className="appearance-none bg-surface-sunken border border-border rounded-xl pl-4 pr-8 py-2.5 text-[10px] font-black text-foreground uppercase tracking-[0.2em] cursor-pointer focus:outline-none focus:border-primary/50 transition-colors"
              >
                {f.options.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
              <ChevronDown
                size={12}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <Card className="p-0 border-border shadow-sm bg-card overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-[12px] font-bold text-foreground">
            Company Applications
          </h2>
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
            {Math.min(currentPage * ITEMS_PER_PAGE, totalCount)} of {totalCount} companies
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-sunken/50">
                {["COMPANY", "INDUSTRY", "STATUS", "SUBMITTED", "WEBSITE", "LEVEL", "ACTIONS"].map((h) => (
                  <th
                    key={h}
                    className="text-left text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em] px-6 py-4"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em]">
                    Loading...
                  </td>
                </tr>
              ) : companies.map((company) => (
                <tr
                  key={company.id}
                  onClick={() => setSelectedCompany(company)}
                  className={`hover:bg-surface-sunken transition-colors cursor-pointer group ${
                    selectedCompany?.id === company.id ? "bg-primary/5 border-l-2 border-l-primary" : "border-l-2 border-l-transparent"
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[10px] font-black shrink-0 shadow-sm"
                        style={{ background: company.color }}
                      >
                        {company.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] font-bold text-foreground truncate">
                          {company.companyName}
                        </p>
                        <p className="text-[10px] font-medium text-muted-foreground truncate">
                          {company.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[12px] font-bold text-foreground">
                      {company.industry}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={company.status} />
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[12px] font-bold text-foreground">
                      {company.submittedAt}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {company.website ? (
                      <a href={`https://${company.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[11px] font-bold text-primary hover:underline" onClick={e => e.stopPropagation()}>
                        {company.website}
                        <ExternalLink size={10} />
                      </a>
                    ) : (
                      <span className="flex items-center gap-1.5 text-[11px] font-bold text-red-500">
                        <AlertTriangle size={12} /> No website
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <LevelBadge level={company.level} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="w-7 h-7 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 flex items-center justify-center transition-all hover:scale-110">
                        <Eye size={13} />
                      </button>
                      {company.status === "PENDING" && (
                        <button className="w-7 h-7 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20 flex items-center justify-center transition-all hover:scale-110">
                          <CheckCircle2 size={13} />
                        </button>
                      )}
                      {company.status !== "REJECTED" && (
                        <button className="w-7 h-7 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 flex items-center justify-center transition-all hover:scale-110">
                          <XCircle size={13} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && companies.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em]">
                    No companies match your filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bottom */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-surface-sunken/30">
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
            {Math.min(currentPage * ITEMS_PER_PAGE, totalCount)} of {totalCount} results
          </span>
          <div className="flex items-center gap-1.5">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-border text-muted-foreground hover:bg-surface-sunken disabled:opacity-50">&lt;</button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary text-white text-[11px] font-black shadow-sm">{currentPage}</button>
            <button 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(p => p + 1)}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-border text-muted-foreground hover:bg-surface-sunken disabled:opacity-50">&gt;</button>
          </div>
        </div>
      </Card>

      {/* ── BOTTOM PANELS ── */}
      {selectedCompany && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6">
          
          {/* Left Column: Details */}
          <Card className="p-0 border-border shadow-sm bg-card overflow-hidden flex flex-col">
            <div className="p-5 border-b border-border bg-surface-sunken/30 flex items-center justify-between">
              <h3 className="text-[12px] font-bold text-foreground flex items-center gap-2">
                <Shield size={16} className="text-primary" />
                Company Details — {selectedCompany.companyName}
              </h3>
              <div className="flex items-center gap-1 bg-background p-1 rounded-lg border border-border">
                <button
                  onClick={() => setActiveTab("checklist")}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                    activeTab === "checklist"
                      ? "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:bg-surface-sunken"
                  }`}
                >
                  Checklist
                </button>
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                    activeTab === "profile"
                      ? "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:bg-surface-sunken"
                  }`}
                >
                  Profile
                </button>
              </div>
            </div>
            
            <div className="p-5 flex-1 overflow-y-auto">
              {activeTab === "checklist" ? (
                <div className="space-y-2">
                  {selectedCompany.checklist.map((item) => (
                    <ChecklistItemRow key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <CompanyProfilePanel company={selectedCompany} />
              )}
            </div>
          </Card>

          {/* Right Column: Decision + History */}
          <div className="space-y-6">
            
            {/* Admin Decision Panel */}
            <Card className="p-5 border-none shadow-shadow-primary bg-primary overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full blur-2xl pointer-events-none" />
              
              <h3 className="text-[12px] font-bold text-white flex items-center gap-2 mb-1 relative z-10">
                <Shield size={16} /> Admin Decision Panel
              </h3>
              <p className="text-[10px] font-medium text-white/80 mb-5 relative z-10">
                Select an action for {selectedCompany.companyName}.
              </p>

              <div className="relative z-10 mb-5">
                <label className="text-[9px] font-black text-white/80 uppercase tracking-[0.4em] block mb-2">
                  ADMIN NOTES
                </label>
                <textarea
                  className="w-full h-20 p-3 rounded-xl bg-black/20 border border-white/10 text-[12px] font-medium text-white placeholder:text-white/40 resize-none focus:outline-none focus:border-white/40 transition-colors"
                  placeholder="E.g. All documents verified. Domain matches. Recommend approval."
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 relative z-10">
                <button 
                  onClick={() => handleStatusUpdate("APPROVED")}
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98]">
                  <Check size={14} /> Approve
                </button>
                <button 
                  onClick={() => handleStatusUpdate("REJECTED")}
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98]">
                  <XCircle size={14} /> Reject
                </button>
                <button className="col-span-2 flex items-center justify-center gap-1.5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98]">
                  <Info size={14} /> More Info
                </button>
              </div>
            </Card>

            {/* Verification History */}
            <Card className="p-0 border-border shadow-sm bg-card">
              <div className="p-5 border-b border-border bg-surface-sunken/30">
                <h3 className="text-[12px] font-bold text-foreground flex items-center gap-2">
                  <History size={16} className="text-primary" /> Verification History
                </h3>
              </div>
              <div className="p-5 pt-3">
                {(selectedCompany.history?.length ?? 0) > 0 ? (
                  selectedCompany.history!.map((item) => (
                    <VerificationHistoryItemRow key={`${item.id}-${item.date}`} item={{ ...item, companyName: selectedCompany.companyName }} />
                  ))
                ) : (
                  <p className="text-[10px] font-medium text-muted-foreground">No history available for this company.</p>
                )}
              </div>
            </Card>
          </div>

        </div>
      )}
    </div>
  );
}
