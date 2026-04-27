"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  Shuffle,
  HelpCircle,
  Award,
  FileText,
  MessageSquare,
  Map,
  ChevronDown,
  Bell,
  Search,
  Settings,
  LogOut,
  Menu,
  X,
  Shield,
} from "lucide-react";

/* ── Nav items ── */
const NAV = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin/dashboard",
  },
  {
    label: "User Management",
    icon: Users,
    href: "/admin/users",
    children: [
      { label: "Students",     href: "/admin/users/students" },
      { label: "Companies",    href: "/admin/users/companies" },
      { label: "View Profile", href: "/admin/users/profile" },
    ],
  },
  {
    label: "Task Management",
    icon: CheckSquare,
    href: "/admin/tasks",
    badge: 3,
    children: [
      { label: "Approve Tasks", href: "/admin/tasks/approve" },
      { label: "Remove Tasks",  href: "/admin/tasks/remove" },
      { label: "Task Progress", href: "/admin/tasks/progress" },
    ],
  },
  {
    label: "Matching",
    icon: Shuffle,
    href: "/admin/matching",
    children: [
      { label: "Applications",    href: "/admin/matching/applications" },
      { label: "Accepted",        href: "/admin/matching/accepted" },
      { label: "Completion Rate", href: "/admin/matching/rate" },
    ],
  },
  {
    label: "Helpdesk",
    icon: HelpCircle,
    href: "/admin/helpdesk",
  },
  {
    label: "Badge System",
    icon: Award,
    href: "/admin/badges",
  },
  {
    label: "Content Mgmt",
    icon: FileText,
    href: "/admin/content",
  },
  {
    label: "Complaints",
    icon: MessageSquare,
    href: "/admin/complaints",
    badge: 2,
  },
  {
    label: "Roadmaps",
    icon: Map,
    href: "/admin/roadmaps",
  },
];

/* ── Sidebar nav item ── */
function NavItem({
  item,
  collapsed,
}: {
  item: (typeof NAV)[0];
  collapsed: boolean;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === item.href || pathname.startsWith(item.href + "/");
  const [open, setOpen] = useState(isActive);
  const Icon = item.icon;

  return (
    <div>
      <Link
        href={item.children ? "#" : item.href}
        onClick={item.children ? (e) => { e.preventDefault(); setOpen(!open); } : undefined}
        className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative",
          isActive
            ? "bg-white/20 text-white"
            : "text-white/60 hover:bg-white/10 hover:text-white"
        )}
      >
        {isActive && (
          <motion.div
            layoutId="admin-active-pill"
            className="absolute inset-0 rounded-xl"
            style={{ background: "rgba(255,255,255,0.2)" }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
          />
        )}
        <Icon size={16} className="shrink-0 relative z-10" />
        {!collapsed && (
          <>
            <span className="flex-1 relative z-10 text-[13px]">{item.label}</span>
            {item.badge && (
              <span className="relative z-10 min-w-[18px] h-[18px] rounded-full bg-[#f59e0b] text-[#1a0050] text-[10px] font-bold flex items-center justify-center px-1">
                {item.badge}
              </span>
            )}
            {item.children && (
              <ChevronDown
                size={12}
                className={cn(
                  "relative z-10 transition-transform duration-200 text-white/40",
                  open && "rotate-180"
                )}
              />
            )}
          </>
        )}
      </Link>

      <AnimatePresence>
        {!collapsed && open && item.children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden ml-7 mt-0.5 space-y-0.5"
          >
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className={cn(
                  "block px-3 py-1.5 rounded-lg text-[12px] transition-colors",
                  pathname === child.href
                    ? "text-white font-semibold"
                    : "text-white/45 hover:text-white/80"
                )}
              >
                {child.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Admin Layout ── */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <ProtectedRoute requiredRoles={["admin"]}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        .admin-root { font-family: 'Inter', sans-serif; background: #f0eeff; min-height: 100vh; }
        .admin-sidebar { background: linear-gradient(180deg, #3b0764 0%, #4c1d95 40%, #5b21b6 100%); }
        .admin-scroll::-webkit-scrollbar { width: 4px; }
        .admin-scroll::-webkit-scrollbar-track { background: transparent; }
        .admin-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
      `}</style>

      <div className="admin-root flex">
        {/* ── SIDEBAR ── */}
        <aside
          className={cn(
            "admin-sidebar admin-scroll hidden lg:flex flex-col sticky top-0 h-screen overflow-y-auto z-40 transition-all duration-300 shrink-0",
            collapsed ? "w-[64px]" : "w-[220px]"
          )}
        >
          {/* Logo */}
          <div className={cn("flex items-center gap-2.5 px-4 py-5 border-b border-white/10", collapsed && "justify-center px-2")}>
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <Shield size={16} className="text-white" />
            </div>
            {!collapsed && (
              <div>
                <p className="text-white font-bold text-sm leading-none">ADMIN</p>
                <p className="text-white/50 text-[10px] mt-0.5">Control Panel</p>
              </div>
            )}
          </div>

          {/* Nav */}
          <nav className="flex-1 px-2 py-4 space-y-0.5">
            {NAV.map((item) => (
              <NavItem key={item.href} item={item} collapsed={collapsed} />
            ))}
          </nav>

          {/* Collapse toggle */}
          <div className="p-3 border-t border-white/10">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition-all text-xs"
            >
              {collapsed ? <Menu size={14} /> : <><X size={14} /><span>Collapse</span></>}
            </button>
          </div>
        </aside>

        {/* ── MOBILE DRAWER ── */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={() => setMobileOpen(false)}
              />
              <motion.aside
                initial={{ x: -240 }} animate={{ x: 0 }} exit={{ x: -240 }}
                transition={{ type: "spring", damping: 20 }}
                className="admin-sidebar admin-scroll fixed left-0 top-0 h-full w-[220px] flex flex-col z-50 overflow-y-auto lg:hidden"
              >
                <div className="flex items-center gap-2.5 px-4 py-5 border-b border-white/10">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                    <Shield size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm leading-none">ADMIN</p>
                    <p className="text-white/50 text-[10px] mt-0.5">Control Panel</p>
                  </div>
                </div>
                <nav className="flex-1 px-2 py-4 space-y-0.5">
                  {NAV.map((item) => (
                    <NavItem key={item.href} item={item} collapsed={false} />
                  ))}
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* ── MAIN ── */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top bar */}
          <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#e5e7eb] h-14 flex items-center px-6 gap-4 shrink-0">
            <button
              className="lg:hidden text-[#6b7280] hover:text-[#111827]"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-sm hidden md:flex items-center gap-2 bg-[#f3f4f6] rounded-xl px-3 py-2 text-sm text-[#9ca3af]">
              <Search size={14} />
              <span>Search anything…</span>
            </div>

            <div className="ml-auto flex items-center gap-3">
              <button className="relative w-9 h-9 rounded-xl bg-[#f3f4f6] flex items-center justify-center text-[#6b7280] hover:bg-[#e5e7eb] transition-colors">
                <Bell size={16} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#f59e0b]" />
              </button>
              <button className="w-9 h-9 rounded-xl bg-[#f3f4f6] flex items-center justify-center text-[#6b7280] hover:bg-[#e5e7eb] transition-colors">
                <Settings size={16} />
              </button>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] flex items-center justify-center text-white text-xs font-bold shadow">
                AD
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
