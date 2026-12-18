export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export const serviceKeys = ["residency", "tax", "import", "company", "banking", "transfers", "licence"] as const;
export type ServiceKey = (typeof serviceKeys)[number];
export type PageKey = "home" | "services" | "team" | "contact" | "privacy" | ServiceKey;

/** Localised URL paths (no leading/trailing slash). Slugs carry the target keywords. */
export const paths: Record<PageKey, Record<Locale, string>> = {
  home: { en: "", es: "" },
  services: { en: "services", es: "servicios" },
  residency: { en: "services/residency-visas", es: "servicios/visas-de-residencia" },
  tax: { en: "services/tax-registration", es: "servicios/registro-fiscal-ruc" },
  import: { en: "services/import-household-goods", es: "servicios/importacion-de-menaje-y-bienes" },
  company: { en: "services/company-incorporation", es: "servicios/constitucion-de-sociedades" },
  banking: { en: "services/bank-account-opening", es: "servicios/apertura-de-cuenta-bancaria" },
  transfers: { en: "services/property-vehicle-transfers", es: "servicios/traspaso-de-propiedades-y-vehiculos" },
  licence: { en: "services/drivers-licence", es: "servicios/licencia-de-conducir" },
  team: { en: "who-we-are", es: "quienes-somos" },
  contact: { en: "contact", es: "contacto" },
  privacy: { en: "privacy-policy", es: "politica-de-privacidad" },
};

export const pageKeys = Object.keys(paths) as PageKey[];

export function href(locale: Locale, key: PageKey): string {
  const p = paths[key][locale];
  return p ? `/${locale}/${p}` : `/${locale}`;
}

export function resolvePage(locale: Locale, segments: string[]): PageKey | null {
  const joined = segments.join("/");
  return pageKeys.find((k) => k !== "home" && paths[k][locale] === joined) ?? null;
}

/** From a pathname like /es/servicios/licencia-de-conducir, find the page key + locale. */
export function parsePathname(pathname: string): { locale: Locale; key: PageKey } | null {
  const [, loc, ...rest] = pathname.split("/");
  if (!loc || !isLocale(loc)) return null;
  const clean = rest.filter(Boolean);
  const key = clean.length ? resolvePage(loc, clean) : "home";
  return key ? { locale: loc, key } : null;
}
