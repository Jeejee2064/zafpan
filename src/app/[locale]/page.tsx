import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Process } from "@/components/Process";
import { About, Audience, Faq, ServicesSection, TeamTeaser, TrustBar, Why } from "@/components/Sections";
import { getDict } from "@/content";
import { isLocale } from "@/lib/i18n";
import { faqSchema, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getDict(locale).meta.home;
  return pageMetadata(locale, "home", m.title, m.description);
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  return (
    <>
      <JsonLd data={faqSchema(d.homeFaq, locale)} />
      <Hero locale={locale} />
      <TrustBar locale={locale} />
      <About locale={locale} />
      <ServicesSection locale={locale} />
      <Audience locale={locale} />
      <Process eyebrow={d.process.eyebrow} title={d.process.title} steps={d.process.steps} />
      <Why locale={locale} />
      <TeamTeaser locale={locale} />
      <Faq items={d.homeFaq} title={d.ui.faqTitle} />
      <ContactSection locale={locale} />
    </>
  );
}
