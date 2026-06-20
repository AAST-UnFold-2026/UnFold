'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { submitContactForm } from '@/services/contact.services';

// ── Icons (inline SVGs matching the project's icon size conventions) ──

function IconMail({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
function IconUser({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 1 0-16 0" />
    </svg>
  );
}
function IconMessageSquare({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function IconPhone({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function IconMapPin({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function IconClock({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
function IconCheck({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
function IconSend({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}
function IconLinkedIn({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function IconGithub({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}
function IconTwitter({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// ── Types ──
type Subject = 'General Inquiry' | 'Student Support' | 'Company Partnership' | 'Technical Issue' | 'Other';

const SUBJECTS: Subject[] = [
  'General Inquiry',
  'Student Support',
  'Company Partnership',
  'Technical Issue',
  'Other',
];

interface FormState {
  name: string;
  email: string;
  subject: Subject | '';
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// ── Contact info cards ──
const INFO_CARDS = [
  {
    icon: IconMail,
    label: 'Email us',
    value: 'hello@unfold.com',
    sub: 'We reply within 24 hours',
    href: 'mailto:hello@unfold.com',
    color: 'from-violet-500/20 to-violet-600/5',
    iconColor: 'text-violet-400',
    borderColor: 'border-violet-500/20',
  },
  {
    icon: IconPhone,
    label: 'Call us',
    value: '+20 111 111 1111',
    sub: 'Sun – Thu, 9am – 5pm EGY',
    href: 'tel:+201111111111',
    color: 'from-indigo-500/20 to-indigo-600/5',
    iconColor: 'text-indigo-400',
    borderColor: 'border-indigo-500/20',
  },
  {
    icon: IconMapPin,
    label: 'Visit us',
    value: 'AAST Alexandria',
    sub: 'Arab Academy for Science & Technology',
    href: 'https://maps.google.com/?q=Arab+Academy+for+Science+Technology+and+Maritime+Transport+Alexandria',
    color: 'from-purple-500/20 to-purple-600/5',
    iconColor: 'text-purple-400',
    borderColor: 'border-purple-500/20',
  },
  {
    icon: IconClock,
    label: 'Working hours',
    value: '9am – 5pm',
    sub: 'Sunday through Thursday',
    href: null,
    color: 'from-fuchsia-500/20 to-fuchsia-600/5',
    iconColor: 'text-fuchsia-400',
    borderColor: 'border-fuchsia-500/20',
  },
];

const SOCIAL_LINKS = [
  { icon: IconLinkedIn, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: IconGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: IconTwitter, href: 'https://twitter.com', label: 'Twitter / X' },
];

// ── Animated background particles ──
const DOTS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 2 + 1,
  delay: Math.random() * 4,
  dur: Math.random() * 6 + 4,
}));

// ── Helpers ──
function validate(form: FormState): FormErrors {
  const errs: FormErrors = {};
  if (!form.name.trim()) errs.name = 'Name is required';
  if (!form.email.trim()) errs.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
  if (!form.subject) errs.subject = 'Please select a topic';
  if (!form.message.trim()) errs.message = 'Message is required';
  else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
  return errs;
}

// ── Stagger animation variants ──
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1] } },
};

// ── Sub-components ──

function FloatingBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute -top-32 right-[-15%] h-[600px] w-[600px] rounded-full bg-violet-600/[0.12] blur-[140px]" />
      <div className="absolute top-[40%] left-[-10%] h-[400px] w-[400px] rounded-full bg-indigo-600/[0.10] blur-[120px]" />
      <div className="absolute bottom-0 right-[20%] h-[300px] w-[500px] rounded-full bg-purple-700/[0.08] blur-[100px]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating dots */}
      {DOTS.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute rounded-full bg-violet-400/30"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
          }}
          animate={{ y: [0, -16, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: dot.dur, delay: dot.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <div className="h-px w-6 bg-violet-500/60" />
      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-violet-400">{children}</span>
    </div>
  );
}

interface InfoCardProps {
  card: (typeof INFO_CARDS)[number];
  index: number;
}
function InfoCard({ card, index }: InfoCardProps) {
  const Icon = card.icon;
  const inner = (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className={`group relative flex items-start gap-4 rounded-2xl border ${card.borderColor} bg-gradient-to-br ${card.color} p-5 backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)]`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] ring-1 ring-white/10">
        <Icon className={card.iconColor} />
      </div>
      <div className="min-w-0">
        <p className="mb-0.5 text-[10px] font-black uppercase tracking-[0.3em] text-white/30">{card.label}</p>
        <p className="truncate text-[15px] font-bold text-white">{card.value}</p>
        <p className="mt-0.5 text-[12px] text-white/40">{card.sub}</p>
      </div>
    </motion.div>
  );

  if (card.href) {
    return (
      <a href={card.href} target="_blank" rel="noopener noreferrer" className="block outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-2xl">
        {inner}
      </a>
    );
  }
  return inner;
}

// ── Custom Select ──
function SubjectSelect({
  value,
  onChange,
  error,
}: {
  value: Subject | '';
  onChange: (v: Subject) => void;
  error?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        id="subject-select"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className={`flex h-12 w-full items-center justify-between rounded-xl border px-4 text-sm font-medium transition-all outline-none
          ${error ? 'border-red-500/60 bg-red-500/5' : open ? 'border-violet-500/60 bg-violet-500/5' : 'border-white/10 bg-white/[0.04] hover:border-white/20'}
          ${value ? 'text-white' : 'text-white/30'}
        `}
      >
        <span>{value || 'Select a topic'}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <IconChevronDown className="text-white/40" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-[#0e0e1a]/95 shadow-2xl backdrop-blur-xl"
          >
            {SUBJECTS.map((s) => (
              <li
                key={s}
                role="option"
                aria-selected={value === s}
                onClick={() => { onChange(s); setOpen(false); }}
                className={`flex cursor-pointer items-center justify-between px-4 py-2.5 text-sm transition-colors
                  ${value === s ? 'bg-violet-500/15 text-violet-300' : 'text-white/70 hover:bg-white/[0.05] hover:text-white'}
                `}
              >
                {s}
                {value === s && <IconCheck className="text-violet-400" />}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}

// ── FAQ items ──
const FAQS = [
  {
    q: 'How do I join UnFold as a student?',
    a: 'Create an account, complete your profile with your skills and experience, and start browsing micro-internship tasks posted by partner companies.',
  },
  {
    q: 'How long does it take to get a response?',
    a: 'We aim to reply within 24 business hours. For urgent matters, you can reach us directly at hello@unfold.com.',
  },
  {
    q: 'Can companies post multiple tasks?',
    a: 'Yes — companies can post unlimited tasks per sprint. Our team reviews each posting to ensure quality and fit.',
  },
  {
    q: 'Is UnFold free for students?',
    a: "UnFold is free for students. We're on a mission to democratize access to real-world experience.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof FAQS)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div variants={itemVariants} className="border-b border-white/[0.06] last:border-0">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex w-full items-start justify-between py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
        aria-expanded={open}
      >
        <span className="pr-4 text-[15px] font-semibold text-white/90">{faq.q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }} className="mt-0.5 shrink-0 text-violet-400 text-xl font-light leading-none">
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm leading-relaxed text-white/50">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Main Page ──
export default function ContactPage() {
  const heroRef = useRef(null);
  const formRef = useRef(null);
  const isFormInView = useInView(formRef, { once: true, amount: 0.15 });

  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [charCount, setCharCount] = useState(0);

  function setField<K extends keyof FormState>(key: K, val: FormState[K]) {
    setForm((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('loading');
    const result = await submitContactForm({
      name: form.name,
      email: form.email,
      subject: form.subject as Subject,
      message: form.message,
    });

    setServerMessage(result.message);
    if (result.success) {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setCharCount(0);
    } else {
      setStatus('error');
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-marketing-bg pt-24 md:pt-32 pb-24">
      <FloatingBackground />

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative z-10 mx-auto max-w-7xl px-6 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <SectionLabel>Get in touch</SectionLabel>
          <h1 className="mx-auto max-w-3xl text-5xl font-black tracking-[-0.04em] text-white sm:text-6xl md:text-7xl leading-[1.05]">
            We&apos;d love to{' '}
            <span className="bg-gradient-to-r from-violet-400 via-violet-300 to-violet-200 bg-clip-text text-transparent">
              hear from you.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/50 md:text-lg">
            Whether you&apos;re a student looking for guidance, a company exploring partnerships, or just curious — our team is here and ready to help.
          </p>
        </motion.div>

        {/* Info cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {INFO_CARDS.map((card, i) => (
            <InfoCard key={card.label} card={card} index={i} />
          ))}
        </motion.div>
      </section>

      {/* ── Form + FAQ ── */}
      <section ref={formRef} className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_420px]">

          {/* Form card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isFormInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
            className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 backdrop-blur-sm"
          >
            <SectionLabel>Send a message</SectionLabel>
            <h2 className="mb-1 text-2xl font-bold tracking-tight text-white">Contact us</h2>
            <p className="mb-8 text-sm text-white/40">Fill out the form and we&apos;ll be in touch soon.</p>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-500/20 ring-4 ring-violet-500/10"
                  >
                    <IconCheck className="text-violet-400" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Message sent!</h3>
                    <p className="mt-1 text-sm text-white/50">{serverMessage}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-2 text-sm font-semibold text-white/70 transition-all hover:border-white/20 hover:text-white"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Row: Name + Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-white/40">
                        Full name
                      </label>
                      <div className="relative">
                        <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25">
                          <IconUser />
                        </div>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Mazen Amir"
                          value={form.name}
                          onChange={(e) => setField('name', e.target.value)}
                          className={`h-12 w-full rounded-xl border bg-white/[0.04] pl-10 pr-4 text-sm text-white placeholder-white/20 outline-none transition-all
                            ${errors.name ? 'border-red-500/60 focus:border-red-500/80' : 'border-white/10 hover:border-white/20 focus:border-violet-500/60 focus:bg-violet-500/[0.04]'}
                          `}
                        />
                      </div>
                      {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-white/40">
                        Email address
                      </label>
                      <div className="relative">
                        <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25">
                          <IconMail />
                        </div>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => setField('email', e.target.value)}
                          className={`h-12 w-full rounded-xl border bg-white/[0.04] pl-10 pr-4 text-sm text-white placeholder-white/20 outline-none transition-all
                            ${errors.email ? 'border-red-500/60 focus:border-red-500/80' : 'border-white/10 hover:border-white/20 focus:border-violet-500/60 focus:bg-violet-500/[0.04]'}
                          `}
                        />
                      </div>
                      {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                    </div>
                  </div>
                  
                  {/* Subject */}
                  <div>
                    <label htmlFor="subject-select" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-white/40">
                      Subject
                    </label>
                    <SubjectSelect
                      value={form.subject}
                      onChange={(v) => setField('subject', v)}
                      error={errors.subject}
                    />
                  </div>
                  
                  {/* Message */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-widest text-white/40">
                        Message
                      </label>
                      <span className={`text-xs tabular-nums ${charCount > 1900 ? 'text-red-400' : 'text-white/25'}`}>
                        {charCount} / 2000
                      </span>
                    </div>
                    <div className="relative">
                      <div className="pointer-events-none absolute left-3.5 top-3.5 text-white/25">
                        <IconMessageSquare />
                      </div>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Tell us how we can help you..."
                        maxLength={2000}
                        value={form.message}
                        onChange={(e) => { setField('message', e.target.value); setCharCount(e.target.value.length); }}
                        className={`w-full resize-none rounded-xl border bg-white/[0.04] pt-3 pb-3 pl-10 pr-4 text-sm text-white placeholder-white/20 outline-none transition-all
                          ${errors.message ? 'border-red-500/60 focus:border-red-500/80' : 'border-white/10 hover:border-white/20 focus:border-violet-500/60 focus:bg-violet-500/[0.04]'}
                        `}
                      />
                    </div>
                    {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                  </div>

                  {status === 'error' && (
                    <p className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
                      {serverMessage || 'Something went wrong — please try again.'}
                    </p>
                  )}

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-violet-600 px-6 text-[14px] font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all hover:bg-violet-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.50)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        <IconSend className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        Send message
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: FAQ + Social */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isFormInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* FAQ */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-sm">
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="mb-6 text-xl font-bold text-white">Common questions</h2>
              <motion.div variants={containerVariants} initial="hidden" animate={isFormInView ? 'visible' : 'hidden'}>
                {FAQS.map((faq, i) => (
                  <FAQItem key={i} faq={faq} index={i} />
                ))}
              </motion.div>
            </div>

            {/* Social */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-sm">
              <SectionLabel>Connect</SectionLabel>
              <h2 className="mb-4 text-xl font-bold text-white">Follow UnFold</h2>
              <p className="mb-5 text-sm text-white/40">Stay updated with our latest news and announcements.</p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/50 transition-colors hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-400"
                  >
                    <Icon />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick-response badge */}
            <div className="flex items-center gap-3 rounded-2xl border border-violet-500/15 bg-violet-500/[0.06] px-5 py-4">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 shrink-0 rounded-full bg-violet-400"
              />
              <p className="text-sm font-medium text-white/60">
                Average response time:{' '}
                <span className="font-bold text-violet-400">under 24 hours</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Map embed section ── */}
      <section className="relative z-10 mx-auto mt-20 max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden rounded-3xl border border-white/[0.08]"
        >
          <div className="relative h-[280px] w-full bg-[#0e0e1a]">
            {/* Overlay gradient to blend with dark theme */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-marketing-bg/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-marketing-bg/40 via-transparent to-transparent pointer-events-none" />
            <iframe
              title="UnFold office location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.1234567890!2d29.9229!3d31.2156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5c5d7a2b3c4d5%3A0x1234567890abcdef!2sArab+Academy+for+Science%2C+Technology+%26+Maritime+Transport%2C+Alexandria!5e0!3m2!1sen!2seg!4v1000000000000"
              width="100%"
              height="280"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(200deg) saturate(0.5) brightness(0.6)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-5 left-5 z-20 flex items-center gap-3 rounded-xl border border-white/10 bg-marketing-bg/90 px-4 py-3 shadow-xl backdrop-blur-xl">
              <IconMapPin className="text-violet-400 shrink-0" />
              <div>
                <p className="text-[13px] font-bold text-white">AAST Alexandria</p>
                <p className="text-[11px] text-white/40">Arab Academy for Science & Technology</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
