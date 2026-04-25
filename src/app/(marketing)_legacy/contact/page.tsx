import React from 'react';

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-40 pb-20 px-6 flex flex-col items-center justify-center" style={{ backgroundColor: 'var(--marketing-bg)' }}>
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-cyan-600/20 blur-[150px] rounded-full" />
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
          Get in <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-violet-400 italic">Touch.</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed font-medium mb-12">
          Have questions about partnering with us or joining as a student? Our team is ready to help.
        </p>
        <a
          href="mailto:hello@unfold.com"
          className="inline-flex h-14 px-8 rounded-full bg-white text-black font-bold text-sm tracking-widest uppercase items-center justify-center hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Email Us
        </a>
      </div>
    </main>
  );
}
