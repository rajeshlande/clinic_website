"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { ChargeItem, Clinic, Doctor, Lang, LocalizedText, Service } from "@/lib/types";
import { ALL_LANGS, LANG_META } from "@/lib/types";
import { THEMES } from "@/lib/themes";

type Tab = "profile" | "design" | "compliance" | "content";
type LocalizedKey = "tagline" | "about" | "hours" | "chargesNote" | "patientRights" | "emergencyNote" | "privacyNote";

function Field({ label, value, onChange, type = "text", placeholder, readOnly = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string; readOnly?: boolean }) {
  return <label className="block text-xs font-semibold text-muted">{label}<input type={type} readOnly={readOnly} placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none focus:border-brand read-only:opacity-60" /></label>;
}

function TextArea({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (value: string) => void; rows?: number }) {
  return <label className="block text-xs font-semibold text-muted">{label}<textarea rows={rows} value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm leading-6 text-ink outline-none focus:border-brand" /></label>;
}

function LocalizedFields({ label, value, onChange, rows = 3 }: { label: string; value: LocalizedText; onChange: (value: LocalizedText) => void; rows?: number }) {
  return <div className="rounded-xl border border-line bg-surface p-4"><div className="mb-3 text-xs font-bold text-ink">{label} <span className="font-normal text-muted">· EN / HI / MR</span></div><div className="grid gap-3 lg:grid-cols-3">{(["en", "hi", "mr"] as Lang[]).map((language) => <TextArea key={language} label={LANG_META[language].native} rows={rows} value={value[language] || ""} onChange={(next) => onChange({ ...value, [language]: next })} />)}</div></div>;
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-line bg-bg px-3 py-3 text-xs font-semibold text-ink"><span>{label}</span><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-[rgb(var(--c-brand))]" /></label>;
}

function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return <section className="rounded-theme border border-line bg-bg p-5 shadow-theme sm:p-6"><div className="mb-5"><h2 className="text-lg font-bold">{title}</h2>{description && <p className="mt-1 text-xs leading-5 text-muted">{description}</p>}</div>{children}</section>;
}

