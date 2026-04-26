"use client";

import Link from 'next/link';
import Image from 'next/image';
import { UnfoldLogo } from '@/components/unfold-logo';
import { usePathname, useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  User,
  LogOut,
  ChevronDown,
  Home,
  Building2,
  Route,
  Calendar,
  LayoutGrid,
  Settings,
  Menu,
  X,
  ArrowRight,
} from '@/lib/icons';
import type { LucideIcon } from '@/lib/icons';
import { useSession, signOut } from "next-auth/react";
import React, { useState, useEffect, useRef } from 'react';
import { logoutUser } from '@/services/auth.services';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { getDashboardRoute, getProfileRoute, getSettingsRoute } from '@/lib/routes';
import { getProfile, resolveAvatarUrl } from "@/services/profile.services";
import { cn } from '@/lib/utils';

export default function MarketingNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const { data: session, status } = useSession();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!session?.user) {
      setAvatarUrl(null);
      return;
    }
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

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  const isLoggedIn = mounted && status === "authenticated" && !!session?.user;
  const userName = mounted ? (session?.user?.name ?? null) : null;
  const firstName = userName ? userName.split(' ')[0] : null;
  const initial = userName
    ? userName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : null;
  const isProfilePage = pathname?.startsWith('/student/profile') || pathname?.startsWith('/company/profile') || pathname?.startsWith('/admin/profile');

  async function handleLogout() {
    await logoutUser();
    const result = await signOut({ redirect: false, callbackUrl: '/login' });
    router.replace(result?.url || '/login');
    router.refresh();
  }

  const isActive = (href: string) => pathname === href;

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' },
  ];

  const authMenuItems = [
    {
      href: getDashboardRoute(session?.user?.role),
      label: 'Dashboard',
      sub: 'Your dashboard',
      icon: LayoutGrid,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
      hbg: 'hover:bg-violet-500/20',
    },
    {
      href: getProfileRoute(session?.user?.role),
      label: session?.user?.role === 'company' ? 'Company Profile' : session?.user?.role === 'admin' ? 'Admin Profile' : 'Student Profile',
      sub: session?.user?.role === 'company' ? 'Manage company profile' : session?.user?.role === 'admin' ? 'System Management' : 'Manage your profile',
      icon: session?.user?.role === 'company' ? Building2 : User,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
      hbg: 'hover:bg-violet-500/20',
    },
    {
      href: getSettingsRoute(session?.user?.role),
      label: 'Settings',
      sub: 'Preferences & more',
      icon: Settings,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      hbg: 'hover:bg-amber-500/20',
    },
  ];

  type ProfileNavItem = {
    href: string;
    icon: LucideIcon;
    label: string;
    active: boolean;
    wide: boolean;
    hasArrow?: boolean;
  };

  const profileNavItems: ProfileNavItem[] = [
    { href: '/', icon: Home, label: 'Home', active: false, wide: false },
    { href: getProfileRoute(session?.user?.role), icon: Building2, label: 'Profile', active: false, wide: true, hasArrow: true },
    { href: `${getProfileRoute(session?.user?.role)}/roadmap`, icon: Route, label: 'Roadmap', active: true, wide: false },
    { href: `${getProfileRoute(session?.user?.role)}/courses`, icon: Calendar, label: 'Schedule', active: false, wide: false },
  ];

  const navLinkAnimClasses = ['marketing-nav-anim-link-1', 'marketing-nav-anim-link-2', 'marketing-nav-anim-link-3'] as const;
  const profileLinkAnimClasses = ['marketing-nav-anim-link-1', 'marketing-nav-anim-link-2', 'marketing-nav-anim-link-3', 'marketing-nav-anim-link-4'] as const;
  const authDdItemClasses = ['marketing-nav-dd-item-2', 'marketing-nav-dd-item-3', 'marketing-nav-dd-item-4'] as const;

  return (
    <>
      <header
        data-marketing-top-nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-in-out",
          isScrolled
            ? "bg-marketing-bg/80 backdrop-blur-xl border-b border-marketing-border shadow-sm"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="relative h-16 w-full">
          <div className="h-full max-w-7xl mx-auto px-6 flex items-center">
            {/* Logo */}
            <Link href="/" className="mr-auto shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg group" style={{ textDecoration: "none" }}>
              <UnfoldLogo
                size={16}
                className="text-marketing-text"
                markWrapper={(mark) => (
                  <motion.div
                    className="flex items-center justify-center shrink-0"
                    style={{ width: "38px", height: "38px" }}
                    whileHover={{ scale: 1.12, rotate: -8 }}
                    whileTap={{ scale: 0.9, rotate: 0 }}
                    transition={{ type: "spring", bounce: 0.35, duration: 0.4 }}
                  >
                    <motion.div
                      animate={{
                        filter: [
                          "drop-shadow(0 0 0px transparent)",
                          "drop-shadow(0 0 6px color-mix(in srgb, var(--marketing-primary) 40%, transparent))",
                          "drop-shadow(0 0 0px transparent)",
                        ],
                      }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    >
                      {mark}
                    </motion.div>
                  </motion.div>
                )}
              />
            </Link>

            {/* Center: absolute center pill nav */}
            <nav className="hidden md:flex items-center p-[5px] rounded-full border border-white/5 bg-white/[0.03] shadow-[0_1px_3px_rgba(0,0,0,0.06)] absolute left-1/2 -translate-x-1/2 gap-1 backdrop-blur-2xl">
              {isProfilePage ? (
                profileNavItems.map((item, i) => {
                  const active = item.active;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="relative h-[36px] w-[44px] sm:w-[50px] rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
                      title={item.label}
                    >
                      {active && (
                        <motion.div
                          layoutId="nav-pill-marketing"
                          className="absolute inset-0 rounded-full z-0 bg-white/[0.06] border border-white/5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center justify-center w-full h-full">
                        <item.icon size={17} strokeWidth={2.5} className={cn("transition-colors", active ? "text-primary" : "text-marketing-text-muted group-hover:text-marketing-text")} />
                      </span>
                    </Link>
                  );
                })
              ) : (
                navLinks.map(({ href, label }) => {
                  const active = isActive(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      className="relative h-[36px] px-4 rounded-full flex items-center justify-center transition-all duration-200 outline-none focus-visible:ring-2 hover:scale-[1.05] active:scale-95 group"
                    >
                      {active && (
                        <motion.div
                          layoutId="nav-pill-marketing"
                          className="absolute inset-0 rounded-full z-0 bg-white/[0.06] border border-white/5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className={cn("relative z-10 text-[13px] font-semibold transition-colors", active ? "text-marketing-text" : "text-marketing-text-muted group-hover:text-marketing-text")}>
                        {label}
                      </span>
                    </Link>
                  );
                })
              )}
            </nav>

            {/* Right: CTAs */}
            <div className="flex shrink-0 items-center gap-2 ml-auto">
              <motion.button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-marketing-text-muted transition-all hover:bg-white/[0.06] hover:text-marketing-text md:hidden"
                whileTap={{ scale: 0.88 }}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {mobileMenuOpen
                    ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.14 }}><X size={18} /></motion.div>
                    : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.14 }}><Menu size={18} /></motion.div>
                  }
                </AnimatePresence>
              </motion.button>

              {isLoggedIn ? (
                <DropdownMenu open={open} onOpenChange={setOpen}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="marketing-nav-anim-cta hidden h-9 cursor-pointer items-center gap-2 rounded-full border border-marketing-border pl-1.5 pr-3 outline-none transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04] md:flex"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/25 overflow-hidden">
                        {avatarUrl ? (
                          <Image
                            src={avatarUrl}
                            alt="Profile"
                            width={24}
                            height={24}
                            unoptimized
                            className="h-full w-full object-cover"
                          />
                        ) : initial ? (
                          <span className="text-[10px] font-bold leading-none text-marketing-text">{initial}</span>
                        ) : (
                          <User size={10} className="text-marketing-text" />
                        )}
                      </div>
                      <span className="max-w-[80px] truncate text-[13px] font-medium text-marketing-text-muted">{firstName ?? 'Account'}</span>
                      <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
                        <ChevronDown size={12} className="text-marketing-text-subtle" />
                      </motion.div>
                    </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    className="z-[200] w-[280px] rounded-[24px] border border-white/10 bg-black/60 p-2 shadow-2xl shadow-black/50 backdrop-blur-3xl overflow-hidden dark"
                    align="end"
                    sideOffset={12}
                    style={{
                      borderColor: "color-mix(in srgb, var(--marketing-border) 80%, transparent)",
                      background: "color-mix(in srgb, var(--marketing-bg-secondary) 85%, transparent)",
                    }}
                  >
                    <div className="flex items-center gap-3 px-3 py-3 mb-1">
                      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5 shadow-sm">
                        {avatarUrl ? (
                          <Image
                            src={avatarUrl}
                            alt="Profile"
                            width={40}
                            height={40}
                            unoptimized
                            className="h-full w-full object-cover"
                          />
                        ) : initial ? (
                          <span className="text-[15px] font-bold text-white/90">{initial}</span>
                        ) : (
                          <User size={18} className="text-white/60" />
                        )}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <p className="text-[14px] font-bold text-white truncate">{userName ?? 'My Account'}</p>
                        <p className="text-[10px] font-bold text-marketing-primary uppercase tracking-[0.4em] mt-0.5">{session?.user?.role ?? "user"}</p>
                      </div>
                    </div>

                    <div className="px-1">
                      <DropdownMenuSeparator className="mb-2 bg-white/10" />

                      <div className="space-y-0.5">
                        {authMenuItems.map(({ href, label, sub, icon: Icon, color, bg, hbg }) => (
                          <DropdownMenuItem key={label} asChild className="rounded-[14px] focus:bg-white/5 cursor-pointer transition-all duration-200 p-0">
                            <Link href={href} className="flex items-center w-full px-2.5 py-2.5 gap-3 group outline-none">
                              <div className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/5 shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-colors', bg, hbg)}>
                                <Icon size={14} className={color} />
                              </div>
                              <div className="flex flex-col min-w-0">
                                <span className="text-[13px] font-semibold text-white/90 group-hover:text-white transition-colors">{label}</span>
                                <span className="text-[11px] text-white/40 truncate pr-2">{sub}</span>
                              </div>
                              <ArrowRight size={14} className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-white/50" />
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </div>

                      <DropdownMenuSeparator className="my-2 bg-white/10" />

                      <DropdownMenuItem className="rounded-[14px] focus:bg-red-500/10 cursor-pointer transition-all duration-200 p-0 outline-none" onSelect={(e) => { e.preventDefault(); handleLogout(); }}>
                        <div className="flex items-center w-full px-2.5 py-2.5 gap-3 group">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/10 shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-colors group-hover:bg-red-500/20">
                            <LogOut size={14} className="text-red-400" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-[13px] font-semibold text-red-400/90 group-hover:text-red-400 transition-colors">Log out</span>
                            <span className="text-[11px] text-red-400/50">End your session</span>
                          </div>
                        </div>
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="marketing-nav-anim-cta hidden items-center gap-1 md:flex">
                  <Link
                    href="/login"
                    className="flex h-9 items-center rounded-lg px-4 text-[13px] font-medium text-marketing-text-muted transition-all hover:bg-white/[0.05] hover:text-marketing-text"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    className="flex h-9 items-center rounded-lg bg-white px-5 text-[13px] font-semibold text-marketing-bg transition-all hover:bg-white/90 active:scale-[0.97]"
                  >
                    Get started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-x-0 bottom-0 top-[72px] z-[90] bg-marketing-bg/55 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed left-3 right-3 top-[76px] z-[95] overflow-hidden rounded-2xl border border-marketing-border bg-marketing-bg-secondary/95 shadow-[var(--shadow-floating)] backdrop-blur-xl md:hidden"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            >
              <div
                className="h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                aria-hidden
              />
              <div className="space-y-0.5 p-3">
                {isLoggedIn && (
                  <div className="mb-1 flex items-center gap-3 rounded-xl border border-marketing-border bg-marketing-primary-muted px-3 py-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/30 overflow-hidden">
                      {avatarUrl ? (
                        <Image
                          src={avatarUrl}
                          alt="Profile"
                          width={28}
                          height={28}
                          unoptimized
                          className="h-full w-full object-cover"
                        />
                      ) : initial ? (
                        <span className="text-xs font-bold text-marketing-text">{initial}</span>
                      ) : (
                        <User size={12} className="text-marketing-text" />
                      )}
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold leading-none text-marketing-text">{userName}</p>
                      <p className="mt-0.5 text-[10px] text-marketing-text-subtle">Signed in</p>
                    </div>
                  </div>
                )}

                {navLinks.map(({ href, label }, idx) => (
                  <motion.div key={href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.04 }}>
                    <Link
                      href={href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors no-underline',
                        isActive(href)
                          ? 'bg-marketing-primary-muted text-marketing-text'
                          : 'text-marketing-text-muted hover:bg-white/[0.04] hover:text-marketing-text',
                      )}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}

                <div className="mt-2 flex flex-col gap-2 border-t border-marketing-border pt-2">
                  {isLoggedIn ? (
                    <button
                      type="button"
                      onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                      className="w-full rounded-xl px-3 py-2.5 text-left text-[14px] font-medium text-red-400 transition-colors hover:bg-red-500/[0.07]"
                    >
                      Log out
                    </button>
                  ) : (
                    <>
                      <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-[14px] font-medium text-marketing-text-muted no-underline transition-colors hover:bg-white/[0.04] hover:text-marketing-text">
                        Sign in
                      </Link>
                      <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-white px-3 py-2.5 text-center text-[14px] font-semibold text-marketing-bg no-underline transition-colors hover:bg-white/90">
                        Get started
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
