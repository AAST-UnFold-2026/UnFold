"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, CornerDownLeft, Command } from "lucide-react";
import { LayoutDashboard, User, Building2, ClipboardList, HeartHandshake, CheckCircle2, TrendingUp, HelpCircle, Award, Edit2, Shield, AlertTriangle, Map, Settings } from "@/lib/icons";
import { fetchUsers } from "@/services/admin-users.services";
import { apiGetAdminTasks } from "@/services/task.services";
import { getReports } from "@/services/admin-reports.services";

// Define the structure of a formatted search item
interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Pages" | "Users" | "Tasks" | "Complaints";
  icon: React.ReactNode;
  href: string;
}

interface AdminSearchProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin/dashboard", icon: <LayoutDashboard size={18} /> },
  { label: "Students Management", href: "/admin/users/students", icon: <User size={18} /> },
  { label: "Companies Management", href: "/admin/users/companies", icon: <Building2 size={18} /> },
  { label: "Task Management", href: "/admin/tasks", icon: <ClipboardList size={18} /> },
  { label: "Matching Applications", href: "/admin/matching/applications", icon: <HeartHandshake size={18} /> },
  { label: "Accepted Matching", href: "/admin/matching/accepted", icon: <CheckCircle2 size={18} /> },
  { label: "Completion Rate", href: "/admin/matching/rate", icon: <TrendingUp size={18} /> },
  { label: "Helpdesk", href: "/admin/helpdesk", icon: <HelpCircle size={18} /> },
  { label: "Badge System", href: "/admin/badges", icon: <Award size={18} /> },
  { label: "Content Management", href: "/admin/content", icon: <Edit2 size={18} /> },
  { label: "Verification", href: "/admin/verification", icon: <Shield size={18} /> },
  { label: "Complaints / Reports", href: "/admin/complaints", icon: <AlertTriangle size={18} /> },
  { label: "Roadmaps", href: "/admin/roadmaps", icon: <Map size={18} /> },
  { label: "Account Settings", href: "/admin/settings", icon: <Settings size={18} /> },
];

