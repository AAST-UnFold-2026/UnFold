
"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Instagram, Youtube, Facebook, Send, ArrowRight } from '@/lib/icons';
import Link from 'next/link';
import { UnfoldLogo } from '@/components/unfold-logo';
import { subscribeNewsletter } from '@/services/auth.services';

// ─── Constants & Data ────────────────────────────────────────────────────────
const FOOTER_LINKS = [
  {
    title: 'Students',
    links: [
      { label: 'Dashboard', href: '/student/dashboard' },
      { label: 'Career Roadmap', href: '/student/career-roadmap' },
      { label: 'Browse Tasks', href: '/student/tasks' },
      { label: 'Create CV', href: '/student/profile/ats' },
    ],
  },
  {
    title: 'Companies',
    links: [
      { label: 'Dashboard', href: '/company/dashboard' },
      { label: 'Post a Task', href: '/company/dashboard' },
      { label: 'Find Talent', href: '/company/dashboard' },
      { label: 'Recruitment', href: '/company/dashboard' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/stay-tuned' },
      { label: 'Help Center', href: '/stay-tuned' },
      { label: 'Mentors', href: '/stay-tuned' },
      { label: 'Success Stories', href: '/stay-tuned' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/stay-tuned' },
      { label: "Companies", href: '/stay-tuned' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

const SOCIAL_LINKS = [
  { icon: <Instagram size={16} />, label: 'Instagram', href: '#' },
  { icon: <Youtube size={16} />, label: 'YouTube', href: '#' },
  { icon: <Facebook size={16} />, label: 'Facebook', href: '#' },
];

// ─── Components ──────────────────────────────────────────────────────────────

export default function MarketingFooter() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    const result = await subscribeNewsletter(email);
    setIsSubmitting(false);
    if (result.success) {
      setEmail('');
      alert("Thanks for subscribing! Check your email for confirmation.");
    } else {
      alert(result.message || "Failed to subscribe. Please try again.");
    }
  };


  return (
    <footer className="relative w-full border-t border-white/5 pt-16 pb-8 bg-marketing-bg overflow-hidden">
      {/* Background Accents */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-600/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Top Section: Brand + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="inline-block select-none group" style={{ textDecoration: "none" }}>
              <UnfoldLogo
                size={14}
                className="text-white"
                markWrapper={(mark) => (
                  <motion.div
                    className="flex items-center justify-center shrink-0"
                    style={{ width: "26px", height: "26px" }}
                    whileHover={{ scale: 1.1, rotate: -8 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    {mark}
                  </motion.div>
                )}
              />
            </Link>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-sm">
              Empowering the next generation of students through real-world micro-internships and expert mentorship.
            </p>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1" />

          <div className="lg:col-span-7">
            <div className="relative p-10 rounded-[32px] bg-white/[0.03] border border-white/10 overflow-hidden group shadow-2xl backdrop-blur-xl">
              {/* Internal Glow */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-600/10 blur-[80px] rounded-full" />

              <div className="relative z-10 space-y-8">
                <div className="space-y-3">
                  <h3 className="text-3xl md:text-4xl font-black font-display text-white tracking-[-0.02em] leading-tight">
                    Stay ahead of the <span className="bg-gradient-to-r from-violet-400 to-violet-200 bg-clip-text text-transparent">curve.</span>
                  </h3>
                  <p className="text-zinc-400 text-lg font-medium leading-relaxed max-w-xl">
                    Get the latest tasks, industry insights, and career-accelerating tips delivered to your inbox weekly.
                  </p>
                </div>

                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1 group/input">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-14 bg-white/[0.05] border-white/10 text-white placeholder:text-zinc-600 rounded-2xl focus-visible:ring-violet-500 focus-visible:border-violet-500 transition-all pl-5 text-lg font-medium"
                    />
                    <div className="absolute inset-0 rounded-2xl border border-violet-500/0 group-focus-within/input:border-violet-500/30 transition-colors pointer-events-none" />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-14 px-10 bg-white hover:bg-slate-100 text-black font-black rounded-2xl transition-all flex items-center gap-2 shrink-0 shadow-[0_10px_30px_rgba(255,255,255,0.1)] active:scale-95"
                  >
                    {isSubmitting ? 'Subscribing...' : 'Join Now'}
                    {!isSubmitting && <ArrowRight className="w-5 h-5" />}
                  </Button>
                </form>

                <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.4em]">
                  No spam. Just value. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-16 border-y border-white/5">
          {FOOTER_LINKS.map((column) => (
            <div key={column.title} className="space-y-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">
                {column.title}
              </h4>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-white hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section: Copyright + Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-zinc-500">
          <p>© 2026 Unfold. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
