import type { Metadata } from "next";
import { getDict } from "@/content";
import { href, locales, type Locale, type PageKey, type ServiceKey } from "./i18n";
import { site } from "./site";

export const abs = (path: string) => `${site.url}${path}`;

export function alternatesFor(locale: Locale, key: PageKey) {
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, abs(href(l, key))]));
  languages["x-default"] = abs(href("en", key));
  return { canonical: abs(href(locale, key)), languages };
}

export function pageMetadata(locale: Locale, key: PageKey, title: string, description: string): Metadata {
  const d = getDict(locale);
  const other = locales.find((l) => l !== locale)!;
  return {
    title,
    description,
    alternates: alternatesFor(locale, key),
    openGraph: {
      title: `${title} | Zafpan`, description, url: abs(href(locale, key)), siteName: "Zafpan", type: "website",
      locale: d.ogLocale, alternateLocale: [getDict(other).ogLocale],
    },
    twitter: { card: "summary_large_image", title: `${title} | Zafpan`, description },
  };
}

const orgId = `${site.url}/#organization`;
const personId = (n: string) => `${site.url}/#${n}`;

export function baseGraph(locale: Locale) {
  const d = getDict(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": orgId,
        name: "Zafpan",
        legalName: site.legalName,
        url: abs(`/${locale}`),
        logo: { "@type": "ImageObject", url: abs("/images/logo-dark.png") },
        image: abs("/opengraph-image.png"),
        description: d.meta.home.description,
        email: site.email,
        telephone: `+${site.phoneRaw}`,
        address: {
          "@type": "PostalAddress", streetAddress: site.address.street, postalCode: site.address.postal,
          addressLocality: site.address.city, addressRegion: "Bocas del Toro", addressCountry: site.address.countryCode,
        },
        areaServed: { "@type": "Country", name: "Panama" },
        availableLanguage: ["English", "Spanish"],
        knowsAbout: ["Panama residency visas", "Immigration to Panama", "Panama tax registration", "Panama bank account opening for foreigners", "Panama company incorporation", "Panama property transfers"],
        founder: [{ "@id": personId("nikolas") }, { "@id": personId("mireille") }],
        contactPoint: { "@type": "ContactPoint", telephone: `+${site.phoneRaw}`, email: site.email, contactType: "customer service", availableLanguage: ["English", "Spanish"] },
      },
      {
        "@type": "Person", "@id": personId("nikolas"), name: "Yersil Nikolas Sánchez Espino", jobTitle: locale === "es" ? "Abogado" : "Attorney",
        worksFor: { "@id": orgId }, image: abs("/images/nikolas.webp"), url: abs(href(locale, "team")),
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Universidad Santa María la Antigua" },
          { "@type": "CollegeOrUniversity", name: "Universidad de Alicante" },
        ],
        knowsLanguage: "es",
      },
      {
        "@type": "Person", "@id": personId("mireille"), name: "Mireille Robinson", jobTitle: locale === "es" ? "Consultora" : "Consultant",
        worksFor: { "@id": orgId }, alumniOf: { "@type": "CollegeOrUniversity", name: "University of Johannesburg" }, knowsLanguage: "en",
        image: abs("/images/mireille.webp"), url: abs(href(locale, "team")),
      },
      {
        "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: "Zafpan", inLanguage: locales as unknown as string[], publisher: { "@id": orgId },
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.url) })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org", "@type": "FAQPage", inLanguage: locale,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceSchema(locale: Locale, key: ServiceKey) {
  const s = getDict(locale).services[key];
  return {
    "@context": "https://schema.org", "@type": "Service", name: s.name, serviceType: s.serviceType, description: s.metaDescription,
    url: abs(href(locale, key)), inLanguage: locale, provider: { "@id": orgId }, areaServed: { "@type": "Country", name: "Panama" },
  };
}
