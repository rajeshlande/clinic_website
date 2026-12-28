"use client";

import { useState } from "react";
import type { Appointment, AppointmentStatus } from "@/lib/types";

const statuses: AppointmentStatus[] = ["requested", "confirmed", "completed", "cancelled"];
const statusStyle: Record<AppointmentStatus, string> = {
  requested: "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  completed: "bg-blue-100 text-blue-800 border-blue-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

export default function AppointmentManager({ initial, clinicId }: { initial: Appointment[]; clinicId: string }) {
  const [appointments, setAppointments] = useState(initial);
  const [filter, setFilter] = useState<"all" | AppointmentStatus>("all");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const visible = filter === "all" ? appointments : appointments.filter((appointment) => appointment.status === filter);

  async function updateStatus(id: string, status: AppointmentStatus) {
    setBusy(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/appointments/${id}?clinicId=${encodeURIComponent(clinicId)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update appointment");
      setAppointments((current) => current.map((appointment) => appointment.id === id ? { ...appointment, ...data.appointment } : appointment));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update appointment");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {(["all", ...statuses] as const).map((status) => <button key={status} onClick={() => setFilter(status)} className={`rounded-full border px-3 py-2 text-xs font-semibold capitalize transition ${filter === status ? "border-brand bg-brand text-[rgb(var(--c-bg))]" : "border-line bg-bg text-muted hover:text-brand"}`}>{status === "all" ? `All (${appointments.length})` : `${status} (${appointments.filter((a) => a.status === status).length})`}</button>)}
      </div>
      {error && <div role="alert" className="mb-5 rounded-theme border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {visible.length === 0 ? <div className="rounded-theme border border-dashed border-line bg-bg p-12 text-center"><div className="text-4xl">🗓️</div><h2 className="mt-4 text-xl font-bold">No appointments here</h2><p className="mt-2 text-sm text-muted">New booking requests will appear here automatically.</p></div> : (
        <div className="space-y-4">
          {visible.map((appointment) => (
            <article key={appointment.id} className="rounded-theme border border-line bg-bg p-5 shadow-theme sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-bold">{appointment.patientName}</h2><span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${statusStyle[appointment.status]}`}>{appointment.status}</span></div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted"><a className="font-semibold text-brand" href={`tel:${appointment.phone}`}>{appointment.phone}</a>{appointment.email && <span>{appointment.email}</span>}{appointment.age && <span>Age {appointment.age}</span>}{appointment.gender && <span>{appointment.gender}</span>}</div>
                  <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4"><div><div className="text-[10px] font-bold uppercase tracking-wider text-muted">Date</div><div className="mt-1 font-semibold">{appointment.date}</div></div><div><div className="text-[10px] font-bold uppercase tracking-wider text-muted">Time</div><div className="mt-1 font-semibold">{appointment.time}</div></div><div><div className="text-[10px] font-bold uppercase tracking-wider text-muted">Department</div><div className="mt-1 font-semibold">{appointment.department}</div></div><div><div className="text-[10px] font-bold uppercase tracking-wider text-muted">Doctor</div><div className="mt-1 font-semibold">{appointment.doctor || "Any available"}</div></div></div>
                  {appointment.reason && <p className="mt-4 rounded-lg bg-surface p-3 text-xs leading-5 text-muted"><strong className="text-ink">Reason:</strong> {appointment.reason}</p>}
                  <div className="mt-3 text-[10px] text-muted">Reference {appointment.id} · Requested {appointment.createdAt.slice(0, 16).replace("T", " ")} UTC</div>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2 lg:max-w-[210px] lg:justify-end">
                  {appointment.status !== "confirmed" && appointment.status !== "cancelled" && <button disabled={busy === appointment.id} onClick={() => updateStatus(appointment.id, "confirmed")} className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-50">Confirm</button>}
                  {appointment.status !== "completed" && appointment.status !== "cancelled" && <button disabled={busy === appointment.id} onClick={() => updateStatus(appointment.id, "completed")} className="rounded-lg border border-line px-3 py-2 text-xs font-bold text-ink disabled:opacity-50">Complete</button>}
                  {appointment.status !== "cancelled" && <button disabled={busy === appointment.id} onClick={() => updateStatus(appointment.id, "cancelled")} className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-600 disabled:opacity-50">Cancel</button>}
                  {appointment.status === "cancelled" && <button disabled={busy === appointment.id} onClick={() => updateStatus(appointment.id, "requested")} className="rounded-lg border border-line px-3 py-2 text-xs font-bold text-ink disabled:opacity-50">Reopen</button>}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
