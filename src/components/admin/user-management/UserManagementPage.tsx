"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  Ban,
  Download,
} from "lucide-react";

import Tabs, { TabType } from "./Tabs";
import UserFilters, { FilterState } from "./UserFilters";
import UserTable from "./UserTable";
import ProfileModal from "./ProfileModal";
import UserActionModal, { ActionType } from "./UserActionModal";
import Pagination from "./Pagination";
import { UserStatus } from "./StatusBadge";
import { User, Student, Company } from "./data";
import { fetchUsers, updateUserStatus, bulkUpdateUserStatus } from "@/services/admin-users.services";
import { exportToPdf } from '@/lib/exportPdf';

/* ── Constants ── */
const ITEMS_PER_PAGE = 7;

const DEFAULT_FILTERS: FilterState = {
  search: "",
  status: "All",
  university: "All Universities",
  skills: "",
  industry: "All Industries",
};

/* ── Stat Card ── */
interface StatCardProps {
  icon: React.ElementType;
  value: number;
  label: string;
  color: string;
  bg: string;
}

function StatCard({ icon: Icon, value, label, color, bg }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-card rounded-2xl border border-border p-4 flex items-center gap-3 shadow-sm"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: bg }}
      >
        <Icon size={18} style={{ color }} />
      </div>
      <div>
        <p className="text-xl font-display font-black text-foreground">
          {value}
        </p>
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-0.5">{label}</p>
      </div>
    </motion.div>
  );
}

/* ── Main Page ── */
interface UserManagementPageProps {
  initialTab?: TabType;
}

