"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { registerSchema } from "@/lib/validation-schema/auth.schema";
import { signUpUser, checkEmail } from "@/services/auth.services";
import {
  User,
  Building2,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  Sparkles,
  Rocket,
  X
} from '@/lib/icons';
import CompanyMarquee from "@/app/(auth)/_components/company-marquee";
import { updateProfile, updateSkills, updateEducation } from "@/services/profile.services";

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

type Role = 'student' | 'company' | undefined;
type RegisterFormData = z.infer<typeof registerSchema>;

const EASE = [0.16, 1, 0.3, 1] as const;

export default function RegisterPage() {
  return (
    <React.Suspense fallback={
      <div className="min-h-screen w-full bg-transparent flex items-center justify-center">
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
  const [skillInput, setSkillInput] = useState("");

  const { control, trigger, handleSubmit, getValues, setValue, setError, clearErrors, formState: { errors, isSubmitting } } =
    useForm<RegisterFormData>({
      resolver: zodResolver(registerSchema),
      mode: "all",
      defaultValues: {
        name: "",
        email: "",
        password: "",
        rePassword: "",
        phone: "",
        role: (searchParams?.get('role') as Role) || undefined,
        title: "",
        location: "",
        linkedin: "",
        github: "",
        bio: "",
        school: "",
        skills: []
      },
    });

  const extractGithubUsername = (url: string) => {
    if (!url) return null;
    const match = url.match(/github\.com\/([^/?#]+)/i);
    return match ? match[1] : null;
  };

  const handleGithubBlur = async (url: string) => {
    const username = extractGithubUsername(url);
    if (!username) return;

    try {
      const response = await fetch(`/api/github/pinned?username=${encodeURIComponent(username)}`);
      const data = await response.json();
      if (data.projects && data.projects.length > 0) {
        setValue("projects", data.projects);
        toast.success(`Automatically imported ${data.projects.length} projects from GitHub!`, {
          description: "They'll be added to your professional profile.",
          duration: 5000,
        });
      }
    } catch (error) {
      console.error("Error fetching GitHub projects:", error);
    }
  };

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
    if (!email || errors.email) return;
    const response = await checkEmail(email);
    if (response.exists) {
      setError("email", { type: "manual", message: "This email is already registered." });
    } else {
      clearErrors("email");
    }
  };

  const handleFinalSubmit = async (data: RegisterFormData) => {
    const response = await signUpUser(data);
    if (response.message === "success") {
      const callbackUrl = searchParams?.get('callbackUrl');
      toast.success(`Welcome to UnFold as a ${data.role}!`);
      router.push(callbackUrl ? `/login?callbackUrl=${callbackUrl}` : "/login");
    } else {
      const msg = response.message?.toLowerCase() || "";
      if (msg.includes("email")) {
        setError("email", { type: "manual", message: response.message });
        setStep(0);
      } else if (msg.includes("password")) {
        setError("password", { type: "manual", message: response.message });
        setStep(1);
      } else if (msg.includes("name")) {
        setError("name", { type: "manual", message: response.message });
        setStep(0);
      } else {
        toast.error(response.message || "An unexpected error occurred.");
      }
    }
  };

  const onSubmit = async (data: RegisterFormData) => {
    // If we are at the Identity step, move to Security
    if (step === 0) {
      setStep(1);
      return;
    }

    // Security Step
    if (step === 1) {
      if (role === 'student') {
        setStep(2);
      } else {
        await handleFinalSubmit(data);
      }
      return;
    }

    // Professional Step
    if (step === 2) {
      setStep(3);
      return;
    }

    // Final Step
    if (step === 3) {
      await handleFinalSubmit(data);
    }
  };

  const nextStep = async () => {
    if (step === 0) {
      const fieldsToValidate: (keyof RegisterFormData)[] = ["name", "email", "phone"];
      const isValid = await trigger(fieldsToValidate);
      if (isValid) setStep(1);
      else toast.error("Please fix the errors before continuing.");
    } else {
      handleSubmit(onSubmit)();
    }
  };

  const prevStep = () => {
    if (step === 0) setRole(undefined);
    else setStep(s => s - 1);
  };

  const skipCurrentStep = () => {
    if (step === 2) setStep(3);
    else if (step === 3) handleFinalSubmit(getValues());
  };

  const totalSteps = role === 'student' ? 4 : 2;

  return (
    <div className="relative min-h-screen w-full bg-transparent flex items-center justify-center p-6 lg:p-0 overflow-hidden">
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
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Start Your Journey</span>
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight font-display">
                  Choose your <br />
                  <span className="bg-linear-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">perspective.</span>
                </h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                <RoleCard
                  title="Students"
                  description="Build an immutable professional DNA through real-world micro-internships and expert-led tasks."
                  icon={<User size={32} />}
                  onClick={() => { setRole('student'); setValue('role', 'student'); }}
                />
                <RoleCard
                  title="Companies"
                  description="Scale your productivity by deploying high-impact micro-tasks to a vetted network of elite students."
                  icon={<Building2 size={32} />}
                  onClick={() => { setRole('company'); setValue('role', 'company'); }}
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
                    className="group flex items-center gap-3 text-zinc-500 hover:text-white transition-all mb-12"
                  >
                    <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-white/20 transition-all">
                      <ArrowLeft size={16} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em]">Back</span>
                  </button>

                  <div className="flex gap-2 mb-12">
                    {Array.from({ length: totalSteps }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-violet-500' : 'bg-white/10'
                          }`}
                      />
                    ))}
                  </div>

                  <div className="mb-10 text-left">
                    <h2 className="text-4xl font-black text-white tracking-tighter mb-3 font-display">
                      {step === 0 && (role === 'company' ? "Register Company" : "Register as Student")}
                      {step === 1 && "Secure Your Account"}
                      {step === 2 && "Personal Information"}
                      {step === 3 && "Academic Details"}
                    </h2>
                    <p className="text-zinc-400 font-medium text-base">
                      {step === 0 && (role === 'company'
                        ? "Scale your business with expert micro-tasks."
                        : "Start building your verified portfolio.")}
                      {step === 1 && "One last step to secure your workspace."}
                      {step === 2 && (
                        <span className="flex items-center gap-2">
                          Optional <span className="w-1 h-1 rounded-full bg-zinc-600" /> Let companies know who you are.
                        </span>
                      )}
                      {step === 3 && (
                        <span className="flex items-center gap-2">
                          Optional <span className="w-1 h-1 rounded-full bg-zinc-600" /> Boost your matching accuracy.
                        </span>
                      )}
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
                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">
                              {role === 'company' ? 'Company Name' : 'Full Name'}
                            </FieldLabel>
                            <Controller
                              name="name"
                              control={control}
                              render={({ field }) => (
                                <Input
                                  {...field}
                                  placeholder={role === 'company' ? 'e.g. Acme Corp' : 'John Doe'}
                                  className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50"
                                />
                              )}
                            />
                            <FieldError className="mt-1 ml-1 font-bold text-red-400">
                              {errors.name?.message}
                            </FieldError>
                          </Field>

                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Email Address</FieldLabel>
                            <Controller
                              name="email"
                              control={control}
                              render={({ field }) => (
                                <Input
                                  {...field}
                                  type="email"
                                  placeholder={role === 'company' ? 'contact@company.com' : 'you@example.com'}
                                  className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50"
                                  onBlur={(e) => {
                                    field.onBlur();
                                    handleEmailBlur(e.target.value);
                                  }}
                                />
                              )}
                            />
                            <FieldError className="mt-1 ml-1 font-bold text-red-400">
                              {errors.email?.message}
                            </FieldError>
                          </Field>

                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Phone Number</FieldLabel>
                            <Controller
                              name="phone"
                              control={control}
                              render={({ field }) => (
                                <Input
                                  {...field}
                                  placeholder="+20 1xxx xxxx xxxx"
                                  className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50"
                                />
                              )}
                            />
                            <FieldError className="mt-1 ml-1 font-bold text-red-400">
                              {errors.phone?.message}
                            </FieldError>
                          </Field>

                          <Button
                            type="submit"
                            className="w-full h-14 bg-white text-black hover:bg-white/90 font-black uppercase tracking-widest rounded-full mt-4"
                          >
                            Continue <ArrowRight size={18} className="ml-2" />
                          </Button>
                        </motion.div>
                      ) : step === 1 ? (
                        <motion.div
                          key="step-1"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-6 text-left"
                        >
                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Password</FieldLabel>
                            <div className="relative">
                              <Controller
                                name="password"
                                control={control}
                                render={({ field }) => (
                                  <Input
                                    {...field}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Minimum 8 characters"
                                    className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50 pr-12"
                                  />
                                )}
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                              >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                              </button>
                            </div>
                            <FieldError className="mt-1 ml-1 font-bold text-red-400">
                              {errors.password?.message}
                            </FieldError>
                          </Field>

                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Confirm Password</FieldLabel>
                            <Controller
                              name="rePassword"
                              control={control}
                              render={({ field }) => (
                                <Input
                                  {...field}
                                  type={showPassword ? "text" : "password"}
                                  placeholder="Confirm your password"
                                  className="h-14 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-2xl focus-visible:ring-violet-500/50"
                                />
                              )}
                            />
                            <FieldError className="mt-1 ml-1 font-bold text-red-400">
                              {errors.rePassword?.message}
                            </FieldError>
                          </Field>
                          <Button
                            type="submit"
                            className="w-full h-14 bg-white text-black hover:bg-white/90 font-black uppercase tracking-widest rounded-full mt-4"
                          >
                            Continue <ArrowRight size={18} className="ml-2" />
                          </Button>
                        </motion.div>
                      ) : step === 2 ? (
                        <motion.div
                          key="step-2"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-6 text-left"
                        >
                          <div className="grid grid-cols-2 gap-4">
                            <Field>
                              <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Professional Title</FieldLabel>
                              <Controller
                                name="title"
                                control={control}
                                render={({ field }) => (
                                  <Input {...field} placeholder="e.g. Frontend Engineer" className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus-visible:ring-violet-500/50" />
                                )}
                              />
                            </Field>
                            <Field>
                              <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Location</FieldLabel>
                              <Controller
                                name="location"
                                control={control}
                                render={({ field }) => (
                                  <Input {...field} placeholder="e.g. Cairo, Egypt" className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus-visible:ring-violet-500/50" />
                                )}
                              />
                            </Field>
                          </div>

                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">LinkedIn URL</FieldLabel>
                            <Controller
                              name="linkedin"
                              control={control}
                              render={({ field }) => (
                                <Input {...field} placeholder="https://linkedin.com/in/username" className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus-visible:ring-violet-500/50" />
                              )}
                            />
                            <FieldError className="mt-1 ml-1 font-bold text-red-400">{errors.linkedin?.message}</FieldError>
                          </Field>

                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">GitHub URL</FieldLabel>
                            <Controller
                              name="github"
                              control={control}
                              render={({ field }) => (
                                <Input 
                                  {...field} 
                                  onBlur={() => {
                                    field.onBlur();
                                    handleGithubBlur(field.value ?? '');
                                  }}
                                  placeholder="https://github.com/username" 
                                  className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus-visible:ring-violet-500/50" 
                                />
                              )}
                            />
                            <FieldError className="mt-1 ml-1 font-bold text-red-400">{errors.github?.message}</FieldError>
                          </Field>

                          <div className="flex flex-col gap-4 mt-4">
                            <Button
                              type="submit"
                              className="w-full h-14 bg-white text-black hover:bg-white/90 font-black uppercase tracking-widest rounded-full mt-4"
                            >
                              Continue <ArrowRight size={18} className="ml-2" />
                            </Button>
                            <button type="button" onClick={skipCurrentStep} className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 hover:text-white transition-colors">
                              Skip for now
                            </button>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="step-3"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="space-y-6 text-left"
                        >
                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">University / School</FieldLabel>
                            <Controller
                              name="school"
                              control={control}
                              render={({ field }) => (
                                <Input {...field} placeholder="e.g. Cairo University" className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus-visible:ring-violet-500/50" />
                              )}
                            />
                          </Field>

                          <Field>
                            <FieldLabel className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 ml-1">Skills</FieldLabel>
                            <Controller
                              name="skills"
                              control={control}
                              render={({ field }) => (
                                <div className="space-y-3">
                                  <div className="flex flex-wrap gap-2 min-h-[40px] p-2 rounded-2xl bg-white/2 border border-white/5">
                                    {(field.value || []).length === 0 && (
                                      <span className="text-zinc-600 text-xs py-1 px-2 italic">No skills added yet...</span>
                                    )}
                                    {(field.value || []).map((skill: string, index: number) => (
                                      <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        key={index}
                                        className="px-3 py-1.5 bg-violet-500/10 border border-violet-500/20 text-violet-400 rounded-xl text-xs font-bold flex items-center gap-2 group hover:border-violet-500/40 transition-colors"
                                      >
                                        {skill}
                                        <button
                                          type="button"
                                          onClick={() => field.onChange(field.value?.filter((_: any, i: number) => i !== index))}
                                          className="text-violet-500/50 hover:text-red-400 transition-colors"
                                        >
                                          <X size={12} />
                                        </button>
                                      </motion.div>
                                    ))}
                                  </div>
                                  <Input
                                    value={skillInput}
                                    onChange={(e) => setSkillInput(e.target.value)}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.preventDefault();
                                        const newSkill = skillInput.trim();
                                        if (newSkill && !field.value?.includes(newSkill)) {
                                          field.onChange([...(field.value || []), newSkill]);
                                          setSkillInput("");
                                        }
                                      }
                                    }}
                                    placeholder="Type skill and press Enter..."
                                    className="h-14 bg-white/5 border-white/10 text-white rounded-2xl focus-visible:ring-violet-500/50"
                                  />
                                </div>
                              )}
                            />
                          </Field>

                          <div className="flex flex-col gap-4 mt-4">
                            <Button disabled={isSubmitting} type="submit" className="w-full h-14 bg-violet-600 text-white hover:bg-violet-700 font-black uppercase tracking-widest rounded-full shadow-lg shadow-violet-500/20">
                              {isSubmitting ? <Loader2 className="animate-spin" /> : <>Create Account <Rocket size={18} className="ml-2" /></>}
                            </Button>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>

                  <div className="mt-8 pt-8 border-t border-white/5 text-center">
                    <p className="text-sm text-zinc-500">
                      Already have an account?{" "}
                      <Link
                        href={searchParams?.get('callbackUrl') ? `/login?callbackUrl=${searchParams.get('callbackUrl')}` : "/login"}
                        className="text-white font-bold hover:underline decoration-violet-500 underline-offset-4"
                      >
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
                className="hidden lg:flex w-1/2 bg-white/2 border-l border-white/5 flex-col items-center justify-center p-24 relative overflow-hidden z-raised"
              >
                <div className="absolute inset-0 z-0 opacity-[0.05] grayscale pointer-events-none">
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2"
                    style={{
                      maskImage: 'linear-gradient(to top, black, transparent)',
                      WebkitMaskImage: 'linear-gradient(to top, black, transparent)'
                    }}
                  >
                    <CompanyMarquee logos={COMPANY_LOGOS} speed={80} className="scale-150 py-12" />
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
                        ? <>Deploy your engineering <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-violet-600">force.</span></>
                        : <>Join the next generation of <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-violet-600">top students.</span></>
                      }
                    </h3>
                    <p className="text-xl text-zinc-400 leading-relaxed max-w-md">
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
                    <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-6 flex items-center gap-4">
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
                      <CompanyMarquee logos={COMPANY_LOGOS} speed={120} />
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

function RoleCard({ title, description, icon, onClick }: { title: string, description: string, icon: React.ReactNode, onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group relative p-10 rounded-3xl bg-white/3 border border-white/10 backdrop-blur-xl text-left transition-all duration-500 hover:border-violet-500/50"
    >
      <div className="mb-8 p-4 rounded-2xl bg-white/5 border border-white/10 w-fit transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 text-violet-400">
        {icon}
      </div>
      <h3 className="text-3xl font-black text-white tracking-tight mb-4 group-hover:translate-x-1 transition-transform">{title}</h3>
      <p className="text-zinc-400 leading-relaxed font-medium group-hover:text-zinc-300 transition-colors">{description}</p>

      <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-all -translate-x-2.5 group-hover:translate-x-0">
        Select this role <ArrowRight size={14} />
      </div>
    </motion.button>
  );
}

function MetricCard({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="p-6 rounded-3xl bg-white/3 border border-white/10 transition-colors hover:border-white/20">
      <div className="flex items-center gap-3 text-white/40 mb-3">
        {icon}
        <span className="text-[10px] font-black uppercase tracking-[0.4em]">{label}</span>
      </div>
      <div className="text-3xl font-black text-white tracking-tighter">{value}</div>
    </div>
  );
}
