"use client";

import Link from "next/link";
import { Facebook, Instagram, Youtube, ArrowRight } from "lucide-react";
import { UnfoldLogo } from "@/components/unfold-logo";
import { motion } from "framer-motion";

export default function StudentFooter() {
  const studentLinks = [
    { label: "Dashboard", href: "/student/dashboard" },
    { label: "Career Roadmap", href: "/student/career-roadmap" },
    { label: "Browse Tasks", href: "/student/tasks" },
    { label: "Create CV", href: "/student/profile/ats" },
  ];



  return (
    <footer className="w-full border-t border-border bg-background pt-16 pb-8 transition-colors duration-normal">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Logo & Newsletter Column */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <Link href="/" className="mb-5 select-none group" style={{ textDecoration: "none" }}>
              <UnfoldLogo
                size={14}
                className="text-foreground"
                markWrapper={(mark) => (
                  <motion.div
                    className="flex items-center justify-center shrink-0"
                    style={{ width: "26px", height: "26px" }}
                    whileHover={{ scale: 1.1, rotate: -8 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {mark}
                  </motion.div>
                )}
              />
            </Link>

            <p className="mb-6 text-sm text-muted-foreground leading-relaxed max-w-[280px]">
              Bridging education and industry through real-world experience. Join the next generation of builders.
            </p>

            <div className="w-full max-w-[280px]">
              <div className="relative flex items-center w-full h-10 rounded-xl border border-border bg-muted/20 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 transition-all overflow-hidden group">
                <input
                  type="email"
                  placeholder="Subscribe to updates"
                  className="h-full w-full bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
                />
                <button
                  type="button"
                  className="absolute right-1 flex h-8 w-8 items-center justify-center rounded-lg bg-transparent text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Students</h3>
            <ul className="flex flex-col gap-2.5">
              {studentLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">Resources</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Student Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border pt-8">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>© 2026 Unfold.</span>
            <span className="hidden md:inline">All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground">
            <motion.a href="#" aria-label="Instagram" className="hover:text-foreground transition-colors" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}><Instagram size={16} /></motion.a>
            <motion.a href="#" aria-label="Youtube" className="hover:text-foreground transition-colors" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}><Youtube size={16} /></motion.a>
            <motion.a href="#" aria-label="Facebook" className="hover:text-foreground transition-colors" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}><Facebook size={16} /></motion.a>
          </div>
        </div>
      </div>
    </footer>

  );
}
