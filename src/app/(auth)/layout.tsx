"use client";

import React from "react";
import { Toaster } from "sonner";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#000000] selection:bg-violet-500/30 overflow-x-hidden">
      {/* 
        This layout is used for login, register, and forgetPass.
        We deliberately do NOT include the global Navbar or UnfoldFooter here 
        to maintain a focused conversion environment and prevent layout shifts.
      */}
      <main className="w-full h-full">
        {children}
      </main>
      <Toaster position="top-center" richColors />
    </div>
  );
}