export function AdminSearch({ isOpen, setIsOpen }: AdminSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  // Raw fetched lists
  const [users, setUsers] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Listen for keyboard CMD+K or CTRL+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  // Fetch data on modal open
  useEffect(() => {
    if (!isOpen) return;

    // Reset state
    setQuery("");
    setSelectedIndex(0);
    setLoading(true);

    const loadData = async () => {
      try {
        const [usersRes, tasksRes, reportsRes] = await Promise.allSettled([
          fetchUsers(),
          apiGetAdminTasks(),
          getReports({ limit: 100 }),
        ]);

        if (usersRes.status === "fulfilled") {
          setUsers(usersRes.value || []);
        }
        if (tasksRes.status === "fulfilled") {
          setTasks(tasksRes.value || []);
        }
        if (reportsRes.status === "fulfilled" && reportsRes.value?.success) {
          setReports(reportsRes.value.reports || []);
        }
      } catch (err) {
        console.error("Error loading search items:", err);
      } finally {
        setLoading(false);
        // Focus the input field
        setTimeout(() => inputRef.current?.focus(), 50);
      }
    };

    loadData();
  }, [isOpen]);

  // Filter lists based on input query
  const filteredResults = useMemo<SearchResultItem[]>(() => {
    const cleanQuery = query.trim().toLowerCase();

    // 1. Pages Navigation (always search or show defaults if query is empty)
    const matchedPages = NAV_ITEMS.filter((item) =>
      item.label.toLowerCase().includes(cleanQuery)
    ).map((item) => ({
      id: `page-${item.href}`,
      title: item.label,
      subtitle: "System Dashboard Page",
      category: "Pages" as const,
      icon: item.icon,
      href: item.href,
    }));

    if (!cleanQuery) {
      // If search is empty, just display pages by default
      return matchedPages;
    }

    // 2. Users
    const matchedUsers = users
      .filter(
        (user) =>
          user.name?.toLowerCase().includes(cleanQuery) ||
          user.email?.toLowerCase().includes(cleanQuery)
      )
      .map((user) => ({
        id: `user-${user.id}`,
        title: user.name,
        subtitle: `${user.type === "student" ? "Student" : "Company"} • ${user.email}`,
        category: "Users" as const,
        icon: user.type === "student" ? <User size={18} /> : <Building2 size={18} />,
        href: `/admin/users/${user.type === "student" ? "students" : "companies"}?search=${encodeURIComponent(user.name)}`,
      }));

    // 3. Tasks
    const matchedTasks = tasks
      .filter(
        (task) =>
          task.title?.toLowerCase().includes(cleanQuery) ||
          task.companyId?.firstName?.toLowerCase().includes(cleanQuery) ||
          task.description?.toLowerCase().includes(cleanQuery)
      )
      .map((task) => ({
        id: `task-${task._id}`,
        title: task.title,
        subtitle: `Task posted by ${task.companyId?.firstName || "Unknown company"}`,
        category: "Tasks" as const,
        icon: <ClipboardList size={18} />,
        href: `/admin/tasks?search=${encodeURIComponent(task.title)}`,
      }));

    // 4. Complaints / Reports
    const matchedReports = reports
      .filter(
        (report) =>
          report.id?.toLowerCase().includes(cleanQuery) ||
          report.category?.toLowerCase().includes(cleanQuery) ||
          report.reporter?.name?.toLowerCase().includes(cleanQuery) ||
          report.reported?.name?.toLowerCase().includes(cleanQuery) ||
          report.description?.toLowerCase().includes(cleanQuery)
      )
      .map((report) => ({
        id: `report-${report.id}`,
        title: `${report.id}: ${report.category}`,
        subtitle: `${report.reporter?.name || "User"} reported ${report.reported?.name || "User"}`,
        category: "Complaints" as const,
        icon: <AlertTriangle size={18} />,
        href: `/admin/complaints?search=${encodeURIComponent(report.id)}`,
      }));

    return [...matchedPages, ...matchedUsers, ...matchedTasks, ...matchedReports];
  }, [query, users, tasks, reports]);

  // Adjust selected index if it goes out of bounds when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation inside the results list
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredResults.length === 0 ? 0 : (prev + 1) % filteredResults.length
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredResults.length === 0
          ? 0
          : (prev - 1 + filteredResults.length) % filteredResults.length
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = filteredResults[selectedIndex];
      if (selected) {
        handleNavigate(selected.href);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  const handleNavigate = (href: string) => {
    setIsOpen(false);
    router.push(href);
  };

  // Group results by category
  const groupedResults = useMemo(() => {
    const groups: Record<string, SearchResultItem[]> = {};
    filteredResults.forEach((item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredResults]);

  // Flat helper array to get index across groups
  const getFlatIndex = (category: string, itemIndex: number) => {
    let index = 0;
    const categories = ["Pages", "Users", "Tasks", "Complaints"];
    for (const cat of categories) {
      if (cat === category) {
        return index + itemIndex;
      }
      if (groupedResults[cat]) {
        index += groupedResults[cat].length;
      }
    }
    return index;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-start justify-center pt-[10vh]">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl mx-4 overflow-hidden rounded-2xl border border-border bg-card shadow-modal flex flex-col max-h-[70vh] z-10"
            ref={containerRef}
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-4 border-b border-border h-14 shrink-0 bg-surface-sunken">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search users, tasks, complaints, pages..."
                className="flex-1 bg-transparent border-0 outline-none text-foreground placeholder:text-muted-foreground/50 text-[14px] font-medium h-full"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              {loading ? (
                <Loader2 className="w-4 h-4 text-primary animate-spin" />
              ) : (
                <kbd className="hidden sm:flex items-center gap-0.5 px-2 py-0.5 rounded border bg-background text-[10px] text-muted-foreground font-mono">
                  <Command className="w-3 h-3" />
                  <span>K</span>
                </kbd>
              )}
            </div>

            {/* Results body */}
            <div className="flex-1 overflow-y-auto p-2 space-y-4 max-h-[50vh] admin-scroll">
              {filteredResults.length === 0 && !loading && (
                <div className="py-12 text-center text-muted-foreground/60 text-xs font-semibold uppercase tracking-widest">
                  No matching records found
                </div>
              )}

              {/* Render grouped elements */}
              {["Pages", "Users", "Tasks", "Complaints"].map((cat) => {
                const items = groupedResults[cat];
                if (!items || items.length === 0) return null;

                return (
                  <div key={cat} className="space-y-1">
                    <h3 className="px-3 py-1.5 text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">
                      {cat}
                    </h3>
                    <div className="space-y-0.5">
                      {items.map((item, itemIdx) => {
                        const flatIdx = getFlatIndex(cat, itemIdx);
                        const isSelected = selectedIndex === flatIdx;

                        return (
                          <button
                            key={item.id}
                            onClick={() => handleNavigate(item.href)}
                            onMouseEnter={() => setSelectedIndex(flatIdx)}
                            className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl transition-all duration-normal group ${
                              isSelected
                                ? "bg-primary text-white shadow-elevated"
                                : "hover:bg-surface-sunken text-foreground"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className={`shrink-0 flex items-center justify-center w-6 h-6 rounded-md ${isSelected ? "text-white" : "text-muted-foreground"}`}>
                                {item.icon}
                              </span>
                              <div className="min-w-0">
                                <p className={`text-[13px] font-bold truncate leading-tight ${isSelected ? "text-white" : "text-foreground"}`}>
                                  {item.title}
                                </p>
                                <p className={`text-[11px] truncate leading-tight mt-0.5 ${isSelected ? "text-white/70" : "text-muted-foreground/60"}`}>
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>
                            {isSelected && (
                              <CornerDownLeft className="w-3.5 h-3.5 text-white/80 shrink-0 ml-2" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer shortcuts helper */}
            <div className="h-10 bg-surface-sunken border-t border-border px-4 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground/50 shrink-0">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </div>
              <span>esc close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
