import Link from "next/link";
import { Deco } from "../Deco";
import { getDict } from "@/content";
import { href, serviceKeys, type Locale, type ServiceKey } from "@/lib/i18n";
import { site } from "@/lib/site";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { Arrow, serviceIcons } from "../icons";
import { JsonLd } from "../JsonLd";
import { Reveal } from "../motion";
import { CtaBand, PageHero } from "../PageHero";
import { Process } from "../Process";
import { Rich } from "../rich";
import { Eyebrow, Faq } from "../Sections";

export function ServicePage({ locale, k }: { locale: Locale; k: ServiceKey }) {
  const d = getDict(locale);
  const s = d.services[k];
  const Icon = serviceIcons[k];
  const crumbs = [{ name: d.ui.services, href: href(locale, "services") }, { name: s.name }];
  return (
    <>
      <JsonLd data={[
        serviceSchema(locale, k), faqSchema(s.faqs, locale),
        breadcrumbSchema([{ name: d.ui.home, url: href(locale, "home") }, { name: d.ui.services, url: href(locale, "services") }, { name: s.name, url: href(locale, k) }]),
      ]} />
      <PageHero locale={locale} crumbs={crumbs} h1={s.h1} lead={s.lead} cta={false}
        badge={<Reveal><p className="mb-6 inline-flex items-center gap-3 rounded-full border border-ivory/15 bg-ivory/5 py-1.5 pl-1.5 pr-4 text-sm text-ivory/80"><span className="grid size-8 place-items-center rounded-full bg-sand text-navy-deep"><Icon className="size-4" /></span>{s.name}</p></Reveal>}
        actions={[
          { label: s.includedTitle, href: "#included", meta: String(s.included.length) },
          ...(s.options ? [{ label: s.options.title, href: "#options" }] : []),
          { label: d.process.eyebrow, href: "#process", meta: String(s.steps.length) },
          { label: d.ui.faq, href: "#faq", meta: String(s.faqs.length) },
        ]} />

      <section id="included" className="relative isolate overflow-hidden bg-ivory py-24 md:py-36">
        <Deco kind="topo" tone="light" className="-right-48 -top-10 w-[40rem]" />
        <div className="container-x">
          <Reveal><Eyebrow>{s.includedTitle}</Eyebrow></Reveal>
          <ul className="mt-10 grid border-b border-navy/15 md:grid-cols-2 md:gap-x-16">
            {s.included.map((it, i) => (
              <Reveal key={it.t} delay={(i % 2) * 0.07}>
                <li className="grid h-full gap-1 border-t border-navy/15 py-8 sm:grid-cols-[3rem_1fr] sm:gap-4">
                  <span className="font-display text-sm text-coral">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="font-display text-xl text-navy md:text-2xl">{it.t}</h2>
                    <p className="mt-3 max-w-md text-ink-soft">{it.d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {s.options && (
        <section id="options" className="relative isolate overflow-hidden bg-paper py-24 md:py-36">
          <Deco kind="spiral" tone="light" className="-left-48 bottom-0 w-[32rem]" />
          <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Reveal><span className="mb-6 grid size-14 place-items-center rounded-2xl bg-navy text-sand"><Icon className="size-7" /></span>
                <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.05] tracking-[-0.02em] text-navy">{s.options.title}</h2>
                <p className="mt-5 text-ink-soft">{s.options.lead}</p></Reveal>
            </div>
            <ul className="divide-y divide-navy/15 border-y border-navy/15">
              {s.options.items.map((it, i) => (
                <Reveal key={it.t} delay={i * 0.05}>
                  <li className="grid gap-2 py-7 sm:grid-cols-[2.5rem_1fr] sm:gap-6">
                    <span className="font-display text-sm text-coral">0{i + 1}</span>
                    <div><h3 className="font-display text-2xl text-navy">{it.t}</h3><p className="mt-2 text-ink-soft">{it.d}</p></div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Process id="process" dark eyebrow={d.process.eyebrow} title={d.process.title} steps={s.steps} />
      <Faq id="faq" items={s.faqs} title={d.ui.faqTitle} />

      <section className="relative isolate overflow-hidden bg-ivory pb-24">
        <Deco kind="truchet" tone="light" className="-right-16 bottom-0 w-[26rem]" />
        <div className="container-x">
          <p className="max-w-3xl border-l-2 border-coral pl-5 text-sm leading-relaxed text-ink-soft">{d.ui.disclaimer}</p>
          <p className="mt-3 text-xs text-ink-soft">{locale === "es" ? "Última actualización" : "Last updated"}: <time dateTime={site.updated}>{new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(site.updated))}</time></p>
          <h2 className="font-display mt-20 text-3xl text-navy md:text-4xl"><Rich text={d.ui.related} /></h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceKeys.filter((o) => o !== k).map((o) => (
              <li key={o}>
                <Link href={href(locale, o)} className="group flex items-center justify-between gap-4 rounded-2xl border border-navy/10 bg-paper px-6 py-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-navy/30">
                  <span className="font-display text-lg text-navy">{d.services[o].name}</span>
                  <Arrow className="size-5 shrink-0 text-coral transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
