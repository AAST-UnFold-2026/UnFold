"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Facebook, Instagram, Youtube, ArrowRight } from '@/lib/icons';
import { UnfoldLogo } from "@/components/unfold-logo";
import { motion } from "framer-motion";
import { subscribeNewsletter } from "@/services/auth.services";

export default function StudentFooter() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const studentLinks = [
    { label: "Dashboard", href: "/student/dashboard" },
    { label: "Career Roadmap", href: "/student/career-roadmap" },
    { label: "Browse Tasks", href: "/student/tasks" },
    { label: "Create CV", href: "/student/profile/ats" },
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    const result = await subscribeNewsletter(email);
    setIsSubmitting(false);
    if (result.success) {
      setEmail("");
      alert("Thanks for subscribing! Check your email for confirmation.");
    } else {
      alert(result.message || "Failed to subscribe. Please try again.");
    }
  };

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
              <form onSubmit={handleSubscribe} className="relative flex items-center w-full h-10 rounded-xl border border-border bg-muted/20 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 transition-all overflow-hidden group">
                <input
                  type="email"
                  placeholder={isSubmitting ? "Subscribing..." : "Subscribe to updates"}
                  value={email}
                  disabled={isSubmitting}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-full w-full bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="absolute right-1 flex h-8 w-8 items-center justify-center rounded-lg bg-transparent text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowRight size={14} />
                </button>
              </form>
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
                <Link href="/stay-tuned" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/stay-tuned" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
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
