"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { apiJoinTeam } from "@/services/team.services";
import { 
  Building2, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Loader2, 
  CheckCircle2,
  Sparkles,
  Phone,
  Globe
} from "lucide-react";
import CompanyMarquee from "@/app/(auth)/_components/company-marquee";

const PARTNER_LOGOS = [
  "/assets/Accenture_logo.svg",
  "/assets/Amazon_logo.svg",
  "/assets/Apple_logo_grey.svg",
  "/assets/Google_2015_logo.svg",
  "/assets/IBM_logo_in.jpg",
  "/assets/Microsoft_logo.svg",
];

const joinSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rePassword: z.string(),
  title: z.string().optional(),
  phone: z.string().optional(),
  linkedIn: z.string().optional(),
}).refine(data => data.password === data.rePassword, {
  message: "Passwords do not match",
  path: ["rePassword"],
});

type JoinFormData = z.infer<typeof joinSchema>;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function JoinTeamPage() {
  return (
    <React.Suspense fallback={
      <div className="min-h-screen w-full bg-marketing-bg flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-violet-500 animate-spin" />
      </div>
    }>
      <JoinTeamContent />
    </React.Suspense>
  );
}

function JoinTeamContent() {
  const searchParams = useSearchParams();
  const token = searchParams?.get("token");
  const router = useRouter();
  
  const [showPassword, setShowPassword] = useState(false);

  const { control, handleSubmit, setError, formState: { errors, isSubmitting } } =
    useForm<JoinFormData>({
      resolver: zodResolver(joinSchema),
      defaultValues: { firstName: "", lastName: "", password: "", rePassword: "", title: "", phone: "", linkedIn: "" },
    });

  const onSubmit = async (data: JoinFormData) => {
    if (!token) {
      toast.error("Invalid or missing invitation token.");
      return;
    }

    try {
      const response = await apiJoinTeam({ ...data, token });
      if (response.success) {
        toast.success("Profile setup complete! You can now log in.");
        router.push("/login");
      } else {
        toast.error(response.message || "Failed to join team.");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to join team.");
    }
  };

  function FieldError({ message }: { message?: string }) {
    return (
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -5, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -5, height: 0 }}
            className="flex items-center gap-2 mt-2 ml-1"
          >
            <div className="w-1 h-1 rounded-full bg-red-500" />
            <p className="text-[10px] text-red-400 font-bold tracking-tight">{message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen w-full bg-marketing-bg flex items-center justify-center p-6 text-center flex-col">
        <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-3xl mb-6">
          <EyeOff className="text-red-400 w-12 h-12" />
        </div>
        <h1 className="text-3xl font-black text-white mb-2">Invalid Link</h1>
        <p className="text-white/50 mb-8 max-w-sm">This invitation link is missing or invalid. Please request a new link from your administrator.</p>
        <Button onClick={() => router.push("/")} className="bg-white text-black hover:bg-white/90 rounded-full font-black uppercase tracking-widest px-8">Return Home</Button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-marketing-bg flex items-center justify-center p-6 lg:p-0 overflow-hidden">
      <div className="absolute inset-0 z-0 text-left pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-200 h-200 bg-violet-600/5 blur-[120px] rounded-full opacity-50" />
        <div className="absolute bottom-[-10%] left-[-10%] w-150 h-150 bg-violet-500/5 blur-[100px] rounded-full opacity-30" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative z-10 w-full h-full lg:min-h-screen flex flex-col lg:flex-row"
      >
        {/* Left Column: Form */}
        <motion.div
          className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 lg:p-24 overflow-y-auto"
        >
          <div className="w-full max-w-120">
            <div className="mb-10 text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6"
              >
                <span className="w-1 h-1 rounded-full bg-violet-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Team Invitation</span>
              </motion.div>
              <h2 className="text-4xl font-black text-white tracking-tighter mb-3 font-display">
                Welcome to the team.
              </h2>
              <p className="text-slate-400 font-medium text-base">
                Secure your account and set up your professional profile to access the dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">First Name *</label>
                  <Controller name="firstName" control={control} render={({ field }) => (
                    <Input {...field} placeholder="Jane" className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50" />
                  )} />
                  <FieldError message={errors.firstName?.message} />
                </div>
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Last Name</label>
                  <Controller name="lastName" control={control} render={({ field }) => (
                    <Input {...field} placeholder="Doe" className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50" />
                  )} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Job Title</label>
                <Controller name="title" control={control} render={({ field }) => (
                  <Input {...field} placeholder="e.g. Senior Recruiter" className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50" />
                )} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Phone</label>
                  <Controller name="phone" control={control} render={({ field }) => (
                    <Input {...field} placeholder="+1 555 000 000" className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50" />
                  )} />
                </div>
                <div className="space-y-2 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">LinkedIn</label>
                  <Controller name="linkedIn" control={control} render={({ field }) => (
                    <Input {...field} placeholder="linkedin.com/in/jane" className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50" />
                  )} />
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-white/5">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Set Password *</label>
                <div className="relative">
                  <Controller name="password" control={control} render={({ field }) => (
                    <Input {...field} type={showPassword ? "text" : "password"} placeholder="Minimum 6 characters" className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50 pr-12" />
                  )} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <FieldError message={errors.password?.message} />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Confirm Password *</label>
                <Controller name="rePassword" control={control} render={({ field }) => (
                  <Input {...field} type={showPassword ? "text" : "password"} placeholder="Confirm password" className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50" />
                )} />
                <FieldError message={errors.rePassword?.message} />
              </div>

              <Button disabled={isSubmitting} type="submit" className="w-full h-14 bg-violet-600 text-white hover:bg-violet-700 font-black uppercase tracking-widest rounded-full mt-8 shadow-lg shadow-violet-500/20">
                {isSubmitting ? <Loader2 className="animate-spin" /> : <>Complete Setup <CheckCircle2 size={18} className="ml-2" /></>}
              </Button>
            </form>
          </div>
        </motion.div>

        {/* Right Column: Institutional Identity */}
        <motion.div
          className="hidden lg:flex w-1/2 bg-white/2 border-l border-white/5 flex-col items-center justify-center p-24 relative overflow-hidden z-raised"
        >
           <div className="absolute inset-0 z-0 opacity-[0.05] grayscale pointer-events-none">
             <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ maskImage: 'linear-gradient(to top, black, transparent)', WebkitMaskImage: 'linear-gradient(to top, black, transparent)' }}>
              <CompanyMarquee logos={PARTNER_LOGOS} speed={80} className="scale-150 py-12" />
            </div>
          </div>

          <div className="relative z-10 w-full max-w-lg space-y-12">
             <div className="space-y-4">
              <motion.div
                className="p-4 rounded-3xl bg-violet-500/10 border border-violet-500/20 w-fit"
              >
                <Building2 className="text-violet-400" size={32} />
              </motion.div>
              <h3 className="text-5xl font-black text-white tracking-tighter leading-none">
                Join your <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-violet-600">Company Workspace.</span>
              </h3>
              <p className="text-xl text-slate-400 leading-relaxed max-w-md">
                Get access to your customized dashboard, manage applicants, guide students, and deploy projects based on your role.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
