"use client";

import { useState, type FormEvent } from "react";
import type { Clinic, Lang } from "@/lib/types";
import type { Dict } from "@/lib/i18n";
import { pick } from "@/lib/compliance";

export default function BookingForm({ clinic, lang, dict }: { clinic: Clinic; lang: Lang; dict: Dict }) {
  const b = dict.booking;
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string; reference?: string } | null>(null);
  const [form, setForm] = useState({ patientName: "", phone: "", email: "", age: "", gender: "", department: "", doctor: "", date: "", time: "", reason: "" });
  const today = new Date().toISOString().slice(0, 10);
  const maxDate = new Date(Date.now() + clinic.settings.maxAdvanceDays * 86400000).toISOString().slice(0, 10);

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, clinicId: clinic.slug, lang }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || b.error);
      setMessage({ ok: true, text: b.success, reference: data.reference });
      setForm({ patientName: "", phone: "", email: "", age: "", gender: "", department: "", doctor: "", date: "", time: "", reason: "" });
    } catch (error) {
      setMessage({ ok: false, text: error instanceof Error ? error.message : b.error });
    } finally {
      setPending(false);
    }
  }

  const inputClass = "mt-1.5 w-full rounded-theme border border-line bg-bg px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/15";
  const labelClass = "block text-xs font-semibold text-muted";

  return (
    <form onSubmit={submit} className="rounded-theme border border-line bg-surface p-5 shadow-theme sm:p-7">
      <div className="mb-6">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-brand">OPD · {clinic.city}</div>
        <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{b.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{b.sub}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>{b.name}<input required className={inputClass} value={form.patientName} onChange={(e) => update("patientName", e.target.value)} placeholder="e.g. Priya Shah" /></label>
        <label className={labelClass}>{b.phone}<input required inputMode="tel" className={inputClass} value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 98765 43210" /></label>
        <label className={labelClass}>{b.email}<input type="email" className={inputClass} value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" /></label>
        <label className={labelClass}>{b.age}<input inputMode="numeric" className={inputClass} value={form.age} onChange={(e) => update("age", e.target.value)} placeholder="e.g. 32" /></label>
        <label className={labelClass}>{b.gender}<select className={inputClass} value={form.gender} onChange={(e) => update("gender", e.target.value)}><option value="">{b.select}</option><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select></label>
        <label className={labelClass}>{b.department}<select required className={inputClass} value={form.department} onChange={(e) => update("department", e.target.value)}><option value="">{b.select}</option>{clinic.services.map((service) => <option key={service.id} value={pick(service.title, lang)}>{pick(service.title, lang)}</option>)}</select></label>
        <label className={labelClass}>{b.doctor}<select className={inputClass} value={form.doctor} onChange={(e) => update("doctor", e.target.value)}><option value="">{b.select}</option>{clinic.doctors.map((doctor) => <option key={doctor.id} value={doctor.name}>{doctor.name}</option>)}</select></label>
        <label className={labelClass}>{b.date}<input required type="date" min={today} max={maxDate} className={inputClass} value={form.date} onChange={(e) => update("date", e.target.value)} /></label>
        <label className={labelClass}>{b.time}<select required className={inputClass} value={form.time} onChange={(e) => update("time", e.target.value)}><option value="">{b.select}</option>{clinic.settings.appointmentSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}</select></label>
        <label className={`${labelClass} sm:col-span-2`}>{b.reason}<textarea rows={3} className={inputClass} value={form.reason} onChange={(e) => update("reason", e.target.value)} placeholder="Briefly describe your symptoms or concern" /></label>
      </div>
      {message && <div role="status" className={`mt-5 rounded-theme border p-4 text-sm font-medium ${message.ok ? "border-brand/30 bg-brand/10 text-brand" : "border-red-300 bg-red-50 text-red-700"}`}>{message.text}{message.reference && <div className="mt-1 text-xs opacity-75">Reference: {message.reference}</div>}</div>}
      <button disabled={pending || !clinic.settings.bookingEnabled} type="submit" className="mt-6 w-full rounded-theme bg-brand px-5 py-3.5 text-sm font-bold text-[rgb(var(--c-bg))] shadow-theme transition hover:-translate-y-0.5 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50">
        {pending ? "Sending request…" : b.submit}
      </button>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">Your details are used only to manage this appointment. For emergencies, please call the clinic directly.</p>
    </form>
  );
}
