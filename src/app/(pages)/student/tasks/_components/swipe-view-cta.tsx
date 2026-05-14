"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, X as XIcon, ArrowRight } from "@/lib/icons";

const STORAGE_KEY = "unfold:swipe-cta-dismissed:v1";
const CHANGE_EVENT = "unfold:swipe-cta:change";

function read(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribe(notify: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) notify();
  };
  const onCustom = () => notify();
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onCustom);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onCustom);
  };
}

export function SwipeViewCta() {
  const dismissed = useSyncExternalStore(subscribe, read, () => true);

  function handleDismiss(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      /* ignore */
    }
  }

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <motion.div
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative">
              <Link
                href="/student/tasks/swipe"
                className="group relative flex items-center gap-3 overflow-hidden rounded-full border border-primary/30 bg-card/90 py-2 pl-2 pr-12 shadow-[0_20px_50px_-15px_var(--primary)] backdrop-blur-2xl transition-all duration-300 hover:scale-[1.04] hover:border-primary/60"
              >
                <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-primary/15 blur-2xl" />

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary transition group-hover:bg-primary/25">
                  <Flame size={15} />
                </span>

                <div className="flex flex-col">
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground/70">
                    New
                  </span>
                  <span className="-mt-0.5 text-[12px] font-black uppercase tracking-[0.18em] text-foreground">
                    Try Swipe View
                  </span>
                </div>

                <ArrowRight
                  size={14}
                  className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground"
                />
              </Link>

              <button
                type="button"
                aria-label="Dismiss swipe view tip"
                onClick={handleDismiss}
                className="absolute right-3 top-1/2 z-10 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground/60 transition hover:bg-muted hover:text-foreground"
              >
                <XIcon size={12} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
