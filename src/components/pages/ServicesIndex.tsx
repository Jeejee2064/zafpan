import { getDict } from "@/content";
import { href, type Locale } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "../JsonLd";
import { CtaBand, PageHero } from "../PageHero";
import { Faq, ServicesSection } from "../Sections";
import { Process } from "../Process";

export function ServicesIndex({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.ui.home, url: href(locale, "home") }, { name: d.ui.services, url: href(locale, "services") }])} />
      <PageHero locale={locale} crumbs={[{ name: d.ui.services }]} h1={d.servicesSection.title} lead={d.servicesSection.sub} />
      <ServicesSection locale={locale} heading="h2" />
      <Process eyebrow={d.process.eyebrow} title={d.process.title} steps={d.process.steps} />
      <Faq items={d.homeFaq} title={d.ui.faqTitle} />
      <CtaBand locale={locale} />
    </>
  );
}
