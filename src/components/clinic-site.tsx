import type { Clinic, Lang } from "@/lib/types";
import { getTheme } from "@/lib/themes";
import { getDict } from "@/lib/i18n";
import ThemeProvider from "./theme-provider";
import { ClinicChrome } from "./clinic-chrome";
import { BookingCta, CompliancePanel, Doctors, Hero, Services, Stats, Testimonials } from "./public-sections";
import BookingForm from "./booking-form";

export default function ClinicSite({ clinic, lang }: { clinic: Clinic; lang: Lang }) {
  const theme = getTheme(clinic.themeId);
  const dict = getDict(lang);
  return (
    <ThemeProvider theme={theme}>
      <ClinicChrome clinic={clinic} lang={lang} dict={dict}>
        <main>
          <Hero clinic={clinic} theme={theme} lang={lang} dict={dict} />
          <Services clinic={clinic} lang={lang} dict={dict} />
          <Doctors clinic={clinic} lang={lang} dict={dict} />
          {clinic.settings.showStats && <Stats clinic={clinic} lang={lang} />}
          {clinic.settings.showTestimonials && <Testimonials clinic={clinic} lang={lang} dict={dict} />}
          <CompliancePanel clinic={clinic} lang={lang} dict={dict} />
          <BookingCta clinic={clinic} lang={lang} dict={dict}>
            <BookingForm clinic={clinic} lang={lang} dict={dict} />
          </BookingCta>
        </main>
      </ClinicChrome>
    </ThemeProvider>
  );
}
