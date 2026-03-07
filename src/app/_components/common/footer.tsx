'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

// ── Social Icons ──────────────────────────────────────────────────────────────
const InstagramIcon = () => (
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
    <rect x="10" y="10" width="30" height="30" rx="9" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5"/>
    <circle cx="25" cy="25" r="8" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5"/>
    <circle cx="34" cy="16" r="2" fill="rgba(255,255,255,0.9)"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
    <rect x="6" y="13" width="38" height="24" rx="7" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5"/>
    <polygon points="20,18 20,32 34,25" fill="rgba(255,255,255,0.9)"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
    <path d="M28 10h-4a7 7 0 0 0-7 7v4h-4v6h4v13h6V27h4l1-6h-5v-4a1 1 0 0 1 1-1h4V10z"
      stroke="rgba(255,255,255,0.9)" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

// ── Link column ───────────────────────────────────────────────────────────────
function NavColumn({
  title,
  links,
  gap = 'gap-6',
  delay = 0,
}: {
  title: string;
  links: string[];
  gap?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className="flex flex-col gap-8 w-56"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <h3 className="text-white font-semibold text-[25px] leading-[130%]">{title}</h3>
      <div className={`flex flex-col ${gap}`}>
        {links.map(link => (
          <motion.a
            key={link}
            href="#"
            className="text-white/80 font-semibold text-[17px] leading-[130%] no-underline"
            whileHover={{ color: '#ffffff', x: 4 }}
            transition={{ duration: 0.15 }}
          >
            {link}
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
export default function UnfoldFooter() {
  const [email, setEmail]       = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#842DFF] min-h-[666px]">

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg,   rgba(255,255,255,1) 0px, rgba(255,255,255,1) 1px, transparent 1px, transparent 60px),
            repeating-linear-gradient(90deg,  rgba(255,255,255,1) 0px, rgba(255,255,255,1) 1px, transparent 1px, transparent 60px)
          `,
        }}
      />
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(255,255,255,0.09) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 w-full max-w-[1728px] mx-auto px-16 xl:px-32 flex flex-col">

        {/* ── TOP BRAND ── */}
        <motion.div
          className="flex flex-col items-center gap-[22px] pt-[59px] pb-0 mx-auto"
          style={{ width: '738px', maxWidth: '100%' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="w-full text-center text-white font-bold text-[48px] leading-[130%]">
            UNFOLD
          </h2>
          <p className="w-full text-center text-white font-semibold text-[24px] leading-[130%]">
            Bridging education and industry through real-world experience.
          </p>
        </motion.div>

        {/* ── DIVIDER ── mt maps to top:218px (218 - 59 - ~115 brand height = ~44px) */}
        <motion.div
          className="mx-auto mt-10"
          style={{ width: '973px', maxWidth: '100%' }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Separator className="h-[3px] bg-[#D9BEFF] rounded-full border-none" />
        </motion.div>

        {/* ── MAIN CONTENT ROW ── */}
        <div className="flex flex-row items-start justify-between mt-[46px] pb-12 gap-8">

          {/* Left: Nav columns */}
          <div className="flex flex-row items-start gap-[100px]">
            <NavColumn
              title="For Students"
              links={['Dashboard', 'Career Roadmap', 'Browse Tasks', 'Create CV']}
              gap="gap-6"
              delay={0.15}
            />
            <NavColumn
              title="For Companies"
              links={['Dashboard', 'Post a Task', 'Find Talent', 'Conduct Interviews']}
              gap="gap-6"
              delay={0.22}
            />
            <NavColumn
              title="Links"
              links={['Blog', 'Careers', 'About Us', 'Customer Reviews', 'Partners', 'Terms & Conditions']}
              gap="gap-[10px]"
              delay={0.29}
            />
          </div>

          {/* Right: Social + Newsletter */}
          <motion.div
            className="flex flex-col items-center gap-7 min-w-[420px]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {/* Social icons */}
            <div className="flex flex-row items-center gap-[49px]">
              {[
                { icon: <InstagramIcon />, label: 'Instagram' },
                { icon: <YoutubeIcon />,   label: 'YouTube'   },
                { icon: <FacebookIcon />,  label: 'Facebook'  },
              ].map(({ icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="cursor-pointer"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>

            {/* Newsletter heading */}
            <p className="text-white font-semibold text-[25px] leading-[130%] text-center w-[331px]">
              Never Miss an Opportunity!
            </p>

            {/* Sub text */}
            <p className="text-white/80 font-normal text-[16px] leading-[130%] text-center w-[417px]">
              Be the first to know when new tasks and internships are available on Unfold.
            </p>

            {/* Email input row — shadcn Input + Button */}
            <div
              className="flex flex-row items-stretch overflow-hidden"
              style={{
                width: '395px',
                height: '55px',
                background: '#FFFFFF',
                border: '1px solid #EEEEEE',
                borderRadius: '12px',
              }}
            >
              <Input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                placeholder="Your Email Address"
                className="flex-1 h-full border-0 shadow-none outline-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-[20px] font-normal text-gray-700 placeholder:text-[#D0D0D0] px-6 bg-transparent rounded-none"
              />
              <motion.div whileHover={{ filter: 'brightness(0.85)' }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={handleSubmit}
                  className="h-full w-[110px] rounded-none rounded-r-[12px] border-0 text-white font-normal text-[20px] leading-[25px] cursor-pointer"
                  style={{ background: '#4F1B99' }}
                >
                  {submitted ? '✓' : 'Submit'}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── BOTTOM COPYRIGHT ── */}
        <motion.div
          className="pb-8 flex justify-end"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-white/80 font-normal text-[15px] leading-[130%] text-center w-[594px]">
            2026 UNFOLD. All Right Reserved&nbsp;
            <a href="#" className="underline text-white/80 hover:text-white transition-colors">Privacy Policy</a>
            {' | '}
            <a href="#" className="underline text-white/80 hover:text-white transition-colors">Terms and Conditions</a>
            {' | '}
            <a href="#" className="underline text-white/80 hover:text-white transition-colors">Site Index</a>
          </p>
        </motion.div>

      </div>
    </footer>
  );
}