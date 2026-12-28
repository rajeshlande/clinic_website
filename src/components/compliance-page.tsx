import Link from "next/link";
import type { Clinic, Lang } from "@/lib/types";
import { getTheme } from "@/lib/themes";
import { getDict } from "@/lib/i18n";
import { ACT_NAME, pick } from "@/lib/compliance";
import ThemeProvider from "./theme-provider";
import { ClinicChrome } from "./clinic-chrome";
import { Badge, ButtonLink, Container, SectionHeading } from "./ui";

export default function CompliancePage({ clinic, lang, kind }: { clinic: Clinic; lang: Lang; kind: "charges" | "rights" }) {
  const theme = getTheme(clinic.themeId);
  const dict = getDict(lang);
  const base = `/c/${clinic.slug}`;
  const isCharges = kind === "charges";
  return (
    <ThemeProvider theme={theme}>
      <ClinicChrome clinic={clinic} lang={lang} dict={dict}>
        <main className="py-12 sm:py-16 lg:py-20">
          <Container>
            <Link href={base} className="text-xs font-bold text-brand">← {dict.common.back} {clinic.name}</Link>
            <div className="mt-8 max-w-3xl">
              <Badge>{pick(ACT_NAME, lang)}</Badge>
              <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{isCharges ? dict.sections.charges : dict.sections.rights}</h1>
              <p className="mt-5 text-base leading-8 text-muted">{isCharges ? pick(clinic.chargesNote, lang) : pick(clinic.patientRights, lang)}</p>
            </div>
            {isCharges ? (
              <div className="mt-10 overflow-hidden rounded-theme border border-line bg-surface shadow-theme">
                <div className="grid grid-cols-[1fr_1fr_auto] gap-3 border-b border-line bg-ink px-5 py-4 text-xs font-bold uppercase tracking-wider text-bg sm:grid-cols-[1fr_2fr_auto] sm:px-7"><span>Category</span><span>Service / item</span><span>Rate</span></div>
                {clinic.charges.map((charge, index) => (
                  <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-3 border-b border-line px-5 py-5 text-sm last:border-0 sm:grid-cols-[1fr_2fr_auto] sm:px-7">
                    <span className="text-xs font-semibold text-brand">{pick(charge.category, lang)}</span><span className="text-ink">{pick(charge.item, lang)}</span><span className="whitespace-nowrap font-bold text-ink">{charge.price}</span>
                  </div>
                ))}
                {clinic.charges.length === 0 && <div className="p-8 text-center text-sm text-muted">No charges published yet. Please contact the clinic.</div>}
              </div>
            ) : (
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {[
                  ["01", "Understand your care", "Receive clear information about your illness, diagnosis and treatment options."],
                  ["02", "Your records", "Access your medical records and request copies whenever you need them."],
                  ["03", "Informed consent", "Ask questions and give informed consent before any procedure."],
                  ["04", "Second opinion", "Seek another medical opinion without hesitation."],
                  ["05", "Privacy", "Your health information is kept private and confidential."],
                  ["06", "Respect & billing", "Receive non-discriminatory care and an itemised bill for all charges."],
                ].map(([number, title, text]) => <div key={number} className="rounded-theme border border-line bg-surface p-6"><div className="text-xs font-bold text-brand">{number}</div><h2 className="mt-3 text-lg font-bold">{title}</h2><p className="mt-2 text-sm leading-6 text-muted">{text}</p></div>)}
              </div>
            )}
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="rounded-theme border border-line bg-surface p-5"><div className="text-xs font-bold uppercase tracking-wider text-brand">{dict.sections.emergency}</div><p className="mt-3 text-sm leading-6 text-muted">{pick(clinic.emergencyNote, lang)}</p></div>
              <div className="rounded-theme border border-line bg-surface p-5"><div className="text-xs font-bold uppercase tracking-wider text-brand">{dict.sections.privacy}</div><p className="mt-3 text-sm leading-6 text-muted">{pick(clinic.privacyNote, lang)}</p></div>
              <div className="rounded-theme border border-line bg-surface p-5"><div className="text-xs font-bold uppercase tracking-wider text-brand">{dict.sections.grievance}</div><p className="mt-3 text-sm font-semibold">{clinic.grievance.officer}</p><a href={`tel:${clinic.grievance.phone}`} className="mt-2 block text-sm text-brand">{clinic.grievance.phone}</a></div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3"><ButtonLink href={`${base}#booking`}>{dict.nav.book} →</ButtonLink><ButtonLink href={base} variant="secondary">{dict.common.back}</ButtonLink></div>
          </Container>
        </main>
      </ClinicChrome>
    </ThemeProvider>
  );
}
