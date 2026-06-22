"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ProtectedRoute } from "@/components/layout/protected-route";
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
  Search as SearchIcon,
} from "lucide-react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { UnfoldLogo } from "@/components/unfold-logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession, signOut } from "next-auth/react";
import { logoutUser } from "@/services/auth.services";
import { AdminSearch } from "@/components/admin/AdminSearch";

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
    label: "Verification",
    icon: Shield,
    href: "/admin/verification",
    badge: 8,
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
        href={item.href}
        onClick={item.children ? () => setOpen(!open) : undefined}
        className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative",
          isActive
            ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
            : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        )}
      >
        {isActive && (
          <motion.div
            layoutId="admin-active-pill"
            className="absolute inset-0 rounded-xl"
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
          />
        )}
        <Icon size={16} className="shrink-0 relative z-raised" />
        {!collapsed && (
          <>
            <span className="flex-1 relative z-raised text-[13px]">{item.label}</span>
            {item.badge && (
              <span className="relative z-raised min-w-[18px] h-[18px] rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center px-1">
                {item.badge}
              </span>
            )}
            {item.children && (
              <ChevronDown
                size={12}
                className={cn(
                  "relative z-raised transition-transform duration-200 text-sidebar-foreground/30",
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
                    ? "text-sidebar-foreground font-semibold"
                    : "text-sidebar-foreground/45 hover:text-sidebar-foreground/80"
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
  const { data: session } = useSession();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSignOut = async () => {
    await logoutUser();
    await signOut({ callbackUrl: "/" });
  };

  const userName = session?.user?.name ?? "Admin";
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <ProtectedRoute requiredRoles={["admin"]}>
      <style>{`
        .admin-scroll::-webkit-scrollbar { width: 4px; }
        .admin-scroll::-webkit-scrollbar-track { background: transparent; }
        .admin-scroll::-webkit-scrollbar-thumb { background: color-mix(in srgb, var(--sidebar-foreground) 10%, transparent); border-radius: 4px; }
      `}</style>

      <div className="flex font-body bg-background min-h-screen text-foreground">
        {/* ── SIDEBAR ── */}
        <aside
          className={cn(
            "bg-sidebar border-r border-sidebar-border admin-scroll hidden lg:flex flex-col sticky top-0 h-screen overflow-y-auto z-40 transition-all duration-300 shrink-0",
            collapsed ? "w-[64px]" : "w-[220px]"
          )}
        >
          {/* Logo */}
          <div className={cn("flex items-center gap-3 px-4 py-5 border-b border-white/5", collapsed && "justify-center px-2")}>
            <UnfoldLogo 
              size={16} 
              text={collapsed ? "" : "UNFOLD"} 
              className="text-sidebar-foreground"
              markWrapper={(mark) => (
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  {mark}
                </div>
              )}
            />
            {!collapsed && (
              <div className="ml-1">
                <p className="text-sidebar-foreground font-display font-black text-xs tracking-[0.2em] uppercase leading-none">ADMIN</p>
                <p className="text-sidebar-foreground/40 font-body text-[10px] mt-1 uppercase tracking-wider">Control Panel</p>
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
          <div className="p-3 border-t border-white/5">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sidebar-foreground/40 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all text-[11px] font-medium uppercase tracking-wider"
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
                  <Shield size={16} className="text-sidebar-foreground" />
                  </div>
                  <div>
                    <p className="text-sidebar-foreground font-bold text-sm leading-none">ADMIN</p>
                    <p className="text-sidebar-foreground/50 text-[10px] mt-0.5">Control Panel</p>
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
          <header className="sticky top-0 z-sticky bg-background/80 backdrop-blur-md border-b border-border h-14 flex items-center px-6 gap-4 shrink-0">
            <button
              className="lg:hidden text-[#6b7280] hover:text-[#111827]"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex-1 max-w-sm hidden md:flex items-center gap-2 bg-surface-sunken rounded-xl px-3 py-2 text-sm text-muted-foreground/60 cursor-pointer hover:bg-surface-sunken/80 transition-all outline-none border-none"
            >
              <SearchIcon size={14} />
              <span className="font-medium text-left">Search anything…</span>
              <kbd className="ml-auto hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded border bg-background text-[9px] text-muted-foreground font-mono">
                <span>⌘</span>
                <span>K</span>
              </kbd>
            </button>

            <div className="ml-auto flex items-center gap-3">
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>
              <button className="relative w-9 h-9 rounded-xl bg-surface-sunken flex items-center justify-center text-muted-foreground hover:bg-border transition-colors">
                <Bell size={16} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
              </button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative h-9 w-9 rounded-xl overflow-hidden border border-border bg-surface-sunken shadow-elevated outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-colors hover:border-foreground/30 flex items-center justify-center text-muted-foreground font-black text-xs"
                    aria-label="Open profile menu"
                  >
                    {initials}
                  </motion.button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-[280px] rounded-2xl border p-2 shadow-overlay backdrop-blur-3xl overflow-hidden"
                  style={{
                    borderColor: "color-mix(in srgb, var(--border) 80%, transparent)",
                    background: "color-mix(in srgb, var(--surface-floating) 90%, var(--background))",
                  }}
                >
                  <div className="flex items-center gap-3 px-3 py-3 mb-1">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border shadow-elevated flex items-center justify-center bg-primary/10 text-primary font-bold text-xs">
                      {initials}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <p className="text-sm font-bold text-foreground truncate">{userName}</p>
                      <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">Admin</p>
                    </div>
                  </div>

                  <div className="px-1">
                    <DropdownMenuSeparator className="mb-2 bg-border/50" />

                    <div className="space-y-0.5">
                      <DropdownMenuItem asChild className="rounded-xl focus:bg-muted/60 focus:text-foreground cursor-pointer transition-all duration-normal p-0">
                        <Link href="/admin/settings" className="flex items-center w-full px-2.5 py-2.5 gap-3 group">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border shadow-elevated text-muted-foreground group-hover:text-foreground transition-colors">
                            <Settings size={14} />
                          </div>
                          <span className="text-sm font-semibold text-foreground">Account Settings</span>
                        </Link>
                      </DropdownMenuItem>
                    </div>

                    <DropdownMenuSeparator className="my-2 bg-border/50" />

                    <DropdownMenuItem
                      onClick={handleSignOut}
                      className="rounded-xl focus:bg-destructive/10 text-destructive focus:text-destructive cursor-pointer transition-all duration-normal p-0"
                    >
                      <div className="flex items-center w-full px-2.5 py-2 gap-3 group">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-destructive/10 border border-destructive/20 text-destructive group-hover:bg-destructive group-hover:text-destructive-foreground transition-colors">
                          <LogOut size={14} />
                        </div>
                        <span className="text-sm font-bold">Sign Out</span>
                      </div>
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
      <AdminSearch isOpen={searchOpen} setIsOpen={setSearchOpen} />
    </ProtectedRoute>
  );
}
