"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck, Github, Figma, AlignLeft, Loader2, Lock,
  LogIn, RotateCcw, Info, ChevronDown, ChevronUp, ArrowLeft,
  CheckCircle2, AlertTriangle, XCircle, ArrowRight,
  FileText, Layers, Code2, Sparkles, Zap,
  User, LogOut, Settings,
} from "@/lib/icons";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { apiCheckAIStandalone, AICheckResult, AISignal } from "@/services/ai.services";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { UnfoldLogo } from "@/components/unfold-logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logoutUser } from "@/services/auth.services";
import { getDashboardRoute, getProfileRoute, getSettingsRoute } from "@/lib/routes";
import { getProfile, resolveAvatarUrl } from "@/services/profile.services";

// ─── Types ─────────────────────────────────────────────────────────────────────

type ScanMode = "text" | "github" | "figma";

// ─── Topbar ────────────────────────────────────────────────────────────────────

function AICheckerTopbar() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!session?.user) return;
    let cancelled = false;
    getProfile()
      .then((p) => {
        if (cancelled) return;
        const resolved = resolveAvatarUrl(p?.avatarUrl);
        if (resolved) setAvatarUrl(resolved);
      })
      .catch(() => { });
    return () => { cancelled = true; };
  }, [session?.user?.email]);

  const role = session?.user?.role as string | undefined;
  const userName = session?.user?.name ?? "User";
  const initials = userName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2);
  const profileRoute = getProfileRoute(role);
  const settingsRoute = getSettingsRoute(role);
  const dashboardRoute = getDashboardRoute(role);

  const handleSignOut = async () => {
    await logoutUser();
    await signOut({ callbackUrl: "/" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center border-b border-border/50 bg-background/80 backdrop-blur-xl px-4 md:px-6">
      {/* Logo */}
      <Link href="/" className="shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl">
        <UnfoldLogo size={14} className="text-foreground" />
      </Link>

      {/* Page label */}
      <div className="hidden sm:flex items-center gap-2 ml-4">
        <span className="text-border/60">·</span>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 ml-auto">
        <ThemeToggle />

        {status === "authenticated" ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative h-9 w-9 rounded-full overflow-hidden border border-border bg-muted/20 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/50 hover:border-foreground/30 transition-colors"
                aria-label="Open profile menu"
              >
                {avatarUrl ? (
                  <Image src={avatarUrl} alt="Profile" width={36} height={36} unoptimized className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary font-bold text-xs">{initials}</div>
                )}
              </motion.button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-[240px] rounded-2xl border p-2 shadow-overlay backdrop-blur-3xl overflow-hidden"
              style={{
                borderColor: "color-mix(in srgb, var(--border) 80%, transparent)",
                background: "color-mix(in srgb, var(--surface-floating) 90%, var(--background))",
              }}
            >
              {/* User info */}
              <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-border">
                  {avatarUrl ? (
                    <Image src={avatarUrl} alt="Profile" width={36} height={36} unoptimized className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary font-bold text-xs">{initials}</div>
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">{userName}</p>
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">{role ?? "user"}</p>
                </div>
              </div>

              <DropdownMenuSeparator className="mb-1.5 bg-border/50" />

              <div className="space-y-0.5 px-1">
                <DropdownMenuItem asChild className="rounded-xl focus:bg-muted/60 cursor-pointer p-0">
                  <Link href={dashboardRoute} className="flex items-center w-full px-2.5 py-2 gap-3 group">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border text-muted-foreground group-hover:text-foreground transition-colors">
                      <ShieldCheck size={13} />
                    </div>
                    <span className="text-sm font-semibold text-foreground">Dashboard</span>
                    <ArrowRight size={13} className="ml-auto opacity-0 group-hover:opacity-100 transition-all text-muted-foreground" />
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild className="rounded-xl focus:bg-muted/60 cursor-pointer p-0">
                  <Link href={profileRoute} className="flex items-center w-full px-2.5 py-2 gap-3 group">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border text-muted-foreground group-hover:text-foreground transition-colors">
                      <User size={13} />
                    </div>
                    <span className="text-sm font-semibold text-foreground">My Profile</span>
                    <ArrowRight size={13} className="ml-auto opacity-0 group-hover:opacity-100 transition-all text-muted-foreground" />
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild className="rounded-xl focus:bg-muted/60 cursor-pointer p-0">
                  <Link href={settingsRoute} className="flex items-center w-full px-2.5 py-2 gap-3 group">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-background border border-border text-muted-foreground group-hover:text-foreground transition-colors">
                      <Settings size={13} />
                    </div>
                    <span className="text-sm font-semibold text-foreground">Settings</span>
                    <ArrowRight size={13} className="ml-auto opacity-0 group-hover:opacity-100 transition-all text-muted-foreground" />
                  </Link>
                </DropdownMenuItem>
              </div>

              <DropdownMenuSeparator className="my-1.5 bg-border/50" />

              <DropdownMenuItem
                onClick={handleSignOut}
                className="rounded-xl focus:bg-destructive/10 text-destructive focus:text-destructive cursor-pointer p-0"
              >
                <div className="flex items-center w-full px-2.5 py-2 gap-3 group">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-destructive/10 border border-destructive/20 text-destructive group-hover:bg-destructive group-hover:text-destructive-foreground transition-colors">
                    <LogOut size={13} />
                  </div>
                  <span className="text-sm font-bold">Sign Out</span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : status === "unauthenticated" ? (
          <Link href="/login?callbackUrl=/ai-checker">
            <Button size="sm" variant="outline" className="h-8 px-4 gap-1.5 text-xs font-bold rounded-xl">
              <LogIn size={13} aria-hidden="true" />
              Sign in
            </Button>
          </Link>
        ) : null}
      </div>
    </header>
  );
}

// ─── Constants ─────────────────────────────────────────────────────────────────

const MODES: { id: ScanMode; label: string; icon: React.ElementType; placeholder: string; inputType: "textarea" | "input" }[] = [
  {
    id: "text",
    label: "Plain Text",
    icon: AlignLeft,
    placeholder: "Paste any text, essay, code snippet, or written content here to analyze...",
    inputType: "textarea",
  },
  {
    id: "github",
    label: "GitHub",
    icon: Github,
    placeholder: "https://github.com/username/repo",
    inputType: "input",
  },
  {
    id: "figma",
    label: "Figma",
    icon: Figma,
    placeholder: "https://www.figma.com/file/KEY/Your-Design-Name",
    inputType: "input",
  },
];

// ─── Score Ring ────────────────────────────────────────────────────────────────

function ScoreRing({ score, color }: { score: number; color: string }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - score / 100);

  return (
    <div className="relative flex items-center justify-center w-36 h-36">
      {/* Glow */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-30 transition-all duration-700"
        style={{ backgroundColor: color }}
      />
      <svg width="144" height="144" viewBox="0 0 144 144" className="rotate-[-90deg]">
        {/* Track */}
        <circle cx="72" cy="72" r={radius} fill="none" stroke="currentColor" strokeWidth="8"
          className="text-border/30" />
        {/* Progress */}
        <motion.circle
          cx="72" cy="72" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      {/* Number */}
      <div className="absolute flex flex-col items-center">
        <motion.span
          className="text-3xl font-black text-foreground"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {score}%
        </motion.span>
        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground mt-0.5">AI Score</span>
      </div>
    </div>
  );
}

// ─── Signal Row ────────────────────────────────────────────────────────────────

function SignalRow({ signal, index }: { signal: AISignal; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const Icon = signal.verdict === "suspicious" ? XCircle
    : signal.verdict === "human" ? CheckCircle2
      : AlertTriangle;

  const iconColor = signal.verdict === "suspicious" ? "text-error"
    : signal.verdict === "human" ? "text-success"
      : "text-warning";

  const bgColor = signal.verdict === "suspicious" ? "bg-error/5 border-error/20"
    : signal.verdict === "human" ? "bg-success/5 border-success/20"
      : "bg-warning/5 border-warning/20";

  const barColor = signal.verdict === "suspicious" ? "#f87171"
    : signal.verdict === "human" ? "#10b981"
      : "#f59e0b";

  const pct = Math.round(signal.contribution * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn("rounded-xl border p-4 cursor-pointer transition-all", bgColor)}
      onClick={() => setExpanded(v => !v)}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Icon size={16} className={cn("shrink-0", iconColor)} aria-hidden="true" />
          <span className="text-sm font-semibold text-foreground truncate">{signal.signal}</span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {/* Mini bar */}
          <div className="w-16 h-1.5 bg-border/40 rounded-full overflow-hidden hidden sm:block">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: barColor }}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ delay: index * 0.06 + 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] w-10 text-right">
            {pct}%
          </span>
          {expanded ? <ChevronUp size={14} className="text-muted-foreground" /> : <ChevronDown size={14} className="text-muted-foreground" />}
        </div>
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="text-sm text-muted-foreground mt-3 leading-relaxed overflow-hidden"
          >
            {signal.detail}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Result Panel ──────────────────────────────────────────────────────────────

function ResultPanel({ result, onReset }: { result: AICheckResult; onReset: () => void }) {
  const score = result.aiPercentage;
  const color = score < 30 ? "#10b981" : score < 60 ? "#f59e0b" : "#f87171";
  const label = result.label;

  const labelStyles = {
    Low: "border-success/30 bg-success/10 text-success",
    Medium: "border-warning/30 bg-warning/10 text-warning",
    High: "border-error/30 bg-error/10 text-error",
  }[label];

  const meta = result.contentMeta;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
    >
      {/* Score hero */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 p-8 rounded-2xl bg-card border border-border/50">
        <ScoreRing score={score} color={color} />
        <div className="flex-1 space-y-4 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.4em] border", labelStyles)}>
              {label} AI Probability
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.4em] border border-border bg-muted/30 text-muted-foreground">
              {result.method === "ml" ? "ML Analysis" : "Statistical Analysis"}
            </span>
          </div>
          <p className="text-base text-foreground font-medium leading-relaxed">
            {result.reasoning.summary}
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {result.reasoning.conclusion}
          </p>
          {/* Content meta */}
          {meta && (
            <div className="flex flex-wrap gap-4 pt-2">
              {meta.type === 'figma' && (
                <>
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Figma size={12} aria-hidden="true" /> {meta.fileName}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Layers size={12} aria-hidden="true" /> {meta.textLayers} text layers
                  </span>
                </>
              )}
              {meta.type === 'text' && (
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <FileText size={12} aria-hidden="true" /> {meta.wordCount} words analyzed
                </span>
              )}
              {(meta.fileCount || meta.files) && (
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Code2 size={12} aria-hidden="true" />
                  {meta.fileCount || meta.files?.length} file{(meta.fileCount || meta.files?.length || 0) !== 1 ? 's' : ''} scanned
                  {meta.files && meta.files.length > 0 && ` (${meta.files.slice(0, 3).join(', ')}${meta.files.length > 3 ? '…' : ''})`}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Method note */}
      <div className="flex items-start gap-3 px-5 py-4 rounded-xl bg-muted/30 border border-border/40">
        <Info size={14} className="text-muted-foreground mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-sm text-muted-foreground leading-relaxed">{result.reasoning.mlNote}</p>
      </div>

      {/* Signals */}
      {result.reasoning.signals && result.reasoning.signals.length > 0 && (
        <div className="space-y-3">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground px-1">
            Signal Breakdown
          </p>
          <div className="space-y-2">
            {result.reasoning.signals.map((sig, i) => (
              <SignalRow key={sig.signal} signal={sig} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Re-run */}
      <div className="flex justify-center pt-2">
        <Button
          variant="outline"
          onClick={onReset}
          className="h-11 px-6 gap-2.5 border-border text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-all"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Scan something else
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Unauthenticated Gate ──────────────────────────────────────────────────────

function LoginGate() {
  const CALLBACK = "/ai-checker";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center gap-6 py-24 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
        <Lock size={24} className="text-primary" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-black text-foreground tracking-tight">Sign in to use AI Checker</h2>
        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
          AI Checker is free for all UnFold users. Sign in to your account to start scanning content.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link href={`/login?callbackUrl=${CALLBACK}`}>
          <Button className="h-12 px-8 gap-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-[0.2em] text-xs rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
            <LogIn size={16} aria-hidden="true" />
            Sign in
          </Button>
        </Link>
        <Link href={`/register?callbackUrl=${CALLBACK}`}>
          <Button variant="outline" className="h-12 px-8 gap-2.5 font-black uppercase tracking-[0.2em] text-xs rounded-xl transition-all active:scale-[0.98]">
            Create an account
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function AICheckerPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [mode, setMode] = useState<ScanMode>("text");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AICheckResult | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const currentMode = MODES.find(m => m.id === mode)!;

  const handleScan = async () => {
    const trimmed = input.trim();
    if (!trimmed) {
      toast.error("Please enter some content to analyze.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const payload =
        mode === "text" ? { text: trimmed }
          : mode === "github" ? { url: trimmed }
            : { figmaUrl: trimmed };

      const data = await apiCheckAIStandalone(payload);
      setResult(data);
    } catch (err: any) {
      toast.error(err.message || "Analysis failed — please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setInput("");
    setTimeout(() => textareaRef.current?.focus(), 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <AICheckerTopbar />

      {/* Back button — below topbar */}
      <div className="relative z-10 px-4 md:px-8 pt-20">
        <button
          type="button"
          onClick={() => router.back()}
          className="group inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border/50 bg-card/50 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:border-border transition-all duration-200 active:scale-[0.97]"
          aria-label="Go back"
        >
          <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          Back
        </button>
      </div>

      {/* Subtle ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14 space-y-5"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/5 border border-primary/20">
            <ShieldCheck size={14} className="text-primary" aria-hidden="true" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">AI Checker</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-display tracking-[-0.03em] text-foreground leading-[0.95]">
            Detect AI-Generated
            <br />
            <span className="bg-gradient-to-r from-primary to-violet-300 bg-clip-text text-transparent">
              Content
            </span>
          </h1>

          <p className="text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Scan plain text, GitHub repositories, or Figma designs for AI-generated signals.
            Get a score, a breakdown of every signal, and a full reasoning report.
          </p>

          {/* Capability pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              { icon: AlignLeft, label: "Plain text & code" },
              { icon: Github, label: "GitHub repos & gists" },
              { icon: Figma, label: "Figma designs" },
              { icon: Sparkles, label: "ML + statistical analysis" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/40 border border-border/50 text-xs text-muted-foreground">
                <Icon size={11} aria-hidden="true" /> {label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Auth gate */}
        {status === "unauthenticated" ? (
          <LoginGate />
        ) : (
          <AnimatePresence mode="wait">
            {result ? (
              <ResultPanel key="result" result={result} onReset={handleReset} />
            ) : (
              <motion.div
                key="scanner"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                {/* Mode tabs */}
                <div className="flex gap-1 p-1 rounded-xl bg-muted/40 border border-border/50">
                  {MODES.map(m => (
                    <button
                      key={m.id}
                      id={`mode-${m.id}`}
                      onClick={() => { setMode(m.id); setInput(""); }}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all",
                        mode === m.id
                          ? "bg-background text-foreground shadow-sm border border-border/50"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      )}
                    >
                      <m.icon size={15} aria-hidden="true" />
                      <span className="hidden sm:inline">{m.label}</span>
                    </button>
                  ))}
                </div>

                {/* Input area */}
                <div className="relative rounded-2xl border border-border/60 bg-card overflow-hidden focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all duration-300">
                  {currentMode.inputType === "textarea" ? (
                    <textarea
                      ref={textareaRef}
                      id="scan-text-input"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      placeholder={currentMode.placeholder}
                      rows={10}
                      className="w-full resize-none p-6 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 outline-none font-mono leading-relaxed"
                    />
                  ) : (
                    <div className="flex items-center gap-3 px-5 py-4">
                      <currentMode.icon size={18} className="text-muted-foreground shrink-0" aria-hidden="true" />
                      <input
                        id="scan-url-input"
                        type="url"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && !loading && handleScan()}
                        placeholder={currentMode.placeholder}
                        className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 outline-none"
                      />
                    </div>
                  )}

                  {/* Character / word count for text mode */}
                  {mode === "text" && input.length > 0 && (
                    <div className="px-6 pb-3 flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground/60 font-mono">
                        {input.trim().split(/\s+/).filter(Boolean).length} words · {input.length} chars
                      </span>
                      {input.length < 100 && (
                        <span className="text-[10px] text-warning font-semibold">
                          Add more text for accurate results
                        </span>
                      )}
                    </div>
                  )}

                  {/* Figma hint */}
                  {mode === "figma" && (
                    <div className="px-5 pb-4 flex items-start gap-2">
                      <Info size={12} className="text-muted-foreground mt-0.5 shrink-0" aria-hidden="true" />
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        The file must be shared with "Anyone with the link can view". A Figma Access Token must be configured.
                      </p>
                    </div>
                  )}
                </div>

                {/* Scan button */}
                <Button
                  id="scan-button"
                  onClick={handleScan}
                  disabled={loading || !input.trim()}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-[0.2em] text-sm rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50 gap-3"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                      Analyzing content...
                    </>
                  ) : (
                    <>
                      <Zap size={18} aria-hidden="true" />
                      Scan for AI
                      <ArrowRight size={16} aria-hidden="true" />
                    </>
                  )}
                </Button>

                {/* Loading state detail */}
                <AnimatePresence>
                  {loading && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col items-center gap-4 py-8">
                        {/* Animated scan bars */}
                        <div className="flex items-end gap-1.5 h-8">
                          {Array.from({ length: 9 }).map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-1.5 rounded-full bg-primary/60"
                              animate={{ height: ["8px", "32px", "8px"] }}
                              transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.12, ease: "easeInOut" }}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground font-semibold">
                          {mode === "github" ? "Fetching repository files and running analysis..."
                            : mode === "figma" ? "Connecting to Figma API and extracting design content..."
                              : "Running statistical and ML analysis on your text..."}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom info strip */}
                <p className="text-center text-xs text-muted-foreground/60 leading-relaxed">
                  Results combine ML (Groq Llama) and statistical heuristics.
                  <br />
                  No content is stored — analysis runs in real time.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
