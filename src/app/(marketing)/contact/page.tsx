'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue, useMotionTemplate, AnimatePresence } from 'framer-motion';
import { submitContactForm } from '@/services/contact.services';

// ── Icons ──
function IconMail({ className }: { className?: string }) { return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>; }
function IconPhone({ className }: { className?: string }) { return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>; }
function IconMapPin({ className }: { className?: string }) { return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>; }
function IconSend({ className }: { className?: string }) { return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>; }
function IconCheck({ className }: { className?: string }) { return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>; }
function IconChevronDown({ className }: { className?: string }) { return <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>; }

// ── Types & Validation ──
type Subject = 'General Inquiry' | 'Student Support' | 'Company Partnership' | 'Technical Issue' | 'Other';
const SUBJECTS: Subject[] = ['General Inquiry', 'Student Support', 'Company Partnership', 'Technical Issue', 'Other'];

interface FormState { name: string; email: string; subject: Subject | ''; message: string; }
interface FormErrors { name?: string; email?: string; subject?: string; message?: string; }

function validate(form: FormState): FormErrors {
  const errs: FormErrors = {};
  if (!form.name.trim()) errs.name = 'Name is required';
  if (!form.email.trim()) errs.email = 'Email is required';
  else if (!/^\\S+@\\S+\\.\\S+$/.test(form.email)) errs.email = 'Enter a valid email';
  if (!form.subject) errs.subject = 'Please select a topic';
  if (!form.message.trim()) errs.message = 'Message is required';
  else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
  return errs;
}

// ── Data ──
const INFO_CARDS = [
  { icon: IconMail, label: 'Email', value: 'hello@unfold.com', desc: 'We reply within 24 hours.', gradient: 'from-[#FF0055] to-[#0000FF]' },
  { icon: IconPhone, label: 'Phone', value: '+20 111 111 1111', desc: 'Sun – Thu, 9am – 5pm EGY.', gradient: 'from-[#00C9FF] to-[#92FE9D]' },
  { icon: IconMapPin, label: 'Location', value: 'Alexandria', desc: 'Camp Shizar 3omaryt kazyon.', gradient: 'from-[#8A2387] to-[#E94057]' },
];

/* ─────────────────── COMPONENTS ─────────────────── */

function SpotlightBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 opacity-40 mix-blend-screen"
      style={{
        background: useMotionTemplate`
          radial-gradient(
            800px circle at ${mouseX}px ${mouseY}px,
            rgba(155, 77, 255, 0.15),
            transparent 80%
          )
        `,
      }}
    />
  );
}

