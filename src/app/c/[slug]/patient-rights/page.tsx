import { notFound } from "next/navigation";
import CompliancePage from "@/components/compliance-page";
import { getClinic } from "@/lib/store";
import { firstParam, resolveLanguage } from "@/lib/page-utils";

export const dynamic = "force-dynamic";

export default async function PatientRightsPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string | string[] }> }) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const clinic = getClinic(slug);
  if (!clinic) notFound();
  return <CompliancePage clinic={clinic} lang={resolveLanguage(clinic, firstParam(query.lang))} kind="rights" />;
}
