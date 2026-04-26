"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, ChevronLeft, Plus, Trash2 } from '@/lib/icons';
import { ProtectedRoute } from "@/components/layout/protected-route";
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

const inputCls = "rounded-2xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20";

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
      <div className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-6 shadow-elevated sm:px-8">
            <div className="flex items-center gap-4">
              <Link href="/student/profile" className="rounded-full border border-border bg-muted/50 p-3 transition hover:bg-muted">
                <ChevronLeft className="h-5 w-5 text-foreground" />
              </Link>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Profile section</p>
                <h1 className="mt-1 text-3xl font-bold text-foreground">Courses</h1>
              </div>
            </div>
            <div className="hidden rounded-2xl bg-primary/10 p-3 sm:block">
              <BookOpen className="h-7 w-7 text-primary" />
            </div>
          </div>

          <section className="rounded-2xl border border-border bg-card p-6 shadow-elevated sm:p-8">
            <h2 className="text-xl font-bold text-foreground">Add course</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <input value={formData.title} onChange={(e) => setFormData((s) => ({ ...s, title: e.target.value }))} placeholder="Course title" className={inputCls} />
              <input value={formData.provider} onChange={(e) => setFormData((s) => ({ ...s, provider: e.target.value }))} placeholder="Provider" className={inputCls} />
              <input type="date" value={formData.completionDate} onChange={(e) => setFormData((s) => ({ ...s, completionDate: e.target.value }))} className={inputCls} />
              <input value={formData.certificateUrl} onChange={(e) => setFormData((s) => ({ ...s, certificateUrl: e.target.value }))} placeholder="Certificate URL (optional)" className={inputCls} />
            </div>
            <button onClick={addItem} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              Save course
            </button>
          </section>

          <section className="space-y-4">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-10 text-center text-muted-foreground">No courses saved yet.</div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="rounded-2xl border border-border bg-card p-6 shadow-elevated sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{item.title}</h3>
                      <p className="mt-2 text-base font-semibold text-primary">{item.provider}</p>
                      {item.completionDate ? <p className="mt-1 text-sm text-muted-foreground">Completed: {item.completionDate}</p> : null}
                      {item.certificateUrl ? (
                        <a href={item.certificateUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
                          Open certificate
                        </a>
                      ) : null}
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
