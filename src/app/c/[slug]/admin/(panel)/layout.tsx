import { notFound, redirect } from "next/navigation";
import AdminShell from "@/components/admin-shell";
import ThemeProvider from "@/components/theme-provider";
import { getSession } from "@/lib/auth";
import { getTheme } from "@/lib/themes";
import { getClinic } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function AdminPanelLayout({ children, params }: { children: React.ReactNode; params: { slug: string } }) {
  const clinic = getClinic(params.slug);
  if (!clinic) notFound();
  const session = getSession();
  if (!session || session.clinicId !== clinic.slug) redirect(`/c/${clinic.slug}/admin/login`);
  return <ThemeProvider theme={getTheme(clinic.themeId)}><AdminShell clinic={clinic} session={session}>{children}</AdminShell></ThemeProvider>;
}
