import type { MetadataRoute } from "next";
import { href, locales, pageKeys } from "@/lib/i18n";
import { alternatesFor, abs } from "@/lib/seo";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const last = new Date(site.updated);
  return pageKeys.filter((key) => key !== "privacy").flatMap((key) =>
    locales.map((locale) => ({
      url: abs(href(locale, key)),
      lastModified: last,
      changeFrequency: "monthly" as const,
      priority: key === "home" ? 1 : key === "contact" || key === "team" ? 0.6 : key === "services" ? 0.8 : 0.9,
      alternates: { languages: alternatesFor(locale, key).languages },
    })),
  );
}
