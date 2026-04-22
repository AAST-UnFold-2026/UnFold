"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, ChevronLeft, Plus, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import {
  getEducation as apiGetEducation,
  updateEducation as apiUpdateEducation,
  type EducationPayload,
} from "@/services/profile.services";

type EducationItem = {
  id: string;
  institution: string;
  field: string;
  period: string;
  gpa: string;
};

export default function EducationPage() {
  const [items, setItems] = useState<EducationItem[]>([]);
  const [formData, setFormData] = useState({ institution: "", field: "", period: "", gpa: "" });

  useEffect(() => {
    apiGetEducation()
      .then((res) => {
        if (res?.education) {
          setItems(
            res.education.map((e: EducationPayload) => ({
              id: (e.id ?? crypto.randomUUID()),
              institution: e.school ?? "",
              field: [e.degree, e.fieldOfStudy].filter(Boolean).join(", "),
              period: [e.startYear, e.endYear].filter(Boolean).join(" – "),
              gpa: e.grade ?? "",
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  function syncToApi(next: EducationItem[]) {
    const payload: EducationPayload[] = next.map((item) => ({
      id: item.id,
      school: item.institution,
      degree: "",
      fieldOfStudy: item.field,
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      grade: item.gpa,
      activities: "",
      description: "",
      skills: [],
    }));
    apiUpdateEducation(payload).catch(() => {});
  }

  function addItem() {
    if (!formData.institution.trim() || !formData.field.trim() || !formData.period.trim()) return;
    const next = [
      {
        id: crypto.randomUUID(),
        institution: formData.institution.trim(),
        field: formData.field.trim(),
        period: formData.period.trim(),
        gpa: formData.gpa.trim(),
      },
      ...items,
    ];
    setItems(next);
    syncToApi(next);
    setFormData({ institution: "", field: "", period: "", gpa: "" });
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
                <h1 className="mt-1 text-3xl font-bold">Education</h1>
              </div>
            </div>
            <div className="hidden rounded-2xl bg-white/5 p-3 sm:block">
              <BookOpen className="h-7 w-7 text-violet-300" />
            </div>
          </div>

          <section className="rounded-[28px] border border-violet-200/80 bg-white p-6 shadow-[0_16px_40px_rgba(76,29,149,0.06)] sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">Add education</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <input value={formData.institution} onChange={(e) => setFormData((s) => ({ ...s, institution: e.target.value }))} placeholder="Institution" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <input value={formData.field} onChange={(e) => setFormData((s) => ({ ...s, field: e.target.value }))} placeholder="Degree or field of study" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <input value={formData.period} onChange={(e) => setFormData((s) => ({ ...s, period: e.target.value }))} placeholder="Period, e.g. 2022 - 2026" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <input value={formData.gpa} onChange={(e) => setFormData((s) => ({ ...s, gpa: e.target.value }))} placeholder="GPA (optional)" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
            </div>
            <button onClick={addItem} className="mt-5 inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">
              <Plus className="h-4 w-4" />
              Save education
            </button>
          </section>

          <section className="space-y-4">
            {items.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-violet-200 bg-white/80 p-10 text-center text-slate-500">No education entries yet.</div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="rounded-[28px] border border-violet-200/80 bg-white p-6 shadow-[0_16px_40px_rgba(76,29,149,0.06)] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{item.institution}</h3>
                      <p className="mt-2 text-base font-semibold text-violet-700">{item.field}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.period}</p>
                      {item.gpa ? <p className="mt-3 text-sm text-slate-600">GPA: {item.gpa}</p> : null}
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