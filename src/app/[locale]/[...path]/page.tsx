import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { ServicePage } from "@/components/pages/ServicePage";
import { ServicesIndex } from "@/components/pages/ServicesIndex";
import { TeamPage } from "@/components/pages/TeamPage";
import { getDict } from "@/content";
import { href, isLocale, locales, pageKeys, paths, resolvePage, serviceKeys, type PageKey, type ServiceKey } from "@/lib/i18n";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type P = { locale: string; path: string[] };
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => pageKeys.filter((k) => k !== "home").map((k) => ({ locale, path: paths[k][locale].split("/") })));
}

function resolve(locale: string, path: string[]): { locale: "en" | "es"; key: PageKey } | null {
  if (!isLocale(locale)) return null;
  const key = resolvePage(locale, path);
  return key ? { locale, key } : null;
}

export async function generateMetadata({ params }: { params: Promise<P> }): Promise<Metadata> {
  const { locale, path } = await params;
  const r = resolve(locale, path);
  if (!r) return {};
  const d = getDict(r.locale);
  if ((serviceKeys as readonly string[]).includes(r.key)) {
    const s = d.services[r.key as ServiceKey];
    return pageMetadata(r.locale, r.key, s.metaTitle, s.metaDescription);
  }
  const m = d.meta[r.key as "services" | "team" | "contact" | "privacy"];
  const meta = pageMetadata(r.locale, r.key, m.title, m.description);
  return r.key === "privacy" ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function Page({ params }: { params: Promise<P> }) {
  const { locale, path } = await params;
  const r = resolve(locale, path);
  if (!r) notFound();
  const { locale: l, key } = r;
  const d = getDict(l);
  if ((serviceKeys as readonly string[]).includes(key)) return <ServicePage locale={l} k={key as ServiceKey} />;
  switch (key) {
    case "services": return <ServicesIndex locale={l} />;
    case "team": return <TeamPage locale={l} />;
    case "privacy": return <PrivacyPage locale={l} />;
    case "contact":
      return (<><JsonLd data={breadcrumbSchema([{ name: d.ui.home, url: href(l, "home") }, { name: d.ui.contact, url: href(l, "contact") }])} /><ContactSection locale={l} h1 /></>);
    default: notFound();
  }
}
