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
  ChevronDown,
} from '@/lib/icons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getSettingsRoute } from "@/lib/routes";
import { getProfile, resolveAvatarUrl } from "@/services/profile.services";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowRight, CornerDownRight } from '@/lib/icons';
import { playTick, playClick } from "@/utils/audio";

const NavPill = ({ href, label, icon: Icon, isActive }: { href: string, label: string, icon: any, isActive: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isExpanded = isActive || isHovered;

  return (
    <Link
      href={href}
      onMouseEnter={() => { playTick(); setIsHovered(true); }}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-[36px] rounded-full flex items-center justify-center outline-none focus-visible:ring-2 active:scale-95 group"
    >
      <motion.div
        initial={false}
        animate={{ paddingLeft: isExpanded ? 16 : 14, paddingRight: isExpanded ? 16 : 14 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="h-full flex items-center justify-center relative rounded-full"
      >
        {isActive && (
          <motion.div
            layoutId="nav-pill-company-active"
            className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
            transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
          />
        )}
        <div className="relative z-10 flex items-center">
          <Icon size={16} strokeWidth={2.5} className={cn("transition-colors shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
          <motion.div
            initial={false}
            animate={{ 
              width: isExpanded ? "auto" : 0, 
              opacity: isExpanded ? 1 : 0,
              marginLeft: isExpanded ? 6 : 0
            }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden whitespace-nowrap flex items-center hidden sm:flex"
          >
            <span className={cn("text-[13px] font-semibold", isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>
              {label}
            </span>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
};

const NavPillButton = React.forwardRef<HTMLButtonElement, { label: string, icon: any, isActive: boolean, isOpen?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ label, icon: Icon, isActive, isOpen, onMouseEnter, onMouseLeave, ...props }, ref) => {
    const [isHovered, setIsHovered] = useState(false);
    const isExpanded = isActive || isHovered || isOpen;

    return (
      <button
        ref={ref}
        type="button"
        onMouseEnter={(e) => { playTick(); setIsHovered(true); onMouseEnter?.(e); }}
        onMouseLeave={(e) => { setIsHovered(false); onMouseLeave?.(e); }}
        className="relative h-[36px] rounded-full flex items-center justify-center outline-none focus-visible:ring-2 active:scale-95 group"
        {...props}
      >
        <motion.div
          initial={false}
          animate={{ paddingLeft: isExpanded ? 16 : 14, paddingRight: isExpanded ? 16 : 14 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="h-full flex items-center justify-center relative rounded-full"
        >
          {isActive && (
            <motion.div
              layoutId="nav-pill-company-active"
              className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
              transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
            />
          )}
          <div className="relative z-10 flex items-center">
            <Icon size={16} strokeWidth={2.5} className={cn("transition-colors shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
            <motion.div
              initial={false}
              animate={{ 
                width: isExpanded ? "auto" : 0, 
                opacity: isExpanded ? 1 : 0,
                marginLeft: isExpanded ? 6 : 0
              }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden whitespace-nowrap flex items-center hidden sm:flex"
            >
              <div className="flex items-center gap-1.5">
                <span className={cn("text-[13px] font-semibold", isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>
                  {label}
                </span>
                <ChevronDown size={14} strokeWidth={2.5} className={cn("transition-transform ml-0.5", isOpen ? "rotate-180" : "", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </button>
    );
  }
);
NavPillButton.displayName = "NavPillButton";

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
      .catch(() => { });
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
    { href: "/company/management", label: "Agile Board", icon: FolderKanban, show: isRootAdmin || ['product_manager', 'engineering_manager'].includes(companyRole || '') },
    { 
      label: "Talent", 
      icon: Users,
      show: canManageApplicants || canFindTalent,
      subLinks: [
        { href: "/company/applicants", label: "Applicants", icon: Users, show: canManageApplicants, description: "Review and manage incoming applications" },
        { href: "/company/find-talent", label: "Find Talent", icon: Search, show: canFindTalent, description: "Discover top students in the network" },
      ]
    },
    { 
      label: "Create", 
      icon: PlusCircle,
      show: canManageTasks || isRootAdmin,
      subLinks: [
        { href: "/company/big-projects/create", label: "New Project", icon: FolderKanban, show: isRootAdmin || ['product_manager', 'engineering_manager', 'technical_lead', 'mentor'].includes(companyRole || ''), description: "Start a long-term collaborative project" },
        { href: postTaskRoute, label: "New Task", icon: PlusCircle, show: canManageTasks, description: "Post a short-term micro-task" },
      ]
    },
  ];

  const links = allLinks.map(link => {
    if (link.subLinks) {
      return { ...link, subLinks: link.subLinks.filter(sub => sub.show) };
    }
    return link;
  }).filter(link => link.show && (!link.subLinks || link.subLinks.length > 0));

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
            {allLinks.filter(l => l.show).map(({ href, label, icon: Icon, subLinks }) => {
              if (subLinks) {
                const isActive = (href && pathname?.startsWith(href)) || subLinks.some(sub => pathname === sub.href || pathname?.startsWith(`${sub.href}/`));
                return (
                  <DropdownMenu key={label} onOpenChange={(open) => open && playClick()}>
                    <DropdownMenuTrigger asChild>
                      <NavPillButton label={label} icon={Icon} isActive={isActive} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="center"
                      className="w-[360px] rounded-2xl border p-2 shadow-overlay backdrop-blur-2xl"
                      style={{
                        borderColor: "var(--border)",
                        background: "color-mix(in srgb, var(--surface-floating) 96%, transparent)",
                      }}
                    >
                      <div className="rounded-xl border border-border bg-linear-to-b from-white/5 to-transparent p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">{label}</p>
                            <h3 className="mt-2 text-base font-bold tracking-tight text-foreground">
                              {label === "Talent" ? "Manage and discover top tier talent" : "Launch new projects and tasks"}
                            </h3>
                          </div>
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/50 text-primary shadow-elevated">
                            <CornerDownRight size={16} />
                          </div>
                        </div>
                      </div>

                      <DropdownMenuGroup className="mt-2">
                        {subLinks.map((sub) => {
                          const SubIcon = sub.icon;
                          const isSubActive = pathname === sub.href || pathname?.startsWith(`${sub.href}/`);
                          return (
                            <DropdownMenuItem key={sub.href} asChild className="rounded-xl p-0 focus:bg-transparent">
                              <Link
                                href={sub.href!}
                                onMouseEnter={() => playTick()}
                                className={cn(
                                  "group flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-normal",
                                  isSubActive ? "bg-primary/10" : "hover:bg-muted/40"
                                )}
                              >
                                <div className={cn(
                                  "flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                                  isSubActive ? "border-primary/30 bg-primary/15 text-primary" : "border-border bg-background text-muted-foreground group-hover:text-foreground"
                                )}>
                                  <SubIcon size={16} strokeWidth={2} />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-semibold text-foreground leading-none">{sub.label}</p>
                                  <p className="mt-1 text-[11px] text-muted-foreground leading-snug">{sub.description}</p>
                                </div>
                                <ArrowRight size={14} className={cn("shrink-0 transition-transform", isSubActive ? "text-primary" : "text-muted-foreground group-hover:translate-x-0.5")} />
                              </Link>
                            </DropdownMenuItem>
                          );
                        })}
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              }

              const active = pathname === href || pathname?.startsWith(`${href}/`);
              return (
                <NavPill key={href} href={href!} label={label} icon={Icon} isActive={active} />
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
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">{companyRole ? companyRole.replace(/_/g, ' ') : 'Company Member'}</p>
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
                      <Link href="/company/messages" className="flex items-center w-full px-3 py-2.5 gap-3 group hover:bg-muted/40 rounded-xl transition-all">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-background border border-border shadow-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          <MessageCircle size={14} />
                        </div>
                        <span className="text-[14px] font-bold text-foreground">Messages</span>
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
              {links.map((link, i) => {
                if (link.subLinks) {
                  return (
                    <div key={link.label} className="space-y-1">
                      <div className="px-4 py-2 text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-2">{link.label}</div>
                      {link.subLinks.map((sub, j) => {
                        const isActive = pathname === sub.href || pathname?.startsWith(sub.href + "/");
                        const SubIcon = sub.icon;
                        return (
                          <motion.div
                            key={sub.href}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ delay: (i * 0.05) + (j * 0.05), duration: 0.2 }}
                          >
                            <Link
                              href={sub.href!}
                              onClick={() => setMobileOpen(false)}
                              className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                                isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted/40"
                              )}
                            >
                              <SubIcon size={18} strokeWidth={2.5} />
                              {sub.label}
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>
                  );
                }

                const isActive = pathname === link.href || pathname?.startsWith(link.href + "/");
                const Icon = link.icon;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                  >
                    <Link
                      href={link.href!}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                        isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted/40"
                      )}
                    >
                      <Icon size={18} strokeWidth={2.5} />
                      {link.label}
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
