import React from 'react';

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-40 pb-20 px-6 flex flex-col items-center justify-center" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-violet-600/20 blur-[150px] rounded-full" />
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
          Our <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-400 to-cyan-400 italic">Mission.</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed font-medium">
          We are bridging the gap between ambitious students and world-class companies. UnFold is the definitive platform for building verified engineering portfolios through real-world tasks.
        </p>
      </div>
    </main>
  );
}
