import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AdminLoginForm from "@/components/admin-login-form";
import ThemeProvider from "@/components/theme-provider";
import { ClinicMark, Container, Motif } from "@/components/ui";
import { getClinic } from "@/lib/store";
import { getTheme } from "@/lib/themes";
import { getSession } from "@/lib/auth";
import { firstParam } from "@/lib/page-utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Clinic admin — Sign in" };

export default async function AdminLoginPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ next?: string | string[]; error?: string | string[] }> }) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const clinic = getClinic(slug);
  if (!clinic) notFound();
  const session = await getSession();
  if (session?.clinicId === clinic.slug) redirect(`/c/${clinic.slug}/admin`);
  return (
    <ThemeProvider theme={getTheme(clinic.themeId)}>
      <main className="relative isolate min-h-screen overflow-hidden bg-bg py-10">
        <Motif theme={getTheme(clinic.themeId)} />
        <Container className="relative grid min-h-[calc(100vh-5rem)] items-center gap-10 lg:grid-cols-2">
          <div className="hidden lg:block"><Link href={`/c/${clinic.slug}`}><ClinicMark name={clinic.name} /></Link><h2 className="mt-10 max-w-lg text-5xl font-bold leading-tight tracking-tight">Your clinic.<br /><span className="text-brand">Your website.</span></h2><p className="mt-5 max-w-md text-base leading-7 text-muted">Manage appointments, update services and keep your legal information current — all from one simple dashboard.</p></div>
          <div className="mx-auto w-full max-w-md"><AdminLoginForm clinic={clinic} next={firstParam(query.next)} error={firstParam(query.error)} /><Link href={`/c/${clinic.slug}`} className="mt-5 block text-center text-xs font-semibold text-muted hover:text-brand">← Back to public website</Link></div>
        </Container>
      </main>
    </ThemeProvider>
  );
}
