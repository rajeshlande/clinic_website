import { notFound } from "next/navigation";
import CompliancePage from "@/components/compliance-page";
import { getClinic } from "@/lib/store";
import { firstParam, resolveLanguage } from "@/lib/page-utils";

export const dynamic = "force-dynamic";

export default function PatientRightsPage({ params, searchParams }: { params: { slug: string }; searchParams: { lang?: string | string[] } }) {
  const clinic = getClinic(params.slug);
  if (!clinic) notFound();
  return <CompliancePage clinic={clinic} lang={resolveLanguage(clinic, firstParam(searchParams.lang))} kind="rights" />;
}
