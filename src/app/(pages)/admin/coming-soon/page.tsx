"use client";

import React from "react";
import { Lock } from "lucide-react";

export default function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6">
      <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 shadow-lg flex items-center justify-center mb-6 text-primary">
        <Lock size={40} />
      </div>
      <h1 className="text-4xl font-black font-display tracking-tight text-foreground mb-3">Stay Tuned!</h1>
      <p className="text-muted-foreground max-w-md mx-auto font-medium leading-relaxed">
        This feature is currently under development and will be available soon. We're working hard to bring you the best experience!
      </p>
    </div>
  );
}
