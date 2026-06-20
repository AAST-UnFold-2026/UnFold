import React from 'react';
import { fetchAboutData, AboutData } from '@/services/about.services';
import Link from 'next/link';

// --- Reusable UI Components ---

function TerminalWindow({ title, children, className = '' }: { title: string, children: React.ReactNode, className?: string }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-[#161622] overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex items-center px-4 py-3 border-b border-white/5 bg-[#1C1C28]">
        <div className="flex gap-2 mr-4">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex-1 text-center text-xs text-slate-500 font-mono">
          {title}
        </div>
        <div className="w-[44px]" /> {/* Spacer to balance dots */}
      </div>
      {/* Body */}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}

function SectionHeader({ cmd, title }: { cmd: string, title?: string }) {
  return (
    <div className="mb-6 font-mono">
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <span className="text-green-400">$</span>
        <span>{cmd}</span>
      </div>
      {title && <h2 className="text-3xl font-bold text-white tracking-tight">{title}</h2>}
    </div>
  );
}

// --- Main Page Component ---

export default async function AboutPage() {
  const data = await fetchAboutData();

  if (!data) {
    return (
      <div className="min-h-screen bg-[#0D0D12] text-white flex items-center justify-center font-mono">
        Failed to load system data. Please try again.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0D0D12] text-slate-300 font-mono pb-32 pt-32 px-4 md:px-8 selection:bg-green-500/30 selection:text-green-200">
      
      {/* Top Status Pill */}
      <div className="flex justify-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/20 bg-green-500/5 text-xs text-green-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          system online - {data.stats.engineersCount} engineers active
        </div>
      </div>

      {/* Hero / Whoami */}
      <div className="max-w-3xl mx-auto mb-24">
        <TerminalWindow title="UNFOLD - zsh - 80x24">
          <div className="flex flex-col items-center text-center space-y-6 py-4">
            <div className="text-left w-full">
              <span className="text-green-400 mr-2">$</span>
              <span className="text-white">whoami</span>
            </div>
            <h1 className="text-xl md:text-2xl leading-relaxed text-slate-200 font-medium">
              We are a team of software engineers building a bridge between fresh graduates and startups.
            </h1>
            <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed pt-8">
              UnFold connects fresh graduates with companies through real-world micro-internships — built by engineers, for builders.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-6">
              <Link href="/tasks" className="px-6 py-2.5 rounded border border-green-500 bg-green-500 text-black font-bold text-sm hover:bg-green-400 transition-colors">
                ../explore-internships
              </Link>
              <Link href="/contact" className="px-6 py-2.5 rounded border border-white/20 bg-transparent text-white font-medium text-sm hover:bg-white/5 transition-colors">
                learn --more
              </Link>
            </div>
          </div>
        </TerminalWindow>
      </div>

      {/* Mission */}
      <div className="max-w-3xl mx-auto mb-32">
        <SectionHeader cmd="~/about" />
        <TerminalWindow title="mission.txt">
          <div className="space-y-4">
            <div>
              <span className="text-green-400 mr-2">$</span>
              <span className="text-white">cat mission.txt</span>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-slate-300">
              {data.mission}
            </p>
          </div>
        </TerminalWindow>
      </div>

      {/* Engineers */}
      <div className="max-w-6xl mx-auto mb-32">
        <SectionHeader cmd="~/team" title="Meet the Engineers" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.engineers.map((eng, idx) => (
            <TerminalWindow key={idx} title={`founder_0${idx + 1}.json`}>
              <div className="flex flex-col h-full">
                {/* Avatar Icon */}
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white mb-6 ${eng.colorClass}`}>
                  {eng.initials}
                </div>
                
                {/* Details */}
                <div className="space-y-2 mb-6 text-sm">
                  <div><span className="text-slate-500">name:</span> <span className="text-slate-200">{eng.name}</span></div>
                  <div><span className="text-slate-500">role:</span> <span className="text-slate-200">{eng.role}</span></div>
                  <div><span className="text-slate-500">profession:</span> <span className="text-slate-200">{eng.profession}</span></div>
                </div>

                {/* Divider */}
                <div className="border-t border-dashed border-white/10 my-4" />

                {/* Skills */}
                <div className="text-sm">
                  <div className="text-violet-400 mb-2">{'>'} skills</div>
                  <ul className="space-y-1.5 text-slate-400">
                    {eng.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex gap-2">
                        <span className="text-green-400">{'>'}</span> {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TerminalWindow>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="max-w-6xl mx-auto mb-32">
        <SectionHeader cmd="~/status" />
        
        <TerminalWindow title="system-status" className="mb-6">
          <div>
            <span className="text-green-400 mr-2">$</span>
            <span className="text-white">system-status</span>
          </div>
        </TerminalWindow>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Founders */}
          <div className="rounded-xl border border-white/10 bg-[#161622] p-5">
            <div className="text-xs text-slate-500 mb-2">founders</div>
            <div className="text-3xl font-bold text-green-400 mb-4">{data.stats.foundersCount}</div>
            <div className="inline-block px-2 py-0.5 rounded-full border border-green-500/30 text-[10px] text-green-400">stable</div>
          </div>
          {/* Engineers */}
          <div className="rounded-xl border border-white/10 bg-[#161622] p-5">
            <div className="text-xs text-slate-500 mb-2">engineers</div>
            <div className="text-3xl font-bold text-violet-400 mb-4">{data.stats.engineersCount}</div>
            <div className="inline-block px-2 py-0.5 rounded-full border border-green-500/30 text-[10px] text-green-400">stable</div>
          </div>
          {/* Mission */}
          <div className="rounded-xl border border-white/10 bg-[#161622] p-5">
            <div className="text-xs text-slate-500 mb-2">mission</div>
            <div className="text-3xl font-bold text-green-400 mb-4">{data.stats.missionStatus}</div>
            <div className="inline-block px-2 py-0.5 rounded-full border border-green-500/30 text-[10px] text-green-400">running</div>
          </div>
          {/* Innovation */}
          <div className="rounded-xl border border-white/10 bg-[#161622] p-5">
            <div className="text-xs text-slate-500 mb-2">innovation_level</div>
            <div className="text-3xl font-bold text-yellow-400 mb-4">{data.stats.innovationLevel}</div>
            <div className="inline-block px-2 py-0.5 rounded-full border border-green-500/30 text-[10px] text-green-400">running</div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="max-w-6xl mx-auto mb-32">
        <SectionHeader cmd="~/values" title="Core Values" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.values.map((val, idx) => (
            <div key={idx} className="rounded-xl border border-white/10 bg-[#161622] p-6">
              <div className="mb-4 text-sm">
                <span className="text-green-400 mr-2">$</span>
                <span className="text-white">echo &quot;{val.title}&quot;</span>
              </div>
              <p className="text-slate-400 text-sm">{val.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Git Log / Story */}
      <div className="max-w-4xl mx-auto mb-32">
        <SectionHeader cmd="~/story" />
        
        <TerminalWindow title="git log --oneline">
          <div className="mb-8">
            <span className="text-green-400 mr-2">$</span>
            <span className="text-white">git log</span>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
            {data.timeline.map((event, idx) => (
              <div key={idx} className="relative flex items-start gap-6 group">
                <div className="w-3 h-3 rounded-full bg-[#161622] border-2 border-violet-500 absolute left-2 -translate-x-1.5 md:left-1/2 md:-translate-x-1.5 top-1 z-10" />
                
                {/* For layout on desktop, alternate left/right. On mobile, all right. */}
                <div className="hidden md:block w-1/2 pr-12 text-right pt-0.5">
                  {idx % 2 === 0 ? (
                    <>
                      <div className="text-xs text-slate-500 mb-1">commit {String(idx + 1).padStart(2, '0')} - <span className="text-yellow-400">{event.commitHash}</span></div>
                      <h3 className="text-base font-bold text-white mb-2">{event.title}</h3>
                      <p className="text-sm text-slate-400">{event.description}</p>
                    </>
                  ) : null}
                </div>

                <div className="md:hidden flex-1 pl-8">
                  <div className="text-xs text-slate-500 mb-1">commit {String(idx + 1).padStart(2, '0')} - <span className="text-yellow-400">{event.commitHash}</span></div>
                  <h3 className="text-base font-bold text-white mb-2">{event.title}</h3>
                  <p className="text-sm text-slate-400">{event.description}</p>
                </div>

                <div className="hidden md:block w-1/2 pl-12 text-left pt-0.5">
                  {idx % 2 !== 0 ? (
                    <>
                      <div className="text-xs text-slate-500 mb-1">commit {String(idx + 1).padStart(2, '0')} - <span className="text-yellow-400">{event.commitHash}</span></div>
                      <h3 className="text-base font-bold text-white mb-2">{event.title}</h3>
                      <p className="text-sm text-slate-400">{event.description}</p>
                    </>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </TerminalWindow>
      </div>

      {/* Tech Stack */}
      <div className="max-w-4xl mx-auto mb-32">
        <SectionHeader cmd="~/stack" />
        
        <TerminalWindow title="package.json">
          <div className="mb-8">
            <span className="text-green-400 mr-2">$</span>
            <span className="text-white">npm list</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { name: 'React', color: 'text-sky-400' },
              { name: 'Node.js', color: 'text-green-500' },
              { name: 'MongoDB', color: 'text-green-600' },
              { name: 'Express', color: 'text-slate-300' },
              { name: 'Firebase', color: 'text-yellow-500' },
              { name: 'TypeScript', color: 'text-blue-500' }
            ].map(tech => (
              <div key={tech.name} className="px-3 py-1.5 rounded-md border border-white/10 bg-white/[0.02] flex items-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full bg-current ${tech.color}`} />
                <span className="text-slate-300">{tech.name}</span>
              </div>
            ))}
          </div>
        </TerminalWindow>
      </div>

      {/* Future Vision */}
      <div className="max-w-4xl mx-auto mb-32">
        <SectionHeader cmd="~/vision" />
        
        <TerminalWindow title="future.vision">
          <div className="mb-4">
            <span className="text-green-400 mr-2">$</span>
            <span className="text-white">future --vision</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
            {data.futureVision}
          </p>
        </TerminalWindow>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto mb-20">
        <div className="rounded-2xl border border-green-500/20 bg-gradient-to-b from-green-500/[0.05] to-transparent p-12 text-center relative overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] bg-green-500/20 blur-[60px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <div className="text-xs text-slate-500 mb-6 flex items-center justify-center gap-2">
              <span className="text-green-400">$</span> start-journey
            </div>
            <h2 className="text-3xl font-bold text-white mb-8">Ready to explore opportunities?</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/tasks" className="px-6 py-2.5 rounded border border-green-500 bg-green-500 text-black font-bold text-sm hover:bg-green-400 transition-colors">
                [ Explore Internships ]
              </Link>
              <Link href="/contact" className="px-6 py-2.5 rounded border border-white/20 bg-transparent text-white font-medium text-sm hover:bg-white/5 transition-colors">
                [ Learn More ]
              </Link>
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}
