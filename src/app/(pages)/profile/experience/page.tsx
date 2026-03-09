"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Briefcase, ChevronLeft, Plus, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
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
      <div className="min-h-screen bg-[linear-gradient(180deg,#f7f4ff_0%,#ffffff_45%,#faf7ff_100%)] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex items-center justify-between gap-4 rounded-[28px] border border-violet-200/80 bg-slate-950 px-6 py-6 text-white shadow-[0_20px_60px_rgba(76,29,149,0.2)] sm:px-8">
            <div className="flex items-center gap-4">
              <Link href="/profile" className="rounded-full border border-white/15 bg-white/5 p-3 transition hover:bg-white/10">
                <ChevronLeft className="h-5 w-5" />
              </Link>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-200/80">Profile section</p>
                <h1 className="mt-1 text-3xl font-bold">Experience</h1>
              </div>
            </div>
            <div className="hidden rounded-2xl bg-white/5 p-3 sm:block">
              <Briefcase className="h-7 w-7 text-violet-300" />
            </div>
          </div>

          <section className="rounded-[28px] border border-violet-200/80 bg-white p-6 shadow-[0_16px_40px_rgba(76,29,149,0.06)] sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">Add experience</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <input value={formData.company} onChange={(e) => setFormData((s) => ({ ...s, company: e.target.value }))} placeholder="Company" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <input value={formData.position} onChange={(e) => setFormData((s) => ({ ...s, position: e.target.value }))} placeholder="Position" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <input value={formData.period} onChange={(e) => setFormData((s) => ({ ...s, period: e.target.value }))} placeholder="Period" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <textarea value={formData.description} onChange={(e) => setFormData((s) => ({ ...s, description: e.target.value }))} placeholder="What did you do there?" className="min-h-28 rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500 md:col-span-2" />
            </div>
            <button onClick={addItem} className="mt-5 inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">
              <Plus className="h-4 w-4" />
              Save experience
            </button>
          </section>

          <section className="space-y-4">
            {items.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-violet-200 bg-white/80 p-10 text-center text-slate-500">No experience entries yet.</div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="rounded-[28px] border border-violet-200/80 bg-white p-6 shadow-[0_16px_40px_rgba(76,29,149,0.06)] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{item.position}</h3>
                      <p className="mt-2 text-base font-semibold text-violet-700">{item.company}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.period}</p>
                      {item.description ? <p className="mt-4 text-sm leading-6 text-slate-600">{item.description}</p> : null}
                    </div>
                    <button onClick={() => removeItem(item.id)} className="rounded-full bg-red-50 p-3 text-red-600 transition hover:bg-red-100">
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