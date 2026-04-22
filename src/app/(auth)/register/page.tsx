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
import Link from "next/link";
import { registerSchema } from "@/lib/validationSchema/auth.schema";
import { signUpUser, checkEmail } from "@/services/auth.services";
import { 
  User, 
  Building2, 
  ArrowRight, 
  ArrowLeft, 
  Eye, 
  EyeOff, 
  Loader2, 
  GraduationCap, 
  CheckCircle2,
  Sparkles 
} from "lucide-react";
import CompanyMarquee from "@/app/(auth)/_components/CompanyMarquee";
import Image from "next/image";

// Top-tier companies to display as social proof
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
  "/assets/فوري.png",
  "/assets/PayMob.png",
];

type Role = 'student' | 'company' | undefined;
type RegisterFormData = z.infer<typeof registerSchema>;

const EASE = [0.16, 1, 0.3, 1] as const;

export default function RegisterPage() {
  return (
    <React.Suspense fallback={
      <div className="min-h-screen w-full bg-[#020008] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-violet-500 animate-spin" />
      </div>
    }>
      <RegisterPageContentWrapper />
    </React.Suspense>
  );
}

function RegisterPageContentWrapper() {
  const searchParams = useSearchParams();
  return <RegisterPageContent searchParams={searchParams} />;
}

