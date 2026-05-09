"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";

const STORAGE_KEY = "unfold:dismissed-tasks:v1";
const HISTORY_LIMIT = 50;
const CHANGE_EVENT = "unfold:dismissed-tasks:change";

type Action = { kind: "dismiss" | "apply"; id: string };

let cachedSnapshot: string[] = [];
let cachedSerialized = "";

function readStored(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((v): v is string => typeof v === "string");
  } catch {
    return [];
  }
}

function getSnapshot(): string[] {
  if (typeof window === "undefined") return cachedSnapshot;
  const fresh = readStored();
  const serialized = JSON.stringify(fresh);
  if (serialized !== cachedSerialized) {
    cachedSerialized = serialized;
    cachedSnapshot = fresh;
  }
  return cachedSnapshot;
}

function getServerSnapshot(): string[] {
  return [];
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

function writeStored(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    /* quota / private mode — ignore */
  }
}

export function useDismissedTasks() {
  const dismissedIds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const historyRef = useRef<Action[]>([]);

  const dismiss = useCallback((id: string) => {
    const current = readStored();
    if (!current.includes(id)) {
      writeStored([...current, id]);
    }
    historyRef.current.push({ kind: "dismiss", id });
    if (historyRef.current.length > HISTORY_LIMIT) historyRef.current.shift();
  }, []);

  const recordApply = useCallback((id: string) => {
    historyRef.current.push({ kind: "apply", id });
    if (historyRef.current.length > HISTORY_LIMIT) historyRef.current.shift();
  }, []);

  const undo = useCallback((): Action | null => {
    const last = historyRef.current.pop() ?? null;
    if (!last) return null;
    if (last.kind === "dismiss") {
      const current = readStored();
      writeStored(current.filter((x) => x !== last.id));
    }
    return last;
  }, []);

  const reset = useCallback(() => {
    historyRef.current = [];
    writeStored([]);
  }, []);

  const isDismissed = useCallback(
    (id: string) => dismissedIds.includes(id),
    [dismissedIds]
  );

  // hydrated is implicitly true after first client render (useSyncExternalStore
  // returns the server snapshot during SSR and switches to the real one).
  return { dismissedIds, isDismissed, dismiss, recordApply, undo, reset, hydrated: true };
}
