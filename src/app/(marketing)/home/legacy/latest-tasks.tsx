// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { motion, useScroll, useMotionValue, useSpring, useTransform, animate, PanInfo } from 'framer-motion';
// import Link from 'next/link';
// import Image from 'next/image';
// import { Star, Zap, ChevronLeft, ChevronRight, Sparkles, ArrowRight, MousePointer2, CircleDot, MapPin, Clock } from 'lucide-react';

// interface CardItem {
//   id: number;
//   title: string;
//   company: string;
//   companyLogo: string;
//   location: string;
//   timeAgo: string;
//   status: 'open' | 'closed';
//   accentColor: string;
//   image: string;
//   difficulty: 'beginner' | 'intermediate' | 'advanced';
//   matchPercentage: number;
//   skills: string[];
//   price: string;
//   category: string;
// }

// const cards: CardItem[] = [
//   {
//     id: 1,
//     title: 'Design Landing Page Mockup',
//     company: 'Accenture',
//     companyLogo: '/assets/Accenture_logo.svg',
//     location: 'London, UK',
//     timeAgo: '55m ago',
//     status: 'open',
//     accentColor: '#8B5CF6',
//     image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=100',
//     difficulty: 'intermediate',
//     matchPercentage: 94,
//     skills: ['UI Design', 'Figma', 'Prototyping'],
//     price: '$2.5k',
//     category: 'Design'
//   },
//   {
//     id: 2,
//     title: 'AI Data Cleaning & Training',
//     company: 'AWS',
//     companyLogo: '/assets/Amazon_Web_Services_Logo.svg',
//     location: 'Seattle, US',
//     timeAgo: '2h ago',
//     status: 'open',
//     accentColor: '#3B82F6',
//     image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=100',
//     difficulty: 'advanced',
//     matchPercentage: 88,
//     skills: ['Python', 'PyTorch', 'SQL'],
//     price: '$4.8k',
//     category: 'AI / ML'
//   },
//   {
//     id: 3,
//     title: 'Mobile Banking Experience',
//     company: 'CIB',
//     companyLogo: '/assets/Cib_Logo.svg',
//     location: 'Cairo, EG',
//     timeAgo: '5h ago',
//     status: 'open',
//     accentColor: '#10B981',
//     image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=100',
//     difficulty: 'intermediate',
//     matchPercentage: 91,
//     skills: ['React Native', 'Fintech'],
//     price: '$3.2k',
//     category: 'Mobile'
//   },
//   {
//     id: 4,
//     title: 'Cloud Security Audit',
//     company: 'Google',
//     companyLogo: '/assets/Google_2015_logo.svg',
//     location: 'Mountain View, US',
//     timeAgo: '12h ago',
//     status: 'open',
//     accentColor: '#F59E0B',
//     image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=100',
//     difficulty: 'advanced',
//     matchPercentage: 76,
//     skills: ['GCP', 'Terraform', 'Security'],
//     price: '$6.5k',
//     category: 'Cloud'
//   },
//   {
//     id: 5,
//     title: 'Network Optimization',
//     company: 'Vodafone',
//     companyLogo: '/assets/Vodafone_Logo.svg',
//     location: 'Newbury, UK',
//     timeAgo: '1d ago',
//     status: 'open',
//     accentColor: '#EF4444',
//     image: 'https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&w=1200&q=100',
//     difficulty: 'beginner',
//     matchPercentage: 98,
//     skills: ['5G', 'Python', 'Analysis'],
//     price: '$1.8k',
//     category: 'Network'
//   }
// ];

// export default function LatestTasks() {
//   const [hoveredId, setHoveredId] = useState<number | null>(null);

//   return (
//     <section id="latest-tasks" className="relative w-full py-16 border-t border-white/5 overflow-hidden" style={{ backgroundColor: 'var(--marketing-bg)' }}>
//       {/* Background Orbs */}
//       <div className="absolute top-0 right-[20%] w-[600px] h-[600px] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none" />
//       <div className="absolute bottom-0 left-[10%] w-[600px] h-[600px] bg-cyan-600/5 blur-[120px] rounded-full pointer-events-none" />

//       <div className="max-w-7xl mx-auto px-6 relative z-10">

