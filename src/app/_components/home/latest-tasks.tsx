'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, ArrowUpRight, Star, Banknote } from 'lucide-react';

const TASKS = [
  {
    title: 'Design Landing Page Mockup',
    company: 'Enza Developments',
    location: 'Hurghada, Red Sea',
    time: '55 minutes ago',
    difficulty: 'Moderate',
    match: 98,
    bounty: '$2,500',
    difficultyColor: 'text-amber-400',
  },
  {
    title: 'Mobile App Prototype',
    company: 'Agency',
    location: 'Cairo, Egypt',
    time: '6 hours ago',
    difficulty: 'Moderate',
    match: 94,
    bounty: '$1,800',
    difficultyColor: 'text-amber-400',
  },
  {
    title: 'AI Data Cleaning & Preprocessing',
    company: 'Accenture Middle East',
    location: 'Makkah, Saudi Arabia',
    time: '11 hours ago',
    difficulty: 'Advanced',
    match: 87,
    bounty: '$5,000',
    difficultyColor: 'text-red-400',
  },
  {
    title: 'Database Schema Design',
    company: 'Al Sahraa Group',
    location: 'Dubai, UAE',
    time: '13 hours ago',
    difficulty: 'Advanced',
    match: 92,
    bounty: '$3,200',
    difficultyColor: 'text-red-400',
  },
  {
    title: 'Landing Page UX Redesign Task',
    company: 'Off-Beat',
    location: 'Heliopolis, Cairo',
    time: '14 hours ago',
    difficulty: 'Moderate',
    match: 96,
    bounty: '$1,500',
    difficultyColor: 'text-amber-400',
  },
  {
    title: 'React Component Library',
    company: 'Vodafone Egypt',
    location: 'Cairo, Egypt',
    time: '17 hours ago',
    difficulty: 'Advanced',
    match: 89,
    bounty: '$4,000',
    difficultyColor: 'text-red-400',
  },
];

export default function LatestTasks() {
  return (
    <section className="relative w-full py-32 bg-[#020008]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <div className="text-violet-500 font-bold uppercase tracking-[0.3em] text-[10px]">
              Open Opportunities
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
              Latest Tasks <br /> <span className="text-slate-500">Curated for you.</span>
            </h2>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold transition-all hover:bg-white/10 group">
            Explore All Tasks
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TASKS.map((task, i) => (
            <motion.div
              key={task.title + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="card-premium p-8 group cursor-pointer flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] font-black uppercase tracking-widest">
                    <Star size={12} className="fill-current" />
                    {task.match}% Match
                  </div>
                  <div className={`px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest ${task.difficultyColor}`}>
                    {task.difficulty}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors line-clamp-1">
                  {task.title}
                </h3>
                
                <p className="text-slate-400 font-bold text-sm mb-8 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                  {task.company}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-500 text-xs">
                    <MapPin size={14} className="text-slate-700" />
                    {task.location}
                  </div>
                  <div className="flex items-center gap-2 text-white font-black text-sm">
                    <Banknote size={16} className="text-emerald-500" />
                    {task.bounty}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-slate-600 text-[10px] font-bold uppercase tracking-wider">
                  <Clock size={12} />
                  {task.time}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
