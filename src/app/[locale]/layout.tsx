import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { DecoDefs } from "@/components/DecoDefs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MotionProvider } from "@/components/motion";
import { getDict } from "@/content";
import { fraunces, manrope } from "@/lib/fonts";
import { isLocale, locales } from "@/lib/i18n";
import { baseGraph } from "@/lib/seo";
import { site } from "@/lib/site";
import "../globals.css";


export const viewport: Viewport = { themeColor: "#0b1f3a", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Zafpan: Panama Relocation & Immigration Services", template: "%s | Zafpan" },
  applicationName: "Zafpan",
  authors: [{ name: "Zafpan, S.A." }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const dynamicParams = false;
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  return (
    <html lang={d.htmlLang} className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <noscript><style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style></noscript>
        <DecoDefs />
        <JsonLd data={baseGraph(locale)} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-sand focus:px-5 focus:py-3 focus:font-semibold focus:text-navy-deep">{d.ui.skip}</a>
        <MotionProvider>
          <Header locale={locale} />
          <main id="main">{children}</main>
          <Footer locale={locale} />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
