"use client";

import React from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-marketing-bg text-marketing-text selection:bg-violet-500/30 overflow-x-hidden">
      <main className="w-full h-full">
        {children}
      </main>
    </div>
  );
}
