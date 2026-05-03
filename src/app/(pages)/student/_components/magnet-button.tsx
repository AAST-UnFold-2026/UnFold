"use client";

import { useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { tokens } from "@/lib/design-tokens";

interface MagnetButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  style?: React.CSSProperties;
  type?: "button" | "submit" | "reset";
}

export function MagnetButton({
  children, onClick, className, disabled, style, type = "button",
}: MagnetButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, tokens.motion.easing.spring);
  const sy = useSpring(y, tokens.motion.easing.spring);

  const isTouchDevice =
    typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current || isTouchDevice) return;
      const r = ref.current.getBoundingClientRect();
      x.set((e.clientX - r.left - r.width / 2) * 0.28);
      y.set((e.clientY - r.top - r.height / 2) * 0.28);
    },
    [x, y, isTouchDevice]
  );

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ x: sx, y: sy, ...style }}
      className={cn("relative transition-transform duration-300 active:scale-95", className)}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.button>
  );
}
