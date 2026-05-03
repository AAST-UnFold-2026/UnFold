"use client";

import React from "react";
import { 
  Code2, 
  GitBranch, 
  GitPullRequest, 
  GitCommit, 
  ExternalLink,
  Github,
  Gitlab,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock
} from "@/lib/icons";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useAgileStore } from "@/store/agile-store";
import { Button } from "@/components/ui/button";

const PROVIDER_ICONS: Record<string, any> = {
  github: Github,
  gitlab: Gitlab,
  bitbucket: Code2,
};

export default function CodeIntegrationView() {
  const { getProjectRepos, getProjectPRs, getProjectCommits } = useAgileStore();

  const repos = getProjectRepos();
  const prs = getProjectPRs();
  const commits = getProjectCommits();

  return (
    <div className="h-full flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Info */}
      <div className="bg-card/30 border border-border/50 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
          <Code2 size={120} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl font-black text-foreground mb-4 flex items-center gap-3">
            Code Integration
            <div className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-[10px] font-black uppercase tracking-widest border border-primary/20">Active</div>
          </h2>
          <p className="text-muted-foreground font-medium leading-relaxed">
            Connect your development workflow to your agile planning. Track pull requests, commits, and branch activity directly within your project workspace.
          </p>
          <div className="flex gap-4 mt-8">
            <Button className="rounded-2xl h-11 px-8 bg-primary font-black text-[11px] uppercase tracking-[0.2em] shadow-lg shadow-primary/20">
              Connect Repository
            </Button>
            <Button variant="outline" className="rounded-2xl h-11 px-8 border-border/50 font-black text-[11px] uppercase tracking-[0.2em] bg-muted/20">
              View Documentation
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Repositories List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em]">Connected Repositories</h3>
            <span className="text-[10px] font-bold text-muted-foreground/40">{repos.length} Repositories</span>
          </div>

          <div className="space-y-4">
            {repos.map((repo) => (
              <motion.div 
                key={repo.id}
                whileHover={{ y: -2 }}
                className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/40 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-5">
                    <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center text-foreground border border-border/50 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                      {React.createElement(PROVIDER_ICONS[repo.provider] || Code2, { size: 24 })}
                    </div>
                    <div>
                      <h4 className="text-[16px] font-black text-foreground mb-1 group-hover:text-primary transition-colors">{repo.name}</h4>
                      <div className="flex items-center gap-4 text-[12px] font-bold text-muted-foreground/60">
                        <span className="flex items-center gap-1.5"><GitBranch size={14} /> {repo.branchCount} branches</span>
                        <span className="flex items-center gap-1.5"><GitCommit size={14} /> {repo.commitCount} commits</span>
                        <span className="flex items-center gap-1.5"><GitPullRequest size={14} /> {repo.activePRCount} active PRs</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-xl"><ExternalLink size={18} /></Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Recent Pull Requests */}
          <div className="space-y-6 pt-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em]">Recent Pull Requests</h3>
              <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest h-8 px-4 rounded-lg">View All</Button>
            </div>

            <div className="bg-card border border-border/50 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border/50 bg-muted/20">
                    <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Pull Request</th>
                    <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center">Status</th>
                    <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest">Linked Issue</th>
                    <th className="px-6 py-4 text-[10px] font-black text-muted-foreground uppercase tracking-widest text-right">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {prs.map((pr) => (
                    <tr key={pr.id} className="hover:bg-muted/10 transition-colors cursor-pointer group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <GitPullRequest size={16} className={cn(
                            pr.status === 'open' ? "text-emerald-500" : 
                            pr.status === 'merged' ? "text-purple-500" : "text-rose-500"
                          )} />
                          <span className="text-[14px] font-bold text-foreground group-hover:text-primary transition-colors">{pr.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest border",
                            pr.status === 'open' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : 
                            pr.status === 'merged' ? "bg-purple-500/10 text-purple-500 border-purple-500/20" : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                          )}>
                            {pr.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[11px] font-black text-primary bg-primary/5 px-2 py-1 rounded border border-primary/10">
                          {pr.issueKey}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-[12px] font-bold text-muted-foreground/60">{new Date(pr.updatedAt).toLocaleDateString()}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Activity */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em]">Latest Commits</h3>
          </div>

          <div className="bg-card border border-border/50 rounded-3xl p-2">
            <div className="space-y-1">
              {commits.map((commit) => (
                <div key={commit.id} className="p-4 rounded-2xl hover:bg-muted/30 transition-all cursor-pointer group">
                  <div className="flex gap-4">
                    <div className="mt-1">
                      <GitCommit size={16} className="text-primary group-hover:rotate-12 transition-transform" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-foreground leading-tight mb-1 truncate">{commit.message}</p>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-muted-foreground/60">
                        <span className="text-primary/70">{commit.hash}</span>
                        <span>•</span>
                        <span>{commit.author.name}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-2 h-10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground">
              View All Commits
            </Button>
          </div>

          {/* Connectivity Status */}
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6">
            <h4 className="text-[11px] font-black text-primary uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <CheckCircle2 size={14} /> Connectivity Status
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-foreground/80">GitHub App</span>
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Connected</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-foreground/80">Webhook Status</span>
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-foreground/80">Last Sync</span>
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center gap-1"><Clock size={10} /> 2m ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
