import Link from "next/link";
import type { Clinic, Lang, ThemeDescriptor } from "@/lib/types";
import type { Dict } from "@/lib/i18n";
import { pick } from "@/lib/compliance";
import { Badge, ButtonLink, Container, Motif, SectionHeading } from "./ui";
import MedicalVisual from "./medical-visual";

function initials(name: string) {
  return name.replace(/^Dr\.\s*/, "").split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

export function Hero({ clinic, theme, lang, dict }: { clinic: Clinic; theme: ThemeDescriptor; lang: Lang; dict: Dict }) {
  const base = `/c/${clinic.slug}`;
  const title = pick(clinic.tagline, lang);
  const about = pick(clinic.about, lang);

  function content(center = false, large = false) {
    return (
      <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
        <Badge className="mb-5"><span className="h-1.5 w-1.5 rounded-full bg-brand" />{dict.hero.badge}</Badge>
        <h1 className={`${large ? "text-5xl sm:text-7xl lg:text-8xl" : "text-4xl sm:text-5xl lg:text-6xl"} font-bold tracking-[-0.04em]`}>{title}</h1>
        <p className={`mt-6 text-base leading-8 text-muted sm:text-lg ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>{about}</p>
        <div className={`mt-8 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
          <ButtonLink href={`${base}#booking`}>{dict.hero.cta1}<span aria-hidden="true">→</span></ButtonLink>
          <ButtonLink href="#services" variant="secondary">{dict.hero.cta2}</ButtonLink>
        </div>
        <div className={`mt-7 flex items-center gap-2 text-xs font-medium text-muted ${center ? "justify-center" : ""}`}>
          <span className="grid h-5 w-5 place-items-center rounded-full bg-brand/10 text-brand">✓</span>{dict.hero.trust}
        </div>
      </div>
    );
  }

  if (theme.heroLayout === "fullBleed") {
    return (
      <section className="relative isolate overflow-hidden bg-bg text-ink">
        <Motif theme={theme} />
        <Container className="relative grid min-h-[650px] items-center gap-10 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="relative z-10">{content(false, true)}</div>
          <div className="relative z-10"><MedicalVisual theme={theme} clinicName={clinic.name} /></div>
        </Container>
        <div className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[0.25em] text-muted">OPD / {new Date().getFullYear()} / {clinic.city}</div>
      </section>
    );
  }

  if (theme.heroLayout === "centered") {
    return (
      <section className="relative isolate overflow-hidden border-b border-line">
        <Motif theme={theme} />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          {content(true, theme.id === "luxecare")}
          <div className="mx-auto mt-12 max-w-5xl"><MedicalVisual theme={theme} clinicName={clinic.name} compact /></div>
        </Container>
      </section>
    );
  }

  if (theme.heroLayout === "sidebar") {
    return (
      <section className="relative isolate overflow-hidden border-b border-line">
        <Motif theme={theme} />
        <Container className="relative grid gap-10 py-14 lg:grid-cols-[120px_1fr_1fr] lg:py-20">
          <div className="hidden flex-col justify-between border-r border-line pr-6 lg:flex">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">OPD</span>
            <span className="text-xs leading-6 text-muted">{clinic.city}<br />{clinic.state}</span>
            <span className="text-3xl font-bold text-brand">+</span>
          </div>
          <div className="flex items-center">{content()}</div>
          <MedicalVisual theme={theme} clinicName={clinic.name} />
        </Container>
      </section>
    );
  }

  if (theme.heroLayout === "magazine") {
    return (
      <section className="relative isolate overflow-hidden border-b border-line">
        <Motif theme={theme} />
        <Container className="relative py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>{content(false, true)}</div>
            <div className="relative">
              <MedicalVisual theme={theme} clinicName={clinic.name} />
              <div className="absolute -left-4 -top-4 -z-10 h-24 w-24 rounded-theme bg-accent" />
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-xs font-bold uppercase tracking-widest text-muted"><span>{clinic.city}</span><span>·</span><span>OPD / Diagnostics / Wellness</span><span>·</span><span>Book online</span></div>
        </Container>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <Motif theme={theme} />
      <Container className="relative grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:py-20">
        <div>{content()}</div>
        <div className="relative"><MedicalVisual theme={theme} clinicName={clinic.name} /><div className="absolute -bottom-5 -left-5 -z-10 h-28 w-28 rounded-theme bg-accent/70" /></div>
      </Container>
    </section>
  );
}

export function Services({ clinic, lang, dict }: { clinic: Clinic; lang: Lang; dict: Dict }) {
  return (
    <section id="services" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Care, made simple" title={dict.sections.services} subtitle={dict.sections.servicesSub} />
          <ButtonLink href="#booking" variant="ghost" className="self-start sm:self-auto">{dict.common.learnMore} →</ButtonLink>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clinic.services.map((service, index) => (
            <article key={service.id} className="group relative overflow-hidden rounded-theme border border-line bg-surface p-5 shadow-theme transition duration-300 hover:-translate-y-1 hover:border-brand sm:p-6">
              <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-theme bg-brand/10 text-2xl">{service.icon}</span><span className="text-xs font-bold text-muted/60">0{index + 1}</span></div>
              <h3 className="mt-6 text-xl font-bold">{pick(service.title, lang)}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{pick(service.desc, lang)}</p>
              <Link href="#booking" className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-brand">Book this service <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Doctors({ clinic, lang, dict }: { clinic: Clinic; lang: Lang; dict: Dict }) {
  return (
    <section id="doctors" className="scroll-mt-24 border-y border-line bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow="People you can trust" title={dict.sections.doctors} subtitle={dict.sections.doctorsSub} align="center" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {clinic.doctors.map((doctor, index) => (
            <article key={doctor.id} className="overflow-hidden rounded-theme border border-line bg-bg shadow-theme">
              <div className={`relative flex h-40 items-center justify-center overflow-hidden ${index % 2 ? "bg-brand/10" : "bg-accent/10"}`}>
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand/10" />
                <div className="grid h-24 w-24 place-items-center rounded-full border-4 border-bg bg-brand font-head text-3xl font-bold text-[rgb(var(--c-bg))] shadow-theme">{initials(doctor.name)}</div>
                <span className="absolute bottom-3 right-4 rounded-full bg-bg px-2.5 py-1 text-[10px] font-bold text-brand">{doctor.experience} experience</span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-xl font-bold">{doctor.name}</h3>
                <p className="mt-1 text-xs font-semibold text-brand">{doctor.qualification}</p>
                <p className="mt-3 text-sm text-muted">{pick(doctor.speciality, lang)}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-muted"><span>{doctor.days}</span><span>{doctor.timings}</span></div>
                <Link href="#booking" className="mt-5 flex items-center justify-center rounded-theme border border-line py-2.5 text-xs font-bold text-ink transition hover:border-brand hover:text-brand">{dict.sections.bookNow} →</Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Stats({ clinic, lang }: { clinic: Clinic; lang: Lang }) {
  return (
    <section className="bg-ink py-10 text-bg sm:py-12">
      <Container className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {clinic.stats.map((stat) => <div key={stat.value} className="text-center lg:text-left"><div className="font-head text-3xl font-bold text-brand sm:text-4xl">{stat.value}</div><div className="mt-2 text-xs leading-5 text-bg/65">{pick(stat.label, lang)}</div></div>)}
      </Container>
    </section>
  );
}

export function Testimonials({ clinic, lang, dict }: { clinic: Clinic; lang: Lang; dict: Dict }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow="Real experiences" title={dict.sections.testimonials} subtitle={dict.sections.testimonialsSub} align="center" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {clinic.testimonials.map((testimonial) => (
            <figure key={testimonial.id} className="flex flex-col rounded-theme border border-line bg-surface p-6 shadow-theme">
              <div className="text-sm tracking-widest text-brand" aria-label={`${testimonial.rating} out of 5 stars`}>{"★".repeat(testimonial.rating)}{"☆".repeat(5 - testimonial.rating)}</div>
              <blockquote className="mt-5 flex-1 text-sm leading-7 text-ink">“{pick(testimonial.text, lang)}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4"><span className="grid h-9 w-9 place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">{initials(testimonial.name)}</span><span className="text-sm font-bold">{testimonial.name}</span><span className="ml-auto text-[10px] text-muted">Verified patient</span></figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CompliancePanel({ clinic, lang, dict }: { clinic: Clinic; lang: Lang; dict: Dict }) {
  const base = `/c/${clinic.slug}`;
  return (
    <section id="compliance" className="scroll-mt-24 border-y border-line bg-surface py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Transparency, by design" title="Your care, clearly accounted for" subtitle={pick(clinic.chargesNote, lang)} />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className={`${clinic.settings.showRegistration ? "" : "hidden"} rounded-theme border border-line bg-bg p-6 shadow-theme`}>
            <div className="flex items-center justify-between gap-3"><Badge>{dict.sections.registration}</Badge><span className="text-xl">✓</span></div>
            <h3 className="mt-5 text-xl font-bold">{clinic.registration.certNo}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{clinic.registration.authority}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-ink"><span>Valid: {clinic.registration.validFrom}</span><span>to {clinic.registration.validTo}</span></div>
          </div>
          <div className={`${clinic.settings.showEmergency ? "" : "hidden"} rounded-theme border border-brand/30 bg-brand/10 p-6 shadow-theme`}>
            <Badge className="bg-bg">{dict.sections.emergency}</Badge>
            <p className="mt-5 text-sm leading-7 text-ink">{pick(clinic.emergencyNote, lang)}</p>
            <a href={`tel:${clinic.phone}`} className="mt-5 inline-flex rounded-theme bg-brand px-4 py-2.5 text-xs font-bold text-[rgb(var(--c-bg))]">{dict.common.call} {clinic.phone}</a>
          </div>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <Link href={`${base}/charges?lang=${lang}`} className={`${clinic.settings.showCharges ? "" : "hidden"} group rounded-theme border border-line bg-bg p-6 transition hover:border-brand`}>
            <div className="text-xs font-bold uppercase tracking-wider text-brand">{dict.sections.charges} ↗</div>
            <div className="mt-4 space-y-3">{clinic.charges.slice(0, 3).map((charge, i) => <div key={i} className="flex items-center justify-between gap-3 text-sm"><span className="text-muted">{pick(charge.item, lang)}</span><span className="font-bold text-ink">{charge.price}</span></div>)}</div>
          </Link>
          <Link href={`${base}/patient-rights?lang=${lang}`} className={`${clinic.settings.showPatientRights ? "" : "hidden"} group rounded-theme border border-line bg-bg p-6 transition hover:border-brand`}>
            <div className="text-xs font-bold uppercase tracking-wider text-brand">{dict.sections.rights} ↗</div>
            <p className="mt-4 line-clamp-4 text-sm leading-6 text-muted">{pick(clinic.patientRights, lang)}</p>
            <span className="mt-5 inline-block text-xs font-bold text-brand">Read the charter →</span>
          </Link>
          <div className={`${clinic.settings.showGrievance ? "" : "hidden"} rounded-theme border border-line bg-bg p-6`}>
            <div className="text-xs font-bold uppercase tracking-wider text-brand">{dict.sections.grievance}</div>
            <p className="mt-4 text-sm font-semibold text-ink">{clinic.grievance.officer}</p>
            <a href={`tel:${clinic.grievance.phone}`} className="mt-2 block text-sm text-muted hover:text-brand">{clinic.grievance.phone}</a>
            <p className="mt-4 text-xs leading-5 text-muted">{pick(clinic.privacyNote, lang)}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function BookingCta({ clinic, lang, dict, children }: { clinic: Clinic; lang: Lang; dict: Dict; children: React.ReactNode }) {
  return <section id="booking" className="scroll-mt-24 py-16 sm:py-20 lg:py-24"><Container><div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr]"><div className="lg:sticky lg:top-28"><SectionHeading eyebrow="We are here for you" title={dict.booking.title} subtitle={dict.booking.sub} /><div className="mt-8 rounded-theme border border-line bg-surface p-5"><div className="text-xs font-bold uppercase tracking-wider text-brand">Opening hours</div><p className="mt-3 text-sm leading-7 text-muted">{pick(clinic.hours, lang)}</p><a href={`tel:${clinic.phone}`} className="mt-4 inline-flex text-sm font-bold text-brand">{dict.common.call}: {clinic.phone} →</a></div></div>{children}</div></Container></section>;
}
