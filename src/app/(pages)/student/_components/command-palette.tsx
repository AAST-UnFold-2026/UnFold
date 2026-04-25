'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, ListTodo, Route, Calendar, User, Settings, ArrowRight, Command } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { playTick, playClick } from '@/utils/audio';

const ACTIONS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/student/dashboard', category: 'Navigation' },
  { id: 'tasks', label: 'Browse Tasks', icon: ListTodo, href: '/student/tasks', category: 'Navigation' },
  { id: 'roadmap', label: 'Career Roadmap', icon: Route, href: '/student/career-roadmap', category: 'Navigation' },
  { id: 'events', label: 'University Events', icon: Calendar, href: '/student/events', category: 'Navigation' },
  { id: 'profile', label: 'My Profile', icon: User, href: '/student/profile', category: 'Settings' },
  { id: 'settings', label: 'Account Settings', icon: Settings, href: '/student/settings', category: 'Settings' },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();

  const filteredActions = ACTIONS.filter((action) =>
    action.label.toLowerCase().includes(query.toLowerCase())
  );

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) playClick();
      return !prev;
    });
  }, []);

  const handleSelect = useCallback((href: string) => {
    playClick();
    router.push(href);
    setIsOpen(false);
    setQuery('');
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
      if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % filteredActions.length);
          playTick();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredActions.length) % filteredActions.length);
          playTick();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (filteredActions[selectedIndex]) {
            handleSelect(filteredActions[selectedIndex].href);
          }
        } else if (e.key === 'Escape') {
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, toggle, filteredActions, selectedIndex, handleSelect]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[100] bg-background/40 backdrop-blur-md"
          />
          <div className="fixed inset-0 z-[101] flex items-start justify-center pt-[15vh]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-[640px] overflow-hidden rounded-[28px] border border-border/60 bg-card/70 shadow-2xl backdrop-blur-3xl"
            >
              <div className="relative flex items-center border-b border-border/40 px-6 py-5">
                <Search className="mr-3 h-5 w-5 text-muted-foreground" />
                <input
                  autoFocus
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-lg font-medium text-foreground placeholder:text-muted-foreground outline-none"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                />
                <div className="flex items-center gap-1 rounded-lg border border-border/50 bg-secondary/30 px-2 py-1 text-[10px] font-bold text-muted-foreground">
                  <Command size={10} />
                  <span>K</span>
                </div>
              </div>

              <div className="max-h-[400px] overflow-auto p-2">
                {filteredActions.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <p className="text-sm font-medium text-muted-foreground">No results found for "{query}"</p>
                  </div>
                ) : (
                  <div className="space-y-4 py-2">
                    {/* Simplified for now, could group by category */}
                    {filteredActions.map((action, i) => (
                      <div
                        key={action.id}
                        onMouseEnter={() => {
                          setSelectedIndex(i);
                          playTick();
                        }}
                        onClick={() => handleSelect(action.href)}
                        className={`flex cursor-pointer items-center gap-4 rounded-2xl px-4 py-3.5 transition-all duration-200 ${
                          selectedIndex === i ? 'bg-primary/10' : 'hover:bg-muted/30'
                        }`}
                      >
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                          selectedIndex === i ? 'border-primary/30 bg-primary/20 text-primary' : 'border-border/40 bg-background/50 text-muted-foreground'
                        }`}>
                          <action.icon size={18} strokeWidth={2} />
                        </div>
                        <div className="flex-1">
                          <p className="text-[14px] font-bold tracking-tight text-foreground">{action.label}</p>
                          <p className="text-[11px] font-medium text-muted-foreground/60">{action.category}</p>
                        </div>
                        {selectedIndex === i && (
                          <motion.div layoutId="arrow" className="text-primary">
                            <ArrowRight size={16} />
                          </motion.div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border/40 bg-secondary/5 px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground/60">
                    <span className="rounded-md border border-border/60 bg-background px-1.5 py-0.5 text-[9px]">ENTER</span>
                    <span>to select</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground/60">
                    <span className="rounded-md border border-border/60 bg-background px-1.5 py-0.5 text-[9px]">↑↓</span>
                    <span>to navigate</span>
                  </div>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/30">
                  UnFold Control
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