export default function AdminSettingsForm({ clinic }: { clinic: Clinic }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Clinic>(() => JSON.parse(JSON.stringify(clinic)) as Clinic);
  const [tab, setTab] = useState<Tab>("profile");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  function patch(value: Partial<Clinic>) { setDraft((current) => ({ ...current, ...value })); }
  function setLocalized(key: LocalizedKey, value: LocalizedText) { setDraft((current) => ({ ...current, [key]: value })); }
  function updateService(id: string, value: Partial<Service>) { setDraft((current) => ({ ...current, services: current.services.map((item) => item.id === id ? { ...item, ...value } : item) })); }
  function updateDoctor(id: string, value: Partial<Doctor>) { setDraft((current) => ({ ...current, doctors: current.doctors.map((item) => item.id === id ? { ...item, ...value } : item) })); }
  function updateCharge(index: number, value: Partial<ChargeItem>) { setDraft((current) => ({ ...current, charges: current.charges.map((item, i) => i === index ? { ...item, ...value } : item) })); }
  function addService() { setDraft((current) => ({ ...current, services: [...current.services, { id: `service-${Date.now()}`, icon: "🩺", title: { en: "New service", hi: "New service", mr: "New service" }, desc: { en: "", hi: "", mr: "" } }] })); }
  function addDoctor() { setDraft((current) => ({ ...current, doctors: [...current.doctors, { id: `doctor-${Date.now()}`, name: "Dr. New Doctor", qualification: "MBBS", speciality: { en: "General Medicine", hi: "General Medicine", mr: "General Medicine" }, experience: "5 yrs", days: "Mon–Sat", timings: "09:00–13:00" }] })); }
  function addCharge() { setDraft((current) => ({ ...current, charges: [...current.charges, { category: { en: "Consultation", hi: "Consultation", mr: "Consultation" }, item: { en: "New service", hi: "New service", mr: "New service" }, price: "₹0" }] })); }

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/clinic/${clinic.slug}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ clinic: draft }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save changes");
      setMessage({ ok: true, text: "Changes saved. Your public website is up to date." });
      router.refresh();
    } catch (error) {
      setMessage({ ok: false, text: error instanceof Error ? error.message : "Could not save changes" });
    } finally {
      setSaving(false);
    }
  }

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "profile", label: "Profile & contact", icon: "🏥" },
    { id: "design", label: "Design & language", icon: "🎨" },
    { id: "compliance", label: "Compliance & charges", icon: "📋" },
    { id: "content", label: "Services & doctors", icon: "🩺" },
  ];

  return (
    <form onSubmit={save}>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">{tabs.map((item) => <button type="button" key={item.id} onClick={() => setTab(item.id)} className={`rounded-full border px-4 py-2.5 text-xs font-bold transition ${tab === item.id ? "border-brand bg-brand text-[rgb(var(--c-bg))]" : "border-line bg-bg text-muted hover:text-brand"}`}>{item.icon} {item.label}</button>)}</div>
        <button type="submit" disabled={saving} className="rounded-theme bg-brand px-5 py-3 text-xs font-bold text-[rgb(var(--c-bg))] shadow-theme disabled:opacity-50">{saving ? "Saving…" : "Save changes"}</button>
      </div>
      {message && <div role="status" className={`mb-6 rounded-theme border p-4 text-sm font-semibold ${message.ok ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-700"}`}>{message.text}</div>}

      {tab === "profile" && <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Clinic identity" description="This appears in the header, hero and browser title."><div className="grid gap-4 sm:grid-cols-2"><Field label="Clinic name" value={draft.name} onChange={(name) => patch({ name })} /><Field label="URL slug (read only)" value={draft.slug} onChange={() => {}} readOnly /><div className="sm:col-span-2"><LocalizedFields label="Tagline" value={draft.tagline} onChange={(value) => setLocalized("tagline", value)} /></div><div className="sm:col-span-2"><LocalizedFields label="About" value={draft.about} onChange={(value) => setLocalized("about", value)} rows={4} /></div><div className="sm:col-span-2"><LocalizedFields label="Opening hours" value={draft.hours} onChange={(value) => setLocalized("hours", value)} /></div></div></Panel>
        <Panel title="Contact & location" description="Patients use these details for calls, directions and grievance contact."><div className="grid gap-4 sm:grid-cols-2"><div className="sm:col-span-2"><Field label="Street address" value={draft.address} onChange={(address) => patch({ address })} /></div><Field label="City" value={draft.city} onChange={(city) => patch({ city })} /><Field label="State" value={draft.state} onChange={(state) => patch({ state })} /><Field label="Pincode" value={draft.pincode} onChange={(pincode) => patch({ pincode })} /><Field label="Phone" value={draft.phone} onChange={(phone) => patch({ phone })} /><Field label="Email" type="email" value={draft.email} onChange={(email) => patch({ email })} /><Field label="WhatsApp (optional)" value={draft.whatsapp || ""} onChange={(whatsapp) => patch({ whatsapp })} /></div></Panel>
      </div>}

      {tab === "design" && <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Panel title="Choose a design" description="Switch the complete look without changing your content or appointment data."><div className="grid gap-3 sm:grid-cols-2">{THEMES.map((theme) => <button type="button" key={theme.id} onClick={() => patch({ themeId: theme.id })} className={`rounded-xl border-2 p-3 text-left transition ${draft.themeId === theme.id ? "border-brand" : "border-line hover:border-brand/50"}`} style={{ background: `rgb(${theme.colors.bg})`, color: `rgb(${theme.colors.ink})` }}><div className="flex items-center justify-between gap-2"><span className="text-sm font-bold">{theme.name}</span>{draft.themeId === theme.id && <span className="text-brand">✓</span>}</div><div className="mt-2 text-[10px] opacity-70">{theme.vibe}</div><div className="mt-3 flex gap-1.5"><span className="h-4 w-4 rounded-full" style={{ background: `rgb(${theme.colors.brand})` }} /><span className="h-4 w-4 rounded-full" style={{ background: `rgb(${theme.colors.accent})` }} /><span className="h-4 w-4 rounded-full border border-black/10" style={{ background: `rgb(${theme.colors.surface})` }} /></div></button>)}</div></Panel>
        <div className="space-y-6">
          <Panel title="Languages" description="Choose which languages appear in the public switcher."><div className="grid grid-cols-2 gap-2">{ALL_LANGS.map((language) => <label key={language} className="flex items-center gap-2 rounded-lg border border-line p-2.5 text-xs font-semibold"><input type="checkbox" checked={draft.enabledLanguages.includes(language)} onChange={(event) => patch({ enabledLanguages: event.target.checked ? [...draft.enabledLanguages, language] : draft.enabledLanguages.filter((item) => item !== language) })} className="accent-[rgb(var(--c-brand))]" />{LANG_META[language].native}</label>)}</div><div className="mt-4"><label className="block text-xs font-semibold text-muted">Default language<select value={draft.defaultLanguage} onChange={(event) => patch({ defaultLanguage: event.target.value as Lang })} className="mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-ink">{draft.enabledLanguages.map((language) => <option key={language} value={language}>{LANG_META[language].native}</option>)}</select></label></div></Panel>
          <Panel title="Booking & sections" description="Control what patients see and when they can book."><div className="grid gap-2 sm:grid-cols-2"><Toggle label="Booking enabled" checked={draft.settings.bookingEnabled} onChange={(bookingEnabled) => patch({ settings: { ...draft.settings, bookingEnabled } })} /><Toggle label="Show charges" checked={draft.settings.showCharges} onChange={(showCharges) => patch({ settings: { ...draft.settings, showCharges } })} /><Toggle label="Show patient rights" checked={draft.settings.showPatientRights} onChange={(showPatientRights) => patch({ settings: { ...draft.settings, showPatientRights } })} /><Toggle label="Show emergency notice" checked={draft.settings.showEmergency} onChange={(showEmergency) => patch({ settings: { ...draft.settings, showEmergency } })} /><Toggle label="Show registration" checked={draft.settings.showRegistration} onChange={(showRegistration) => patch({ settings: { ...draft.settings, showRegistration } })} /><Toggle label="Show testimonials" checked={draft.settings.showTestimonials} onChange={(showTestimonials) => patch({ settings: { ...draft.settings, showTestimonials } })} /><Toggle label="Show stats" checked={draft.settings.showStats} onChange={(showStats) => patch({ settings: { ...draft.settings, showStats } })} /><Toggle label="Show grievance" checked={draft.settings.showGrievance} onChange={(showGrievance) => patch({ settings: { ...draft.settings, showGrievance } })} /></div><div className="mt-4 grid gap-4 sm:grid-cols-2"><TextArea label="Appointment slots (comma separated)" rows={3} value={draft.settings.appointmentSlots.join(", ")} onChange={(value) => patch({ settings: { ...draft.settings, appointmentSlots: value.split(",").map((slot) => slot.trim()).filter(Boolean) } })} /><Field label="Maximum advance days" type="number" value={String(draft.settings.maxAdvanceDays)} onChange={(value) => patch({ settings: { ...draft.settings, maxAdvanceDays: Math.max(1, Number(value) || 1) } })} /></div></Panel>
        </div>
      </div>}

      {tab === "compliance" && <div className="space-y-6">
        <Panel title="Registration certificate" description="Displayed in the header, footer and compliance section (Act sections 9, 19 and 29)."><div className="grid gap-4 sm:grid-cols-2"><Field label="Certificate number" value={draft.registration.certNo} onChange={(certNo) => patch({ registration: { ...draft.registration, certNo } })} /><Field label="Authority" value={draft.registration.authority} onChange={(authority) => patch({ registration: { ...draft.registration, authority } })} /><Field label="Valid from" type="date" value={draft.registration.validFrom} onChange={(validFrom) => patch({ registration: { ...draft.registration, validFrom } })} /><Field label="Valid to" type="date" value={draft.registration.validTo} onChange={(validTo) => patch({ registration: { ...draft.registration, validTo } })} /><label className="text-xs font-semibold text-muted">Status<select value={draft.registration.status} onChange={(event) => patch({ registration: { ...draft.registration, status: event.target.value as "registered" | "provisional" } })} className="mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-sm text-ink"><option value="registered">Registered</option><option value="provisional">Provisional</option></select></label></div></Panel>
        <LocalizedFields label="Charges / rates notice" value={draft.chargesNote} onChange={(value) => setLocalized("chargesNote", value)} rows={4} />
        <LocalizedFields label="Charter of Patients' Rights" value={draft.patientRights} onChange={(value) => setLocalized("patientRights", value)} rows={6} />
        <LocalizedFields label="Emergency & Golden Hour notice" value={draft.emergencyNote} onChange={(value) => setLocalized("emergencyNote", value)} rows={4} />
        <LocalizedFields label="Privacy & records notice" value={draft.privacyNote} onChange={(value) => setLocalized("privacyNote", value)} rows={4} />
        <Panel title="Grievance officer" description="Shown in the footer and compliance pages (Act section 35)."><div className="grid gap-4 sm:grid-cols-3"><Field label="Officer / role" value={draft.grievance.officer} onChange={(officer) => patch({ grievance: { ...draft.grievance, officer } })} /><Field label="Phone" value={draft.grievance.phone} onChange={(phone) => patch({ grievance: { ...draft.grievance, phone } })} /><Field label="Email" value={draft.grievance.email} onChange={(email) => patch({ grievance: { ...draft.grievance, email } })} /><div className="sm:col-span-3"><LocalizedFields label="Grievance note" value={draft.grievance.note} onChange={(note) => patch({ grievance: { ...draft.grievance, note } })} rows={4} /></div></div></Panel>
        <Panel title="Published charges" description="Edit the rate list shown on the public Charges & Rates page."><div className="space-y-3">{draft.charges.map((charge, index) => <div key={index} className="grid gap-3 rounded-xl border border-line bg-surface p-3 sm:grid-cols-[1fr_1.5fr_.5fr_auto] sm:items-end"><Field label="Category (EN)" value={charge.category.en} onChange={(en) => updateCharge(index, { category: { ...charge.category, en } })} /><Field label="Item (EN)" value={charge.item.en} onChange={(en) => updateCharge(index, { item: { ...charge.item, en } })} /><Field label="Price" value={charge.price} onChange={(price) => updateCharge(index, { price })} /><button type="button" onClick={() => patch({ charges: draft.charges.filter((_, i) => i !== index) })} className="rounded-lg border border-red-200 px-3 py-2.5 text-xs font-bold text-red-600">Remove</button></div>)}</div><button type="button" onClick={addCharge} className="mt-4 rounded-lg border border-dashed border-brand px-4 py-2.5 text-xs font-bold text-brand">+ Add charge item</button></Panel>
      </div>}

      {tab === "content" && <div className="space-y-6">
        <Panel title="Services" description="Add or edit the services shown on the public website."><div className="space-y-4">{draft.services.map((service) => <div key={service.id} className="rounded-xl border border-line bg-surface p-4"><div className="grid gap-3 sm:grid-cols-[80px_1fr_auto] sm:items-end"><Field label="Icon" value={service.icon} onChange={(icon) => updateService(service.id, { icon })} /><Field label="Title (EN)" value={service.title.en} onChange={(en) => updateService(service.id, { title: { ...service.title, en } })} /><button type="button" onClick={() => patch({ services: draft.services.filter((item) => item.id !== service.id) })} className="rounded-lg border border-red-200 px-3 py-2.5 text-xs font-bold text-red-600">Remove</button></div><div className="mt-3"><TextArea label="Description (EN)" rows={2} value={service.desc.en} onChange={(en) => updateService(service.id, { desc: { ...service.desc, en } })} /></div></div>)}</div><button type="button" onClick={addService} className="mt-4 rounded-lg border border-dashed border-brand px-4 py-2.5 text-xs font-bold text-brand">+ Add service</button></Panel>
        <Panel title="Doctors" description="Add your team, qualifications and consultation hours."><div className="space-y-4">{draft.doctors.map((doctor) => <div key={doctor.id} className="rounded-xl border border-line bg-surface p-4"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><Field label="Name" value={doctor.name} onChange={(name) => updateDoctor(doctor.id, { name })} /><Field label="Qualification" value={doctor.qualification} onChange={(qualification) => updateDoctor(doctor.id, { qualification })} /><Field label="Speciality (EN)" value={doctor.speciality.en} onChange={(en) => updateDoctor(doctor.id, { speciality: { ...doctor.speciality, en } })} /><Field label="Experience" value={doctor.experience} onChange={(experience) => updateDoctor(doctor.id, { experience })} /><Field label="Days" value={doctor.days || ""} onChange={(days) => updateDoctor(doctor.id, { days })} /><Field label="Timings" value={doctor.timings || ""} onChange={(timings) => updateDoctor(doctor.id, { timings })} /></div><button type="button" onClick={() => patch({ doctors: draft.doctors.filter((item) => item.id !== doctor.id) })} className="mt-3 rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-600">Remove doctor</button></div>)}</div><button type="button" onClick={addDoctor} className="mt-4 rounded-lg border border-dashed border-brand px-4 py-2.5 text-xs font-bold text-brand">+ Add doctor</button></Panel>
      </div>}
      <div className="mt-6 flex justify-end"><button type="submit" disabled={saving} className="rounded-theme bg-brand px-6 py-3 text-sm font-bold text-[rgb(var(--c-bg))] shadow-theme disabled:opacity-50">{saving ? "Saving…" : "Save all changes"}</button></div>
    </form>
  );
}
