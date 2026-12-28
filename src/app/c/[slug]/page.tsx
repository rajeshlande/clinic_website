import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClinicSite from "@/components/clinic-site";
import { getClinic } from "@/lib/store";
import { firstParam, resolveLanguage } from "@/lib/page-utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const clinic = getClinic(slug);
  if (!clinic) return { title: "Clinic not found" };
  return { title: `${clinic.name} — OPD Clinic`, description: clinic.tagline.en };
}

export default async function ClinicPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string | string[] }> }) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const clinic = getClinic(slug);
  if (!clinic) notFound();
  const lang = resolveLanguage(clinic, firstParam(query.lang));
  return <ClinicSite clinic={clinic} lang={lang} />;
}