function RegisterPageContent({ searchParams }: { searchParams: ReturnType<typeof useSearchParams> }) {
  const router = useRouter();
  const [role, setRole] = useState<Role>(undefined);
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const { control, trigger, handleSubmit, setValue, setError, clearErrors, formState: { errors, isSubmitting } } =
    useForm<RegisterFormData>({
      resolver: zodResolver(registerSchema),
      mode: "all",
      defaultValues: { name: "", email: "", password: "", rePassword: "", phone: "", role: (searchParams?.get('role') as Role) || undefined },
    });

  // Handle initial role from search params
  React.useEffect(() => {
    const initialRole = searchParams?.get('role');
    if (initialRole === 'student' || initialRole === 'company') {
      const typedRole = initialRole as 'student' | 'company';
      setRole(typedRole);
      setValue('role', typedRole);
    }
  }, [searchParams, setValue]);

  const handleEmailBlur = async (email: string) => {
    if (!email || (errors as any).email) return;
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
      if (msg.includes("email")) {
        setError("email", { type: "manual", message: response.message });
        if (step === 1) setStep(0);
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
    const fieldsToValidate: (keyof RegisterFormData)[] = ["name", "email", "phone"];
    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep(1);
    else toast.error("Please fix the errors before continuing.");
  };

  const prevStep = () => {
    if (step === 0) setRole(undefined);
    else setStep(s => s - 1);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#020008] flex items-center justify-center p-6 lg:p-0 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 text-left pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-200 h-200 bg-violet-600/5 blur-[120px] rounded-full opacity-50" />
        <div className="absolute bottom-[-10%] left-[-10%] w-150 h-150 bg-cyan-500/5 blur-[100px] rounded-full opacity-30" />
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px' 
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative z-10 w-full h-full lg:min-h-screen flex flex-col lg:flex-row"
      >
        <AnimatePresence mode="wait">
          {!role ? (
            <motion.div 
              key="role-selection-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full flex flex-col items-center justify-center min-h-screen p-6"
            >
              <div className="text-center mb-16 space-y-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4"
                >
                  <span className="w-1 h-1 rounded-full bg-violet-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Start Your Journey</span>
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight">
                  Choose your <br />
                  <span className="bg-linear-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent italic">perspective.</span>
                </h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                <RoleCard 
                  title="Students"
                  description="Build an immutable professional DNA through real-world micro-internships and expert-led tasks."
                  icon={<User size={32} />}
                  onClick={() => { setRole('student'); setValue('role', 'student'); }}
                  accent="violet"
                />
                <RoleCard 
                  title="Companies"
                  description="Scale your productivity by deploying high-impact micro-tasks to a vetted network of elite talent."
                  icon={<Building2 size={32} />}
                  onClick={() => { setRole('company'); setValue('role', 'company'); }}
                  accent="cyan"
                />
              </div>
            </motion.div>
          ) : (
            <>
              {/* Left Column: Form */}
              <motion.div
                key="form-column"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 lg:p-24 overflow-y-auto"
              >
                <div className="w-full max-w-120">
                  <button 
                    onClick={prevStep}
                    className="group flex items-center gap-3 text-slate-500 hover:text-white transition-all mb-12"
                  >
                    <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 transition-all">
                      <ArrowLeft size={16} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Back</span>
                  </button>

                  <div className="flex gap-2 mb-12">
                    {[0, 1].map((i) => (
                      <div 
                        key={i} 
                        className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                          step >= i ? (role === 'company' ? 'bg-cyan-500' : 'bg-violet-500') : 'bg-white/10'
                        }`} 
                      />
                    ))}
                  </div>

                  <div className="mb-10 text-left">
                    <h2 className="text-4xl font-black text-white tracking-tighter mb-3">
                      {step === 0 
                        ? (role === 'company' ? "Register Company" : "Register as Student") 
                        : "Secure Account"}
                    </h2>
                    <p className="text-slate-400 font-medium text-base">
                      {step === 0 
                        ? (role === 'company' 
                            ? "Scale your business with expert micro-tasks." 
                            : "Start building your verified portfolio.") 
                        : "One last step to secure your workspace."}
                    </p>
                  </div>

                  <form onSubmit={step === 0 ? (e) => { e.preventDefault(); nextStep(); } : handleSubmit(onSubmit)} className="space-y-6">
                    <AnimatePresence mode="wait">
                      {step === 0 ? (
                        <motion.div 
                          key="step-0"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-6 text-left"
                        >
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
                                  placeholder={role === 'company' ? 'e.g. Acme Corp' : 'John Doe'} 
                                  className="h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" 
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
                                  placeholder={role === 'company' ? 'contact@company.com' : 'you@example.com'} 
                                  className="h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" 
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
                                <Input 
                                  {...field} 
                                  placeholder="+20 1xxx xxxx xxxx" 
                                  className="h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" 
                                />
                              )}
                            />
                            <FieldError message={errors.phone?.message} />
                          </div>
                          <Button 
                            type="submit"
                            className="w-full h-14 bg-white text-black hover:bg-white/90 font-black uppercase tracking-widest rounded-2xl mt-4"
                          >
                            Continue <ArrowRight size={18} className="ml-2" />
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.div 
                          key="step-1"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-6 text-left"
                        >
                          <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 ml-1">Password</label>
                            <div className="relative">
                              <Controller
                                name="password"
                                control={control}
                                render={({ field }) => (
                                  <Input 
                                    {...field} 
                                    type={showPassword ? "text" : "password"} 
                                    placeholder="Minimum 8 characters" 
                                    className="h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50 pr-12" 
                                  />
                                )}
                              />
                              <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                              >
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
                                <Input 
                                  {...field} 
                                  type={showPassword ? "text" : "password"} 
                                  placeholder="Confirm your password" 
                                  className="h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-700 rounded-2xl focus-visible:ring-violet-500/50" 
                                />
                              )}
                            />
                            <FieldError message={errors.rePassword?.message} />
                          </div>
                          <Button 
                            disabled={isSubmitting}
                            type="submit"
                            className="w-full h-14 bg-violet-600 text-white hover:bg-violet-700 font-black uppercase tracking-widest rounded-2xl mt-4 shadow-lg shadow-violet-500/20"
                          >
                            {isSubmitting ? <Loader2 className="animate-spin" /> : <>Create Account <CheckCircle2 size={18} className="ml-2" /></>}
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                  
                  <div className="mt-8 pt-8 border-t border-white/5 text-center">
                    <p className="text-sm text-slate-500">
                      Already have an account?{" "}
                      <Link href="/login" className="text-white font-bold hover:underline decoration-violet-500 underline-offset-4">
                        Sign in
                      </Link>
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Institutional Identity */}
              <motion.div
                key="institutional-column"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="hidden lg:flex w-1/2 bg-white/2 border-l border-white/5 flex-col items-center justify-center p-24 relative overflow-hidden"
              >
                <div className="absolute inset-0 z-0 opacity-[0.05] grayscale pointer-events-none">
                   <div 
                    className="absolute inset-x-0 bottom-0 h-1/2"
                    style={{
                      maskImage: 'linear-gradient(to top, black, transparent)',
                      WebkitMaskImage: 'linear-gradient(to top, black, transparent)'
                    }}
                  >
                    <CompanyMarquee logos={PARTNER_LOGOS} speed={80} className="scale-150 py-12" />
                  </div>
                </div>

                <div className="relative z-10 w-full max-w-lg space-y-12">
                   <div className="space-y-4">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.4, ease: EASE }}
                      className="p-4 rounded-3xl bg-violet-500/10 border border-violet-500/20 w-fit"
                    >
                      <Sparkles className="text-violet-400" size={32} />
                    </motion.div>
                    <h3 className="text-5xl font-black text-white tracking-tighter leading-none">
                      {role === 'company' 
                        ? <>Deploy your engineering <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-cyan-400">force.</span></>
                        : <>Join the next generation of <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-cyan-400">top talent.</span></>
                      }
                    </h3>
                    <p className="text-xl text-slate-400 leading-relaxed max-w-md">
                      {role === 'company'
                        ? "The most efficient way to scale project output through validated micro-tasks and expert contributors."
                        : "Used by the world's most innovative companies to find, vet, and hire elite students."}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <MetricCard 
                      label={role === 'company' ? "Vetted Students" : "Successful Tasks"} 
                      value={role === 'company' ? "85k+" : "12k+"} 
                      icon={role === 'company' ? <User size={16} /> : <CheckCircle2 size={16} />} 
                    />
                    <MetricCard 
                      label="Global Companies" 
                      value="500+" 
                      icon={<Building2 size={16} />} 
                    />
                  </div>

                  <div className="pt-8 relative group">
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-6 flex items-center gap-4">
                      <div className="h-px flex-1 bg-white/5" />
                      Trusted By
                      <div className="h-px flex-1 bg-white/5" />
                    </div>
                    <div 
                      className="relative overflow-hidden"
                      style={{
                        maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
                      }}
                    >
                      <CompanyMarquee logos={PARTNER_LOGOS} speed={120} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function RoleCard({ title, description, icon, onClick, accent }: { title: string, description: string, icon: React.ReactNode, onClick: () => void, accent: 'violet' | 'cyan' }) {
  const accentClasses = accent === 'violet' ? 'hover:border-violet-500/50 group-hover:bg-violet-500/5 text-violet-400' : 'hover:border-cyan-500/50 group-hover:bg-cyan-500/5 text-cyan-400';
  
  return (
    <motion.button
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`group relative p-10 rounded-3xl bg-white/3 border border-white/10 backdrop-blur-xl text-left transition-all duration-500 ${accentClasses}`}
    >
      <div className={`mb-8 p-4 rounded-2xl bg-white/5 border border-white/10 w-fit transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
        {icon}
      </div>
      <h3 className="text-3xl font-black text-white tracking-tight mb-4 group-hover:translate-x-1 transition-transform">{title}</h3>
      <p className="text-slate-400 leading-relaxed font-medium group-hover:text-slate-300 transition-colors">{description}</p>
      
      <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all -translate-x-2.5 group-hover:translate-x-0">
        Select this role <ArrowRight size={14} />
      </div>
    </motion.button>
  );
}
function MetricCard({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) { return ( <div className="p-6 rounded-3xl bg-white/3 border border-white/10 transition-colors hover:border-white/20"> <div className="flex items-center gap-3 text-white/40 mb-3"> {icon} <span className="text-[10px] font-black uppercase tracking-widest">{label}</span> </div> <div className="text-3xl font-black text-white tracking-tighter">{value}</div> </div> ); }
