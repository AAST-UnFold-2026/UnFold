import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

interface MetricCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  delay: number;
}

export default function MetricCard({ label, value, icon: Icon, delay }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className="relative group p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all backdrop-blur-xl"
    >
      <div className="absolute inset-0 bg-linear-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
      <div className="flex items-center gap-4 relative z-10">
        <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-slate-400 group-hover:text-violet-400 transition-colors">
          <Icon size={20} />
        </div>
        <div>
          <p className="text-2xl font-black text-white tracking-tighter">{value}</p>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">{label}</p>
        </div>
      </div>
    </motion.div>
  );
}
