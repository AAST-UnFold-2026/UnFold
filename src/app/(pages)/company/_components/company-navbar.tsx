"use client";

import Link from "next/link";
import Image from "next/image";
import { UnfoldLogo } from "@/components/unfold-logo";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { logoutUser } from "@/services/auth.services";
import {
  User,
  LogOut,
  Menu,
  X,
  Home,
  Settings,
  PlusCircle,
  Users,
  Search,
  FolderKanban,
  MessageCircle,
} from '@/lib/icons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getSettingsRoute } from "@/lib/routes";
import { getProfile, resolveAvatarUrl } from "@/services/profile.services";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowRight } from '@/lib/icons';

export default function CompanyNavbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    if (!session?.user) return;
    let cancelled = false;
    getProfile()
      .then((p) => {
        if (cancelled) return;
        const resolved = resolveAvatarUrl(p?.avatarUrl);
        if (resolved) setAvatarUrl(resolved);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [session?.user]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ avatarUrl?: string | null }>).detail;
      if (detail?.avatarUrl !== undefined) {
        setAvatarUrl(resolveAvatarUrl(detail.avatarUrl));
      }
    };
    window.addEventListener("profile:avatar-updated", handler);
    return () => window.removeEventListener("profile:avatar-updated", handler);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  const role = session?.user?.role as string | undefined;
  const companyRole = session?.user?.companyRole as string | undefined;
  const isRootAdmin = role === 'company';
  const canManageTasks = isRootAdmin || ['recruiter', 'technical_lead', 'mentor', 'designer', 'product_manager'].includes(companyRole || '');
  const canFindTalent = isRootAdmin || ['recruiter', 'hr_manager', 'engineering_manager'].includes(companyRole || '');
  const canManageApplicants = isRootAdmin || ['recruiter', 'hr_manager', 'engineering_manager', 'mentor', 'technical_lead'].includes(companyRole || '');

  const dashboardRoute = "/company/dashboard";
  const profileRoute = "/company/profile";
  const settingsRoute = getSettingsRoute(role);
  const postTaskRoute = "/company/post-task";
  const allLinks = [
    { href: dashboardRoute, label: "Dashboard", icon: Home, show: true },
    { href: "/company/messages", label: "Messages", icon: MessageCircle, show: true },
    { href: "/company/applicants", label: "Applicants", icon: Users, show: canManageApplicants },
    { href: "/company/big-projects/create", label: "Big Projects", icon: PlusCircle, show: isRootAdmin || ['product_manager', 'engineering_manager', 'technical_lead', 'mentor'].includes(companyRole || '') },
    { href: "/company/management", label: "Agile Board", icon: FolderKanban, show: isRootAdmin || ['product_manager', 'engineering_manager'].includes(companyRole || '') },
    { href: postTaskRoute, label: "Post Task", icon: PlusCircle, show: canManageTasks },
    { href: "/company/find-talent", label: "Find Talent", icon: Search, show: canFindTalent },
  ];
  
  const links = allLinks.filter(link => link.show);

  const handleSignOut = async () => {
    await logoutUser();
    await signOut({ callbackUrl: "/" });
  };

  const userName = session?.user?.name ?? "Company";
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-in-out",
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent border-b border-transparent"
      )}>
      <div className="relative h-16 w-full">
        <div className="h-full max-w-[1400px] mx-auto px-6 flex items-center">

          <Link href="/" className="mr-auto shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl group" style={{ textDecoration: "none" }}>
            <UnfoldLogo
              size={16}
              className="text-foreground"
              text="BUSINESS"
              markWrapper={(mark) => (
                <motion.div
                  className="flex items-center justify-center shrink-0"
                  style={{ width: "32px", height: "32px" }}
                  whileHover={{ scale: 1.1, rotate: -8 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring" as const, bounce: 0.35, duration: 0.4 }}
                >
                  {mark}
                </motion.div>
              )}
            />
          </Link>

          <nav className="hidden md:flex items-center p-[5px] rounded-full border border-border bg-muted/20 shadow-sm absolute left-1/2 -translate-x-1/2 gap-1 backdrop-blur-2xl">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || pathname?.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  className="relative h-[36px] px-4 rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
                >
                  {active && (
                    <motion.div
                      layoutId="nav-pill-company"
                      className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                      transition={{ type: "spring" as const, bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <div className="relative z-10 flex items-center gap-2">
                    <Icon size={16} strokeWidth={2.5} className={cn("transition-colors", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                    <span className={cn("text-[13px] font-semibold transition-colors hidden lg:inline", active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>
                      {label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.button
                  suppressHydrationWarning
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative h-12 w-12 rounded-full overflow-hidden border border-border bg-muted/20 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-colors hover:border-primary"
                  aria-label="Open profile menu"
                >
                  {avatarUrl ? (
                    <Image
                      src={avatarUrl}
                      alt="Company Profile"
                      width={48}
                      height={48}
                      unoptimized
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary font-black text-sm">
                      {initials}
                    </div>
                  )}
                </motion.button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-[280px] rounded-3xl border border-border p-2 shadow-2xl bg-background/95 backdrop-blur-xl animate-in fade-in zoom-in duration-200"
              >
                <div className="flex items-center gap-3 px-3 py-3 mb-1 bg-muted/20 rounded-2xl mx-1">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border/50 shadow-sm">
                    {avatarUrl ? (
                      <Image
                        src={avatarUrl}
                        alt="Profile"
                        width={40}
                        height={40}
                        unoptimized
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-primary text-primary-foreground font-black text-xs">
                        {initials}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <p className="text-[14px] font-bold text-foreground truncate">{userName}</p>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">Recruiter</p>
                  </div>
                </div>

                <div className="px-1 mt-2">
                  <div className="space-y-1">
                    <DropdownMenuItem asChild className="rounded-xl focus:bg-transparent p-0">
                      <Link href={profileRoute} className="flex items-center w-full px-3 py-2.5 gap-3 group hover:bg-muted/40 rounded-xl transition-all">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-background border border-border shadow-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <User size={14} />
                        </div>
                        <span className="text-[14px] font-bold text-foreground">Profile</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild className="rounded-xl focus:bg-transparent p-0">
                      <Link href={settingsRoute} className="flex items-center w-full px-3 py-2.5 gap-3 group hover:bg-muted/40 rounded-xl transition-all">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-background border border-border shadow-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <Settings size={14} />
                        </div>
                        <span className="text-[14px] font-bold text-foreground">Settings</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
                      </Link>
                    </DropdownMenuItem>
                  </div>

                  <div className="h-px bg-border my-2 mx-2" />

                  <DropdownMenuItem
                    onClick={handleSignOut}
                    className="rounded-xl focus:bg-transparent p-0"
                  >
                    <div className="flex items-center w-full px-3 py-2.5 gap-3 group hover:bg-error/10 rounded-xl transition-all text-error">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-error/10 border border-error/20 text-error group-hover:bg-error group-hover:text-error-foreground transition-colors">
                        <LogOut size={14} />
                      </div>
                      <span className="text-[14px] font-black uppercase tracking-[0.2em]">Sign Out</span>
                    </div>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-muted/40 text-foreground transition-all duration-200 hover:bg-muted outline-none focus-visible:ring-2"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl px-4 py-3 relative overflow-hidden"
          >
            <div className="space-y-1">
              {links.map(({ href, label, icon: Icon }, i) => {
                const isActive = pathname === href || pathname.startsWith(href + "/");
                return (
                  <motion.div
                    key={`${href}-${label}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                  >
                    <Link
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                        isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted/40"
                      )}
                    >
                      <Icon size={18} strokeWidth={2.5} />
                      {label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
