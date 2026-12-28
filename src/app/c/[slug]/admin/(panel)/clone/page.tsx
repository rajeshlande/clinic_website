import { notFound } from "next/navigation";
import CloneForm from "@/components/clone-form";
import { getClinic } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ClonePage({ params }: { params: Promise<{ slug: string }> }) {
  const clinic = getClinic((await params).slug);
  if (!clinic) notFound();
  return <div><div className="mb-7"><div className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Copy to configure</div><h2 className="mt-2 text-2xl font-bold">Clone this website</h2><p className="mt-2 text-sm text-muted">Start with a proven design instead of building from scratch.</p></div><CloneForm clinic={clinic} /></div>;
}
