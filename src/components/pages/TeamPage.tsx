import { getDict } from "@/content";
import { Deco } from "../Deco";
import { href, type Locale } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/seo";
import { Check } from "../icons";
import { JsonLd } from "../JsonLd";
import { Reveal } from "../motion";
import { CtaBand, PageHero } from "../PageHero";
import { Photo } from "../Photo";
import { Rich } from "../rich";

export function TeamPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.team;
  const Creds = ({ items }: { items: string[] }) => (
    <ul className="mt-8 space-y-3 border-t border-navy/15 pt-6">
      {items.map((c) => <li key={c} className="flex items-start gap-3 text-sm text-ink-soft"><Check className="mt-0.5 size-4 shrink-0 text-coral" />{c}</li>)}
    </ul>
  );
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.ui.home, url: href(locale, "home") }, { name: d.ui.team, url: href(locale, "team") }])} />
      <PageHero locale={locale} crumbs={[{ name: d.ui.team }]} h1={t.h1} lead={t.lead} cta={false} />
      <section className="relative isolate overflow-hidden bg-ivory py-24 md:py-36">
        <Deco kind="plus" tone="light" className="-left-32 bottom-10 w-[28rem]" />
        <Deco kind="topo" tone="light" className="-right-40 top-0 w-[42rem]" />
        <div className="container-x">
          <article className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
            <Photo src="/images/nikolas.webp" alt={t.photoAltN} pos="50% 12%" priority />
            <div>
              <Reveal><p className="eyebrow text-sand-ink">{t.attorneyRole}</p><h2 className="font-display mt-3 text-4xl text-navy md:text-6xl">{t.nikolasName}</h2></Reveal>
              <Reveal delay={0.1} className="mt-8 space-y-5 text-ink-soft md:text-lg">{t.nikolas.map((p) => <p key={p}>{p}</p>)}<Creds items={t.nikolasCreds} /></Reveal>
            </div>
          </article>
          <article className="mt-28 grid items-start gap-12 md:mt-40 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
            <div className="order-2 lg:order-1">
              <Reveal><p className="eyebrow text-sand-ink">{t.consultantRole}</p><h2 className="font-display mt-3 text-4xl text-navy md:text-6xl">{t.mireilleName}</h2></Reveal>
              <Reveal delay={0.1} className="mt-8 space-y-5 text-ink-soft md:text-lg">
                {t.mireille.map((p) => <p key={p}>{p}</p>)}
                <p className="rounded-2xl border border-navy/10 bg-paper p-5 text-base">{t.mireilleNote}</p>
                <Creds items={t.mireilleCreds} />
              </Reveal>
            </div>
            <div className="order-1 lg:order-2"><Photo src="/images/mireille.webp" alt={t.photoAltM} pos="50% 25%" /></div>
          </article>

          <div className="mt-28 md:mt-40">
            <Reveal><h2 className="font-display text-3xl text-navy md:text-5xl"><Rich text={t.storyTitle} em="italic text-sand-ink" /></h2></Reveal>
            <ol className="mt-12 grid border-t border-navy/15 sm:grid-cols-2 lg:grid-cols-3">
              {t.timeline.map((x, i) => (
                <Reveal key={x.year} delay={(i % 3) * 0.08}>
                  <li className="h-full border-b border-navy/15 py-8 pr-8 lg:[&:nth-child(3n+2)]:px-8 lg:[&:nth-child(3n)]:pl-8">
                    <span className="font-display text-5xl font-light text-sand-ink">{x.year}</span>
                    <p className="mt-3 max-w-xs text-ink-soft">{x.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
