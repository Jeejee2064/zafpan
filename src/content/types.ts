import type { ServiceKey } from "@/lib/i18n";

export type QA = { q: string; a: string };
export type TD = { t: string; d: string };

export type ServiceContent = {
  name: string;
  card: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  serviceType: string;
  includedTitle: string;
  included: TD[];
  options?: { title: string; lead: string; items: TD[] };
  steps: TD[];
  faqs: QA[];
};

export type Dict = {
  htmlLang: string;
  ogLocale: string;
  meta: Record<"home" | "services" | "team" | "contact" | "privacy", { title: string; description: string }>;
  ui: {
    skip: string; menu: string; closeMenu: string; services: string; team: string; contact: string; home: string;
    whatsapp: string; language: string; learnMore: string; allServices: string; breadcrumbs: string; primaryNav: string;
    footerTag: string; rights: string; privacy: string; phone: string; email: string; office: string; officeLine: string;
    openMaps: string; kyc: string; kycLine: string; scroll: string; related: string; faq: string; faqTitle: string; ready: string; readyTitle: string;
    readySub: string; bookCta: string; disclaimer: string; notFoundTitle: string; notFoundText: string; backHome: string;
  };
  hero: { eyebrow: string; lines: [string, string, string]; sub: string; cta1: string; cta2: string };
  trust: string[];
  about: { eyebrow: string; scroll: string; body: string; pillars: TD[] };
  servicesSection: { eyebrow: string; title: string; sub: string };
  audience: { eyebrow: string; title: string; items: TD[] };
  process: { eyebrow: string; title: string; steps: TD[] };
  why: { eyebrow: string; title: string; items: TD[] };
  teamTeaser: { eyebrow: string; title: string; cta: string };
  homeFaq: QA[];
  contact: {
    eyebrow: string; title: string; sub: string; name: string; email: string; interest: string; message: string; placeholderName: string;
    placeholderMsg: string; send: string; hint: string; sent: string; other: string; waGreeting: (name: string, service: string, msg: string, email: string) => string;
  };
  team: {
    h1: string; lead: string; consultantRole: string; attorneyRole: string; mireilleName: string; nikolasName: string;
    mireille: string[]; mireilleNote: string; nikolas: string[]; storyTitle: string; credentialsTitle: string;
    mireilleCreds: string[]; nikolasCreds: string[]; timeline: { year: string; text: string }[]; photoAltM: string; photoAltN: string;
  };
  contactPage: { h1: string; lead: string; hours: string };
  privacy: { h1: string; updated: string; sections: TD[] };
  services: Record<ServiceKey, ServiceContent>;
};
