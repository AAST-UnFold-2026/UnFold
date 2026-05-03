"use client";

import React from "react";
import { 
  History, 
  MessageSquare, 
  RefreshCw, 
  UserPlus, 
  PlusCircle,
  ExternalLink,
  ChevronRight
} from "@/lib/icons";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAgileStore } from "@/store/agile-store";
import AgileAvatar from "./agile-avatar";

export default function LiveActivitySidebar() {
  const { getProjectActivity, users } = useAgileStore();
  const activity = getProjectActivity();

  const getIcon = (type: string) => {
    switch (type) {
      case 'status_change': return <RefreshCw size={14} className="text-primary" />;
      case 'comment': return <MessageSquare size={14} className="text-emerald-500" />;
      case 'assignment': return <UserPlus size={14} className="text-orange-500" />;
      case 'creation': return <PlusCircle size={14} className="text-purple-500" />;
      default: return <History size={14} />;
    }
  };

  const getRelativeTime = (timestamp: string) => {
    const now = new Date();
    const then = new Date(timestamp);
    const diff = Math.floor((now.getTime() - then.getTime()) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return then.toLocaleDateString();
  };

  return (
    <div className="w-[340px] h-full border-l border-border/40 bg-card/20 backdrop-blur-xl flex flex-col overflow-hidden animate-in slide-in-from-right-4 duration-500">
      <div className="p-6 border-b border-border/40 flex items-center justify-between bg-muted/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <History size={18} />
          </div>
          <h3 className="text-[13px] font-black text-foreground uppercase tracking-[0.2em]">Signal Feed</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Live</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {activity.map((signal) => {
            const user = (users || []).find(u => u.id === signal.userId);
            return (
              <motion.div
                key={signal.id}
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative flex gap-4 group"
              >
                {/* Vertical Connector */}
                <div className="absolute left-4 top-10 bottom-[-32px] w-px bg-border/20 group-last:hidden" />

                <div className="relative z-10 shrink-0">
                  <AgileAvatar user={{ id: signal.userId, name: user?.name || 'User' }} size="sm" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-card border border-border flex items-center justify-center shadow-sm">
                    {getIcon(signal.type)}
                  </div>
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[12px] font-black text-foreground truncate">{user?.name || 'Agent'}</p>
                    <span className="text-[9px] font-bold text-muted-foreground whitespace-nowrap">{getRelativeTime(signal.timestamp)}</span>
                  </div>
                  
                  <div className="p-3 rounded-2xl bg-muted/20 border border-border/40 hover:bg-muted/30 transition-all cursor-pointer">
                    <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">
                      {signal.type === 'status_change' && (
                        <>
                          Moved <span className="font-black text-foreground">{signal.issueKey}</span> to 
                          <span className="ml-1 px-1.5 py-0.5 rounded-lg bg-primary/10 text-primary text-[9px] font-black uppercase">{signal.newValue}</span>
                        </>
                      )}
                      {signal.type === 'comment' && (
                        <>Commented on <span className="font-black text-foreground">{signal.issueKey}</span>: "{signal.newValue}"</>
                      )}
                      {signal.type === 'creation' && (
                        <>Created mission <span className="font-black text-foreground">{signal.issueKey}</span>: {signal.newValue}</>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-[9px] font-black text-primary uppercase tracking-widest flex items-center gap-1 hover:underline">
                      View Details <ChevronRight size={10} />
                    </button>
                    <span className="text-[9px] text-muted-foreground opacity-40">•</span>
                    <button className="text-[9px] font-black text-muted-foreground uppercase tracking-widest hover:text-foreground">Reply</button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="p-4 bg-muted/10 border-t border-border/40">
        <button className="w-full h-10 rounded-xl bg-muted/20 border border-border/50 text-[10px] font-black text-muted-foreground uppercase tracking-widest hover:bg-muted/40 transition-all flex items-center justify-center gap-2">
          View History Archive <ExternalLink size={12} />
        </button>
      </div>
    </div>
  );
}
