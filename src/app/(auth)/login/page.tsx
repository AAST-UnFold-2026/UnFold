'use client';

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { signIn, getSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Loader2, Sparkles, Building2, User, Eye, EyeOff } from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import CompanyMarquee from "@/app/(auth)/_components/company-marquee";
import MetricCard from "@/app/(auth)/_components/metric-card";
import { getDashboardRoute } from "@/lib/routes";
import { setTokenCookie } from "@/lib/cookie-token";
import { playClick } from "@/utils/audio";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const COMPANY_LOGOS = [
  "/assets/Accenture_logo.svg",
  "/assets/Amazon_logo.svg",
  "/assets/Apple_logo_grey.svg",
  "/assets/Google_2015_logo.svg",
  "/assets/IBM_logo_in.jpg",
  "/assets/Microsoft_logo.svg",
  "/assets/Netflix_icon.svg",
  "/assets/Oracle_Logo.svg",
  "/assets/Orange_logo.svg",
  "/assets/Vodafone_Logo.svg",
  "/assets/Adobe_logo.jpg",
  "/assets/Cib_Logo.svg",
  "/assets/Meta_Platforms_Inc._logo_(cropped).svg",
  "/assets/Swvl_Logo.png",
];

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeRole, setActiveRole] = useState<'student' | 'company'>('student');

  const handleRoleToggle = (role: 'student' | 'company') => {
    if (role !== activeRole) {
      playClick();
      setActiveRole(role);
    }
  };

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    const result = await signIn("credentials", {
      redirect: false,
      email: data.email,
      password: data.password,
    });
    setIsSubmitting(false);

    if (result?.ok) {
      toast.success("Welcome back!");
      const session = await getSession();
      if (session?.accessToken) {
        await setTokenCookie(session.accessToken);
      }
      const callbackUrl = searchParams.get("callbackUrl");
      if (callbackUrl) {
        router.push(callbackUrl);
      } else {
        const session = await getSession();
        router.push(getDashboardRoute(session?.user?.role));
      }
    } else {
      const errorMsg = result?.error || "Invalid credentials.";
      const lower = errorMsg.toLowerCase();
      // Show inline field errors for specific server messages
      if (lower.includes("email") && lower.includes("exist")) {
        setError("email", { type: "server", message: errorMsg });
      } else if (lower.includes("incorrect") || lower.includes("password")) {
        setError("password", { type: "server", message: errorMsg });
      } else {
        // Fallback: show as toast
        toast.error(errorMsg);
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-transparent text-white overflow-hidden">
      {/* Left Column: Form */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 lg:p-24 overflow-y-auto"
      >
        <div className="w-full max-w-120">
          <Link
            href="/"
            className="group flex items-center gap-3 text-zinc-500 hover:text-white transition-all mb-12 w-fit"
          >
            <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 transition-all">
              <ArrowLeft size={16} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Back to Home</span>
          </Link>

          {/* Role Toggle */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-3xl relative">
              <motion.div
                layoutId="activeRoleGlow"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                className="absolute inset-y-1 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                style={{
                  width: 'calc(50% - 4px)',
                  left: activeRole === 'student' ? '4px' : 'calc(50%)',
                }}
              />
              <button
                type="button"
                onClick={() => handleRoleToggle('student')}
                className={`relative w-32 md:w-40 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] transition-colors duration-500 z-10 ${activeRole === 'student' ? 'text-black' : 'text-zinc-500 hover:text-white'
                  }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => handleRoleToggle('company')}
                className={`relative w-32 md:w-40 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] transition-colors duration-500 z-10 ${activeRole === 'company' ? 'text-black' : 'text-zinc-500 hover:text-white'
                  }`}
              >
                Company
              </button>
            </div>
          </div>

          <div className="mb-12 text-left">
            <h2 className="text-5xl font-black text-white tracking-tighter mb-4 leading-none font-display">
              Welcome <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-violet-600">Back.</span>
            </h2>
            <p className="text-zinc-400 font-medium text-lg leading-relaxed transition-colors">
              {activeRole === 'student' 
                ? 'Login to your student account to continue.' 
                : 'Access your company workspace to continue.'}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Field>
              <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1 transition-all duration-300">
                {activeRole === 'student' ? 'Student Email' : 'Work Email'}
              </FieldLabel>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    type="email"
                    placeholder={activeRole === 'student' ? "name@university.edu" : "name@company.com"}
                    className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all duration-300 font-medium"
                  />
                )}
              />
              <FieldError className="text-[11px] text-red-400 font-bold mt-1 ml-1">
                {errors.email?.message}
              </FieldError>
            </Field>

            <Field>
              <div className="flex items-center justify-between ml-1">
                <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">
                  Password
                </FieldLabel>
                <Link
                  href="/forget-pass"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400/80 hover:text-violet-300 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium pr-12"
                    />
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <FieldError className="text-[11px] text-red-400 font-bold mt-1 ml-1">
                {errors.password?.message}
              </FieldError>
            </Field>

            <Button
              disabled={isSubmitting}
              type="submit"
              className="w-full h-14 bg-white text-black hover:bg-white/90 font-black uppercase tracking-widest rounded-full mt-4 shadow-lg shadow-white/5"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : <>Login <ArrowRight size={18} className="ml-2" /></>}
            </Button>
          </form>

          <div className="mt-12 pt-10 border-t border-white/5 text-center">
            <p className="text-sm text-zinc-500">
              Don't have an account?{" "}
              <Link href="/register" className="text-white font-bold hover:underline decoration-violet-500 underline-offset-4 transition-all">
                Register Now
              </Link>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Right Column: Institutional Identity */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="hidden lg:flex w-1/2 bg-white/2 border-l border-white/5 flex-col items-center justify-center p-24 relative overflow-hidden z-raised"
      >
        <div className="absolute inset-x-0 bottom-0 h-1/2 opacity-[0.05] grayscale pointer-events-none z-0">
          <CompanyMarquee logos={COMPANY_LOGOS} speed={80} className="scale-150 py-12" />
        </div>

        <div className="relative z-10 w-full max-w-lg space-y-12">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
            >
              <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">Enterprise Verified</span>
            </motion.div>

            <h2 className="text-6xl font-black text-white tracking-tighter leading-[0.85] font-display">
              Accelerate your<br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-300 via-white to-violet-100">Evolution.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <MetricCard icon={Sparkles} label="Active Students" value="5K+" delay={0.4} />
            <MetricCard icon={Building2} label="Verified Companies" value="500+" delay={0.5} />
            <MetricCard icon={User} label="Projects Completed" value="12K+" delay={0.6} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}