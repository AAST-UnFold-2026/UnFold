'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProtectedRoute } from '@/components/layout/protected-route';
import { SmoothPageWrapper } from '@/app/(pages)/_components/smooth-page-wrapper';
import { 
  FolderOpen, 
  Search, 
  Filter, 
  ArrowUpRight, 
  Plus, 
  Sparkles,
  ArrowUpDown
} from '@/lib/icons';
import { getDashboardData, type DashboardProject } from '@/services/dashboard.services';
import { deleteProjectEntry } from '@/services/profile.services';
import { usePinnedProjects } from '@/lib/hooks/use-pinned-projects';
import ProjectCard from '../_components/project-card';
import { playClick, playTick } from '@/utils/audio';
import { cn } from '@/lib/utils';

type SortOption = 'recent' | 'oldest' | 'name' | 'progress';
type StatusFilter = 'all' | 'planning' | 'in-progress' | 'completed' | 'on-hold';

function ProjectsSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-8 md:px-6 lg:px-10 lg:py-12">
      <div className="h-32 w-full animate-pulse rounded-2xl bg-card/40" />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="h-10 w-full animate-pulse rounded-xl bg-card/40 md:w-64" />
        <div className="flex gap-2">
          <div className="h-10 w-24 animate-pulse rounded-xl bg-card/40" />
          <div className="h-10 w-24 animate-pulse rounded-xl bg-card/40" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-64 w-full animate-pulse rounded-2xl bg-card/40" />
        ))}
      </div>
    </div>
  );
}

export default function AllProjectsPage() {
  const [projects, setProjects] = useState<DashboardProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  
  const { isPinned, toggle } = usePinnedProjects();

  const fetchProjects = async () => {
    try {
      const data = await getDashboardData();
      setProjects(data.projects);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) return;
    
    try {
      await deleteProjectEntry(id);
      setProjects(prev => prev.filter(p => p._id !== id));
      playClick();
    } catch (error) {
      console.error('Failed to delete project:', error);
      alert('Failed to delete project. Please try again.');
    }
  };

  const filteredAndSortedProjects = useMemo(() => {
    let result = projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                           (p.topTechnology && p.topTechnology.toLowerCase().includes(search.toLowerCase()));
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    result.sort((a, b) => {
      // Pinned projects always come first
      const aPinned = isPinned(a._id);
      const bPinned = isPinned(b._id);
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;

      switch (sortBy) {
        case 'recent':
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        case 'oldest':
          return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
        case 'name':
          return a.title.localeCompare(b.title);
        case 'progress':
          return b.progress - a.progress;
        default:
          return 0;
      }
    });

    return result;
  }, [projects, search, statusFilter, sortBy, isPinned]);

  if (loading) return <ProjectsSkeleton />;

  return (
    <ProtectedRoute requiredRoles={['student']}>
      <SmoothPageWrapper>
        <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-8 md:px-6 lg:px-10 lg:py-12">
          {/* Header */}
          <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" strokeWidth={2.25} />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60">
                  Portfolio
                </span>
              </div>
              <h1 className="font-display text-4xl font-black tracking-[-0.03em] text-foreground sm:text-5xl">
                My Projects
              </h1>
              <p className="max-w-xl text-sm text-muted-foreground">
                Manage your work, track progress, and showcase your best projects to potential employers.
              </p>
            </div>

            <button
              onClick={() => playClick()}
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-xs font-black uppercase tracking-[0.3em] text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus size={16} strokeWidth={2.5} />
              Add Project
            </button>
          </header>

          {/* Controls */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 w-full rounded-xl border border-border bg-card/40 pl-10 pr-4 text-sm outline-none ring-primary/20 transition-all focus:border-primary/40 focus:ring-4"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
              <div className="flex items-center gap-1 rounded-xl border border-border bg-card/40 p-1">
                {(['all', 'planning', 'in-progress', 'completed', 'on-hold'] as StatusFilter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => { setStatusFilter(f); playTick(); }}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-all",
                      statusFilter === f 
                        ? "bg-primary/10 text-primary" 
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {f === 'all' ? 'All' : f.replace('-', ' ')}
                  </button>
                ))}
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => { setSortBy(e.target.value as SortOption); playTick(); }}
                  className="h-11 appearance-none rounded-xl border border-border bg-card/40 pl-10 pr-8 text-[10px] font-black uppercase tracking-wider text-muted-foreground outline-none transition-all hover:border-primary/40 focus:border-primary/40 md:w-40"
                >
                  <option value="recent">Recent</option>
                  <option value="oldest">Oldest</option>
                  <option value="name">Name</option>
                  <option value="progress">Progress</option>
                </select>
                <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
              </div>
            </div>
          </div>

          {/* Grid */}
          <AnimatePresence mode="popLayout">
            {filteredAndSortedProjects.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredAndSortedProjects.map((project, i) => (
                  <ProjectCard
                    key={project._id}
                    project={project}
                    index={i}
                    isPinned={isPinned(project._id)}
                    onTogglePin={toggle}
                    onDelete={handleDelete}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/20 py-20 text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/40">
                  <FolderOpen className="h-8 w-8 text-muted-foreground/40" />
                </div>
                <h3 className="text-lg font-bold text-foreground">No projects found</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
                <button
                  onClick={() => { setSearch(''); setStatusFilter('all'); playClick(); }}
                  className="mt-6 text-xs font-black uppercase tracking-[0.4em] text-primary hover:underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </SmoothPageWrapper>
    </ProtectedRoute>
  );
}
