"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Briefcase, ChevronLeft, Plus, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/protected-route";
import {
  getExperience as apiGetExperience,
  updateExperience as apiUpdateExperience,
  type ExperiencePayload,
} from "@/services/profile.services";

type ExperienceItem = {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
};

const inputCls = "rounded-2xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20";

export default function ExperiencePage() {
  const [items, setItems] = useState<ExperienceItem[]>([]);
  const [formData, setFormData] = useState({ company: "", position: "", period: "", description: "" });

  useEffect(() => {
    apiGetExperience()
      .then((res) => {
        if (res?.experience) {
          setItems(
            res.experience.map((e: ExperiencePayload) => ({
              id: (e.id ?? crypto.randomUUID()),
              company: e.company ?? "",
              position: e.role ?? "",
              period: [e.startMonth, e.startYear, e.endMonth, e.endYear].filter(Boolean).join(" ") || "",
              description: e.description ?? "",
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  function syncToApi(next: ExperienceItem[]) {
    const payload: ExperiencePayload[] = next.map((item) => ({
      id: item.id,
      company: item.company,
      role: item.position,
      employmentType: "",
      location: "",
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      description: item.description,
      skills: [],
    }));
    apiUpdateExperience(payload).catch(() => {});
  }

  function addItem() {
    if (!formData.company.trim() || !formData.position.trim() || !formData.period.trim()) return;
    const next = [
      {
        id: crypto.randomUUID(),
        company: formData.company.trim(),
        position: formData.position.trim(),
        period: formData.period.trim(),
        description: formData.description.trim(),
      },
      ...items,
    ];
    setItems(next);
    syncToApi(next);
    setFormData({ company: "", position: "", period: "", description: "" });
  }

  function removeItem(id: string) {
    const next = items.filter((entry) => entry.id !== id);
    setItems(next);
    syncToApi(next);
  }

  return (
    <ProtectedRoute requiredRoles={["student"]}>
      <div className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex items-center justify-between gap-4 rounded-[28px] border border-border bg-card px-6 py-6 shadow-sm sm:px-8">
            <div className="flex items-center gap-4">
              <Link href="/student/profile" className="rounded-full border border-border bg-muted/50 p-3 transition hover:bg-muted">
                <ChevronLeft className="h-5 w-5 text-foreground" />
              </Link>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Profile section</p>
                <h1 className="mt-1 text-3xl font-bold text-foreground">Experience</h1>
              </div>
            </div>
            <div className="hidden rounded-2xl bg-primary/10 p-3 sm:block">
              <Briefcase className="h-7 w-7 text-primary" />
            </div>
          </div>

          <section className="rounded-[28px] border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-foreground">Add experience</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <input value={formData.company} onChange={(e) => setFormData((s) => ({ ...s, company: e.target.value }))} placeholder="Company" className={inputCls} />
              <input value={formData.position} onChange={(e) => setFormData((s) => ({ ...s, position: e.target.value }))} placeholder="Position" className={inputCls} />
              <input value={formData.period} onChange={(e) => setFormData((s) => ({ ...s, period: e.target.value }))} placeholder="Period" className={inputCls} />
              <textarea value={formData.description} onChange={(e) => setFormData((s) => ({ ...s, description: e.target.value }))} placeholder="What did you do there?" className={`min-h-28 resize-none ${inputCls} md:col-span-2`} />
            </div>
            <button onClick={addItem} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Save experience
            </button>
          </section>

          <section className="space-y-4">
            {items.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-border bg-muted/30 p-10 text-center text-muted-foreground">No experience entries yet.</div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="rounded-[28px] border border-border bg-card p-6 shadow-sm sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{item.position}</h3>
                      <p className="mt-2 text-base font-semibold text-primary">{item.company}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.period}</p>
                      {item.description ? <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.description}</p> : null}
                    </div>
                    <button onClick={() => removeItem(item.id)} className="rounded-full p-3 text-error transition hover:bg-error/10">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        </div>
      </div>
    </ProtectedRoute>
  );
}
