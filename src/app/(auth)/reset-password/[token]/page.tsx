"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Eye, EyeOff, CheckCircle2, ShieldAlert } from "@/lib/icons";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { resetPassword } from "@/services/auth.services";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ResetPasswordPage() {
  const router = useRouter();
  const params = useParams();
  const token = params?.token as string;

  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; passwordConfirm?: string }>({});
  const [status, setStatus] = useState<"idle" | "success" | "invalid">("idle");

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    } else if (!/(?=.*[a-zA-Z])(?=.*\d)/.test(password)) {
      newErrors.password = "Password must contain at least one letter and one number.";
    }
    if (!passwordConfirm) {
      newErrors.passwordConfirm = "Please confirm your password.";
    } else if (password !== passwordConfirm) {
      newErrors.passwordConfirm = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const result = await resetPassword(token, password, passwordConfirm);
    setIsSubmitting(false);

    if (result.success) {
      setStatus("success");
      setTimeout(() => router.push("/login"), 3000);
    } else {
      // Token expired / invalid
      if (result.message?.toLowerCase().includes("invalid") || result.message?.toLowerCase().includes("expired")) {
        setStatus("invalid");
      } else {
        setErrors({ password: result.message });
      }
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
        {/* Back */}
        <Link
          href="/login"
          className="group flex items-center gap-3 text-zinc-500 hover:text-white transition-all mb-12 w-fit"
        >
          <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 group-hover:bg-white/10 transition-all">
            <ArrowLeft size={16} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">Return to Login</span>
        </Link>

        {/* Card */}
        <div className="relative p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-500/10 blur-[80px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            {/* ── Success State ── */}
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4"
              >
                <div className="flex justify-center mb-6">
                  <div className="p-4 rounded-full bg-violet-500/10 border border-violet-500/20">
                    <CheckCircle2 size={40} className="text-violet-400" />
                  </div>
                </div>
                <h2 className="text-2xl font-black text-white tracking-tighter mb-3">
                  Password Updated!
                </h2>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Your password has been reset successfully. Redirecting you to login…
                </p>
              </motion.div>
            )}

            {/* ── Invalid Token State ── */}
            {status === "invalid" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4"
              >
                <div className="flex justify-center mb-6">
                  <div className="p-4 rounded-full bg-red-500/10 border border-red-500/20">
                    <ShieldAlert size={40} className="text-red-400" />
                  </div>
                </div>
                <h2 className="text-2xl font-black text-white tracking-tighter mb-3">
                  Link Expired
                </h2>
                <p className="text-zinc-400 font-medium leading-relaxed mb-6">
                  This reset link is invalid or has expired. Password reset links are only valid for 10 minutes.
                </p>
                <Link
                  href="/forget-pass"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-black text-xs uppercase tracking-widest hover:bg-zinc-100 transition-colors"
                >
                  Request a New Link
                </Link>
              </motion.div>
            )}

            {/* ── Form ── */}
            {status === "idle" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div className="mb-10 text-center">
                  <h1 className="text-4xl font-black text-white tracking-tighter mb-4 font-display">
                    New{" "}
                    <span className="bg-linear-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
                      Password.
                    </span>
                  </h1>
                  <p className="text-zinc-400 font-medium leading-relaxed">
                    Choose a strong password to secure your account.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Password */}
                  <Field>
                    <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">
                      New Password
                    </FieldLabel>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setErrors(prev => ({ ...prev, password: undefined })); }}
                        placeholder="Minimum 6 characters"
                        className={`h-14 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium pr-12 ${
                          errors.password ? 'border-red-500/50' : ''
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && (
                      <FieldError className="text-[11px] text-red-400 font-bold mt-1 ml-1">
                        {errors.password}
                      </FieldError>
                    )}
                  </Field>

                  {/* Confirm Password */}
                  <Field>
                    <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">
                      Confirm Password
                    </FieldLabel>
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={passwordConfirm}
                      onChange={(e) => { setPasswordConfirm(e.target.value); setErrors(prev => ({ ...prev, passwordConfirm: undefined })); }}
                      placeholder="Repeat your new password"
                      className={`h-14 bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium ${
                        errors.passwordConfirm ? 'border-red-500/50' : ''
                      }`}
                    />
                    {errors.passwordConfirm && (
                      <FieldError className="text-[11px] text-red-400 font-bold mt-1 ml-1">
                        {errors.passwordConfirm}
                      </FieldError>
                    )}
                  </Field>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-white hover:bg-zinc-100 text-black font-black rounded-full transition-all flex items-center justify-center gap-2 shadow-[0_10px_40px_rgba(255,255,255,0.1)] active:scale-[0.98] uppercase tracking-widest text-sm mt-4"
                  >
                    {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : "Set New Password"}
                  </Button>
                </form>
              </motion.div>
            )}
          </div>
        </div>

        {/* Security Footer */}
        {status === "idle" && (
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
