"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { ThemeToggle } from "./theme-toggle";
import { logoutUser } from "@/services/auth.services";
import {
  LayoutDashboard,
  ListTodo,
  User,
  LogOut,
  ChevronDown,
  Building2,
  Menu,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { cn } from "@/lib/utils";

const studentLinks = [
  { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student/tasks", label: "Tasks", icon: ListTodo },
  { href: "/student/profile", label: "Profile", icon: User },
];

const companyLinks = [
  { href: "/company/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/company/profile", label: "Profile", icon: Building2 },
];

export default function AppNavbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = session?.user?.role as string | undefined;
  const links = role === "student" ? studentLinks : role === "company" ? companyLinks : [];
  const userInitial = (session?.user?.name?.[0] ?? "U").toUpperCase();
  const userName = session?.user?.name ?? "User";

  const handleSignOut = async () => {
    await logoutUser();
    await signOut({ callbackUrl: "/" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b" style={{ background: "var(--background)", borderColor: "var(--border)" }}>
      {/* Blur layer */}
      <div className="absolute inset-0 backdrop-blur-xl" style={{ background: "color-mix(in srgb, var(--background) 80%, transparent)" }} />

      <div className="relative max-w-[1728px] mx-auto px-6 h-16 flex items-center gap-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-0.5 font-black text-[18px] tracking-tight shrink-0"
        >
          <span style={{ color: "var(--foreground)" }}>Un</span>
          <span style={{ color: "var(--primary)" }}>Fold</span>
        </Link>

        {/* Divider */}
        <div className="h-5 w-px hidden md:block" style={{ background: "var(--border)" }} />

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon size={15} strokeWidth={1.75} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-1.5 ml-auto">
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 outline-none text-muted-foreground hover:text-foreground hover:bg-muted">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  style={{ background: "rgba(132,45,255,0.15)", color: "var(--primary)" }}
                >
                  {userInitial}
                </div>
                <span className="hidden md:block max-w-[120px] truncate">{userName}</span>
                <ChevronDown size={14} className="hidden md:block opacity-60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <div className="px-3 py-2.5">
                <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{userName}</p>
                <p className="text-xs capitalize" style={{ color: "var(--muted-foreground)" }}>{role ?? "user"}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  href={role === "student" ? "/student/profile" : "/company/profile"}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <User size={14} />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleSignOut}
                className="cursor-pointer"
                style={{ color: "var(--error)" }}
              >
                <LogOut size={14} className="mr-2" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-all text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-3 space-y-1 relative"
          style={{ background: "var(--background)", borderColor: "var(--border)" }}
        >
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <Icon size={15} strokeWidth={1.75} />
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
