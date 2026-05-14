"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X as XIcon,
  Heart,
  RotateCcw,
  Sparkles,
  Loader2,
  ArrowLeft,
  Flame,
} from "@/lib/icons";
import { toast } from "sonner";
import Link from "next/link";
import { apiGetTasks } from "@/services/task.services";
import { resolveAvatarUrl } from "@/services/profile.services";
import { ApplicationModal } from "../../../_components/application-modal";
import { cn } from "@/lib/utils";
import { useDismissedTasks } from "./use-dismissed-tasks";
import { SwipeCard } from "./swipe-card";
import type { RawSwipeTask, SwipeTask } from "./types";

const ACCENTS = ["#A78BFA", "#60A5FA", "#34D399", "#FB7185", "#FBBF24"];

function deriveLevel(pts?: number): SwipeTask["level"] {
  if ((pts ?? 0) >= 8) return "Hard";
  if ((pts ?? 0) >= 3) return "Medium";
  return "Easy";
}

function mapRaw(t: RawSwipeTask, i: number): SwipeTask {
  const company = t.companyId
    ? `${t.companyId.firstName ?? ""} ${t.companyId.lastName ?? ""}`.trim()
    : t.companyName ?? "Company";
  const initials = company
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .filter(Boolean)
    .join("")
    .toUpperCase();
  const rawAvatarUrl = typeof t.companyId === "object" ? t.companyId?.avatarUrl : undefined;
  const logoUrl = resolveAvatarUrl(rawAvatarUrl) || undefined;
  return {
    id: t._id,
    title: t.title,
    company: company || "Company",
    companyInitials: initials,
    accentColor: ACCENTS[i % ACCENTS.length],
    location: t.location ?? "Remote",
    category: t.careerField ?? "General",
    level: deriveLevel(t.storyPoints),
    postedTime: t.createdAt
      ? new Date(t.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
      : "—",
    description: t.description ?? "",
    skills: t.tags ?? [],
    applicants: t.applicantsCount ?? 0,
    deadline: t.deadline
      ? new Date(t.deadline).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
      : "1 Week",
    logoUrl,
    customFields: t.customFields ?? [],
  };
}

type DeckState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | {
      kind: "ready";
      tasks: SwipeTask[];
      nextPage: number;
      hasMore: boolean;
      /** Total tasks in the catalog (across all pages, before any local filtering). */
      catalogTotal: number;
      /** How many tasks were already dismissed before this session started. */
      preDismissedCount: number;
    };

const VISIBLE = 3;
const PAGE_SIZE = 50;
const PREFETCH_THRESHOLD = 10;

export function SwipeDeck() {
  const [state, setState] = useState<DeckState>({ kind: "loading" });
  const [cursor, setCursor] = useState(0);
  const { dismissedIds, dismiss, recordApply, undo, reset, hydrated } = useDismissedTasks();

  const [pendingApply, setPendingApply] = useState<SwipeTask | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const fetchInFlightRef = React.useRef(false);

  async function fetchInitial(excludedIds: string[]) {
    if (fetchInFlightRef.current) return;
    fetchInFlightRef.current = true;
    setState({ kind: "loading" });
    try {
      const response = await apiGetTasks({ limit: PAGE_SIZE, page: 1, sort: "newest" });
      const raw = (response?.tasks ?? []) as RawSwipeTask[];
      const totalPages = Number(response?.pagination?.pages ?? 1);
      const catalogTotal = Number(response?.pagination?.total ?? raw.length);
      const excluded = new Set(excludedIds);
      const mapped = raw.filter((t) => !excluded.has(t._id)).map(mapRaw);
      setState({
        kind: "ready",
        tasks: mapped,
        nextPage: 2,
        hasMore: totalPages > 1,
        catalogTotal,
        preDismissedCount: excludedIds.length,
      });
      setCursor(0);
    } catch (err) {
      setState({
        kind: "error",
        message: err instanceof Error ? err.message : "Failed to load tasks",
      });
    } finally {
      fetchInFlightRef.current = false;
    }
  }

  async function fetchMore() {
    if (state.kind !== "ready" || !state.hasMore || loadingMore || fetchInFlightRef.current) return;
    fetchInFlightRef.current = true;
    setLoadingMore(true);
    const pageToFetch = state.nextPage;
    const existingIds = new Set(state.tasks.map((t) => t.id));
    const excluded = new Set([...existingIds, ...dismissedIds]);
    try {
      const response = await apiGetTasks({ limit: PAGE_SIZE, page: pageToFetch, sort: "newest" });
      const raw = (response?.tasks ?? []) as RawSwipeTask[];
      const totalPages = Number(response?.pagination?.pages ?? pageToFetch);
      const newOnes = raw
        .filter((t) => !excluded.has(t._id))
        .map((t, i) => mapRaw(t, state.tasks.length + i));
      setState((prev) =>
        prev.kind === "ready"
          ? {
              kind: "ready",
              tasks: [...prev.tasks, ...newOnes],
              nextPage: pageToFetch + 1,
              hasMore: pageToFetch < totalPages,
              catalogTotal: prev.catalogTotal,
              preDismissedCount: prev.preDismissedCount,
            }
          : prev
      );
    } catch {
      /* swallow — we still have current cards to swipe through */
    } finally {
      setLoadingMore(false);
      fetchInFlightRef.current = false;
    }
  }

  // Fetch once on mount. Snapshot dismissedIds after hydration so we honor
  // localStorage-backed dismissals, but still avoid re-shuffling every time
  // we dismiss a card.
  const initialFetchRef = React.useRef(false);
  const initialDismissedRef = React.useRef<string[] | null>(null);
  useEffect(() => {
    if (hydrated && initialDismissedRef.current === null) {
      initialDismissedRef.current = dismissedIds;
    }
  }, [hydrated, dismissedIds]);
  useEffect(() => {
    if (!initialFetchRef.current && hydrated && initialDismissedRef.current !== null) {
      initialFetchRef.current = true;
      fetchInitial(initialDismissedRef.current);
    }
  }, [hydrated, dismissedIds]);

  const tasks = state.kind === "ready" ? state.tasks : [];
  const stack = tasks.slice(cursor, cursor + VISIBLE);
  const top = stack[0];
  const remainingCount = Math.max(0, tasks.length - cursor);
  // Real count across the whole catalog: total - pre-existing dismissals - cards we've moved past this session.
  const catalogRemaining =
    state.kind === "ready"
      ? Math.max(0, state.catalogTotal - state.preDismissedCount - cursor)
      : 0;

  // Auto-prefetch the next page when the deck is running low. fetchMore is
  // safe to call repeatedly — the in-flight ref guard inside it prevents dupes.
  useEffect(() => {
    if (
      state.kind === "ready" &&
      state.hasMore &&
      !loadingMore &&
      remainingCount <= PREFETCH_THRESHOLD
    ) {
      fetchMore();
    }
    // fetchMore intentionally omitted: it's recreated each render but guarded internally.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, remainingCount, loadingMore]);

  const undoActionHistoryRef = React.useRef<Array<"dismiss" | "apply">>([]);

  function handleSwipe(direction: "left" | "right") {
    if (!top) return;
    if (direction === "right") {
      setPendingApply(top);
    } else {
      dismiss(top.id);
      undoActionHistoryRef.current.push("dismiss");
      setCursor((c) => c + 1);
    }
  }

  function handleUndo() {
    const lastAction = undoActionHistoryRef.current.pop();
    if (!lastAction) {
      toast.message("Nothing to undo");
      return;
    }

    const last = undo();
    if (!last) {
      undoActionHistoryRef.current.push(lastAction);
      toast.message("Nothing to undo");
      return;
    }

    if (lastAction === "dismiss") {
      setCursor((c) => Math.max(0, c - 1));
      return;
    }

    toast.message("Applied tasks can't be returned to the deck");
  }

  function handleApplySuccess() {
    if (!pendingApply) return;
    recordApply(pendingApply.id);
    undoActionHistoryRef.current.push("apply");
    setPendingApply(null);
    setCursor((c) => c + 1);
  }

  function handleApplyCancel() {
    setPendingApply(null);
  }

  // Keyboard shortcuts — keep latest handlers in a ref so the listener mounts once.
  type KeyHandlers = { swipe: typeof handleSwipe; undo: typeof handleUndo; blocked: boolean };
  const keyHandlersRef = React.useRef<KeyHandlers>({
    swipe: handleSwipe,
    undo: handleUndo,
    blocked: false,
  });
  useEffect(() => {
    keyHandlersRef.current = { swipe: handleSwipe, undo: handleUndo, blocked: !!pendingApply };
  });
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const { swipe, undo: undoFn, blocked } = keyHandlersRef.current;
      if (blocked) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        swipe("left");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        swipe("right");
      } else if (e.key === "z" || e.key === "Z") {
        e.preventDefault();
        undoFn();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!hydrated || state.kind === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        <Loader2 size={32} className="animate-spin text-primary" />
        <p className="mt-4 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
          Shuffling the deck
        </p>
      </div>
    );
  }

  if (state.kind === "error") {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        <p className="text-base font-bold text-foreground">{state.message}</p>
        <button
          onClick={() => fetchInitial(dismissedIds)}
          className="mt-4 rounded-2xl bg-primary px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.25em] text-primary-foreground shadow-lg shadow-primary/20 transition hover:scale-105"
        >
          Retry
        </button>
      </div>
    );
  }

  const isEmpty = stack.length === 0;
  const isFetchingMore = isEmpty && loadingMore;

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      {/* Card stage */}
      <div
        className="relative mx-auto h-[640px] w-full"
        style={{ perspective: 1200 }}
      >
        <AnimatePresence>
          {!isEmpty &&
            stack.map((task, idx) => (
              <SwipeCard
                key={task.id}
                task={task}
                depth={idx}
                isTop={idx === 0}
                onSwipe={handleSwipe}
              />
            ))}
        </AnimatePresence>

        {isEmpty && isFetchingMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-[36px] border border-dashed border-border bg-card/40 p-10 text-center"
          >
            <Loader2 size={28} className="animate-spin text-primary" />
            <p className="mt-4 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
              Loading more
            </p>
          </motion.div>
        )}

        {isEmpty && !isFetchingMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-[36px] border border-dashed border-border bg-card/40 p-10 text-center"
          >
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-muted text-primary">
              <Sparkles size={26} />
            </div>
            <h3 className="text-2xl font-black tracking-tight text-foreground">
              You&apos;ve seen everything
            </h3>
            <p className="mt-2 max-w-xs text-sm font-medium text-muted-foreground">
              Reset your skipped tasks to start over, or head back to the full list.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  reset();
                  fetchInitial([]);
                }}
                className="flex items-center gap-2 rounded-2xl bg-primary px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.25em] text-primary-foreground shadow-lg shadow-primary/20 transition hover:scale-105 active:scale-95"
              >
                <RotateCcw size={13} /> Reset deck
              </button>
              <Link
                href="/student/tasks"
                className="flex items-center gap-2 rounded-2xl border border-border bg-muted px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.25em] text-foreground transition hover:bg-muted/60"
              >
                <ArrowLeft size={13} /> All Tasks
              </Link>
            </div>
          </motion.div>
        )}
      </div>

      {/* Action buttons */}
      <div className="mt-10 flex items-center justify-center gap-5">
        <ActionButton
          label="Pass"
          variant="pass"
          disabled={isEmpty}
          onClick={() => handleSwipe("left")}
        >
          <XIcon size={22} strokeWidth={2.5} />
        </ActionButton>

        <ActionButton
          label="Undo"
          variant="ghost"
          size="sm"
          onClick={handleUndo}
        >
          <RotateCcw size={16} strokeWidth={2.5} />
        </ActionButton>

        <ActionButton
          label="Apply"
          variant="apply"
          disabled={isEmpty}
          onClick={() => handleSwipe("right")}
        >
          <Heart size={22} strokeWidth={2.5} />
        </ActionButton>
      </div>

      {/* Helper hint */}
      <p className="mt-5 text-center text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">
        Swipe • Drag • <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted text-foreground/60">←</kbd>
        <span className="mx-1.5">/</span>
        <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted text-foreground/60">→</kbd>
        <span className="mx-1.5">·</span>
        <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted text-foreground/60">Z</kbd> Undo
      </p>

      {/* Deck progress */}
      {!isEmpty && (
        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
          {loadingMore ? (
            <>
              <Loader2 size={11} className="animate-spin text-primary" />
              <span>Loading more</span>
            </>
          ) : (
            <>
              <Flame size={11} className="text-primary" />
              <span>
                {catalogRemaining} {catalogRemaining === 1 ? "task" : "tasks"} left
              </span>
            </>
          )}
        </div>
      )}

      {/* Application modal */}
      {pendingApply && (
        <ApplicationModal
          taskId={pendingApply.id}
          taskTitle={pendingApply.title}
          companyName={pendingApply.company}
          logoUrl={pendingApply.logoUrl}
          customFields={pendingApply.customFields}
          isOpen
          onClose={handleApplyCancel}
          onSuccess={handleApplySuccess}
        />
      )}
    </div>
  );
}

interface ActionButtonProps {
  children: React.ReactNode;
  label: string;
  variant: "pass" | "apply" | "ghost";
  size?: "sm" | "md";
  disabled?: boolean;
  onClick: () => void;
}

function ActionButton({
  children,
  label,
  variant,
  size = "md",
  disabled,
  onClick,
}: ActionButtonProps) {
  const dimensions =
    size === "sm" ? "h-12 w-12 rounded-2xl" : "h-16 w-16 rounded-[22px]";
  const variantCls =
    variant === "pass"
      ? "border-error/30 bg-error/10 text-error hover:bg-error/20 hover:border-error/50 hover:shadow-[0_10px_30px_-10px_rgba(239,68,68,0.5)]"
      : variant === "apply"
      ? "border-primary/30 bg-primary/15 text-primary hover:bg-primary/25 hover:border-primary/60 hover:shadow-[0_10px_30px_-10px_var(--primary)]"
      : "border-border bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/70";

  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.08 }}
      whileTap={{ scale: disabled ? 1 : 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "flex items-center justify-center border transition-all duration-300",
        dimensions,
        variantCls,
        disabled && "cursor-not-allowed opacity-40"
      )}
    >
      {children}
    </motion.button>
  );
}
