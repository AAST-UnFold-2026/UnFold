'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'unfold:pinned-projects';
const EVENT = 'unfold:pinned-projects-change';

function readSet(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((v): v is string => typeof v === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function writeSet(set: Set<string>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    window.dispatchEvent(new CustomEvent(EVENT));
  } catch {}
}

export function usePinnedProjects() {
  const [pinned, setPinned] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    setPinned(readSet());
    const onChange = () => setPinned(readSet());
    window.addEventListener(EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  const isPinned = useCallback((id: string) => pinned.has(id), [pinned]);

  const toggle = useCallback((id: string) => {
    const next = readSet();
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeSet(next);
    setPinned(new Set(next));
  }, []);

  const pin = useCallback((id: string) => {
    const next = readSet();
    next.add(id);
    writeSet(next);
    setPinned(new Set(next));
  }, []);

  const unpin = useCallback((id: string) => {
    const next = readSet();
    next.delete(id);
    writeSet(next);
    setPinned(new Set(next));
  }, []);

  return { pinned, isPinned, toggle, pin, unpin };
}
