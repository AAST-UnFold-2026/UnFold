"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { UnfoldLogo } from "@/components/unfold-logo";
import { Facebook, Instagram, Youtube, ArrowRight } from '@/lib/icons';
import { subscribeNewsletter } from "@/services/auth.services";

export default function CompanyFooter() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const companyLinks = [
    { label: "Company Dashboard", href: "/company/dashboard" },
    { label: "Post a Task", href: "/company/post-task" },
    { label: "Talent Search", href: "/company/find-talent" },
    { label: "Company Profile", href: "/company/profile" },
  ];

  const resourceLinks = [
    { label: "Help Center", href: "/stay-tuned" },
    { label: "Best Practices", href: "/stay-tuned" },
    { label: "Recruitment Guide", href: "/stay-tuned" },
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
    <footer className="w-full border-t border-border bg-background pt-24 pb-12 transition-colors duration-500">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Logo Column */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <Link href="/" className="mb-8 select-none group" style={{ textDecoration: "none" }}>
              <UnfoldLogo
                size={14}
                className="text-foreground"
                text="UNFOLD FOR BUSINESS"
                markWrapper={(mark) => (
                  <motion.div
                    className="flex items-center justify-center shrink-0"
                    style={{ width: "32px", height: "32px" }}
                    whileHover={{ scale: 1.1, rotate: -8 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    {mark}
                  </motion.div>
                )}
              />
            </Link>

            <p className="mb-8 text-[15px] text-muted-foreground leading-relaxed max-w-[320px]">
              Access top university talent through structured micro-tasks. Build your talent pipeline with verified technical outcomes.
            </p>

            <div className="w-full max-w-[320px]">
              <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 mb-3 block">Stay Updated</label>
              <form onSubmit={handleSubscribe} className="relative flex items-center w-full h-12 rounded-xl border border-border bg-muted/20 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all overflow-hidden group">
                <input
                  suppressHydrationWarning
                  type="email"
                  placeholder={isSubmitting ? "Subscribing..." : "Enter business email"}
                  value={email}
                  disabled={isSubmitting}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-full w-full bg-transparent px-4 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
                />
                <button
                  suppressHydrationWarning
                  type="submit"
                  disabled={isSubmitting}
                  className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground hover:brightness-110 transition-all active:scale-95"
                >
                  <ArrowRight size={16} strokeWidth={2.5} />
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground">Management</h3>
            <ul className="flex flex-col gap-4">
              {companyLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-[14px] font-medium text-muted-foreground transition-colors hover:text-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground">Resources</h3>
            <ul className="flex flex-col gap-4">
              {resourceLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="text-[14px] font-medium text-muted-foreground transition-colors hover:text-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-border pt-8">
          <div className="flex items-center gap-2 text-[13px] text-muted-foreground font-medium">
            <span>© 2026 UnFold for Business.</span>
            <span className="hidden md:inline opacity-30 px-2">|</span>
            <span className="hidden md:inline">For Student Solutions.</span>
          </div>

          <div className="flex items-center gap-6 text-muted-foreground">
            <motion.a href="#" className="hover:text-foreground transition-colors" whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}><Instagram size={18} /></motion.a>
            <motion.a href="#" className="hover:text-foreground transition-colors" whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}><Youtube size={18} /></motion.a>
            <motion.a href="#" className="hover:text-foreground transition-colors" whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}><Facebook size={18} /></motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
