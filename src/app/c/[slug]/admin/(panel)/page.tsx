import Link from "next/link";
import { notFound } from "next/navigation";
import { getClinic, listAppointments } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminDashboard({ params }: { params: Promise<{ slug: string }> }) {
  const clinic = getClinic((await params).slug);
  if (!clinic) notFound();
  const appointments = listAppointments(clinic.slug);
  const requested = appointments.filter((a) => a.status === "requested").length;
  const confirmed = appointments.filter((a) => a.status === "confirmed").length;
  const completed = appointments.filter((a) => a.status === "completed").length;
  const base = `/c/${clinic.slug}/admin`;
  const cards = [
    { label: "New requests", value: requested, note: "Waiting for confirmation", color: "text-amber-600 bg-amber-50" },
    { label: "Confirmed", value: confirmed, note: "Upcoming appointments", color: "text-emerald-600 bg-emerald-50" },
    { label: "Completed", value: completed, note: "Care delivered", color: "text-blue-600 bg-blue-50" },
    { label: "Total requests", value: appointments.length, note: "All time", color: "text-brand bg-brand/10" },
  ];
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map((card) => <div key={card.label} className="rounded-theme border border-line bg-bg p-5 shadow-theme"><div className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${card.color}`}>{card.label}</div><div className="mt-4 text-4xl font-bold">{card.value}</div><div className="mt-1 text-xs text-muted">{card.note}</div></div>)}</div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-theme border border-line bg-bg p-5 shadow-theme sm:p-6"><div className="flex items-center justify-between"><div><h2 className="text-xl font-bold">Recent appointment requests</h2><p className="mt-1 text-xs text-muted">The latest patients trying to book a visit.</p></div><Link href={`${base}/appointments`} className="text-xs font-bold text-brand">View all →</Link></div><div className="mt-5 divide-y divide-line">{appointments.slice(0, 5).map((appointment) => <div key={appointment.id} className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"><div><div className="text-sm font-bold">{appointment.patientName}</div><div className="mt-1 text-xs text-muted">{appointment.department} · {appointment.date} at {appointment.time}</div></div><span className="w-fit rounded-full bg-surface px-2.5 py-1 text-[10px] font-bold uppercase text-muted">{appointment.status}</span></div>)}{appointments.length === 0 && <div className="py-10 text-center text-sm text-muted">No requests yet. Share your public booking link to get started.</div>}</div></section>
        <section className="rounded-theme border border-line bg-bg p-5 shadow-theme sm:p-6"><h2 className="text-xl font-bold">Quick actions</h2><p className="mt-1 text-xs text-muted">Keep your site fresh and accurate.</p><div className="mt-5 grid gap-3"><Link href={`${base}/settings`} className="rounded-theme border border-line p-4 transition hover:border-brand"><div className="text-sm font-bold">✏️ Edit website</div><div className="mt-1 text-xs text-muted">Profile, theme, languages & compliance</div></Link><Link href={`${base}/appointments`} className="rounded-theme border border-line p-4 transition hover:border-brand"><div className="text-sm font-bold">🗓️ Manage appointments</div><div className="mt-1 text-xs text-muted">Confirm, complete or cancel requests</div></Link><Link href={`${base}/clone`} className="rounded-theme border border-line p-4 transition hover:border-brand"><div className="text-sm font-bold">⧉ Clone this website</div><div className="mt-1 text-xs text-muted">Copy the design for another clinic</div></Link><Link href={`/c/${clinic.slug}`} className="rounded-theme border border-line p-4 transition hover:border-brand"><div className="text-sm font-bold">↗ View live website</div><div className="mt-1 text-xs text-muted">See exactly what patients see</div></Link></div></section>
      </div>
      <div className="mt-6 rounded-theme border border-brand/20 bg-brand/5 p-5 text-sm leading-6 text-muted"><strong className="text-ink">Compliance reminder:</strong> keep your registration certificate, charges and Patient Rights charter current. Public links are available in Site settings.</div>
    </div>
  );
}
