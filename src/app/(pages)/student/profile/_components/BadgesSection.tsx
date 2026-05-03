'use client';

import { motion } from 'framer-motion';
import { Award, Code, Star, Zap } from 'lucide-react';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
}

const iconMap: Record<string, any> = {
  award: Award,
  code: Code,
  star: Star,
  zap: Zap,
};

export default function BadgesSection({ badges }: { badges: Badge[] }) {
  if (!badges || badges.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Award className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-bold tracking-tight">Achievements & Badges</h3>
      </div>
      
      <div className="flex flex-wrap gap-4">
        {badges.map((badge, idx) => {
          const Icon = iconMap[badge.icon] || Award;
          return (
            <motion.div
              key={badge.id || idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative flex items-center gap-3 rounded-2xl border border-border bg-card/50 p-4 transition-all hover:bg-card hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <Icon size={24} />
              </div>
              <div>
                <h4 className="font-bold text-foreground">{badge.name}</h4>
                <p className="text-xs text-muted-foreground">{badge.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
