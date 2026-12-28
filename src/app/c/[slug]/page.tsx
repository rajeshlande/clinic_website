import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClinicSite from "@/components/clinic-site";
import { getClinic } from "@/lib/store";
import { firstParam, resolveLanguage } from "@/lib/page-utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const clinic = getClinic(params.slug);
  if (!clinic) return { title: "Clinic not found" };
  return { title: `${clinic.name} — OPD Clinic`, description: clinic.tagline.en };
}

export default function ClinicPage({ params, searchParams }: { params: { slug: string }; searchParams: { lang?: string | string[] } }) {
  const clinic = getClinic(params.slug);
  if (!clinic) notFound();
  const lang = resolveLanguage(clinic, firstParam(searchParams.lang));
  return <ClinicSite clinic={clinic} lang={lang} />;
}
