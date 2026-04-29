import React from 'react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-marketing-bg pt-28 md:pt-40 pb-16 md:pb-24 px-4 md:px-6 flex flex-col items-center justify-center">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-violet-600/20 blur-[120px] md:blur-[150px] rounded-full" />
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black font-display text-white tracking-[-0.04em] mb-4 md:mb-6">
          Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-violet-200">Touch.</span>
        </h1>
        <p className="text-base md:text-xl text-slate-400 leading-relaxed font-medium mb-8 md:mb-12">
          Have questions about joining as a company or joining as a student? Our team is ready to help.
        </p>
        <a
          href="mailto:hello@unfold.com"
          className="inline-flex h-12 md:h-14 px-6 md:px-8 rounded-full bg-white text-marketing-bg font-black text-xs md:text-sm tracking-[0.3em] md:tracking-[0.4em] uppercase items-center justify-center hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Email Us
        </a>
      </div>
    </main>
  );
}
