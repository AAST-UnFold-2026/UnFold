"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, ArrowLeft, Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ForgetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success("Security link dispatched to your inbox.");
      setIsSubmitting(false);
      router.push("/login");
    }, 1500);
  };

  return (
    <div className="relative min-h-screen w-full bg-marketing-bg flex items-center justify-center p-6 overflow-hidden text-white">
      {/* ── Background Elements ── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-violet-600/5 blur-[160px] rounded-full opacity-50" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-violet-500/5 blur-[140px] rounded-full opacity-30" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* ── Content ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative z-raised w-full max-w-md"
      >
        {/* Back to Login */}
        <Link
          href="/login"
          className="group flex items-center gap-3 text-slate-500 hover:text-white transition-all mb-12 w-fit"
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
              <p className="text-slate-400 font-medium leading-relaxed">
                Enter your verified email address to receive a secure password reset protocol.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Email */}
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">
                  Verified Email
                </label>
                <div className="relative group/input">
                  <Mail
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                      focusedField ? 'text-violet-400' : 'text-slate-600'
                    }`}
                  />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    onFocus={() => setFocusedField(true)}
                    onBlur={() => setFocusedField(false)}
                    required
                    className="h-14 pl-12 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium"
                  />
                  <div className="absolute inset-0 rounded-2xl border border-violet-500/0 group-focus-within/input:border-violet-500/20 transition-all pointer-events-none" />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 bg-white hover:bg-slate-100 text-black font-black rounded-full transition-all flex items-center justify-center gap-2 shadow-[0_10px_40px_rgba(255,255,255,0.1)] active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <>
                    Initialize Recovery
                    <Send size={18} />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>

        {/* Security Footer */}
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
      </motion.div>
    </div>
  );
}
