"use client";

import Link from 'next/link';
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
  Heart,
  Package,
  Settings,
  LogOut,
  UserCircle,
  ChevronDown,
  ShoppingCart,
  LogIn,
  UserPlus,
  Menu,
  X,
  Grid3x3,
  Tag,
  Home,
  Building2,
  Route,
  Calendar,
} from 'lucide-react';
import { useSession, signOut } from "next-auth/react";
import React, { useState, useContext, useEffect, useRef, useMemo } from 'react';
import { cartContext } from '@/providers/cart-Provider';
import { logoutUser } from '@/services/auth.services';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

const generateStableParticles = () => {
  const particles = [];
  for (let i = 0; i < 50; i++) {
    particles.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    });
  }
  return particles;
};

const StableNavBackground = ({ mousePosition }: { mousePosition: { x: number; y: number } }) => {
  const [particles, setParticles] = useState<any[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setParticles(generateStableParticles());
  }, []);

  return (
    <>
      <div className="absolute inset-0 pointer-events-none">
        {isClient && particles.map((particle) => (
          <motion.div
            key={`star-${particle.id}`}
            className="absolute rounded-full bg-white"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-lg-nav" width="200" height="200" patternUnits="userSpaceOnUse">
              <path d="M 200 0 L 0 0 0 200" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
            <pattern id="grid-md-nav" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.3" />
            </pattern>
            <pattern id="grid-sm-nav" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-lg-nav)" opacity="0.5" />
          <rect width="100%" height="100%" fill="url(#grid-md-nav)" opacity="0.3" />
          <rect width="100%" height="100%" fill="url(#grid-sm-nav)" opacity="0.2" />
        </svg>
      </div>

      {[
        {
          x: -32,
          y: 0,
          size: 64,
          duration: 25,
          delay: 0,
          color: 'from-cyan-500',
          secondary: 'to-blue-500',
        },
        {
          x: 0,
          y: -24,
          size: 52,
          duration: 30,
          delay: 2,
          color: 'from-purple-500',
          secondary: 'to-pink-500',
        },
        {
          x: 32,
          y: 0,
          size: 48,
          duration: 20,
          delay: 4,
          color: 'from-emerald-500',
          secondary: 'to-teal-500',
        },
      ].map((blob, i) => (
        <motion.div
          key={`blob-${i}`}
          className={`absolute rounded-full blur-3xl bg-linear-to-br ${blob.color} ${blob.secondary} pointer-events-none`}
          style={{
            width: `${blob.size * 4}px`,
            height: `${blob.size * 4}px`,
            right: `${blob.x}%`,
            top: `${blob.y}%`,
            opacity: 0.08,
          }}
          animate={{
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: blob.delay,
          }}
        />
      ))}

      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(6, 182, 212, 0.1) 0%, rgba(139, 92, 246, 0.06) 25%, transparent 50%)`,
        }}
      />

      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full border border-white/3 pointer-events-none"
        animate={{
          scale: [1, 1.15, 0.9, 1],
          opacity: [0.1, 0.2, 0.08, 0.1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </>
  );
};

const AccountButton = React.forwardRef<
  HTMLButtonElement,
  HTMLMotionProps<'button'>
>(function AccountButton({ children, type = 'button', ...props }, ref) {
  const [hovered, setHovered] = useState(false);

  const PARTICLES = [
    { x: -18, y: -22, delay: 0, size: 3 },
    { x: 22, y: -18, delay: 0.06, size: 2 },
    { x: -24, y: 10, delay: 0.10, size: 2.5 },
    { x: 20, y: 16, delay: 0.04, size: 2 },
    { x: 0, y: -26, delay: 0.08, size: 2 },
    { x: 26, y: -4, delay: 0.12, size: 1.5 },
  ];

  return (
    <motion.button
      {...props}
      ref={ref}
      type={type}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative flex items-center justify-center gap-2 px-4 py-2 rounded-full cursor-pointer outline-none select-none overflow-visible"
      style={{ border: 'none', background: 'transparent', minWidth: '130px', height: '42px' }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: 'spring', bounce: 0.25, duration: 0.35 }}
    >
      <motion.div
        className="absolute -inset-0.75 rounded-full pointer-events-none"
        style={{ border: '1.5px solid rgba(132,45,255,0.5)' }}
        animate={hovered
          ? { opacity: [0.5, 1, 0.5], scale: [1, 1.04, 1], borderColor: ['rgba(132,45,255,0.5)', 'rgba(199,159,255,0.9)', 'rgba(132,45,255,0.5)'] }
          : { opacity: 0.3, scale: 1, borderColor: 'rgba(132,45,255,0.25)' }
        }
        transition={{ duration: 1.6, repeat: hovered ? Infinity : 0, ease: 'easeInOut' }}
      />

      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{ inset: '-8px', border: '1px solid rgba(132,45,255,0.2)' }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: [0, 0.6, 0], scale: [0.85, 1.1, 1.25] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      <motion.div
        className="absolute inset-0 rounded-full overflow-hidden"
        animate={{
          background: hovered
            ? 'rgba(132,45,255,0.15)'
            : 'rgba(255,255,255,0.055)',
          boxShadow: hovered
            ? '0 0 24px rgba(132,45,255,0.4), inset 0 1px 0 rgba(199,159,255,0.3)'
            : '0 0 0px rgba(132,45,255,0), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        style={{ border: '1px solid rgba(132,45,255,0.2)' }}
      >
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: '220%',
            paddingTop: '220%',
            top: '50%',
            left: '50%',
            background: 'radial-gradient(circle, rgba(132,45,255,0.5) 0%, rgba(132,45,255,0.25) 50%, transparent 75%)',
            translateY: '-50%',
          }}
          initial={{ x: '-110%', scale: 0.2, opacity: 0 }}
          animate={hovered
            ? { x: '-50%', scale: 1, opacity: 1 }
            : { x: '-110%', scale: 0.2, opacity: 0 }
          }
          transition={{ type: 'spring', bounce: 0.1, duration: 0.55 }}
        />

        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)' }}
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {hovered && PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: p.size,
              height: p.size,
              background: i % 2 === 0 ? '#C79FFF' : '#842DFF',
              left: '50%',
              top: '50%',
              boxShadow: `0 0 4px ${i % 2 === 0 ? '#C79FFF' : '#842DFF'}`,
            }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={{ x: p.x, y: p.y, opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
            exit={{ opacity: 0 }}
            transition={{ delay: p.delay, duration: 0.55, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>

      <motion.span
        className="relative z-10 flex items-center gap-2"
        animate={{ color: hovered ? '#ffffff' : 'rgba(255,255,255,0.72)' }}
        transition={{ duration: 0.22 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
});

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const { data: session, status } = useSession();
  const navContainerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const lastScrollY = useRef(0);

  const isLoggedIn = status === "authenticated" && !!session?.user;
  const userName = session?.user?.name ?? null;
  const { numberOfBoughtItems } = useContext(cartContext);
  const isProfilePage = pathname?.startsWith('/profile');

  useMotionValueEvent(scrollY, "change", (latest) => {
    const current = latest;
    const delta = current - lastScrollY.current;

    if (delta > 50 && navVisible) {
      setNavVisible(false);
    } else if (delta < -50 && !navVisible) {
      setNavVisible(true);
    }

    lastScrollY.current = current;
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (navContainerRef.current) {
        const rect = navContainerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  async function handleLogout() {
    await logoutUser();
    const result = await signOut({ redirect: false, callbackUrl: '/login' });
    router.replace(result?.url || '/login');
    router.refresh();
  }

  const isActive = (href: string) => pathname === href;

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/tasks', label: 'Browse Tasks' },
    { href: '/companies', label: 'Companies' },
    { href: '/interns', label: 'Interns' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' },
  ];

  const categoryLinks = [
    { href: '/categories/tech', label: 'Tech' },
    { href: '/categories/design', label: 'Design' },
    { href: '/categories/business', label: 'Business' },
  ];

  const authMenuItems = [
    { href: '/profile', label: 'Profile', sub: 'View your details', icon: UserCircle, bg: 'bg-violet-50', hbg: 'hover:bg-violet-100', color: 'text-violet-500' },
    { href: '/orders', label: 'Orders', sub: 'Track your orders', icon: Package, bg: 'bg-blue-50', hbg: 'hover:bg-blue-100', color: 'text-blue-500' },
    { href: '/settings', label: 'Settings', sub: 'Preferences & more', icon: Settings, bg: 'bg-amber-50', hbg: 'hover:bg-amber-100', color: 'text-amber-500' },
  ];

  const guestMenuItems = [
    { href: '/login', label: 'Sign In', sub: 'Access your account', icon: LogIn, bg: 'bg-blue-50', hbg: 'hover:bg-blue-100', color: 'text-blue-500' },
    { href: '/register', label: 'Register', sub: 'Create a new account', icon: UserPlus, bg: 'bg-violet-50', hbg: 'hover:bg-violet-100', color: 'text-violet-500' },
  ];

  const getInitial = (name: string | null) =>
    name ? name.trim().charAt(0).toUpperCase() : null;

  return (
    <>
      <style>{`
        @keyframes navDrop {
          from { opacity:0; transform: translateY(-22px); filter: blur(5px); }
          to   { opacity:1; transform: translateY(0);     filter: blur(0);   }
        }
        .nav-drop { animation: navDrop .65s cubic-bezier(.16,1,.3,1) .05s both; }

        @keyframes logoBounce {
          0%   { opacity:0; transform: scale(0.5) rotate(-14deg); }
          55%  { transform: scale(1.14) rotate(5deg); }
          80%  { transform: scale(0.97) rotate(-2deg); }
          100% { opacity:1; transform: scale(1) rotate(0); }
        }
        .logo-bounce { animation: logoBounce .75s cubic-bezier(.16,1,.3,1) .2s both; }

        @keyframes linkFade {
          from { opacity:0; transform: translateY(-9px); filter: blur(3px); }
          to   { opacity:1; transform: translateY(0);    filter: blur(0);   }
        }
        .lf-1 { animation: linkFade .5s cubic-bezier(.16,1,.3,1) .24s both; }
        .lf-2 { animation: linkFade .5s cubic-bezier(.16,1,.3,1) .30s both; }
        .lf-3 { animation: linkFade .5s cubic-bezier(.16,1,.3,1) .36s both; }
        .lf-4 { animation: linkFade .5s cubic-bezier(.16,1,.3,1) .42s both; }
        .lf-5 { animation: linkFade .5s cubic-bezier(.16,1,.3,1) .48s both; }
        .lf-6 { animation: linkFade .5s cubic-bezier(.16,1,.3,1) .54s both; }

        @keyframes slideRight {
          from { opacity:0; transform: translateX(16px); filter: blur(3px); }
          to   { opacity:1; transform: translateX(0);    filter: blur(0);   }
        }
        .sr-1 { animation: slideRight .5s cubic-bezier(.16,1,.3,1) .42s both; }
        .sr-2 { animation: slideRight .5s cubic-bezier(.16,1,.3,1) .48s both; }
        .sr-3 { animation: slideRight .5s cubic-bezier(.16,1,.3,1) .55s both; }

        .pill-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 7px 16px;
          border-radius: 999px;
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          font-weight: 500;
          color: rgba(255,255,255,0.68);
          text-decoration: none;
          white-space: nowrap;
          transition: color .18s ease, background .2s ease;
          letter-spacing: -0.01em;
        }
        .pill-link:hover {
          color: rgba(255,255,255,0.96);
          background: rgba(255,255,255,0.09);
        }
        .pill-link.active {
          color: #ffffff;
          font-weight: 600;
          background: rgba(132,45,255,0.22);
          box-shadow: inset 0 1px 0 rgba(199,159,255,0.18), 0 0 12px rgba(132,45,255,0.18);
        }

        @keyframes dropIn {
          0%   { opacity:0; transform:translateY(-14px) scale(0.92); filter:blur(4px); }
          65%  { opacity:1; transform:translateY(2px)   scale(1.01); filter:blur(0);   }
          100% { opacity:1; transform:translateY(0)     scale(1);    filter:blur(0);   }
        }
        @keyframes dropOut {
          from { opacity:1; transform:translateY(0) scale(1); }
          to   { opacity:0; transform:translateY(-10px) scale(0.93); }
        }
        [data-radix-popper-content-wrapper] [data-state="open"]  { animation: dropIn  .32s cubic-bezier(.16,1,.3,1) forwards; }
        [data-radix-popper-content-wrapper] [data-state="closed"]{ animation: dropOut .2s  cubic-bezier(.4,0,1,1)   forwards; }

        @keyframes itemIn {
          from { opacity:0; transform:translateX(-12px); }
          to   { opacity:1; transform:translateX(0); }
        }
        [data-state="open"] .item-1 { animation: itemIn .28s cubic-bezier(.16,1,.3,1) .04s both; }
        [data-state="open"] .item-2 { animation: itemIn .28s cubic-bezier(.16,1,.3,1) .09s both; }
        [data-state="open"] .item-3 { animation: itemIn .28s cubic-bezier(.16,1,.3,1) .14s both; }
        [data-state="open"] .item-4 { animation: itemIn .28s cubic-bezier(.16,1,.3,1) .19s both; }

        .item-icon { transition: transform .22s cubic-bezier(.16,1,.3,1); }
        .group:hover .item-icon { transform: rotate(-8deg) scale(1.15); }

        .chevron { transition: transform .3s cubic-bezier(.16,1,.3,1); }
        .chevron-open { transform: rotate(180deg); }

        @keyframes badgePop {
          0%  { transform: scale(1); }
          40% { transform: scale(1.45); }
          70% { transform: scale(0.88); }
          100%{ transform: scale(1); }
        }
        .badge-pop { animation: badgePop .4s cubic-bezier(.16,1,.3,1) .6s both; }
      `}</style>

      <motion.div
        ref={navContainerRef}
        className="sticky top-0 z-50 w-full overflow-visible"
        style={{ padding: '0px', pointerEvents: 'none', background: 'transparent' }}
        animate={{ y: navVisible ? 0 : -120 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      >
        <div
          className="nav-drop mx-auto flex items-center justify-between relative"
          style={{ maxWidth: '1490px', pointerEvents: 'auto', padding: '18px 32px 0' }}
        >
          <Link
            href="/"
            className="logo-bounce flex items-center shrink-0"
            style={{ gap: '10px', textDecoration: 'none' }}
          >
            <motion.div
              className="flex items-center justify-center shrink-0"
              style={{ width: '44px', height: '40px' }}
              whileHover={{ scale: 1.12, rotate: -8 }}
              whileTap={{ scale: 0.9, rotate: 0 }}
              transition={{ type: 'spring', bounce: 0.35, duration: 0.4 }}
            >
              <motion.div
                animate={{
                  filter: ['drop-shadow(0 0 0px rgba(132,45,255,0))', 'drop-shadow(0 0 8px rgba(132,45,255,0.6))', 'drop-shadow(0 0 0px rgba(132,45,255,0))'],
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <svg width="44" height="31" viewBox="0 0 70 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#logoClip)">
                    <path fillRule="evenodd" clipRule="evenodd" d="M1.82289 15.1242C0.0103572 19.601 -0.463885 24.5271 0.460203 29.2798C1.38418 34.0322 3.66499 38.3978 7.01403 41.8241C10.3631 45.2505 14.6302 47.5839 19.2754 48.5293C23.9209 49.4746 28.7359 48.9893 33.1117 47.135C37.4874 45.2807 41.2276 42.1404 43.8589 38.1115C43.929 38.0041 43.9983 37.8961 44.0667 37.7876C44.1151 37.7111 44.163 37.6341 44.2106 37.5569V49H46.0527C50.789 49 55.419 47.5631 59.357 44.8709C63.2952 42.179 66.3646 38.3525 68.177 33.8756C69.9897 29.399 70.4639 24.4729 69.5397 19.7202C68.6157 14.9678 66.3352 10.6022 62.986 7.17591C59.6369 3.74946 55.3698 1.41612 50.7246 0.470822C46.0791 -0.474591 41.2641 0.0105971 36.8883 1.86496C32.5126 3.71933 28.7725 6.85958 26.1412 10.8885C26.0215 11.0719 25.9042 11.2569 25.7894 11.4431V0H23.9473C19.211 0 14.581 1.43694 10.6429 4.12906C6.70484 6.82105 3.63543 10.6474 1.82289 15.1242ZM22.1053 24.5V3.85506C18.7478 4.16862 15.5093 5.3357 12.6898 7.26297C9.35749 9.54088 6.76039 12.7787 5.22669 16.5667C3.69299 20.3548 3.29171 24.5229 4.07358 28.5444C4.85544 32.5658 6.78536 36.2596 9.61912 39.1589C12.453 42.0581 16.0636 44.0324 19.9943 44.8324C23.9249 45.6323 27.9991 45.2218 31.7018 43.6527C35.2557 42.1467 38.314 39.6382 40.5228 36.4245C38.8488 37.2375 36.9763 37.6924 35 37.6924C27.8785 37.6924 22.1053 31.7858 22.1053 24.5ZM47.8947 45.1449V24.5C47.8947 17.2141 42.1214 11.3077 35 11.3077C33.0237 11.3077 31.1512 11.7625 29.4772 12.5755C31.686 9.36178 34.7443 6.85325 38.2982 5.3473C42.0009 3.77822 46.0751 3.36768 50.0057 4.16759C53.9364 4.96748 57.547 6.94194 60.3809 9.84109C63.2147 12.7404 65.1446 16.4342 65.9263 20.4556C66.7083 24.4771 66.307 28.6452 64.7733 32.4333C63.2398 36.2213 60.6426 39.4592 57.3102 41.737C54.4908 43.6643 51.2523 44.8313 47.8947 45.1449Z" fill="#FBF9FF"/>
                  </g>
                  <defs>
                    <clipPath id="logoClip"><rect width="70" height="49" fill="white"/></clipPath>
                  </defs>
                </svg>
              </motion.div>
            </motion.div>

            <motion.span
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '20px', color: '#C79FFF', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}
              whileHover={{ color: '#ffffff', textShadow: '0 0 18px rgba(199,159,255,0.65)' }}
              transition={{ duration: 0.18 }}
            >
              UNFOLD
            </motion.span>
          </Link>

          {isProfilePage ? (
            /* ── Profile-specific nav pills ── */
            <motion.div
              className="hidden md:flex items-center relative"
              style={{ gap: '13px' }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {[
                { href: '/', icon: Home, label: 'Home', active: false, wide: false },
                { href: '/profile', icon: Building2, label: 'Profile', active: false, wide: true, hasArrow: true },
                { href: '/profile', icon: Route, label: 'Roadmap', active: true, wide: false },
                { href: '/profile/courses', icon: Calendar, label: 'Schedule', active: false, wide: false },
              ].map((item, i) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`lf-${i + 1} group relative flex items-center justify-center transition-all duration-300`}
                  style={{
                    width: item.wide ? '108px' : '56px',
                    height: '46px',
                    borderRadius: '20px',
                    background: item.active ? '#FFFFFF' : 'transparent',
                    border: item.active ? 'none' : '2px solid rgba(255,255,255,0.85)',
                    boxShadow: item.active ? '0 4px 20px rgba(132,45,255,0.2)' : 'none',
                  }}
                  title={item.label}
                >
                  <item.icon
                    size={22}
                    strokeWidth={1.8}
                    style={{ color: item.active ? '#842DFF' : '#FFFEFE' }}
                    className="transition-colors duration-200"
                  />
                  {item.hasArrow && (
                    <>
                      <div
                        className="absolute"
                        style={{
                          width: '1px',
                          height: '28px',
                          background: 'rgba(255,255,255,0.6)',
                          right: '36px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                        }}
                      />
                      <ChevronDown
                        size={14}
                        style={{ color: '#FFFEFE', marginLeft: '8px' }}
                        className="transition-transform duration-200 group-hover:rotate-180"
                      />
                    </>
                  )}
                  {/* Hover glow */}
                  {!item.active && (
                    <div className="absolute inset-0 rounded-[20px] bg-white/[0.06] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  )}
                </Link>
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="hidden md:flex items-center relative"
              style={{
                gap: '2px',
                borderRadius: '999px',
                padding: '5px 6px',
              }}
              animate={{
                background: scrolled ? 'transparent' : 'transparent',
                boxShadow: scrolled ? 'none' : 'none',
              }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <motion.div
                className="absolute top-0 left-[8%] right-[8%] h-px rounded-full pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(199,159,255,0.6), rgba(255,255,255,0.35), rgba(199,159,255,0.6), transparent)' }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.7 }}
              />

              <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                <motion.div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(105deg, transparent 20%, rgba(132,45,255,0.06) 50%, transparent 80%)' }}
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 5, delay: 2, repeat: Infinity, repeatDelay: 10, ease: 'easeInOut' }}
                />
              </div>

              {navLinks.map(({ href, label }, i) => (
                <Link
                  key={href}
                  href={href}
                  className={`lf-${i + 1} pill-link relative z-10 ${isActive(href) ? 'active' : ''}`}
                >
                  {label}
                </Link>
              ))}
            </motion.div>
          )}

          <div className="flex items-center shrink-0" style={{ gap: '8px' }}>
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-white overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.85 }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen
                  ? <motion.div key="x" initial={{ rotate: -90, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.6 }} transition={{ duration: 0.16 }}><X size={17} /></motion.div>
                  : <motion.div key="menu" initial={{ rotate: 90, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: -90, opacity: 0, scale: 0.6 }} transition={{ duration: 0.16 }}><Menu size={17} /></motion.div>
                }
              </AnimatePresence>
            </motion.button>

            {isLoggedIn && !isProfilePage && (
              <motion.a
                href="/wishList"
                className="sr-1 hidden md:flex w-9 h-9 rounded-full items-center justify-center"
                style={{ color: 'rgba(255,255,255,0.4)', background: 'transparent', textDecoration: 'none' }}
                whileHover={{ scale: 1.2, color: '#ffffff' }}
                whileTap={{ scale: 0.85 }}
                transition={{ type: 'spring', bounce: 0.35, duration: 0.3 }}
              >
                <Heart size={15} />
              </motion.a>
            )}

            {isLoggedIn && !isProfilePage && (
              <motion.a
                href="/cart"
                className="sr-2 hidden md:flex relative w-9 h-9 rounded-full items-center justify-center"
                style={{ color: 'rgba(255,255,255,0.4)', background: 'transparent', textDecoration: 'none' }}
                whileHover={{ scale: 1.2, color: '#ffffff' }}
                whileTap={{ scale: 0.85 }}
                transition={{ type: 'spring', bounce: 0.35, duration: 0.3 }}
              >
                <ShoppingCart size={15} />
                {numberOfBoughtItems > 0 && (
                  <span
                    className="badge-pop absolute -top-0.5 -right-0.5 min-w-4 h-4 text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none px-1"
                    style={{ background: '#842DFF', boxShadow: '0 0 10px rgba(132,45,255,0.8)' }}
                  >
                    {numberOfBoughtItems > 99 ? '99+' : numberOfBoughtItems}
                  </span>
                )}
              </motion.a>
            )}

            <div className="sr-3">
              <DropdownMenu open={open} onOpenChange={setOpen}>
                <DropdownMenuTrigger asChild>
                  <AccountButton aria-expanded={open} aria-label="Open account menu">
                    <motion.div
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(132,45,255,0.35)', border: '1px solid rgba(199,159,255,0.3)' }}
                      animate={{ boxShadow: open ? '0 0 12px rgba(132,45,255,0.7)' : '0 0 0px rgba(132,45,255,0)' }}
                      transition={{ duration: 0.25 }}
                    >
                      {isLoggedIn && getInitial(userName)
                        ? <span className="text-[10px] font-bold text-white leading-none">{getInitial(userName)}</span>
                        : <User size={11} className="text-white" />
                      }
                    </motion.div>

                    <span className="hidden max-w-17.5 truncate text-[12.5px] font-semibold sm:block">
                      {isLoggedIn && userName ? userName.split(' ')[0] : 'Account'}
                    </span>

                    <motion.div
                      animate={{ rotate: open ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <ChevronDown size={12} className="opacity-55" />
                    </motion.div>
                  </AccountButton>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  className="w-64 rounded-3xl border border-zinc-200/60 shadow-xl shadow-zinc-200/60 p-2 mt-2 bg-white/95 backdrop-blur-xl"
                  align="end"
                  sideOffset={10}
                >
                  <div className="item-1 mb-1.5 flex items-center gap-3 rounded-2xl border border-zinc-200/70 bg-linear-to-br from-zinc-50 to-zinc-100 px-4 py-3.5">
                    <div className="w-10 h-10 rounded-full bg-white border border-zinc-200 shadow-sm flex items-center justify-center shrink-0">
                      {isLoggedIn && getInitial(userName)
                        ? <span className="text-lg font-bold text-zinc-700 leading-none">{getInitial(userName)}</span>
                        : <User size={17} className="text-zinc-400" />
                      }
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-zinc-800 leading-none">{isLoggedIn && userName ? userName : 'My Account'}</p>
                      <p className="text-[11px] text-zinc-400 mt-0.5 font-light">{isLoggedIn ? 'Welcome back' : 'Sign in to continue'}</p>
                    </div>
                  </div>

                  {isLoggedIn ? (
                    <>
                      <DropdownMenuGroup>
                        {authMenuItems.map(({ href, label, sub, icon: Icon, bg, hbg, color }, i) => (
                          <DropdownMenuItem key={href} asChild className="rounded-2xl p-0 focus:bg-transparent">
                            <Link href={href} className={`item-${i + 2} flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-zinc-50 transition-colors cursor-pointer w-full group`}>
                              <div className={`item-icon w-8 h-8 rounded-full ${bg} ${hbg} flex items-center justify-center shrink-0 transition-colors`}>
                                <Icon size={15} className={color} />
                              </div>
                              <div>
                                <p className="text-[13px] font-semibold text-zinc-700 leading-none">{label}</p>
                                <p className="text-[11px] text-zinc-400 mt-0.5">{sub}</p>
                              </div>
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator className="my-2 bg-zinc-100" />
                      <DropdownMenuGroup>
                        <DropdownMenuItem className="rounded-2xl p-0 focus:bg-transparent" onSelect={(e) => { e.preventDefault(); handleLogout(); }}>
                          <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-red-50 transition-colors cursor-pointer w-full group">
                            <div className="item-icon w-8 h-8 rounded-full bg-red-50 group-hover:bg-red-100 flex items-center justify-center shrink-0 transition-colors">
                              <LogOut size={15} className="text-red-400" />
                            </div>
                            <div>
                              <p className="text-[13px] font-semibold text-red-500 leading-none">Log out</p>
                              <p className="text-[11px] text-red-300 mt-0.5">End your session</p>
                            </div>
                          </div>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </>
                  ) : (
                    <DropdownMenuGroup>
                      {guestMenuItems.map(({ href, label, sub, icon: Icon, bg, hbg, color }, i) => (
                        <DropdownMenuItem key={href} asChild className="rounded-2xl p-0 focus:bg-transparent">
                          <Link href={href} className={`item-${i + 2} flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-zinc-50 transition-colors cursor-pointer w-full group`}>
                            <div className={`item-icon w-8 h-8 rounded-full ${bg} ${hbg} flex items-center justify-center shrink-0 transition-colors`}>
                              <Icon size={15} className={color} />
                            </div>
                            <div>
                              <p className="text-[13px] font-semibold text-zinc-700 leading-none">{label}</p>
                              <p className="text-[11px] text-zinc-400 mt-0.5">{sub}</p>
                            </div>
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuGroup>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {!isProfilePage && (
            <div className="absolute inset-0 -z-10 overflow-hidden rounded-[32px] pointer-events-none">
              <StableNavBackground mousePosition={mousePosition} />
            </div>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(7px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-22.5 left-3 right-3 z-50 overflow-hidden rounded-2xl md:hidden"
              style={{
                background: 'rgba(4,1,14,0.84)',
                border: '1px solid rgba(132,45,255,0.2)',
                backdropFilter: 'blur(36px) saturate(200%)',
                WebkitBackdropFilter: 'blur(36px) saturate(200%)',
                boxShadow: '0 24px 70px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
              initial={{ opacity: 0, y: -14, scale: 0.96, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, scale: 0.95, filter: 'blur(4px)' }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent 5%, #842DFF 35%, #C79FFF 50%, #842DFF 65%, transparent 95%)' }} />
              <div className="max-h-[calc(100vh-110px)] overflow-y-auto py-3">
                {isLoggedIn && (
                  <div className="px-4 py-3 mx-3 mb-2 rounded-xl" style={{ background: 'rgba(132,45,255,0.1)', border: '1px solid rgba(132,45,255,0.18)' }}>
                    <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'rgba(199,159,255,0.6)' }}>Signed in as</p>
                    <p className="text-sm font-bold text-white truncate mt-0.5">{userName}</p>
                  </div>
                )}
                <div className="px-3 py-1">
                  <p className="text-[10px] font-semibold uppercase tracking-widest px-3 py-2" style={{ color: 'rgba(255,255,255,0.18)' }}>Menu</p>
                  {navLinks.map(({ href, label }, idx) => (
                    <motion.div key={href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.04, duration: 0.28 }}>
                      <Link
                        href={href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center px-4 py-2.5 rounded-xl text-sm font-medium mb-0.5"
                        style={{
                          color: isActive(href) ? '#fff' : 'rgba(255,255,255,0.58)',
                          background: isActive(href) ? 'rgba(132,45,255,0.32)' : 'transparent',
                          border: isActive(href) ? '1px solid rgba(132,45,255,0.35)' : '1px solid transparent',
                          textDecoration: 'none',
                        }}
                      >
                        {label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="h-px my-2 mx-3" style={{ background: 'rgba(255,255,255,0.06)' }} />
                <div className="px-3 py-1">
                  <div className="flex items-center gap-2 px-3 py-2">
                    <Grid3x3 size={12} style={{ color: 'rgba(199,159,255,0.38)' }} />
                    <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.18)' }}>Categories</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 px-3">
                    {categoryLinks.map(({ href, label }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-xl py-2.5 text-center"
                        style={{ background: 'rgba(132,45,255,0.1)', border: '1px solid rgba(132,45,255,0.15)', color: 'rgba(255,255,255,0.62)', fontSize: '11px', fontWeight: 500, textDecoration: 'none' }}
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="px-3 py-1">
                  <div className="flex items-center gap-2 px-3 py-2">
                    <Tag size={12} style={{ color: 'rgba(199,159,255,0.38)' }} />
                    <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.18)' }}>Brands</p>
                  </div>
                  <Link
                    href="/brands"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block mx-3 rounded-xl py-3 text-center"
                    style={{ background: 'rgba(132,45,255,0.1)', border: '1px solid rgba(132,45,255,0.15)', color: 'rgba(255,255,255,0.62)', fontSize: '13px', fontWeight: 500, textDecoration: 'none' }}
                  >
                    Browse All Brands
                  </Link>
                </div>
                {!isLoggedIn && (
                  <>
                    <div className="h-px my-2 mx-3" style={{ background: 'rgba(255,255,255,0.06)' }} />
                    <div className="px-3 py-1">
                      <p className="text-[10px] font-semibold uppercase tracking-widest px-3 py-2" style={{ color: 'rgba(255,255,255,0.18)' }}>Account</p>
                      {guestMenuItems.map(({ href, label, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium mb-0.5"
                          style={{ color: 'rgba(255,255,255,0.58)', textDecoration: 'none' }}
                        >
                          <Icon size={14} style={{ color: 'rgba(199,159,255,0.5)' }} />
                          {label}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}