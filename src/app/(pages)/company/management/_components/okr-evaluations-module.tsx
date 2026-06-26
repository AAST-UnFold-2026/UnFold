"use client";

import React from "react";
import { BigProject } from "@/services/bigproject.services";
import { Target, Star, Edit3, CheckCircle2, History } from "@/lib/icons";
import { Button } from "@/components/ui/button";

export default function OkrEvaluationsModule({ project }: { project: BigProject }) {
  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-foreground tracking-tight uppercase">Performance & OKRs</h2>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
              Objectives and Evaluations
            </p>
          </div>
          <Button className="bg-emerald-500 text-white hover:bg-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest">
            <Edit3 size={14} className="mr-2" /> New Evaluation
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* OKRs Section */}
          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground flex items-center gap-2">
              <Target size={16} className="text-emerald-500" /> Team OKRs
            </h3>
            
            {[
              {
                obj: "Deliver MVP Beta Release",
                progress: 65,
                krs: [
                  { text: "Complete core user journeys", done: true },
                  { text: "Pass security audit", done: false },
                  { text: "Deploy to staging", done: true }
                ]
              },
              {
                obj: "Establish CI/CD Pipeline",
                progress: 100,
                krs: [
                  { text: "Automate testing", done: true },
                  { text: "Setup auto-deployments", done: true }
                ]
              }
            ].map((okr, i) => (
              <div key={i} className="p-6 rounded-3xl bg-card border border-border space-y-4 relative overflow-hidden">
                {okr.progress === 100 && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 blur-xl rounded-full" />
                )}
                
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-foreground">{okr.obj}</h4>
                  <span className="text-xs font-black text-emerald-500">{okr.progress}%</span>
                </div>
                
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${okr.progress}%` }} />
                </div>

                <div className="space-y-2 pt-2">
                  {okr.krs.map((kr, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center border ${kr.done ? 'bg-emerald-500 text-white border-emerald-500' : 'border-muted-foreground/30 text-transparent'}`}>
                        {kr.done && <CheckCircle2 size={10} strokeWidth={4} />}
                      </div>
                      <span className={kr.done ? "text-foreground" : "text-muted-foreground"}>{kr.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Evaluations Section */}
          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground flex items-center gap-2">
              <Star size={16} className="text-amber-500" /> Recent Evaluations
            </h3>
            
            {[
              { name: "Sarah Chen", role: "Frontend", rating: 4.8, date: "Oct 15", comment: "Excellent progress on the UI implementation. Code is clean and modular. Communication regarding blockers has been proactive." },
              { name: "James Wilson", role: "Backend", rating: 4.2, date: "Oct 14", comment: "Solid API architecture. Needs a bit more focus on writing comprehensive unit tests before merging PRs." }
            ].map((evalItem, i) => (
              <div key={i} className="p-6 rounded-3xl bg-card border border-border space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-foreground">{evalItem.name}</h4>
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">{evalItem.role}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-500/10 text-amber-500 px-2 py-1 rounded-lg">
                    <Star size={12} fill="currentColor" />
                    <span className="text-xs font-black">{evalItem.rating}</span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground italic">"{evalItem.comment}"</p>
                
                <div className="pt-2 flex items-center gap-2 text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
                  <History size={12} /> Evaluated {evalItem.date}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
