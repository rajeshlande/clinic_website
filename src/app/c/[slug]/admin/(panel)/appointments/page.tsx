import { notFound } from "next/navigation";
import AppointmentManager from "@/components/appointment-manager";
import { getClinic, listAppointments } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AppointmentsPage({ params }: { params: Promise<{ slug: string }> }) {
  const clinic = getClinic((await params).slug);
  if (!clinic) notFound();
  return <div><div className="mb-7"><div className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Patient flow</div><h2 className="mt-2 text-2xl font-bold">Appointments</h2><p className="mt-2 text-sm text-muted">Review requests and keep patients updated.</p></div><AppointmentManager initial={listAppointments(clinic.slug)} clinicId={clinic.slug} /></div>;
}
