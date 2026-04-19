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
import { registerSchema } from "@/lib/validationSchema/auth.schema";
import { signUpUser, checkEmail } from "@/services/auth.services";
import { 
  User, 
  Building2, 
  ArrowRight, 
  ArrowLeft, 
  Mail, 
  Lock, 
  Phone, 
  GraduationCap, 
  Briefcase, 
  CheckCircle2,
  Loader2,
  Eye,
  EyeOff
} from "lucide-react";

type Role = 'student' | 'company' | null;
type RegisterFormData = z.infer<typeof registerSchema>;

const EASE = [0.16, 1, 0.3, 1];

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>(null);
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const { control, trigger, getValues, handleSubmit, setValue, setError, clearErrors, formState: { errors, isSubmitting } } =
    useForm<RegisterFormData>({
      resolver: zodResolver(registerSchema),
      mode: "all",
      defaultValues: { name: "", email: "", password: "", rePassword: "", phone: "", role: undefined },
    });

  const handleEmailBlur = async (email: string) => {
    if (!email || errors.email) return;
    const response = await checkEmail(email);
    if (response.exists) {
      setError("email", { type: "manual", message: "This email is already registered." });
    } else {
      clearErrors("email");
    }
  };

  const onSubmit = async (data: RegisterFormData) => {
    const response = await signUpUser(data);
    if (response.message === "success") {
      toast.success(`Welcome to UnFold as a ${data.role}!`);
      router.push("/login");
    } else {
      const msg = response.message?.toLowerCase() || "";
      // Smart error mapping to fields
      if (msg.includes("email")) {
        setError("email", { type: "manual", message: response.message });
        if (step === 1) setStep(0); // Go back to step 0 if it's an email error
      } else if (msg.includes("password")) {
        setError("password", { type: "manual", message: response.message });
      } else if (msg.includes("name")) {
        setError("name", { type: "manual", message: response.message });
        if (step === 1) setStep(0);
      } else {
        toast.error(response.message || "An unexpected error occurred.");
      }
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

  const nextStep = async () => {
    // Only validate fields relevant to Step 0
    const fieldsToValidate: (keyof RegisterFormData)[] = ["name", "email", "phone"];
    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep(1);
    else toast.error("Please fix the errors before continuing.");
  };

  const prevStep = () => {
    if (step === 0) setRole(null);
    else setStep(s => s - 1);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#020008] flex items-center justify-center p-6 overflow-hidden">
      {/* ── Background Elements ── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-violet-600/10 blur-[160px] rounded-full opacity-50" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 blur-[140px] rounded-full opacity-30" />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative z-10 w-full max-w-4xl"
      >
        {/* Navigation / Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={prevStep}
            className={`group flex items-center gap-3 text-slate-500 hover:text-white transition-all ${!role && 'opacity-0 pointer-events-none'}`}
          >
            <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 transition-all">
              <ArrowLeft size={16} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Back</span>
          </button>
          
          {role && (
            <div className="flex gap-2">
              {[0, 1].map(i => (
                <div key={i} className={`h-1 rounded-full transition-all duration-500 ${i === step ? 'w-8 bg-violet-500' : 'w-2 bg-white/10'}`} />
              ))}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!role ? (
            <motion.div
              key="role-selection"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <RoleCard 
                title="I'm a Student"
                description="Explore tasks, build a verified portfolio, and get mentored by industry experts."
                icon={<User size={32} />}
                onClick={() => { setRole('student'); setValue('role', 'student'); }}
                accent="violet"
              />
              <RoleCard 
                title="I'm a Company"
                description="Post micro-internships, discover elite talent, and scale your productivity."
                icon={<Building2 size={32} />}
                onClick={() => { setRole('company'); setValue('role', 'company'); }}
                accent="cyan"
              />
            </motion.div>
          ) : (
            <motion.div
              key={`${role}-step-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="max-w-md mx-auto w-full"
            >
              <div className="relative p-10 rounded-[40px] bg-white/[0.03] border border-white/10 backdrop-blur-3xl shadow-2xl overflow-hidden">
                <div className="mb-10 text-center">
                  <h2 className="text-3xl font-black text-white tracking-tighter mb-2">
                    {step === 0 ? "Account Profile" : "Secure Password"}
                  </h2>
                  <p className="text-slate-400 font-medium text-sm">
                    {step === 0 ? `Setting up your ${role} access.` : "Define a secure password for your account."}
                  </p>
                </div>

                <form onSubmit={step === 0 ? (e) => { e.preventDefault(); nextStep(); } : handleSubmit(onSubmit)} className="space-y-6">
                  {step === 0 ? (
                    <>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 ml-1">
                          {role === 'company' ? 'Company Name' : 'Full Name'}
                        </label>
                        <Controller
                          name="name"
                          control={control}
                          render={({ field }) => (
                            <Input 
                              {...field} 
                              placeholder={role === 'company' ? 'e.g. UnFold Inc' : 'John Doe'} 
                              className="h-14 bg-white/[0.04] border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" 
                            />
                          )}
                        />
                        <FieldError message={errors.name?.message} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 ml-1">Email Address</label>
                        <Controller
                          name="email"
                          control={control}
                          render={({ field }) => (
                            <Input 
                              {...field} 
                              type="email" 
                              placeholder="you@example.com" 
                              className="h-14 bg-white/[0.04] border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" 
                              onBlur={(e) => {
                                field.onBlur();
                                handleEmailBlur(e.target.value);
                              }}
                            />
                          )}
                        />
                        <FieldError message={errors.email?.message} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 ml-1">Phone Number</label>
                        <Controller
                          name="phone"
                          control={control}
                          render={({ field }) => (
                            <Input {...field} placeholder="+20 10 1234 5678" className="h-14 bg-white/[0.04] border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" />
                          )}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 ml-1">Password</label>
                        <div className="relative group/input">
                          <Controller
                            name="password"
                            control={control}
                            render={({ field }) => (
                              <Input {...field} type={showPassword ? "text" : "password"} placeholder="••••••••" className="h-14 bg-white/[0.04] border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" />
                            )}
                          />
                          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600">
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                        <FieldError message={errors.password?.message} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 ml-1">Confirm Password</label>
                        <Controller
                          name="rePassword"
                          control={control}
                          render={({ field }) => (
                            <Input {...field} type={showPassword ? "text" : "password"} placeholder="••••••••" className="h-14 bg-white/[0.04] border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" />
                          )}
                        />
                        <FieldError message={errors.rePassword?.message} />
                      </div>

                      {/* Prototype Visual Hint (Student specific) */}
                      {role === 'student' && (
                        <div className="p-4 rounded-2xl bg-violet-500/5 border border-violet-500/10 flex items-start gap-3 mt-4">
                          <GraduationCap className="text-violet-400 mt-0.5 shrink-0" size={16} />
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            Academic details and skill sets will be requested upon your first task application to optimize ATS extraction.
                          </p>
                        </div>
                      )}
                    </>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-white hover:bg-slate-100 text-black font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-[0_10px_40px_rgba(255,255,255,0.1)] active:scale-[0.98] mt-8"
                  >
                    {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : (
                      <>
                        {step === 0 ? "Next Step" : "Initialize Account"}
                        <ArrowRight size={20} />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm font-medium">
            Already have an account?{" "}
            <Link href="/login" className="text-white font-black hover:underline underline-offset-4">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function RoleCard({ title, description, icon, onClick, accent }: { 
  title: string; 
  description: string; 
  icon: React.ReactNode; 
  onClick: () => void;
  accent: 'violet' | 'cyan';
}) {
  const accentColor = accent === 'violet' ? 'text-violet-400' : 'text-cyan-400';
  const accentBg = accent === 'violet' ? 'bg-violet-500/10' : 'bg-cyan-500/10';
  const accentBorder = accent === 'violet' ? 'hover:border-violet-500/30' : 'hover:border-cyan-500/30';
  const accentGlow = accent === 'violet' ? 'bg-violet-600/10' : 'bg-cyan-600/10';

  return (
    <motion.button
      whileHover={{ y: -8 }}
      onClick={onClick}
      className={`relative p-12 rounded-[48px] bg-white/[0.03] border border-white/10 ${accentBorder} backdrop-blur-3xl shadow-2xl transition-all text-left group overflow-hidden`}
    >
      <div className={`absolute -top-24 -right-24 w-64 h-64 ${accentGlow} blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity`} />
      
      <div className="relative z-10 space-y-8">
        <div className={`p-5 rounded-2xl ${accentBg} ${accentColor} w-fit shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] group-hover:scale-110 transition-transform duration-500`}>
          {icon}
        </div>
        <div className="space-y-4">
          <h3 className="text-3xl font-black text-white tracking-tighter group-hover:translate-x-1 transition-transform">
            {title}
          </h3>
          <p className="text-slate-400 font-medium leading-relaxed">
            {description}
          </p>
        </div>
        <div className={`flex items-center gap-2 font-black text-xs uppercase tracking-[0.2em] ${accentColor} opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1`}>
          Select Path <ArrowRight size={14} />
        </div>
      </div>
    </motion.button>
  );
}