import { notFound, redirect } from "next/navigation";
import AdminShell from "@/components/admin-shell";
import ThemeProvider from "@/components/theme-provider";
import { getSession } from "@/lib/auth";
import { getTheme } from "@/lib/themes";
import { getClinic } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const clinic = getClinic(slug);
  if (!clinic) notFound();
  const session = await getSession();
  if (!session || session.clinicId !== clinic.slug) redirect(`/c/${clinic.slug}/admin/login`);
  return <ThemeProvider theme={getTheme(clinic.themeId)}><AdminShell clinic={clinic} session={session}>{children}</AdminShell></ThemeProvider>;
}
