"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface AgileAvatarProps {
  user?: {
    _id?: string;
    id?: string;
    fullName?: string;
    name?: string;
    firstName?: string;
    avatarUrl?: string;
  } | null;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  xs: "w-5 h-5 text-[8px]",
  sm: "w-6 h-6 text-[10px]",
  md: "w-8 h-8 text-xs",
  lg: "w-10 h-10 text-sm",
};

export default function AgileAvatar({ user, size = "md", className }: AgileAvatarProps) {
  if (!user) {
    return (
      <div 
        className={cn(
          "flex items-center justify-center rounded-full bg-muted text-muted-foreground border-2 border-background",
          sizeMap[size],
          className
        )}
      >
        ?
      </div>
    );
  }

  const nameToUse = (user.fullName || user.firstName || user.name || "User") as string;
  const initials = nameToUse
    .split(" ")
    .map(n => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div 
      className={cn(
        "relative flex items-center justify-center rounded-full overflow-hidden shadow-sm group cursor-pointer ring-1 ring-white/5",
        sizeMap[size],
        className
      )}
    >
      {user.avatarUrl ? (
        <Image
          src={user.avatarUrl}
          alt={nameToUse}
          fill
          unoptimized
          className="object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-bold">
          {initials}
        </div>
      )}
      
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
      
      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-muted/20 text-foreground text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity指标 z-50 whitespace-nowrap font-bold">
        {user.fullName || user.name || "User"}
      </div>
    </div>
  );
}
