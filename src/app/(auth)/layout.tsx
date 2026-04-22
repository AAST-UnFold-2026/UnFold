"use client";

import React from "react";
import Navbar from "@/components/common/navbar";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {/*
        Auth pages (login, register, forgetPass) get the marketing navbar
        for brand continuity, but no footer — keep the conversion focused.
      */}
      <div className="min-h-screen bg-[#020008] selection:bg-violet-500/30 overflow-x-hidden">
        <main className="w-full h-full">
          {children}
        </main>
      </div>
    </>
  );
}
