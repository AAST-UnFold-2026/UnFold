"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, ChevronLeft, Plus, Trash2 } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import {
  getCourses as apiGetCourses,
  updateCourses as apiUpdateCourses,
  type CoursePayload,
} from "@/services/profile.services";

type CourseItem = {
  id: string;
  title: string;
  provider: string;
  completionDate: string;
  certificateUrl: string;
};

export default function CoursesPage() {
  const [items, setItems] = useState<CourseItem[]>([]);
  const [formData, setFormData] = useState({ title: "", provider: "", completionDate: "", certificateUrl: "" });

  useEffect(() => {
    apiGetCourses()
      .then((res) => {
        if (res?.courses) {
          setItems(
            res.courses.map((c: CoursePayload) => ({
              id: (c.id ?? crypto.randomUUID()),
              title: c.title ?? "",
              provider: c.provider ?? "",
              completionDate: c.completionDate ?? "",
              certificateUrl: c.certificateUrl ?? "",
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  function syncToApi(next: CourseItem[]) {
    const payload: CoursePayload[] = next.map((item) => ({
      id: item.id,
      title: item.title,
      provider: item.provider,
      completionDate: item.completionDate,
      certificateUrl: item.certificateUrl,
    }));
    apiUpdateCourses(payload).catch(() => {});
  }

  function addItem() {
    if (!formData.title.trim() || !formData.provider.trim()) return;
    const next = [
      {
        id: crypto.randomUUID(),
        title: formData.title.trim(),
        provider: formData.provider.trim(),
        completionDate: formData.completionDate,
        certificateUrl: formData.certificateUrl.trim(),
      },
      ...items,
    ];
    setItems(next);
    syncToApi(next);
    setFormData({ title: "", provider: "", completionDate: "", certificateUrl: "" });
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
                <h1 className="mt-1 text-3xl font-bold">Courses</h1>
              </div>
            </div>
            <div className="hidden rounded-2xl bg-white/5 p-3 sm:block">
              <BookOpen className="h-7 w-7 text-violet-300" />
            </div>
          </div>

          <section className="rounded-[28px] border border-violet-200/80 bg-white p-6 shadow-[0_16px_40px_rgba(76,29,149,0.06)] sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">Add course</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <input value={formData.title} onChange={(e) => setFormData((s) => ({ ...s, title: e.target.value }))} placeholder="Course title" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <input value={formData.provider} onChange={(e) => setFormData((s) => ({ ...s, provider: e.target.value }))} placeholder="Provider" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <input type="date" value={formData.completionDate} onChange={(e) => setFormData((s) => ({ ...s, completionDate: e.target.value }))} className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
              <input value={formData.certificateUrl} onChange={(e) => setFormData((s) => ({ ...s, certificateUrl: e.target.value }))} placeholder="Certificate URL (optional)" className="rounded-2xl border border-violet-200 px-4 py-3 outline-none transition focus:border-violet-500" />
            </div>
            <button onClick={addItem} className="mt-5 inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">
              <Plus className="h-4 w-4" />
              Save course
            </button>
          </section>

          <section className="space-y-4">
            {items.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-violet-200 bg-white/80 p-10 text-center text-slate-500">No courses saved yet.</div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="rounded-[28px] border border-violet-200/80 bg-white p-6 shadow-[0_16px_40px_rgba(76,29,149,0.06)] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-base font-semibold text-violet-700">{item.provider}</p>
                      {item.completionDate ? <p className="mt-1 text-sm text-slate-500">Completed: {item.completionDate}</p> : null}
                      {item.certificateUrl ? (
                        <a href={item.certificateUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-violet-600 hover:text-violet-500">
                          Open certificate
                        </a>
                      ) : null}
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