function HolographicInfoCard({ card }: { card: typeof INFO_CARDS[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-full h-full min-h-[220px] rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl overflow-hidden group cursor-crosshair"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"
        style={{
          background: useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.6) 0%, transparent 60%)`
        }}
      />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-between" style={{ transform: "translateZ(30px)" }}>
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shadow-2xl`}>
          <card.icon className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/50 mb-1">{card.label}</p>
          <h3 className="text-2xl font-black text-white mb-2">{card.value}</h3>
          <p className="text-sm text-white/40">{card.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

function MagneticButton({ children, onClick, disabled }: { children: React.ReactNode, onClick?: () => void, disabled?: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      type={onClick ? "button" : "submit"}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative w-full group overflow-hidden rounded-2xl ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] rounded-[50%_50%_0_0] group-hover:rounded-none" />
      <div className="absolute inset-0 bg-white/10 border border-white/20 rounded-2xl group-hover:border-transparent transition-colors duration-500" />
      <div className="relative z-10 px-8 py-5 flex items-center justify-center gap-3">
        {children}
      </div>
    </motion.button>
  );
}

// ── Main Page ──
export default function ContactPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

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
    } else {
      setStatus('error');
    }
  }

  return (
    <div ref={containerRef} className="bg-black min-h-screen text-white overflow-hidden font-sans selection:bg-accent selection:text-white">
      <SpotlightBackground />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-20 px-6 flex flex-col items-center justify-center z-10">
        <motion.div style={{ scale: heroScale, opacity: heroOpacity }} className="text-center perspective-[1000px]">
          <motion.div 
            initial={{ rotateX: 30, opacity: 0, y: 50 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_#9B4DFF]" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-white/60">Global Comms</span>
            </div>
            <h1 className="text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase mix-blend-difference text-white">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">Initiate</span>
              <span className="block text-accent">Contact.</span>
            </h1>
          </motion.div>
        </motion.div>
      </section>

      {/* --- MAIN CONTENT: GRID LAYOUT --- */}
      <section className="relative py-20 px-6 max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-10 md:p-14 rounded-[3rem] bg-white/[0.02] border border-white/10 backdrop-blur-xl overflow-hidden"
            >
              {/* Form Glass Reflection */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              
              <h2 className="text-4xl font-black mb-2">Transmission Link</h2>
              <p className="text-white/40 mb-10 text-lg">Encrypt your message below. We monitor frequencies 24/7.</p>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(155,77,255,0.4)]">
                      <IconCheck className="w-10 h-10 text-accent" />
                    </div>
                    <h3 className="text-3xl font-black text-white mb-2">Message Received</h3>
                    <p className="text-white/50 text-lg mb-8">{serverMessage}</p>
                    <MagneticButton onClick={() => setStatus('idle')}>
                      <span className="font-bold uppercase tracking-widest text-sm">Send Another</span>
                    </MagneticButton>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="group">
                        <label className="block text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-2 transition-colors group-focus-within:text-accent">Designation</label>
                        <input
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => setField('name', e.target.value)}
                          className={`w-full bg-black/40 border-b-2 px-4 py-4 text-white placeholder-white/20 outline-none transition-all rounded-t-xl
                            ${errors.name ? 'border-red-500 bg-red-500/5' : 'border-white/10 focus:border-accent focus:bg-accent/5'}
                          `}
                        />
                        {errors.name && <p className="mt-2 text-xs text-red-400">{errors.name}</p>}
                      </div>

                      {/* Email */}
                      <div className="group">
                        <label className="block text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-2 transition-colors group-focus-within:text-accent">Comms Channel (Email)</label>
                        <input
                          type="email"
                          placeholder="you@domain.com"
                          value={form.email}
                          onChange={(e) => setField('email', e.target.value)}
                          className={`w-full bg-black/40 border-b-2 px-4 py-4 text-white placeholder-white/20 outline-none transition-all rounded-t-xl
                            ${errors.email ? 'border-red-500 bg-red-500/5' : 'border-white/10 focus:border-accent focus:bg-accent/5'}
                          `}
                        />
                        {errors.email && <p className="mt-2 text-xs text-red-400">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="relative group">
                      <label className="block text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-2 transition-colors group-focus-within:text-accent">Classification</label>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className={`w-full flex items-center justify-between bg-black/40 border-b-2 px-4 py-4 text-left outline-none transition-all rounded-t-xl
                          ${errors.subject ? 'border-red-500 bg-red-500/5' : dropdownOpen ? 'border-accent bg-accent/5' : 'border-white/10'}
                        `}
                      >
                        <span className={form.subject ? 'text-white' : 'text-white/20'}>{form.subject || 'Select topic'}</span>
                        <IconChevronDown className={`transition-transform duration-300 ${dropdownOpen ? 'rotate-180 text-accent' : 'text-white/40'}`} />
                      </button>
                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.ul
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute z-50 w-full mt-2 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                          >
                            {SUBJECTS.map((s) => (
                              <li
                                key={s}
                                onClick={() => { setField('subject', s); setDropdownOpen(false); }}
                                className="px-5 py-4 cursor-pointer text-white/60 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                              >
                                {s}
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                      {errors.subject && <p className="mt-2 text-xs text-red-400">{errors.subject}</p>}
                    </div>

                    {/* Message */}
                    <div className="group">
                      <label className="block text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-2 transition-colors group-focus-within:text-accent">Payload (Message)</label>
                      <textarea
                        rows={5}
                        placeholder="Type your message here..."
                        value={form.message}
                        onChange={(e) => setField('message', e.target.value)}
                        className={`w-full bg-black/40 border-b-2 px-4 py-4 text-white placeholder-white/20 outline-none transition-all resize-none rounded-t-xl
                          ${errors.message ? 'border-red-500 bg-red-500/5' : 'border-white/10 focus:border-accent focus:bg-accent/5'}
                        `}
                      />
                      {errors.message && <p className="mt-2 text-xs text-red-400">{errors.message}</p>}
                    </div>

                    {status === 'error' && (
                      <p className="text-red-400 text-sm">{serverMessage || 'Transmission failed. Try again.'}</p>
                    )}

                    <div className="pt-4">
                      <MagneticButton disabled={status === 'loading'}>
                        {status === 'loading' ? (
                          <span className="font-bold uppercase tracking-[0.2em] text-sm text-white mix-blend-difference">Encrypting...</span>
                        ) : (
                          <>
                            <span className="font-bold uppercase tracking-[0.2em] text-sm text-white mix-blend-difference">Transmit</span>
                            <IconSend className="w-5 h-5 text-white mix-blend-difference" />
                          </>
                        )}
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Column: Info Cards & Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 perspective-[1000px]"
            >
              {INFO_CARDS.map((card, i) => (
                <div key={card.label} className="h-[220px]">
                  <HolographicInfoCard card={card} />
                </div>
              ))}
            </motion.div>
          </div>
          
        </div>
      </section>

      {/* --- BOTTOM DECORATION --- */}
      <div className="w-full h-[30vh] bg-gradient-to-t from-accent/10 to-transparent pointer-events-none mt-20" />
    </div>
  );
}
