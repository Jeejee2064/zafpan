import { Deco } from "../Deco";
import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { PageHero } from "../PageHero";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: d.privacy.h1 }]} h1={d.privacy.h1} lead={d.privacy.updated} cta={false} />
      <section className="relative isolate overflow-hidden bg-ivory py-20 md:py-28">
        <Deco kind="topo" tone="light" className="-right-48 top-0 w-[38rem]" />
        <div className="container-x max-w-3xl space-y-10">
          {d.privacy.sections.map((s) => (
            <div key={s.t}><h2 className="font-display text-2xl text-navy">{s.t}</h2><p className="mt-3 leading-relaxed text-ink-soft">{s.d}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
