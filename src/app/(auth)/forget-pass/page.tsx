"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Mail, ArrowLeft, Loader2, Send, CheckCircle2 } from '@/lib/icons';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { toast } from "sonner";
import { forgotPassword } from "@/services/auth.services";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ForgetPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");

    // Client-side validation
    if (!email.trim()) {
      setEmailError("Email is required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    const result = await forgotPassword(email.trim());
    setIsSubmitting(false);

    if (result.success) {
      setSent(true);
    } else {
      toast.error(result.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-transparent flex items-center justify-center p-6 overflow-hidden text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative z-raised w-full max-w-md"
      >
        {/* Back to Login */}
        <Link
          href="/login"
          className="group flex items-center gap-3 text-zinc-500 hover:text-white transition-all mb-12 w-fit"
        >
          <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 group-hover:bg-white/10 transition-all">
            <ArrowLeft size={16} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Return to Login</span>
        </Link>

        {/* Auth Card */}
        <div className="relative p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl overflow-hidden">
          {/* Subtle Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-500/10 blur-[80px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {/* Header */}
                  <div className="mb-10 text-center">
                    <motion.h1
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
                      className="text-4xl font-black text-white tracking-tighter mb-4 font-display"
                    >
                      Reset{" "}
                      <span className="bg-linear-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
                        Access.
                      </span>
                    </motion.h1>
                    <p className="text-zinc-400 font-medium leading-relaxed">
                      Enter your registered email address and we'll send you a secure reset link.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    <Field>
                      <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">
                        Registered Email
                      </FieldLabel>
                      <div className="relative group/input">
                        <Mail
                          className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                            focusedField ? 'text-violet-400' : 'text-zinc-600'
                          }`}
                        />
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
                          placeholder="you@example.com"
                          onFocus={() => setFocusedField(true)}
                          onBlur={() => setFocusedField(false)}
                          className={`h-14 pl-12 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium ${
                            emailError ? 'border-red-500/50 focus-visible:ring-red-500/30' : ''
                          }`}
                        />
                      </div>
                      {emailError && (
                        <FieldError className="text-[11px] text-red-400 font-bold mt-1 ml-1">
                          {emailError}
                        </FieldError>
                      )}
                    </Field>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 bg-white hover:bg-zinc-100 text-black font-black rounded-full transition-all flex items-center justify-center gap-2 shadow-[0_10px_40px_rgba(255,255,255,0.1)] active:scale-[0.98] uppercase tracking-widest text-sm"
                    >
                      {isSubmitting ? (
                        <Loader2 size={20} className="animate-spin" />
                      ) : (
                        <>
                          Send Reset Link
                          <Send size={16} />
                        </>
                      )}
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="text-center py-4"
                >
                  <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-full bg-violet-500/10 border border-violet-500/20">
                      <CheckCircle2 size={40} className="text-violet-400" />
                    </div>
                  </div>
                  <h2 className="text-2xl font-black text-white tracking-tighter mb-3">
                    Check your inbox
                  </h2>
                  <p className="text-zinc-400 font-medium leading-relaxed mb-2">
                    We've sent a password reset link to
                  </p>
                  <p className="text-violet-300 font-bold mb-6 break-all">{email}</p>
                  <p className="text-zinc-600 text-sm leading-relaxed">
                    The link expires in <span className="text-zinc-400 font-semibold">10 minutes</span>. If you don't see it, check your spam folder.
                  </p>
                  <button
                    onClick={() => { setSent(false); setEmail(""); }}
                    className="mt-8 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 hover:text-white transition-colors"
                  >
                    Try a different email
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Security Footer */}
        {!sent && (
          <div className="mt-10 flex items-center justify-center gap-8 opacity-20">
            {["Secure Link", "Single Use", "Expires in 10m"].map((text) => (
              <div key={text} className="flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-white" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white">
                  {text}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
