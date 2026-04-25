"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  variant?: "navbar" | "ghost";
};

export function ThemeToggle({ variant = "navbar" }: Props) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);


  const isDark = resolvedTheme === "dark";

  if (!mounted) {
    return (
      <div
        aria-hidden
        className="w-10 h-10 rounded-full"
        style={{ background: "transparent" }}
      />
    );
  }

  const handleToggle = () => setTheme(isDark ? "light" : "dark");

  if (variant === "ghost") {
    return (
      <button
        onClick={handleToggle}
        aria-label="Toggle theme"
        className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <Sun size={18} strokeWidth={1.75} />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <Moon size={18} strokeWidth={1.75} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    );
  }

  // Navbar variant — Vercel sliding pill switch
  return (
    <button
      onClick={handleToggle}
      aria-label="Toggle theme"
      className="relative flex items-center w-[54px] h-[28px] rounded-full border border-border/80 bg-muted/30 p-[2px] cursor-pointer transition-colors hover:bg-muted/50 outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      <div className="absolute inset-0 flex justify-between items-center px-[7px] pointer-events-none">
        <Sun size={12} strokeWidth={2.5} className={cn("transition-colors", isDark ? "text-muted-foreground/40" : "opacity-0")} />
        <Moon size={12} strokeWidth={2.5} className={cn("transition-colors", isDark ? "opacity-0" : "text-muted-foreground/40")} />
      </div>
      <motion.div
        initial={false}
        animate={{ x: isDark ? 26 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        className="w-6 h-6 rounded-full bg-background border border-border/50 shadow-sm flex items-center justify-center z-10"
      >
        {isDark ? <Moon size={12} strokeWidth={2.5} className="text-foreground" /> : <Sun size={12} strokeWidth={2.5} className="text-foreground" />}
      </motion.div>
    </button>
  );
}
