"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertTriangle, CheckCircle2, Ban } from "lucide-react";
import { User } from "./data";
import { UserStatus } from "./StatusBadge";

export type ActionType = "approve" | "reject" | "suspend" | "restore";

interface UserActionModalProps {
  user: User | null;
  action: ActionType | null;
  onClose: () => void;
  onConfirm: (userId: string, action: ActionType, reason?: string) => void;
}

const ACTION_CONFIG: Record<
  ActionType,
  {
    title: string;
    description: (name: string) => string;
    confirmLabel: string;
    confirmStyle: string;
    Icon: React.ElementType;
    iconStyle: string;
    showReason: boolean;
  }
> = {
  approve: {
    title: "Approve User",
    description: (n) => `Are you sure you want to approve ${n}? They will gain full access to the platform.`,
    confirmLabel: "Approve",
    confirmStyle: "bg-success hover:bg-success/90 text-white",
    Icon: CheckCircle2,
    iconStyle: "bg-success/20 text-success",
    showReason: false,
  },
  reject: {
    title: "Reject User",
    description: (n) => `You are about to reject ${n}'s account. Please provide a reason below.`,
    confirmLabel: "Reject",
    confirmStyle: "bg-error hover:bg-error/90 text-white",
    Icon: X,
    iconStyle: "bg-error/20 text-error",
    showReason: true,
  },
  suspend: {
    title: "Suspend User",
    description: (n) => `Suspending ${n} will restrict their access. Provide a reason for your records.`,
    confirmLabel: "Suspend",
    confirmStyle: "bg-warning hover:bg-warning/90 text-white",
    Icon: Ban,
    iconStyle: "bg-warning/20 text-warning",
    showReason: true,
  },
  restore: {
    title: "Restore User",
    description: (n) => `This will restore ${n}'s account and grant them access to the platform.`,
    confirmLabel: "Restore",
    confirmStyle: "bg-primary hover:brightness-110 text-white",
    Icon: CheckCircle2,
    iconStyle: "bg-primary/10 text-primary",
    showReason: false,
  },
};

export default function UserActionModal({
  user,
  action,
  onClose,
  onConfirm,
}: UserActionModalProps) {
  const [reason, setReason] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!user || !action) {
      setReason("");
      return;
    }
    if (ACTION_CONFIG[action].showReason) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [user, action]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const open = !!user && !!action;
  const cfg = action ? ACTION_CONFIG[action] : null;

  const handleConfirm = () => {
    if (!user || !action) return;
    onConfirm(user.id, action, reason || undefined);
    setReason("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && cfg && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 32 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="bg-card rounded-2xl shadow-2xl w-full max-w-sm pointer-events-auto overflow-hidden"
              style={{ boxShadow: "0 24px 64px rgba(10,15,30,0.16)" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${cfg.iconStyle}`}>
                    <cfg.Icon size={16} />
                  </div>
                  <p className="text-[14px] font-bold text-foreground">{cfg.title}</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={12} />
                </button>
              </div>

              <div className="px-5 pb-5 space-y-4">
                {/* Description */}
                <div className="p-3 rounded-xl bg-surface-sunken border border-border">
                  <div className="flex items-start gap-2">
                    <AlertTriangle size={13} className="text-warning mt-0.5 shrink-0" />
                    <p className="text-[12px] text-foreground leading-relaxed">
                      {user && cfg.description(user.name)}
                    </p>
                  </div>
                </div>

                {/* Reason textarea */}
                {cfg.showReason && (
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wide">
                      Reason {action === "reject" ? "(required)" : "(optional)"}
                    </label>
                    <textarea
                      ref={inputRef}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder={
                        action === "reject"
                          ? "e.g. Incomplete profile information, missing CV…"
                          : "e.g. Violation of platform terms…"
                      }
                      rows={3}
                      className="w-full px-3 py-2.5 rounded-xl border border-border bg-card text-[12px] text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={onClose}
                    className="flex-1 h-9 rounded-xl border border-border text-[12px] font-semibold text-muted-foreground hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirm}
                    disabled={action === "reject" && !reason.trim()}
                    className={`flex-1 h-9 rounded-xl text-[12px] font-bold transition-all ${cfg.confirmStyle} disabled:opacity-40 disabled:cursor-not-allowed shadow-sm`}
                  >
                    {cfg.confirmLabel}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
