"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { logoutUser } from "@/services/auth.services";
import {
  ListTodo,
  User,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Home,
  Settings,
  Route,
  Calendar,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getDashboardRoute, getProfileRoute, getSettingsRoute } from "@/lib/routes";
import { getProfile, resolveAvatarUrl } from "@/services/profile.services";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, CornerDownRight } from "lucide-react";
import { playTick, playClick } from "@/utils/audio";

export default function AppNavbar() {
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
  const dashboardRoute = getDashboardRoute(role);
  const profileRoute = getProfileRoute(role);
  const settingsRoute = getSettingsRoute(role);
  const tasksRoute = role === "student" ? "/student/tasks" : "/tasks";
  const recommendedTasksRoute = role === "student" ? "/student/recommended-tasks" : "/recommended-tasks";
  const appliedTasksRoute = role === "student" ? "/student/applied-tasks" : "/applied-tasks";
  const roadmapRoute = role === "student" ? "/student/career-roadmap" : "/roadmap";
  const eventsRoute = role === "student" ? "/student/events" : "/events";
  const links = [
    { href: dashboardRoute, label: "Dashboard", icon: Home },
    { href: tasksRoute, label: "Tasks", icon: ListTodo },
    { href: roadmapRoute, label: "Roadmap", icon: Route },
    { href: eventsRoute, label: "Events", icon: Calendar },
  ];
  const taskMenuItems = [
    {
      href: tasksRoute,
      label: "All Tasks",
      sub: "Browse every available opportunity",
      icon: ListTodo,
    },
    {
      href: recommendedTasksRoute,
      label: "Recommended",
      sub: "Personalized based on your profile",
      icon: Sparkles,
    },
    {
      href: appliedTasksRoute,
      label: "Applied Tasks",
      sub: "Track active applications",
      icon: CheckCircle2,
    },
  ];
  const userName = session?.user?.name ?? "User";
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleSignOut = async () => {
    await logoutUser();
    await signOut({ callbackUrl: "/" });
  };
  const isTasksActive = Boolean(pathname) && [
    "/tasks",
    "/alltasks",
    "/applied-tasks",
    "/recommended-tasks",
    "/student/tasks",
    "/student/tasks-details",
    "/student/applied-tasks",
    "/student/recommended-tasks",
  ].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  const isDashboardActive = pathname === dashboardRoute || pathname?.startsWith(`${dashboardRoute}/`);
  const isRoadmapActive = pathname === roadmapRoute || pathname?.startsWith(`${roadmapRoute}/`);
  const isEventsActive = pathname === eventsRoute || pathname?.startsWith(`${eventsRoute}/`);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-500",
      isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/40 shadow-sm" : "bg-background/0 backdrop-blur-none border-b border-transparent"
    )}>
      <div className="relative h-16 w-full">
        <div className="h-full max-w-[1490px] mx-auto px-6 flex items-center">

          <Link href="/" className="flex items-center gap-[8px] mr-auto shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg group" style={{ textDecoration: "none" }}>
            <motion.div
              className="flex items-center justify-center shrink-0 text-foreground"
              style={{ width: "38px", height: "38px" }}
              whileHover={{ scale: 1.12, rotate: -8 }}
              whileTap={{ scale: 0.9, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.35, duration: 0.4 }}
            >
              <svg width="44" height="31" viewBox="0 0 70 49" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <g clipPath="url(#logoClipAppNavbar)">
                    <path fillRule="evenodd" clipRule="evenodd" d="M1.82289 15.1242C0.0103572 19.601 -0.463885 24.5271 0.460203 29.2798C1.38418 34.0322 3.66499 38.3978 7.01403 41.8241C10.3631 45.2505 14.6302 47.5839 19.2754 48.5293C23.9209 49.4746 28.7359 48.9893 33.1117 47.135C37.4874 45.2807 41.2276 42.1404 43.8589 38.1115C43.929 38.0041 43.9983 37.8961 44.0667 37.7876C44.1151 37.7111 44.163 37.6341 44.2106 37.5569V49H46.0527C50.789 49 55.419 47.5631 59.357 44.8709C63.2952 42.179 66.3646 38.3525 68.177 33.8756C69.9897 29.399 70.4639 24.4729 69.5397 19.7202C68.6157 14.9678 66.3352 10.6022 62.986 7.17591C59.6369 3.74946 55.3698 1.41612 50.7246 0.470822C46.0791 -0.474591 41.2641 0.0105971 36.8883 1.86496C32.5126 3.71933 28.7725 6.85958 26.1412 10.8885C26.0215 11.0719 25.9042 11.2569 25.7894 11.4431V1.46082e-05H23.9473C19.211 1.46082e-05 14.581 1.43694 10.6429 4.12906C6.70484 6.82105 3.63543 10.6474 1.82289 15.1242ZM22.1053 24.5V3.85506C18.7478 4.16862 15.5093 5.3357 12.6898 7.26297C9.35749 9.54088 6.76039 12.7787 5.22669 16.5667C3.69299 20.3548 3.29171 24.5229 4.07358 28.5444C4.85544 32.5658 6.78536 36.2596 9.61912 39.1589C12.453 42.0581 16.0636 44.0324 19.9943 44.8324C23.9249 45.6323 27.9991 45.2218 31.7018 43.6527C35.2557 42.1467 38.314 39.6382 40.5228 36.4245C38.8488 37.2375 36.9763 37.6924 35 37.6924C27.8785 37.6924 22.1053 31.7858 22.1053 24.5ZM47.8947 45.1449V24.5C47.8947 17.2141 42.1214 11.3077 35 11.3077C33.0237 11.3077 31.1512 11.7625 29.4772 12.5755C31.686 9.36178 34.7443 6.85325 38.2982 5.3473C42.0009 3.77822 46.0751 3.36768 50.0057 4.16759C53.9364 4.96748 57.547 6.94194 60.3809 9.84109C63.2147 12.7404 65.1446 16.4342 65.9263 20.4556C66.7083 24.4771 66.307 28.6452 64.7733 32.4333C63.2398 36.2213 60.6426 39.4592 57.3102 41.737C54.4908 43.6643 51.2523 44.8313 47.8947 45.1449ZM34.8157 33.9213C29.8751 33.8221 25.8883 29.743 25.7913 24.6885H29.2759C32.0248 25.3295 34.1889 27.5432 34.8157 30.3557V33.9213ZM35.1841 33.9213C40.1247 33.8221 44.1117 29.743 44.2087 24.6885H40.7241C37.9748 25.3295 35.8108 27.5436 35.1841 30.3564V33.9213ZM44.2087 24.3115C44.1117 19.257 40.1247 15.1779 35.1841 15.0788V18.6436C35.8108 21.4562 37.9746 23.6703 40.7235 24.3115H44.2087ZM34.8157 15.0788C29.8753 15.1779 25.8883 19.257 25.7913 24.3115H29.2765C32.0252 23.6703 34.189 21.4566 34.8157 18.6443V15.0788Z" fill="currentColor" />
                  </g>
                  <defs>
                    <clipPath id="logoClipAppNavbar"><rect width="70" height="49" fill="white" /></clipPath>
                  </defs>
              </svg>
            </motion.div>
            <span className="font-black uppercase tracking-[0.16em] text-foreground" style={{ fontFamily: "var(--font-satoshi), sans-serif", fontSize: "16px", marginTop: "1px" }}>
              UNFOLD
            </span>
          </Link>

          <nav className="hidden md:flex items-center p-[5px] rounded-full border border-border/40 bg-background/20 shadow-sm absolute left-1/2 -translate-x-1/2 gap-1 backdrop-blur-2xl">
            <Link
              href={dashboardRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Dashboard"
            >
              {isDashboardActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border/50 shadow-[0_1px_3px_rgba(0,0,0,0.06)]" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative z-10 flex items-center justify-center w-full h-full">
                <Home size={17} strokeWidth={2.5} className={cn("transition-colors", isDashboardActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              </span>
            </Link>

            <DropdownMenu onOpenChange={(open) => open && playClick()}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  onMouseEnter={() => playTick()}
                  className="relative w-[90px] h-[36px] rounded-full flex items-center justify-center gap-1.5 px-3 transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.03] active:scale-95 group"
                  title="Tasks"
                >
                  {isTasksActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border/50 shadow-[0_1px_3px_rgba(0,0,0,0.06)]" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
                  <div className="relative z-10 flex items-center justify-center gap-1.5 w-full h-full">
                    <span className="flex items-center justify-center">
                      <ListTodo size={17} strokeWidth={2.5} className={cn("transition-colors", isTasksActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                    </span>
                    <span className={cn("h-3 w-[1.5px] rounded-full opacity-30", isTasksActive ? "bg-primary" : "bg-muted-foreground")} />
                    <ChevronDown size={14} strokeWidth={3} className={cn("transition-transform data-[state=open]:rotate-180", isTasksActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="center"
                className="w-[360px] rounded-[28px] border p-2 shadow-2xl shadow-black/30 backdrop-blur-2xl"
                style={{
                  borderColor: "var(--border)",
                  background: "color-mix(in srgb, var(--surface-floating) 96%, transparent)",
                }}
              >
                <div className="rounded-[22px] border border-border/40 bg-linear-to-b from-white/5 to-transparent p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-muted-foreground/60">Task Hub</p>
                      <h3 className="mt-2 text-base font-bold tracking-tight text-foreground">Explore tasks with a focused flow</h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/40 bg-background/50 text-primary shadow-sm">
                      <CornerDownRight size={16} />
                    </div>
                  </div>
                </div>

                <DropdownMenuGroup className="mt-2">
                  {taskMenuItems.map(({ href, label, sub, icon: Icon }) => {
                    const isActiveItem = pathname === href || pathname.startsWith(href + "/");
                    return (
                      <DropdownMenuItem key={label} asChild className="rounded-[20px] p-0 focus:bg-transparent">
                        <Link
                          href={href}
                          onMouseEnter={() => playTick()}
                          className={cn(
                            "group flex items-center gap-4 rounded-[20px] px-4 py-3.5 transition-all duration-200",
                            isActiveItem ? "bg-primary/10" : "hover:bg-muted/40"
                          )}
                        >
                          <div className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-2xl border transition-colors",
                            isActiveItem ? "border-primary/30 bg-primary/15 text-primary" : "border-border bg-background text-muted-foreground group-hover:text-foreground"
                          )}>
                            <Icon size={16} strokeWidth={2} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[13px] font-semibold text-foreground leading-none">{label}</p>
                            <p className="mt-1 text-[11px] text-muted-foreground leading-snug">{sub}</p>
                          </div>
                          <ArrowRight size={14} className={cn("shrink-0 transition-transform", isActiveItem ? "text-primary" : "text-muted-foreground group-hover:translate-x-0.5")} />
                        </Link>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="my-2 bg-border" />

                <div className="px-3 pb-2">
                  <Link
                    href={tasksRoute}
                    className="flex items-center justify-between rounded-[18px] border border-border bg-background px-4 py-3 text-[12px] font-semibold text-foreground transition hover:bg-muted"
                  >
                    <span>Open task board</span>
                    <ArrowRight size={14} className="text-muted-foreground" />
                  </Link>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href={roadmapRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Roadmap"
            >
              {isRoadmapActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border/50 shadow-[0_1px_3px_rgba(0,0,0,0.06)]" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative z-10 flex items-center justify-center w-full h-full">
                <Route size={17} strokeWidth={2.5} className={cn("transition-colors", isRoadmapActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              </span>
            </Link>

            <Link
              href={eventsRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Events"
            >
              {isEventsActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border/50 shadow-[0_1px_3px_rgba(0,0,0,0.06)]" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative z-10 flex items-center justify-center w-full h-full">
                <Calendar size={17} strokeWidth={2.5} className={cn("transition-colors", isEventsActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              </span>
            </Link>
          </nav>

          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            <DropdownMenu onOpenChange={(open) => open && playClick()}>
              <DropdownMenuTrigger asChild>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onMouseEnter={() => playTick()}
                  whileTap={{ scale: 0.95 }}
                  className="relative h-[48px] w-[48px] rounded-full overflow-hidden border border-border/80 bg-muted/20 shadow-[0_1px_3px_rgba(0,0,0,0.1)] outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-colors hover:border-foreground/30"
                  aria-label="Open profile menu"
                >
                  {avatarUrl ? (
                    <Image
                      src={avatarUrl}
                      alt="Profile picture"
                      width={48}
                      height={48}
                      unoptimized
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary font-bold text-sm">
                      {initials}
                    </div>
                  )}
                </motion.button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-[280px] rounded-[24px] border p-2 shadow-2xl shadow-black/20 backdrop-blur-3xl overflow-hidden"
                style={{
                  borderColor: "color-mix(in srgb, var(--border) 80%, transparent)",
                  background: "color-mix(in srgb, var(--surface-floating) 90%, var(--background))",
                }}
              >
                <div className="flex items-center gap-3 px-3 py-3 mb-1">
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
                      <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary font-bold text-xs">
                        {initials}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <p className="text-[14px] font-bold text-foreground truncate">{userName}</p>
                    <p className="text-[11px] font-bold text-primary uppercase tracking-[0.15em] mt-0.5">{role ?? "user"}</p>
                  </div>
                </div>

                <div className="px-1">
                  <DropdownMenuSeparator className="mb-2 bg-border/50" />

                  <div className="space-y-0.5">
                    <DropdownMenuItem asChild className="rounded-[14px] focus:bg-muted/60 focus:text-foreground cursor-pointer transition-all duration-200 p-0">
                      <Link href={profileRoute} className="flex items-center w-full px-2.5 py-2.5 gap-3 group">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-muted-foreground group-hover:text-foreground transition-colors">
                          <User size={14} />
                        </div>
                        <span className="text-[13px] font-semibold text-foreground">My Profile</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild className="rounded-[14px] focus:bg-muted/60 focus:text-foreground cursor-pointer transition-all duration-200 p-0">
                      <Link href={settingsRoute} className="flex items-center w-full px-2.5 py-2.5 gap-3 group">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-muted-foreground group-hover:text-foreground transition-colors">
                          <Settings size={14} />
                        </div>
                        <span className="text-[13px] font-semibold text-foreground">Account Settings</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
                      </Link>
                    </DropdownMenuItem>
                  </div>

                  <DropdownMenuSeparator className="my-2 bg-border/50" />

                  <DropdownMenuItem
                    onClick={handleSignOut}
                    className="rounded-[14px] focus:bg-destructive/10 text-destructive focus:text-destructive cursor-pointer transition-all duration-200 p-0"
                  >
                    <div className="flex items-center w-full px-2.5 py-2 gap-3 group">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-destructive/10 border border-destructive/20 text-destructive group-hover:bg-destructive group-hover:text-destructive-foreground transition-colors">
                        <LogOut size={14} />
                      </div>
                      <span className="text-[13px] font-bold">Sign Out</span>
                    </div>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-muted/40 text-foreground transition-all duration-200 hover:bg-muted outline-none focus-visible:ring-2"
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
            className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl px-4 py-3 relative overflow-hidden"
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
                        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
                        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <Icon size={16} strokeWidth={2} />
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
