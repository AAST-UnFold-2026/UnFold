"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, HeartHandshake, Plus, Trash2, X } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import {
  getVolunteering as apiGetVolunteering,
  updateVolunteering as apiUpdateVolunteering,
  type VolunteeringPayload,
} from "@/services/profile.services";

type VolunteeringItem = VolunteeringPayload & { id: string };

/* ── Reusable Modal ── */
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
      <div className="relative w-full max-w-2xl rounded-[24px] border border-white/80 bg-white shadow-[0_32px_80px_rgba(76,29,149,0.2)] animate-in fade-in slide-in-from-bottom-4 duration-200" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-violet-100/60 px-7 py-5">
          <h2 className="text-[20px] font-bold text-[#3B1473]">{title}</h2>
          <button type="button" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"><X className="h-5 w-5" /></button>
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

  function closeModal() {
    setModalOpen(false);
  }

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
      <div className="min-h-screen bg-[linear-gradient(180deg,#f7f4ff_0%,#ffffff_45%,#faf7ff_100%)] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex items-center justify-between gap-4 rounded-[28px] border border-violet-200/80 bg-slate-950 px-6 py-6 text-white shadow-[0_20px_60px_rgba(76,29,149,0.2)] sm:px-8">
            <div className="flex items-center gap-4">
              <Link href="/profile" className="rounded-full border border-white/15 bg-white/5 p-3 transition hover:bg-white/10">
                <ChevronLeft className="h-5 w-5" />
              </Link>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-200/80">Profile section</p>
                <h1 className="mt-1 text-3xl font-bold">Volunteering</h1>
              </div>
            </div>
            <div className="hidden rounded-2xl bg-white/5 p-3 sm:block">
              <HeartHandshake className="h-7 w-7 text-violet-300" />
            </div>
          </div>

          <div className="rounded-[28px] border border-violet-200/80 bg-white p-6 shadow-[0_16px_40px_rgba(76,29,149,0.06)] sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Volunteering Experience</h2>
                <p className="mt-1 text-sm text-slate-600">{items.length} entry{items.length !== 1 ? "ies" : ""} saved</p>
              </div>
              <button
                onClick={openModal}
                className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                <Plus className="h-4 w-4" />
                Edit Volunteering
              </button>
            </div>
          </div>

          <section className="space-y-4">
            {loading ? (
              <div className="rounded-[28px] border border-dashed border-violet-200 bg-white/80 p-10 text-center text-slate-500">Loading...</div>
            ) : items.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-violet-200 bg-white/80 p-10 text-center text-slate-500">No volunteering entries yet. Click "Edit Volunteering" to add one.</div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="rounded-[28px] border border-violet-200/80 bg-white p-6 shadow-[0_16px_40px_rgba(76,29,149,0.06)] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900">{item.organization}</h3>
                      {item.role && <p className="mt-2 text-base font-semibold text-violet-700">{item.role}</p>}
                      {item.period && <p className="mt-1 text-sm text-slate-500">{item.period}</p>}
                      {item.description && <p className="mt-4 text-sm leading-6 text-slate-600">{item.description}</p>}
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>
        </div>

        {/* Modal */}
        <VolunteeringModal open={modalOpen} onClose={closeModal} title="Edit Volunteering Experience">
          <p className="mb-4 text-xs font-medium text-slate-400"><span className="text-red-400">*</span> Indicates required</p>
          <div className="space-y-6">
            {draftItems.map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-violet-100 bg-emerald-50/20 p-5">
                <div className="flex flex-col gap-4">
                  <div className="flex justify-end">
                    <button type="button" onClick={() => deleteItem(idx)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-red-400 transition hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-slate-600">Organization <span className="text-red-400">*</span></span>
                    <input type="text" value={item.organization} onChange={(e) => updateItem(idx, "organization", e.target.value)} placeholder="Ex: Red Cross, Habitat for Humanity" className="rounded-lg border border-violet-200 bg-white px-3 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-[#842DFF] focus:ring-2 focus:ring-[#842DFF]/20" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-slate-600">Role <span className="text-red-400">*</span></span>
                    <input type="text" value={item.role} onChange={(e) => updateItem(idx, "role", e.target.value)} placeholder="Ex: Project Lead, Volunteer Coordinator" className="rounded-lg border border-violet-200 bg-white px-3 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-[#842DFF] focus:ring-2 focus:ring-[#842DFF]/20" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-slate-600">Period</span>
                    <input type="text" value={item.period} onChange={(e) => updateItem(idx, "period", e.target.value)} placeholder="Ex: January 2023 - June 2023" className="rounded-lg border border-violet-200 bg-white px-3 py-2.5 text-[15px] text-slate-800 outline-none transition focus:border-[#842DFF] focus:ring-2 focus:ring-[#842DFF]/20" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-semibold text-slate-600">Description</span>
                    <textarea value={item.description} onChange={(e) => { if (e.target.value.length <= 1000) updateItem(idx, "description", e.target.value); }} rows={3} maxLength={1000} placeholder="Describe your responsibilities, achievements, and impact…" className="resize-none rounded-lg border border-violet-200 bg-white px-3 py-2.5 text-[14px] text-slate-700 outline-none transition focus:border-[#842DFF] focus:ring-2 focus:ring-[#842DFF]/20" />
                    <span className="self-end text-[12px] text-slate-400">{(item.description ?? "").length}/1,000</span>
                  </label>
                </div>
              </div>
            ))}
            <button type="button" onClick={addItem} className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-violet-200 py-4 text-sm font-bold text-purple-primary transition-all hover:border-violet-300 hover:bg-violet-50 hover:shadow-md">
              <Plus className="h-4 w-4" /> Add Volunteering Experience
            </button>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50">Cancel</button>
              <button type="button" onClick={saveItems} className="rounded-xl bg-linear-to-r from-purple-primary to-purple-dark px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl">Save</button>
            </div>
          </div>
        </VolunteeringModal>
      </div>
    </ProtectedRoute>
  );
}