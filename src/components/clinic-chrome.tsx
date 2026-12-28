import Link from "next/link";
import type { Clinic, Lang, ThemeDescriptor } from "@/lib/types";
import type { Dict } from "@/lib/i18n";
import { ACT_NAME, pick } from "@/lib/compliance";
import { LANG_META } from "@/lib/types";
import { ClinicMark, Container } from "./ui";
import LanguageSwitcher from "./language-switcher";

export function ClinicNav({ clinic, lang, dict }: { clinic: Clinic; lang: Lang; dict: Dict }) {
  const base = `/c/${clinic.slug}`;
  const links = [
    { href: `${base}#services`, label: dict.nav.services },
    { href: `${base}#doctors`, label: dict.nav.doctors },
    ...(clinic.settings.showCharges ? [{ href: `${base}/charges?lang=${lang}`, label: dict.nav.charges }] : []),
    ...(clinic.settings.showPatientRights ? [{ href: `${base}/patient-rights?lang=${lang}`, label: dict.nav.rights }] : []),
    { href: `${base}#contact`, label: dict.nav.contact },
  ];
  return (
    <>
      <div className="bg-ink px-4 py-2 text-center text-[11px] font-medium text-bg sm:text-xs">
        {clinic.settings.showRegistration && <>
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-brand align-middle" />
          {pick({ en: `Registered · ${clinic.registration.certNo}`, hi: `पंजीकृत · ${clinic.registration.certNo}`, mr: `नोंदणीकृत · ${clinic.registration.certNo}` }, lang)}
          <span className="mx-2 opacity-40">•</span>
        </>}
        <a className="underline decoration-brand/50 underline-offset-2" href={`tel:${clinic.phone}`}>{dict.common.call}: {clinic.phone}</a>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-xl">
        <Container className="flex h-[72px] items-center justify-between gap-3">
          <Link href={base} aria-label={clinic.name}><ClinicMark name={clinic.name} /></Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {links.map((link) => <Link key={link.href} href={link.href} className="text-xs font-semibold text-muted transition hover:text-brand">{link.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block"><LanguageSwitcher lang={lang} languages={clinic.enabledLanguages} /></div>
            <Link href={`${base}#booking`} className="hidden rounded-theme bg-brand px-4 py-2.5 text-xs font-bold text-[rgb(var(--c-bg))] shadow-theme transition hover:bg-brand-dark sm:inline-flex">{dict.nav.book}</Link>
            <details className="relative lg:hidden">
              <summary className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-full border border-line px-3 text-xs font-bold text-ink"><span aria-hidden="true">☰</span><span className="hidden xs:inline">Menu</span></summary>
              <div className="absolute right-0 top-12 w-64 rounded-theme border border-line bg-bg p-3 shadow-theme-lg">
                <div className="mb-2 px-2 sm:hidden"><LanguageSwitcher lang={lang} languages={clinic.enabledLanguages} /></div>
                {links.map((link) => <Link key={link.href} href={link.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface hover:text-brand">{link.label}</Link>)}
                <Link href={`${base}#booking`} className="mt-2 block rounded-theme bg-brand px-3 py-3 text-center text-sm font-bold text-[rgb(var(--c-bg))]">{dict.nav.book}</Link>
              </div>
            </details>
          </div>
        </Container>
      </header>
    </>
  );
}

export function ClinicFooter({ clinic, lang, dict }: { clinic: Clinic; lang: Lang; dict: Dict }) {
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <ClinicMark name={clinic.name} />
          <p className="mt-5 max-w-md text-sm leading-7 text-muted">{pick(clinic.about, lang)}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {clinic.enabledLanguages.map((language) => <Link key={language} href={`/c/${clinic.slug}?lang=${language}`} className="rounded-full border border-line px-3 py-1.5 text-[11px] font-semibold text-muted hover:border-brand hover:text-brand">{LANG_META[language].native}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand">{dict.sections.contact}</h3>
          <address className="mt-4 text-sm not-italic leading-7 text-muted">{clinic.address}<br />{clinic.city}, {clinic.state} {clinic.pincode}</address>
          <a href={`tel:${clinic.phone}`} className="mt-3 block text-sm font-semibold text-ink hover:text-brand">{clinic.phone}</a>
          <a href={`mailto:${clinic.email}`} className="mt-1 block text-sm text-muted hover:text-brand">{clinic.email}</a>
          <p className="mt-4 text-xs leading-6 text-muted">{pick(clinic.hours, lang)}</p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand">{dict.sections.grievance}</h3>
          <p className="mt-4 text-sm font-semibold text-ink">{clinic.grievance.officer}</p>
          <a href={`tel:${clinic.grievance.phone}`} className="mt-2 block text-sm text-muted hover:text-brand">{clinic.grievance.phone}</a>
          <a href={`mailto:${clinic.grievance.email}`} className="mt-1 block text-sm text-muted hover:text-brand">{clinic.grievance.email}</a>
          <div className="mt-5 rounded-theme border border-line bg-bg p-3 text-xs leading-5 text-muted">
            <div className="font-bold text-ink">{dict.sections.registration}</div>
            <div className="mt-1">{clinic.registration.certNo}</div>
            <div className="mt-1">{clinic.registration.validFrom} → {clinic.registration.validTo}</div>
          </div>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-3 py-5 text-[11px] leading-5 text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} {clinic.name}. {dict.footer.rights}</div>
          <div className="max-w-xl">{dict.footer.made} · <span className="text-brand">{pick(ACT_NAME, lang)}</span></div>
          <Link href={`/c/${clinic.slug}/admin/login`} className="font-semibold text-ink hover:text-brand">Clinic admin →</Link>
        </Container>
      </div>
    </footer>
  );
}

export function ClinicChrome({ clinic, lang, dict, children }: { clinic: Clinic; lang: Lang; dict: Dict; children: React.ReactNode }) {
  return <><ClinicNav clinic={clinic} lang={lang} dict={dict} />{children}<ClinicFooter clinic={clinic} lang={lang} dict={dict} /></>;
}

export type { ThemeDescriptor };
