"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Search, 
  Filter, 
  Briefcase, 
  Clock, 
  Target, 
  ChevronRight,
  Sparkles,
  Calendar,
  MapPin,
  CheckCircle2,
  Share2,
  Download,
  MoreHorizontal,
  Bot
} from "lucide-react";
import { apiGetTasks } from "@/services/task.services";
import Link from "next/link";
import Image from "next/image";

export default function BrowseTasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await apiGetTasks({ status: "open" });
        setTasks(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadTasks();
  }, []);

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(filter.toLowerCase()) ||
    t.careerField.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FBF9FF] p-6 lg:p-12 relative overflow-hidden">
      {/* Background Dot Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{
        backgroundImage: 'url("https://framerusercontent.com/images/wGAHOWhVswEtWkOKTJN6s2CW0.svg?width=96&height=96")',
        backgroundRepeat: 'repeat',
        backgroundPosition: 'left top',
        backgroundSize: '14.5px auto'
      }} />

      <div className="max-w-[1000px] mx-auto space-y-12 relative z-10">
        {/* Premium Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#842DFF] p-2.5 rounded-2xl shadow-lg shadow-purple-500/20">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[3px] text-[#842DFF]">Professional Marketplace</span>
            </div>
            <h1 className="text-5xl font-black text-[#3B1473] tracking-tight">
              Explore Opportunities
            </h1>
            <p className="text-[#3B1473]/50 text-lg font-medium max-w-xl">
              Connect with top-tier companies and work on high-impact micro-tasks designed for your growth.
            </p>
          </div>

          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#3B1473]/30 group-focus-within:text-[#842DFF] transition-colors w-5 h-5" />
            <input 
              type="text"
              placeholder="Search by title, skills, or company..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full pl-16 pr-6 py-5 rounded-[28px] bg-white border-2 border-[#842DFF]/5 focus:border-[#842DFF]/20 focus:outline-none transition-all shadow-[0_8px_30px_rgb(0,0,0,0.02)] font-bold text-[#3B1473] placeholder:text-[#3B1473]/20"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
          <div className="bg-[#F2EBFE] p-3 rounded-2xl mr-2">
            <Filter className="text-[#842DFF] w-5 h-5" />
          </div>
          {["All Tasks", "Data Analysis", "Frontend", "Backend", "UI/UX", "AI & ML", "Marketing"].map((f) => (
            <button 
              key={f}
              className={`px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap ${
                f === "All Tasks" 
                ? "bg-[#3B1473] text-white shadow-xl shadow-purple-900/20" 
                : "bg-white text-[#3B1473]/60 border-2 border-[#842DFF]/5 hover:border-[#842DFF]/20 hover:text-[#842DFF]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="flex flex-col items-center gap-8">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="w-full max-w-[860px] h-[274px] rounded-[20px] bg-white border border-[#842DFF]/10 animate-pulse shadow-sm" />
            ))
          ) : filteredTasks.length === 0 ? (
            <div className="w-full max-w-[860px] text-center py-24 bg-white rounded-[40px] border-2 border-dashed border-[#842DFF]/10">
              <Bot className="text-[#842DFF]/20 w-16 h-16 mx-auto mb-6" />
              <h3 className="text-2xl font-black text-[#3B1473]">No matching tasks</h3>
              <p className="text-[#3B1473]/40 font-bold mt-2 uppercase tracking-widest text-xs">Try adjusting your filters</p>
            </div>
          ) : (
            filteredTasks.map((task, idx) => (
              <motion.div
                key={task._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="w-full max-w-[860px] bg-white border border-[#842DFF]/30 rounded-[20px] p-[22px] flex flex-col md:flex-row gap-[24px] relative group hover:shadow-[0_20px_60px_-15px_rgba(132,45,255,0.1)] transition-all duration-500"
              >
                {/* Logo Section */}
                <div className="relative shrink-0">
                  <div className="w-[109px] h-[109px] rounded-full overflow-hidden bg-[#FBF9FF] border border-[#842DFF]/10 flex items-center justify-center p-4">
                    {/* Fallback to initials or a generic logo for now */}
                    <span className="text-3xl font-black text-[#842DFF]">V</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full border border-[#842DFF]/10">
                    <CheckCircle2 className="text-blue-500 w-5 h-5 fill-current" />
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-[24px] font-bold text-[#4F1B99] leading-tight group-hover:text-[#842DFF] transition-colors cursor-pointer">
                        {task.title}
                      </h3>
                      <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-1.5 shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Posted 1 day ago
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-[#3B1473]/40 font-bold text-[13px] mb-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#3B1473]">Valeo</span>
                        <div className="w-1 h-1 rounded-full bg-[#3B1473]/20" />
                        <div className="flex items-center gap-1">
                          <MapPin size={14} className="text-[#842DFF]" />
                          Cairo, Egypt
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-blue-500 bg-blue-50 px-2.5 py-0.5 rounded-md text-[11px] uppercase tracking-tighter">
                        <Clock size={12} />
                        Full Time
                      </div>
                    </div>

                    <p className="text-[#3B1473]/60 text-sm font-medium line-clamp-2 leading-relaxed mb-6">
                      {task.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    {/* Action Buttons */}
                    <div className="flex items-center gap-3">
                      <Link 
                        href={`/student/tasks/${task._id}`}
                        className="bg-[#3B1473] text-white px-8 py-3.5 rounded-[12px] text-xs font-black uppercase tracking-[1px] hover:bg-[#842DFF] transition-all shadow-lg shadow-purple-900/10 active:scale-[0.98]"
                      >
                        Apply For Task
                      </Link>
                      <button className="flex items-center gap-2 bg-[#F2EBFE] text-[#842DFF] px-6 py-3.5 rounded-[12px] text-xs font-black uppercase tracking-[1px] hover:bg-[#842DFF] hover:text-white transition-all active:scale-[0.98]">
                        <Bot size={16} />
                        AI Summarize
                      </button>
                    </div>

                    {/* Secondary Actions */}
                    <div className="flex items-center gap-2">
                      <button className="p-3.5 rounded-[12px] border border-[#842DFF]/10 text-[#3B1473]/40 hover:text-[#842DFF] hover:bg-[#F2EBFE] transition-all">
                        <Share2 size={18} />
                      </button>
                      <button className="p-3.5 rounded-[12px] border border-[#842DFF]/10 text-[#3B1473]/40 hover:text-[#842DFF] hover:bg-[#F2EBFE] transition-all">
                        <Download size={18} />
                      </button>
                      <button className="p-3.5 rounded-[12px] border border-[#842DFF]/10 text-[#3B1473]/40 hover:text-[#842DFF] hover:bg-[#F2EBFE] transition-all">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Pagination/Load More */}
        {!loading && filteredTasks.length > 0 && (
          <div className="flex justify-center pt-8">
            <button className="flex items-center gap-3 px-12 py-5 rounded-[24px] bg-white border-2 border-[#842DFF]/10 text-[#3B1473] font-black uppercase tracking-[2px] text-xs hover:border-[#842DFF] hover:text-[#842DFF] transition-all shadow-sm">
              Load More Tasks
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
