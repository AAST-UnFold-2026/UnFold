"use client";

import Link from "next/link";
import Image from "next/image";
import { UnfoldLogo } from "@/components/unfold-logo";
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
  Trophy,
  FolderKanban,
  MessageCircle,
  Rocket,
} from '@/lib/icons';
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
import { getDashboardRoute, getProfileRoute, getSettingsRoute, getProjectsRoute } from "@/lib/routes";
import { getProfile, resolveAvatarUrl } from "@/services/profile.services";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, CornerDownRight } from '@/lib/icons';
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
      .catch(() => { });
    return () => {
      cancelled = true;
    };
  }, [session?.user?.email]);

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
  const leaderboardRoute = role === "student" ? "/student/leaderboard" : "/leaderboard";
  const projectsRoute = getProjectsRoute(role);
  const messagesRoute = role === "student" ? "/student/messages" : "/messages";
  const bigProjectsRoute = role === "student" ? "/student/big-projects" : "/big-projects";
  const links = [
    { href: dashboardRoute, label: "Dashboard", icon: Home },
    { href: tasksRoute, label: "Tasks", icon: ListTodo },
    { href: projectsRoute, label: "Portfolio", icon: FolderKanban },
    { href: roadmapRoute, label: "Roadmap", icon: Route },
    { href: leaderboardRoute, label: "Leaderboard", icon: Trophy },
    { href: messagesRoute, label: "Messages", icon: MessageCircle },
    { href: bigProjectsRoute, label: "Projects", icon: Rocket },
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
  const isLeaderboardActive = pathname === leaderboardRoute || pathname?.startsWith(`${leaderboardRoute}/`);
  const isProjectsActive = pathname === projectsRoute || pathname?.startsWith(`${projectsRoute}/`);
  const isMessagesActive = pathname === messagesRoute || pathname?.startsWith(`${messagesRoute}/`);
  const isBigProjectsActive = pathname === bigProjectsRoute || pathname?.startsWith(`${bigProjectsRoute}/`);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-in-out",
      isScrolled
        ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
        : "bg-transparent border-b border-transparent"
    )}>
      <div className="relative h-16 w-full">
        <div className="h-full max-w-7xl mx-auto px-6 flex items-center">

          <Link href="/" className="mr-auto shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl group" style={{ textDecoration: "none" }}>
            <UnfoldLogo
              size={16}
              className="text-foreground"
              markWrapper={(mark) => (
                <motion.div
                  className="flex items-center justify-center shrink-0"
                  style={{ width: "38px", height: "38px" }}
                  whileHover={{ scale: 1.12, rotate: -8 }}
                  whileTap={{ scale: 0.9, rotate: 0 }}
                  transition={{ type: "spring", bounce: 0.35, duration: 0.4 }}
                >
                  {mark}
                </motion.div>
              )}
            />
          </Link>

          <nav className="hidden md:flex items-center p-[5px] rounded-full border border-border bg-background shadow-elevated absolute left-1/2 -translate-x-1/2 gap-1 backdrop-blur-2xl">
            <Link
              href={dashboardRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Dashboard"
            >
              {isDashboardActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-elevated" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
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
                  {isTasksActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-elevated" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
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
                className="w-[360px] rounded-2xl border p-2 shadow-overlay backdrop-blur-2xl"
                style={{
                  borderColor: "var(--border)",
                  background: "color-mix(in srgb, var(--surface-floating) 96%, transparent)",
                }}
              >
                <div className="rounded-xl border border-border bg-linear-to-b from-white/5 to-transparent p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Browse Tasks</p>
                      <h3 className="mt-2 text-base font-bold tracking-tight text-foreground">Explore tasks with a focused flow</h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/50 text-primary shadow-elevated">
                      <CornerDownRight size={16} />
                    </div>
                  </div>
                </div>

                <DropdownMenuGroup className="mt-2">
                  {taskMenuItems.map(({ href, label, sub, icon: Icon }) => {
                    const isActiveItem = pathname === href || pathname.startsWith(href + "/");
                    return (
                      <DropdownMenuItem key={label} asChild className="rounded-xl p-0 focus:bg-transparent">
                        <Link
                          href={href}
                          onMouseEnter={() => playTick()}
                          className={cn(
                            "group flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-normal",
                            isActiveItem ? "bg-primary/10" : "hover:bg-muted/40"
                          )}
                        >
                          <div className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                            isActiveItem ? "border-primary/30 bg-primary/15 text-primary" : "border-border bg-background text-muted-foreground group-hover:text-foreground"
                          )}>
                            <Icon size={16} strokeWidth={2} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-foreground leading-none">{label}</p>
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
                    className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-xs font-semibold text-foreground transition hover:bg-muted"
                  >
                    <span>Open task board</span>
                    <ArrowRight size={14} className="text-muted-foreground" />
                  </Link>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>


            <Link
              href={leaderboardRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Leaderboard"
            >
              {isLeaderboardActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-elevated" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative z-10 flex items-center justify-center w-full h-full">
                <Trophy size={17} strokeWidth={2.5} className={cn("transition-colors", isLeaderboardActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              </span>
            </Link>
            
            
            <Link
              href={projectsRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Portfolio"
            >
              {isProjectsActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-elevated" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative z-10 flex items-center justify-center w-full h-full">
                <FolderKanban size={17} strokeWidth={2.5} className={cn("transition-colors", isProjectsActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              </span>
            </Link>

            <Link
              href={roadmapRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Roadmap"
            >
              {isRoadmapActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-elevated" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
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
              {isEventsActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-elevated" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative z-10 flex items-center justify-center w-full h-full">
                <Calendar size={17} strokeWidth={2.5} className={cn("transition-colors", isEventsActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              </span>
            </Link>

            <Link
              href={messagesRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Messages"
            >
              {isMessagesActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-elevated" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative z-10 flex items-center justify-center w-full h-full">
                <MessageCircle size={17} strokeWidth={2.5} className={cn("transition-colors", isMessagesActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
              </span>
            </Link>

            <Link
              href={bigProjectsRoute}
              onMouseEnter={() => playTick()}
              className="relative w-[44px] h-[36px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
              title="Big Projects"
            >
              {isBigProjectsActive && <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full z-0 bg-background border border-border shadow-elevated" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
              <span className="relative z-10 flex items-center justify-center w-full h-full">
                <Rocket size={17} strokeWidth={2.5} className={cn("transition-colors", isBigProjectsActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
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
                  className="relative h-12 w-12 rounded-full overflow-hidden border border-border bg-muted/20 shadow-elevated outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-colors hover:border-foreground/30"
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
                className="w-[280px] rounded-2xl border p-2 shadow-overlay backdrop-blur-3xl overflow-hidden"
                style={{
                  borderColor: "color-mix(in srgb, var(--border) 80%, transparent)",
                  background: "color-mix(in srgb, var(--surface-floating) 90%, var(--background))",
                }}
              >
                <div className="flex items-center gap-3 px-3 py-3 mb-1">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-border shadow-elevated">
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
                    <p className="text-sm font-bold text-foreground truncate">{userName}</p>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">{role ?? "user"}</p>
                  </div>
                </div>

                <div className="px-1">
                  <DropdownMenuSeparator className="mb-2 bg-border/50" />

                  <div className="space-y-0.5">
                    <DropdownMenuItem asChild className="rounded-xl focus:bg-muted/60 focus:text-foreground cursor-pointer transition-all duration-normal p-0">
                      <Link href={profileRoute} className="flex items-center w-full px-2.5 py-2.5 gap-3 group">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border shadow-elevated text-muted-foreground group-hover:text-foreground transition-colors">
                          <User size={14} />
                        </div>
                        <span className="text-sm font-semibold text-foreground">My Profile</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild className="rounded-xl focus:bg-muted/60 focus:text-foreground cursor-pointer transition-all duration-normal p-0">
                      <Link href={projectsRoute} className="flex items-center w-full px-2.5 py-2.5 gap-3 group">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border shadow-elevated text-muted-foreground group-hover:text-foreground transition-colors">
                          <FolderKanban size={14} />
                        </div>
                        <span className="text-sm font-semibold text-foreground">My Projects</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild className="rounded-xl focus:bg-muted/60 focus:text-foreground cursor-pointer transition-all duration-normal p-0">
                      <Link href={settingsRoute} className="flex items-center w-full px-2.5 py-2.5 gap-3 group">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border shadow-elevated text-muted-foreground group-hover:text-foreground transition-colors">
                          <Settings size={14} />
                        </div>
                        <span className="text-sm font-semibold text-foreground">Account Settings</span>
                        <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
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

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-muted/40 text-foreground transition-all duration-normal hover:bg-muted outline-none focus-visible:ring-2"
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
