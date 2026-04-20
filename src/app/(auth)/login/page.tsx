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
import { ArrowLeft, ArrowRight, Loader2, Sparkles, Building2, User, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CompanyMarquee from "@/app/_components/common/CompanyMarquee";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const EASE = [0.16, 1, 0.3, 1] as const;

const PARTNER_LOGOS = [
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

const MetricCard = ({ label, value, icon: Icon, delay }: { label: string; value: string; icon: any; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, ease: EASE }}
    className="relative group p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all backdrop-blur-xl"
  >
    <div className="absolute inset-0 bg-linear-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
    <div className="flex items-center gap-4 relative z-10">
      <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-slate-400 group-hover:text-violet-400 transition-colors">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-black text-white tracking-tighter">{value}</p>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{label}</p>
      </div>
    </div>
  </motion.div>
);

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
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
      const callbackUrl = searchParams.get("callbackUrl");
      if (callbackUrl) {
        router.push(callbackUrl);
      } else {
        const session = await getSession();
        if (session?.user?.role === 'company') {
          router.push("/company/dashboard");
        } else {
          router.push("/dashboard");
        }
      }
    } else {
      toast.error(result?.error || "Invalid credentials.");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#020008] overflow-hidden">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 lg:p-24 overflow-y-auto"
      >
        <div className="w-full max-w-120">
          <Link 
            href="/" 
            className="group flex items-center gap-3 text-slate-500 hover:text-white transition-all mb-12 w-fit"
          >
            <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 transition-all">
              <ArrowLeft size={16} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Back to Home</span>
          </Link>

          <div className="mb-12 text-left">
            <h2 className="text-5xl font-black text-white tracking-tighter mb-4 leading-none">
              Welcome <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-cyan-400">Back.</span>
            </h2>
            <p className="text-slate-400 font-medium text-lg leading-relaxed">
              Login to your account to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 ml-1">
                Email Address
              </label>
              <div className="relative group/input">
                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <Input 
                      {...field}
                      type="email"
                      placeholder="name@example.com"
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium"
                    />
                  )}
                />
              </div>
              {errors.email && <p className="text-[11px] text-red-400 font-bold mt-1 ml-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
                  Password
                </label>
                <Link 
                  href="/forgetPass" 
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400/80 hover:text-violet-300 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative group/input">
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <div className="relative">
                      <Input 
                        {...field}
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50 focus-visible:border-violet-500/50 transition-all font-medium pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  )}
                />
              </div>
              {errors.password && <p className="text-[11px] text-red-400 font-bold mt-1 ml-1">{errors.password.message}</p>}
            </div>

            <Button 
              disabled={isSubmitting}
              type="submit"
              className="w-full h-14 bg-white text-black hover:bg-white/90 font-black uppercase tracking-widest rounded-2xl mt-4 shadow-lg shadow-white/5"
            >
              {isSubmitting ? <Loader2 className="animate-spin" /> : <>Login <ArrowRight size={18} className="ml-2" /></>}
            </Button>
          </form>

          <div className="mt-12 pt-10 border-t border-white/5 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <Link href="/register" className="text-white font-bold hover:underline decoration-violet-500 underline-offset-4 transition-all">
                Register Now
              </Link>
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="hidden lg:flex w-1/2 bg-white/2 border-l border-white/5 flex-col items-center justify-center p-24 relative overflow-hidden"
      >
        <div className="absolute inset-x-0 bottom-0 h-1/2 opacity-[0.05] grayscale pointer-events-none z-0">
          <CompanyMarquee logos={PARTNER_LOGOS} speed={80} className="scale-150 py-12" />
        </div>

        <div className="relative z-10 w-full max-w-lg space-y-12">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
            >
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Enterprise Verified</span>
            </motion.div>
            
            <h2 className="text-6xl font-black text-white tracking-tighter leading-[0.85]">
              Accelerate your<br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 via-white to-cyan-400 italic">Evolution.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <MetricCard icon={Sparkles} label="Active Students" value="5K+" delay={0.4} />
            <MetricCard icon={Building2} label="Verified Companies" value="500+" delay={0.5} />
            <MetricCard icon={User} label="Projects Completed" value="12K+" delay={0.6} />
          </div>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-violet-600/10 blur-[180px] rounded-full -z-10 pointer-events-none" />
      </motion.div>
    </div>
  );
}