//         {/* Header - Enterprise Clean */}
//         <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
//           <div className="space-y-4">
//             <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5">
//               <CircleDot size={12} className="text-emerald-500 animate-pulse" />
//               <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Live Feed</span>
//             </div>
//             <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter">
//               Latest Opportunities
//             </h2>
//           </div>
//           <div className="max-w-sm">
//             <p className="text-zinc-200 text-base leading-relaxed">
//               Real-time micro-internships from top engineering teams. Hand-picked based on your verified skill stack.
//             </p>
//           </div>
//         </div>

//         {/* High-Density Feed (Linear/Stripe Style) */}
//         <div className="flex flex-col gap-3">
//           {cards.map((card, idx) => (
//             <motion.div
//               key={card.id}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
//               onMouseEnter={() => {
//                 setHoveredId(card.id);
//                 import('@/utils/audio').then(m => m.playTick());
//               }}
//               onMouseLeave={() => setHoveredId(null)}
//               className="group relative w-full rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col md:flex-row md:items-center justify-between p-6 gap-6"
//             >
//               {/* Dynamic Accent Line */}
//               <div
//                 className="absolute left-0 top-0 bottom-0 w-1 opacity-0 group-hover:opacity-100 transition-all duration-300"
//                 style={{ backgroundColor: card.accentColor }}
//               />

//               {/* Left: Company & Title */}
//               <div className="flex items-center gap-6 md:w-1/3">
//                 <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-2.5 relative shrink-0">
//                   <Image src={card.companyLogo} alt={card.company} fill className="object-contain p-2.5" />
//                 </div>
//                 <div>
//                   <h3 className="text-lg font-bold text-white tracking-tight mb-1">{card.title}</h3>
//                   <div className="flex items-center gap-3 text-sm font-medium text-zinc-300">
//                     <span>{card.company}</span>
//                     <span className="w-1 h-1 rounded-full bg-white/20" />
//                     <span className="flex items-center gap-1"><MapPin size={12} /> {card.location}</span>
//                     <span className="w-1 h-1 rounded-full bg-white/20" />
//                     <span className="flex items-center gap-1"><Clock size={12} /> {card.timeAgo}</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Center: Skills & Match */}
//               <div className="hidden md:flex flex-col gap-3 md:w-1/3">
//                 <div className="flex flex-wrap gap-2">
//                   {card.skills.map(skill => (
//                     <span key={skill} className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10 text-xs font-bold text-white tracking-wider uppercase">
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Right: Meta & CTA */}
//               <div className="flex items-center justify-between md:justify-end gap-12 md:w-1/3 relative">
//                 <div className="flex flex-col items-start md:items-end gap-1">
//                   <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">Budget</span>
//                   <span className="text-xl font-black text-white tracking-tight">{card.price}</span>
//                 </div>

//                 {/* The "Apply" CTA slides in from the right, replacing the chevron */}
//                 <div className="relative w-24 h-10 flex items-center justify-end">
//                   <button
//                     onClick={(e) => { e.stopPropagation(); import('@/utils/audio').then(m => m.playClick()); }}
//                     className="absolute right-0 h-10 px-5 rounded-lg bg-white text-black text-[10px] font-black tracking-widest uppercase flex items-center gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hover:scale-105 active:scale-95 z-10"
//                   >
//                     Apply <ArrowRight size={14} />
//                   </button>

//                   {/* Fallback chevron when not hovered */}
//                   <div className="absolute right-0 opacity-100 group-hover:opacity-0 group-hover:-translate-x-4 transition-all duration-300 text-white/20">
//                     <ChevronRight size={20} />
//                   </div>
//                 </div>
//               </div>

//               {/* Subtle hover glow */}
//               <div
//                 className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 blur-[80px] opacity-0 group-hover:opacity-20 pointer-events-none transition-opacity duration-700"
//                 style={{ backgroundColor: card.accentColor }}
//               />
//             </motion.div>
//           ))}
//         </div>

//         {/* View All */}
//         <div className="mt-16 flex justify-center">
//           <Link href="students/tasks" className="group text-xs font-bold text-zinc-300 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-2">
//             View All Opportunities <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
//           </Link>
//         </div>

//       </div>
//     </section>
//   );
// }
