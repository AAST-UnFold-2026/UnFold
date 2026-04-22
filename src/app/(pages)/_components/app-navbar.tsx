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
import { useState } from "react";
import { cn } from "@/lib/utils";
import { getDashboardRoute, getProfileRoute } from "@/lib/routes";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, CornerDownRight } from "lucide-react";

export default function AppNavbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = session?.user?.role as string | undefined;
  const dashboardRoute = getDashboardRoute(role);
  const profileRoute = getProfileRoute(role);
  const tasksRoute = role === "student" ? "/student/alltasks" : "/tasks";
  const recommendedTasksRoute = role === "student" ? "/student/recommendedtasks" : "/recommendedtasks";
  const appliedTasksRoute = role === "student" ? "/student/appliedtasks" : "/appliedtasks";
  const roadmapRoute = role === "student" ? "/student/roadmap" : "/roadmap";
  const links = [
    { href: dashboardRoute, label: "Dashboard", icon: Home },
    { href: tasksRoute, label: "Tasks", icon: ListTodo },
    { href: roadmapRoute, label: "Roadmap", icon: Route },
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

  const handleSignOut = async () => {
    await logoutUser();
    await signOut({ callbackUrl: "/" });
  };
  const isTasksActive = Boolean(pathname) && [
    "/tasks",
    "/alltasks",
    "/appliedtasks",
    "/anytasks",
    "/student/tasks",
    "/student/alltasks",
    "/student/appliedtasks",
    "/student/anytasks",
  ].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className="relative h-20 w-full border-b"
        style={{
          background: "var(--shell-bg)",
          borderColor: "var(--shell-on-primary-border)",
          boxShadow: "var(--shell-primary-shadow)",
        }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "var(--shell-on-primary-border)" }} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px" style={{ background: "var(--shell-on-primary-subtle)" }} />
        <div className="pointer-events-none absolute inset-0 opacity-30" style={{ background: "var(--shell-overlay-glow)" }} />
        <div className="h-full max-w-[1490px] mx-auto px-6 flex items-center">

          <Link href={dashboardRoute} className="flex items-center gap-[10px] mr-auto shrink-0" style={{ textDecoration: "none" }}>
            <motion.div
              className="flex items-center justify-center shrink-0"
              style={{ width: "44px", height: "40px", color: "var(--shell-on-primary)" }}
              whileHover={{ scale: 1.12, rotate: -8 }}
              whileTap={{ scale: 0.9, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.35, duration: 0.4 }}
            >
              <motion.div
                animate={{
                  filter: [
                    "drop-shadow(0 0 0px transparent)",
                    "drop-shadow(0 0 8px var(--shell-primary-glow-strong))",
                    "drop-shadow(0 0 0px transparent)",
                  ],
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <svg width="44" height="31" viewBox="0 0 70 49" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <g clipPath="url(#logoClipAppNavbar)">
                    <path fillRule="evenodd" clipRule="evenodd" d="M1.82289 15.1242C0.0103572 19.601 -0.463885 24.5271 0.460203 29.2798C1.38418 34.0322 3.66499 38.3978 7.01403 41.8241C10.3631 45.2505 14.6302 47.5839 19.2754 48.5293C23.9209 49.4746 28.7359 48.9893 33.1117 47.135C37.4874 45.2807 41.2276 42.1404 43.8589 38.1115C43.929 38.0041 43.9983 37.8961 44.0667 37.7876C44.1151 37.7111 44.163 37.6341 44.2106 37.5569V49H46.0527C50.789 49 55.419 47.5631 59.357 44.8709C63.2952 42.179 66.3646 38.3525 68.177 33.8756C69.9897 29.399 70.4639 24.4729 69.5397 19.7202C68.6157 14.9678 66.3352 10.6022 62.986 7.17591C59.6369 3.74946 55.3698 1.41612 50.7246 0.470822C46.0791 -0.474591 41.2641 0.0105971 36.8883 1.86496C32.5126 3.71933 28.7725 6.85958 26.1412 10.8885C26.0215 11.0719 25.9042 11.2569 25.7894 11.4431V0H23.9473C19.211 0 14.581 1.43694 10.6429 4.12906C6.70484 6.82105 3.63543 10.6474 1.82289 15.1242ZM22.1053 24.5V3.85506C18.7478 4.16862 15.5093 5.3357 12.6898 7.26297C9.35749 9.54088 6.76039 12.7787 5.22669 16.5667C3.69299 20.3548 3.29171 24.5229 4.07358 28.5444C4.85544 32.5658 6.78536 36.2596 9.61912 39.1589C12.453 42.0581 16.0636 44.0324 19.9943 44.8324C23.9249 45.6323 27.9991 45.2218 31.7018 43.6527C35.2557 42.1467 38.314 39.6382 40.5228 36.4245C38.8488 37.2375 36.9763 37.6924 35 37.6924C27.8785 37.6924 22.1053 31.7858 22.1053 24.5ZM47.8947 45.1449V24.5C47.8947 17.2141 42.1214 11.3077 35 11.3077C33.0237 11.3077 31.1512 11.7625 29.4772 12.5755C31.686 9.36178 34.7443 6.85325 38.2982 5.3473C42.0009 3.77822 46.0751 3.36768 50.0057 4.16759C53.9364 4.96748 57.547 6.94194 60.3809 9.84109C63.2147 12.7404 65.1446 16.4342 65.9263 20.4556C66.7083 24.4771 66.307 28.6452 64.7733 32.4333C63.2398 36.2213 60.6426 39.4592 57.3102 41.737C54.4908 43.6643 51.2523 44.8313 47.8947 45.1449Z" fill="currentColor" />
                  </g>
                  <defs>
                    <clipPath id="logoClipAppNavbar"><rect width="70" height="49" fill="white" /></clipPath>
                  </defs>
                </svg>
              </motion.div>
            </motion.div>
            <motion.span
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 700,
                fontSize: "24px",
                color: "var(--shell-on-primary)",
                letterSpacing: "-0.05em",
                whiteSpace: "nowrap",
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              UNFOLD
            </motion.span>
          </Link>

          <nav className="hidden md:flex items-center gap-[13px] absolute left-1/2 -translate-x-1/2">
            <Link
              href={dashboardRoute}
              className={cn(
                "w-14 h-[46px] rounded-[20px] border-2 flex items-center justify-center transition-all duration-200",
                pathname === dashboardRoute || pathname?.startsWith(`${dashboardRoute}/`) ? "bg-primary-foreground" : ""
              )}
              style={{ borderColor: "var(--shell-on-primary)" }}
              title="Dashboard"
            >
              <Home
                size={22}
                strokeWidth={2}
                style={{
                  color: pathname === dashboardRoute || pathname?.startsWith(`${dashboardRoute}/`)
                    ? "var(--primary)"
                    : "var(--shell-on-primary)",
                }}
              />
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "relative w-[124px] h-[46px] rounded-[20px] flex items-center justify-center gap-2 px-3 transition-all duration-200",
                    isTasksActive ? "bg-primary-foreground" : "border-2 border-white/15 bg-white/10"
                  )}
                  style={{
                    borderColor: isTasksActive ? "var(--shell-on-primary)" : "var(--shell-on-primary)",
                    background: isTasksActive ? "var(--primary-foreground)" : "color-mix(in srgb, var(--shell-on-primary) 10%, transparent)",
                  }}
                  title="Tasks"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 border border-white/10">
                    <ListTodo size={18} strokeWidth={2} style={{ color: isTasksActive ? "var(--primary)" : "var(--shell-on-primary)" }} />
                  </span>
                  <span className="h-7 w-px bg-white/15" />
                  <ChevronDown
                    size={15}
                    strokeWidth={2.4}
                    style={{ color: isTasksActive ? "var(--primary)" : "var(--shell-on-primary)" }}
                    className="transition-transform data-[state=open]:rotate-180"
                  />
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
                <div className="rounded-[22px] border border-border/70 bg-linear-to-b from-white/5 to-transparent p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.28em] text-muted-foreground">Task Hub</p>
                      <h3 className="mt-2 text-base font-semibold text-foreground">Explore tasks with a focused flow</h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-primary">
                      <CornerDownRight size={16} />
                    </div>
                  </div>
                </div>

                <DropdownMenuGroup className="mt-2">
                  {taskMenuItems.map(({ href, label, sub, icon: Icon }) => {
                    const isActiveItem = pathname === href || pathname.startsWith(href + "/");
                    return (
                      <DropdownMenuItem key={href} asChild className="rounded-[20px] p-0 focus:bg-transparent">
                        <Link
                          href={href}
                          className={cn(
                            "group flex items-center gap-4 rounded-[20px] px-4 py-3.5 transition-all duration-200",
                            isActiveItem ? "bg-primary/10" : "hover:bg-muted"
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
              className={cn(
                "w-14 h-[46px] rounded-[20px] border-2 flex items-center justify-center transition-all duration-200",
                pathname === roadmapRoute || pathname?.startsWith(`${roadmapRoute}/`) ? "bg-primary-foreground" : ""
              )}
              style={{
                borderColor: "var(--shell-on-primary)",
                background:
                  pathname === roadmapRoute || pathname?.startsWith(`${roadmapRoute}/`)
                    ? "var(--primary-foreground)"
                    : "color-mix(in srgb, var(--shell-on-primary) 10%, transparent)",
              }}
              title="Roadmap"
            >
              <Route
                size={22}
                strokeWidth={2}
                style={{
                  color: pathname === roadmapRoute || pathname?.startsWith(`${roadmapRoute}/`)
                    ? "var(--primary)"
                    : "var(--shell-on-primary)",
                }}
              />
            </Link>

            <button
              type="button"
              className="w-14 h-[46px] rounded-[20px] border-2 flex items-center justify-center transition-all duration-200"
              style={{
                borderColor: "var(--shell-on-primary)",
                background: "color-mix(in srgb, var(--shell-on-primary) 10%, transparent)",
              }}
              title="Calendar"
            >
              <Calendar size={22} strokeWidth={2} style={{ color: "var(--shell-on-primary)" }} />
            </button>
          </nav>

          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="rounded-full transition-all duration-200 outline-none hover:scale-[1.03] focus-visible:ring-2"
                  style={{ ["--tw-ring-color" as string]: "var(--shell-on-primary-border)" }}
                  aria-label="Open profile menu"
                >
                  <div
                    className="h-14 w-14 rounded-full overflow-hidden border-2 ring-1"
                    style={{
                      borderColor: "var(--shell-on-primary-border-strong)",
                      boxShadow: "var(--shell-avatar-shadow)",
                      ["--tw-ring-color" as string]: "var(--shell-on-primary-subtle)",
                    }}
                  >
                    <Image
                      src="/assets/graduatePerson.jpg"
                      alt="Profile picture"
                      width={56}
                      height={56}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 rounded-2xl border p-1.5 shadow-2xl backdrop-blur-2xl"
                style={{
                  borderColor: "color-mix(in srgb, var(--foreground) 10%, transparent)",
                  background: "color-mix(in srgb, var(--background) 90%, transparent)",
                }}
              >
                <div className="px-3 py-2.5">
                  <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{userName}</p>
                  <p className="text-xs capitalize" style={{ color: "var(--muted-foreground)" }}>{role ?? "user"}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    href={profileRoute}
                    className="flex items-center gap-2 cursor-pointer rounded-xl"
                  >
                    <User size={14} />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={profileRoute} className="flex items-center gap-2 cursor-pointer rounded-xl">
                    <Settings size={14} />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="cursor-pointer rounded-xl"
                  style={{ color: "var(--error)" }}
                >
                  <LogOut size={14} className="mr-2" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{
                color: "var(--shell-on-primary)",
                border: "1px solid var(--shell-on-primary-border)",
                background: "color-mix(in srgb, var(--shell-on-primary) 10%, transparent)",
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-3 space-y-1 relative"
          style={{
                background: "var(--shell-bg)",
            borderColor: "var(--shell-on-primary-subtle)",
          }}
        >
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={`${href}-${label}`}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "text-primary"
                    : ""
                )}
                style={{
                  color: isActive ? "var(--primary)" : "var(--shell-on-primary-muted)",
                  background: isActive
                    ? "var(--primary-foreground)"
                    : "color-mix(in srgb, var(--shell-on-primary) 10%, transparent)",
                }}
              >
                <Icon size={15} strokeWidth={1.75} style={{ color: "currentColor" }} />
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
