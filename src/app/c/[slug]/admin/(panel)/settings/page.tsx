import { notFound } from "next/navigation";
import AdminSettingsForm from "@/components/admin-settings-form";
import { getClinic } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function SettingsPage({ params }: { params: Promise<{ slug: string }> }) {
  const clinic = getClinic((await params).slug);
  if (!clinic) notFound();
  return <div><div className="mb-7"><div className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Self-configuration</div><h2 className="mt-2 text-2xl font-bold">Website settings</h2><p className="mt-2 text-sm text-muted">Edit your content, design and legal information. Changes save to this clinic only.</p></div><AdminSettingsForm clinic={clinic} /></div>;
}
