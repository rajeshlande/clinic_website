import Link from "next/link";
import type { Clinic } from "@/lib/types";
import type { Session } from "@/lib/auth";
import { ClinicMark } from "./ui";

export default function AdminShell({ clinic, session, children }: { clinic: Clinic; session: Session; children: React.ReactNode }) {
  const base = `/c/${clinic.slug}/admin`;
  const links = [
    { href: base, label: "Dashboard" },
    { href: `${base}/appointments`, label: "Appointments" },
    { href: `${base}/settings`, label: "Site settings" },
    { href: `${base}/clone`, label: "Clone site" },
  ];
  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-line bg-bg">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4"><Link href={`/c/${clinic.slug}`}><ClinicMark name={clinic.name} /></Link><span className="rounded-full bg-brand/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand">Admin</span></div>
          <nav className="flex flex-wrap items-center gap-1" aria-label="Admin navigation">{links.map((link) => <Link key={link.href} href={link.href} className="rounded-lg px-3 py-2 text-xs font-semibold text-muted transition hover:bg-brand/10 hover:text-brand">{link.label}</Link>)}<Link href={`/c/${clinic.slug}`} className="rounded-lg px-3 py-2 text-xs font-semibold text-muted hover:text-brand">View site ↗</Link><Link href={`/c/${clinic.slug}/admin/logout`} className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-ink hover:border-brand hover:text-brand">Sign out</Link></nav>
        </div>
      </header>
      <div className="mx-auto max-w-[1400px] px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><div className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Clinic workspace</div><h1 className="mt-2 text-3xl font-bold">Good to see you, {session.username}</h1><p className="mt-2 text-sm text-muted">Everything for {clinic.name}, in one place.</p></div><div className="text-xs text-muted">{clinic.city}, {clinic.state}</div></div>
        {children}
      </div>
    </div>
  );
}
