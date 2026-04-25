"use client";

import Link from 'next/link';
import Image from 'next/image';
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
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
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
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      hbg: 'hover:bg-cyan-500/20',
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
          "fixed top-0 z-50 w-full transition-all duration-500",
          isScrolled ? "bg-marketing-bg/80 backdrop-blur-lg border-b border-marketing-border shadow-sm" : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="relative h-16 w-full">
          <div className="h-full max-w-7xl mx-auto px-6 flex items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-[8px] mr-auto shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg group" style={{ textDecoration: "none" }}>
              <motion.div
                className="flex items-center justify-center shrink-0 text-marketing-text"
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
                  <svg width="40" height="28" viewBox="0 0 70 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#nc)">
                      <path fillRule="evenodd" clipRule="evenodd" d="M1.82289 15.1242C0.0103572 19.601 -0.463885 24.5271 0.460203 29.2798C1.38418 34.0322 3.66499 38.3978 7.01403 41.8241C10.3631 45.2505 14.6302 47.5839 19.2754 48.5293C23.9209 49.4746 28.7359 48.9893 33.1117 47.135C37.4874 45.2807 41.2276 42.1404 43.8589 38.1115C43.929 38.0041 43.9983 37.8961 44.0667 37.7876C44.1151 37.7111 44.163 37.6341 44.2106 37.5569V49H46.0527C50.789 49 55.419 47.5631 59.357 44.8709C63.2952 42.179 66.3646 38.3525 68.177 33.8756C69.9897 29.399 70.4639 24.4729 69.5397 19.7202C68.6157 14.9678 66.3352 10.6022 62.986 7.17591C59.6369 3.74946 55.3698 1.41612 50.7246 0.470822C46.0791 -0.474591 41.2641 0.0105971 36.8883 1.86496C32.5126 3.71933 28.7725 6.85958 26.1412 10.8885C26.0215 11.0719 25.9042 11.2569 25.7894 11.4431V1.46082e-05H23.9473C19.211 1.46082e-05 14.581 1.43694 10.6429 4.12906C6.70484 6.82105 3.63543 10.6474 1.82289 15.1242ZM22.1053 24.5V3.85506C18.7478 4.16862 15.5093 5.3357 12.6898 7.26297C9.35749 9.54088 6.76039 12.7787 5.22669 16.5667C3.69299 20.3548 3.29171 24.5229 4.07358 28.5444C4.85544 32.5658 6.78536 36.2596 9.61912 39.1589C12.453 42.0581 16.0636 44.0324 19.9943 44.8324C23.9249 45.6323 27.9991 45.2218 31.7018 43.6527C35.2557 42.1467 38.314 39.6382 40.5228 36.4245C38.8488 37.2375 36.9763 37.6924 35 37.6924C27.8785 37.6924 22.1053 31.7858 22.1053 24.5ZM47.8947 45.1449V24.5C47.8947 17.2141 42.1214 11.3077 35 11.3077C33.0237 11.3077 31.1512 11.7625 29.4772 12.5755C31.686 9.36178 34.7443 6.85325 38.2982 5.3473C42.0009 3.77822 46.0751 3.36768 50.0057 4.16759C53.9364 4.96748 57.547 6.94194 60.3809 9.84109C63.2147 12.7404 65.1446 16.4342 65.9263 20.4556C66.7083 24.4771 66.307 28.6452 64.7733 32.4333C63.2398 36.2213 60.6426 39.4592 57.3102 41.737C54.4908 43.6643 51.2523 44.8313 47.8947 45.1449ZM34.8157 33.9213C29.8751 33.8221 25.8883 29.743 25.7913 24.6885H29.2759C32.0248 25.3295 34.1889 27.5432 34.8157 30.3557V33.9213ZM35.1841 33.9213C40.1247 33.8221 44.1117 29.743 44.2087 24.6885H40.7241C37.9748 25.3295 35.8108 27.5436 35.1841 30.3564V33.9213ZM44.2087 24.3115C44.1117 19.257 40.1247 15.1779 35.1841 15.0788V18.6436C35.8108 21.4562 37.9746 23.6703 40.7235 24.3115H44.2087ZM34.8157 15.0788C29.8753 15.1779 25.8883 19.257 25.7913 24.3115H29.2765C32.0252 23.6703 34.189 21.4566 34.8157 18.6443V15.0788Z" fill="currentColor" />
                    </g>
                    <defs><clipPath id="nc"><rect width="70" height="49" fill="white" /></clipPath></defs>
                  </svg>
                </motion.div>
              </motion.div>
              <span className="font-black uppercase tracking-[0.16em] text-marketing-text" style={{ fontFamily: "var(--font-satoshi), sans-serif", fontSize: "16px", marginTop: "1px" }}>
                UNFOLD
              </span>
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
                        <p className="text-[10px] font-bold text-marketing-primary uppercase tracking-[0.18em] mt-0.5">{session?.user?.role ?? "user"}</p>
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
                    className="flex h-9 items-center rounded-lg bg-white px-5 text-[13px] font-semibold text-[#09090B] transition-all hover:bg-white/90 active:scale-[0.97]"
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
                      <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-white px-3 py-2.5 text-center text-[14px] font-semibold text-[#09090B] no-underline transition-colors hover:bg-white/90">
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
