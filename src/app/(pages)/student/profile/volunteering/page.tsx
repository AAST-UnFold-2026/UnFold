"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, HeartHandshake, Plus, Trash2, X } from '@/lib/icons';
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  getVolunteering as apiGetVolunteering,
  updateVolunteering as apiUpdateVolunteering,
  type VolunteeringPayload,
} from "@/services/profile.services";

type VolunteeringItem = VolunteeringPayload & { id: string };

const inputCls = "rounded-lg border border-border bg-background px-3 py-2.5 text-[15px] text-foreground placeholder:text-muted-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20";

function VolunteeringModal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handleEsc); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-100 flex items-start justify-center overflow-y-auto bg-black/50 backdrop-blur-sm p-4 pt-[5vh]" onClick={onClose}>
      <div className="relative w-full max-w-2xl rounded-2xl border border-border bg-card shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-200" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-border px-7 py-5">
          <h2 className="text-[20px] font-bold text-foreground">{title}</h2>
          <button type="button" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition hover:bg-muted hover:text-foreground"><X className="h-5 w-5" /></button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-7 py-6">{children}</div>
      </div>
    </div>
  );
}

export default function VolunteeringPage() {
  const [items, setItems] = useState<VolunteeringItem[]>([]);
  const [draftItems, setDraftItems] = useState<VolunteeringItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiGetVolunteering()
      .then((res) => {
        if (res?.volunteering) {
          const mapped = res.volunteering.map((v: VolunteeringPayload) => ({
            ...v,
            id: (v.id ?? crypto.randomUUID()) as string,
          }));
          setItems(mapped);
          setDraftItems([...mapped]);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function openModal() {
    setDraftItems([...items]);
    setModalOpen(true);
  }

  function closeModal() { setModalOpen(false); }

  function addItem() {
    setDraftItems([...draftItems, { id: crypto.randomUUID(), organization: "", role: "", period: "", description: "" }]);
  }

  function deleteItem(idx: number) {
    setDraftItems((prev) => prev.filter((_, i) => i !== idx));
  }

  function updateItem(idx: number, field: keyof VolunteeringItem, value: string) {
    setDraftItems((prev) => prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item)));
  }

  function saveItems() {
    setItems([...draftItems]);
    setModalOpen(false);
    const payload: VolunteeringPayload[] = draftItems.map((item) => ({
      id: item.id,
      organization: item.organization,
      role: item.role,
      period: item.period,
      description: item.description,
    }));
    apiUpdateVolunteering(payload).catch(() => {});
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
                <h1 className="mt-1 text-3xl font-bold text-foreground">Volunteering</h1>
              </div>
            </div>
            <div className="hidden rounded-2xl bg-primary/10 p-3 sm:block">
              <HeartHandshake className="h-7 w-7 text-primary" />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-elevated sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-foreground">Volunteering Experience</h2>
                <p className="mt-1 text-sm text-muted-foreground">{items.length} entr{items.length !== 1 ? "ies" : "y"} saved</p>
              </div>
              <button
                onClick={openModal}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                <Plus className="h-4 w-4" />
                Edit Volunteering
              </button>
            </div>
          </div>

          <section className="space-y-4">
            {loading ? (
              <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-10 text-center text-muted-foreground">Loading...</div>
            ) : items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-10 text-center text-muted-foreground">No volunteering entries yet. Click "Edit Volunteering" to add one.</div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="rounded-2xl border border-border bg-card p-6 shadow-elevated sm:p-8">
                  <h3 className="text-2xl font-bold text-foreground">{item.organization}</h3>
                  {item.role && <p className="mt-2 text-base font-semibold text-primary">{item.role}</p>}
                  {item.period && <p className="mt-1 text-sm text-muted-foreground">{item.period}</p>}
                  {item.description && <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.description}</p>}
                </div>
              ))
            )}
          </section>
        </div>

        <VolunteeringModal open={modalOpen} onClose={closeModal} title="Edit Volunteering Experience">
          <p className="mb-4 text-xs font-medium text-muted-foreground"><span className="text-error">*</span> Indicates required</p>
          <div className="space-y-6">
            {draftItems.map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-border bg-muted/20 p-5">
                <div className="flex flex-col gap-4">
                  <div className="flex justify-end">
                    <button type="button" onClick={() => deleteItem(idx)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-error transition hover:bg-error/10"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-foreground">Organization <span className="text-error">*</span></span>
                    <input type="text" value={item.organization} onChange={(e) => updateItem(idx, "organization", e.target.value)} placeholder="Ex: Red Cross, Habitat for Humanity" className={inputCls} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-foreground">Role <span className="text-error">*</span></span>
                    <input type="text" value={item.role} onChange={(e) => updateItem(idx, "role", e.target.value)} placeholder="Ex: Project Lead, Volunteer Coordinator" className={inputCls} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-foreground">Period</span>
                    <input type="text" value={item.period} onChange={(e) => updateItem(idx, "period", e.target.value)} placeholder="Ex: January 2023 - June 2023" className={inputCls} />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-foreground">Description</span>
                    <textarea value={item.description} onChange={(e) => { if (e.target.value.length <= 1000) updateItem(idx, "description", e.target.value); }} rows={3} maxLength={1000} placeholder="Describe your responsibilities, achievements, and impact…" className={`resize-none text-[14px] ${inputCls}`} />
                    <span className="self-end text-[12px] text-muted-foreground">{(item.description ?? "").length}/1,000</span>
                  </label>
                </div>
              </div>
            ))}
            <button type="button" onClick={addItem} className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border py-4 text-sm font-bold text-primary transition-all hover:border-primary/50 hover:bg-primary/5">
              <Plus className="h-4 w-4" /> Add Volunteering Experience
            </button>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={closeModal} className="rounded-xl border border-border bg-background px-6 py-2.5 text-sm font-semibold text-muted-foreground shadow-elevated transition hover:bg-muted">Cancel</button>
              <button type="button" onClick={saveItems} className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-elevated transition hover:bg-primary/90">Save</button>
            </div>
          </div>
        </VolunteeringModal>
      </div>
    </ProtectedRoute>
  );
}
