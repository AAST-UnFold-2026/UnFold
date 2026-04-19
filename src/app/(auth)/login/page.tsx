"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn, getSession } from "next-auth/react";
import { loginSchema } from "@/lib/validationSchema/auth.schema";
import { setTokenCookie } from "@/lib/cookie-token";
import { 
  AlertCircle, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  ArrowLeft,
  Loader2
} from "lucide-react";

type LoginFormData = z.infer<typeof loginSchema>;

const EASE = [0.16, 1, 0.3, 1];

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const { control, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<LoginFormData>({
      resolver: zodResolver(loginSchema),
      mode: "all",
      defaultValues: { email: "", password: "" },
    });

  const onSubmit = async (data: LoginFormData) => {
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
      callbackUrl: "/",
    });
    
    if (result?.ok) {
      const session: any = await getSession();
      if (session?.accessToken) {
        setTokenCookie(session.accessToken);
      }
      toast.success("Welcome back to UnFold!");
      
      // Determine the redirect path based on user role
      const userRole = session?.user?.role;
      if (userRole === 'admin') {
        router.push("/");
      } else if (userRole === 'company') {
        router.push("/company/dashboard");
      } else {
        router.push("/dashboard");
      }
    } else {
      toast.error(result?.error || "Invalid credentials.");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#020008] flex items-center justify-center p-6 overflow-hidden">
      {/* ── Background Elements ── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-violet-600/10 blur-[160px] rounded-full opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 blur-[140px] rounded-full opacity-30" />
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
        className="relative z-10 w-full max-w-md"
      >
        {/* Back to Home */}
        <Link 
          href="/" 
          className="group flex items-center gap-3 text-slate-500 hover:text-white transition-all mb-12 w-fit"
        >
          <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 group-hover:bg-white/10 transition-all">
            <ArrowLeft size={16} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Back to UnFold</span>
        </Link>

        {/* Auth Card */}
        <div className="relative p-10 rounded-[40px] bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl overflow-hidden group">
          {/* Subtle Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-600/10 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            {/* Header */}
            <div className="mb-10 text-center">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
                className="text-4xl font-black text-white tracking-tighter mb-3"
              >
                Welcome <span className="bg-linear-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Back.</span>
              </motion.h1>
              <p className="text-slate-400 font-medium">Enter your credentials to continue.</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 ml-1">
                  Email Address
                </label>
                <div className="relative group/input">
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <>
                        <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${focusedField === 'email' ? 'text-violet-400' : 'text-slate-600'}`} />
                        <Input 
                          {...field}
                          type="email"
                          placeholder="name@company.com"
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className="h-14 pl-12 bg-white/[0.04] border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium"
                        />
                      </>
                    )}
                  />
                  <div className="absolute inset-0 rounded-2xl border border-violet-500/0 group-focus-within/input:border-violet-500/20 transition-all pointer-events-none" />
                </div>
                <AnimatePresence>
                  {errors.email && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-[11px] text-red-400 flex items-center gap-1.5 font-bold mt-1 ml-1"
                    >
                      <AlertCircle size={12} />
                      {errors.email.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
                    Password
                  </label>
                  <Link 
                    href="/forgetPass" 
                    className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400/80 hover:text-violet-300 transition-colors"
                  >
                    Forgot?
                  </Link>
                </div>
                <div className="relative group/input">
                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <>
                        <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${focusedField === 'password' ? 'text-violet-400' : 'text-slate-600'}`} />
                        <Input 
                          {...field}
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          onFocus={() => setFocusedField('password')}
                          onBlur={() => setFocusedField(null)}
                          className="h-14 pl-12 pr-12 bg-white/[0.04] border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </>
                    )}
                  />
                  <div className="absolute inset-0 rounded-2xl border border-violet-500/0 group-focus-within/input:border-violet-500/20 transition-all pointer-events-none" />
                </div>
                <AnimatePresence>
                  {errors.password && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-[11px] text-red-400 flex items-center gap-1.5 font-bold mt-1 ml-1"
                    >
                      <AlertCircle size={12} />
                      {errors.password.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-14 bg-white hover:bg-slate-100 text-black font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-[0_10px_40px_rgba(255,255,255,0.1)] active:scale-[0.98] mt-4"
              >
                {isSubmitting ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={20} />
                  </>
                )}
              </Button>
            </form>

            {/* Footer */}
            <div className="mt-10 text-center">
              <p className="text-slate-500 text-sm font-medium">
                New to UnFold?{" "}
                <Link href="/register" className="text-white font-black hover:underline underline-offset-4">
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Security Footer */}
        <div className="mt-8 flex items-center justify-center gap-6 opacity-30">
          {["SSL Secured", "AES-256", "Privacy Protected"].map((text) => (
            <div key={text} className="flex items-center gap-1.5">
              <div className="w-1 h-1 rounded-full bg-white" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
                {text}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}