export default function UserManagementPage({ initialTab = "students" }: UserManagementPageProps) {
  /* Tab */
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  /* Data state */
  const [students, setStudents] = useState<Student[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setIsLoading(true);
        const fetchedUsers = await fetchUsers();
        setStudents(fetchedUsers.filter(u => u.type === 'student') as Student[]);
        setCompanies(fetchedUsers.filter(u => u.type === 'company') as Company[]);
        setError(null);
      } catch (err) {
        setError('Failed to fetch users.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadUsers();
  }, []);

  /* Filters */
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const query = params.get("search");
      if (query) {
        setFilters((prev) => ({ ...prev, search: query }));
      }
    }
  }, []);

  /* Pagination */
  const [page, setPage] = useState(1);

  /* Selection */
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  /* Modals */
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [actionUser, setActionUser] = useState<User | null>(null);
  const [currentAction, setCurrentAction] = useState<ActionType | null>(null);

  /* ── Derived data ── */
  const allUsers: User[] = activeTab === "students" ? students : companies;

  const filtered = useMemo(() => {
    return allUsers.filter((u) => {
      const q = filters.search.toLowerCase();
      if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q))
        return false;
      if (filters.status !== "All" && u.status !== filters.status) return false;
      if (u.type === "student") {
        const s = u as Student;
        if (
          filters.university !== "All Universities" &&
          !s.university.toLowerCase().includes(filters.university.toLowerCase())
        )
          return false;
        if (
          filters.skills &&
          !s.skills.some((sk) =>
            sk.toLowerCase().includes(filters.skills.toLowerCase())
          )
        )
          return false;
      }
      if (u.type === "company") {
        const c = u as Company;
        if (
          filters.industry !== "All Industries" &&
          c.industry !== filters.industry
        )
          return false;
      }
      return true;
    });
  }, [allUsers, filters]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  /* Stats across all users */
  const allCombined: User[] = [...students, ...companies];
  const stats = {
    pending: allCombined.filter((u) => u.status === "Pending").length,
    approved: allCombined.filter((u) => u.status === "Approved").length,
    rejected: allCombined.filter((u) => u.status === "Rejected").length,
    suspended: allCombined.filter((u) => u.status === "Suspended").length,
  };

  /* ── Handlers ── */
  const resetPage = () => setPage(1);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setSelectedIds(new Set());
    setFilters(DEFAULT_FILTERS);
    resetPage();
  };

  const handleFiltersChange = (next: FilterState) => {
    setFilters(next);
    resetPage();
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(paginated.map((u) => u.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  /* Apply status mutation */
  const applyStatus = useCallback(
    async (ids: string[], newStatus: UserStatus) => {
      try {
        if (ids.length === 1) {
          await updateUserStatus(ids[0], newStatus);
        } else if (ids.length > 1) {
          await bulkUpdateUserStatus(ids, newStatus);
        }

        setStudents((prev) =>
          prev.map((s) => (ids.includes(s.id) ? { ...s, status: newStatus } : s))
        );
        setCompanies((prev) =>
          prev.map((c) => (ids.includes(c.id) ? { ...c, status: newStatus } : c))
        );
        setSelectedIds(new Set());
      } catch (err) {
        console.error("Failed to update status", err);
        alert("Failed to update user status. Please try again.");
      }
    },
    []
  );

  const handleAction = (user: User, action: ActionType) => {
    setActionUser(user);
    setCurrentAction(action);
  };

  const handleConfirmAction = (userId: string, action: ActionType) => {
    const statusMap: Record<ActionType, UserStatus> = {
      approve: "Approved",
      reject: "Rejected",
      suspend: "Suspended",
      restore: "Approved",
    };
    applyStatus([userId], statusMap[action]);
  };

  const handleBulkApprove = () => applyStatus([...selectedIds], "Approved");
  const handleBulkReject = () => applyStatus([...selectedIds], "Rejected");
  const handleBulkSuspend = () => applyStatus([...selectedIds], "Suspended");

  return (
    <>


      <div className="font-body p-6 space-y-6 max-w-[1400px] mx-auto">

        {/* ── PAGE HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-start justify-between gap-4 flex-wrap"
        >
          <div>
            <h1 className="text-2xl font-display font-black text-foreground tracking-tight">
              User Management
            </h1>
            <p className="text-[10px] font-black text-muted-foreground mt-1 uppercase tracking-[0.4em]">
              Manage students and companies ·{" "}
              <span className="text-amber-500">
                {stats.pending} pending
              </span>{" "}
              approvals
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={() => exportToPdf('user-management-table', 'users-export.pdf')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border font-black uppercase tracking-[0.4em] text-[10px] h-11 text-foreground hover:bg-surface-raised transition-colors"
            >
              <Download size={14} className="mr-1" /> Export
            </button>
          </div>
        </motion.div>

        {/* ── STAT CARDS ── */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            icon={Clock}
            value={stats.pending}
            label="Pending Review"
            color="var(--warning)" bg="color-mix(in srgb, var(--warning) 20%, transparent)"
          />
          <StatCard
            icon={CheckCircle2}
            value={stats.approved}
            label="Approved Users"
            color="var(--success)" bg="color-mix(in srgb, var(--success) 20%, transparent)"
          />
          <StatCard
            icon={XCircle}
            value={stats.rejected}
            label="Rejected"
            color="var(--error)" bg="color-mix(in srgb, var(--error) 20%, transparent)"
          />
          <StatCard
            icon={Ban}
            value={stats.suspended}
            label="Suspended"
            color="var(--muted-foreground)" bg="var(--muted)"
          />
        </div>

        {/* ── TABS + FILTERS ROW ── */}
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <Tabs
            activeTab={activeTab}
            onChange={handleTabChange}
            studentCount={students.length}
            companyCount={companies.length}
          />
          <UserFilters
            tab={activeTab}
            filters={filters}
            onChange={handleFiltersChange}
          />
        </div>

        <div id="user-management-table">
        {/* ── TABLE HEADER ── */}
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-bold text-foreground">
            {activeTab === "students" ? "All Students" : "All Companies"}
            <span className="ml-2 text-[12px] font-normal text-muted-foreground">
              {filtered.length} users
            </span>
          </p>
        </div>

        {/* ── TABLE ── */}
        <UserTable
          tab={activeTab}
          users={paginated}
          selectedIds={selectedIds}
          onSelectOne={handleSelectOne}
          onSelectAll={handleSelectAll}
          onViewProfile={setProfileUser}
          onAction={handleAction}
          onBulkApprove={handleBulkApprove}
          onBulkReject={handleBulkReject}
          onBulkSuspend={handleBulkSuspend}
        />
        </div>

        {/* ── PAGINATION ── */}
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          totalItems={filtered.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setPage}
        />
      </div>

      {/* ── MODALS ── */}
      <ProfileModal user={profileUser} onClose={() => setProfileUser(null)} />
      <UserActionModal
        user={actionUser}
        action={currentAction}
        onClose={() => {
          setActionUser(null);
          setCurrentAction(null);
        }}
        onConfirm={handleConfirmAction}
      />
    </>
  );
}
