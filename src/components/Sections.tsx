import Link from "next/link";
import { Deco } from "./Deco";
import { getDict } from "@/content";
import { href, serviceKeys, type Locale } from "@/lib/i18n";
import { Arrow, Check, serviceIcons } from "./icons";
import { Reveal, ScrollText } from "./motion";
import { Rich } from "./rich";
import { ServiceCard } from "./ServiceCard";
import { Photo } from "./Photo";

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`eyebrow mb-6 flex items-center gap-4 ${dark ? "text-sand" : "text-sand-ink"}`}><span className={`h-px w-12 ${dark ? "bg-sand" : "bg-sand-ink/60"}`} />{children}</p>;
}

export function TrustBar({ locale }: { locale: Locale }) {
  const { trust } = getDict(locale);
  return (
    <section aria-label="Credentials" className="relative isolate overflow-hidden border-b border-navy/10 bg-paper">
      <Deco kind="ribbons" tone="light" className="inset-0 opacity-60" />
      <ul className="container-x grid gap-x-8 gap-y-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {trust.map((t) => (
          <li key={t} className="flex items-center gap-3 text-sm font-medium text-navy"><Check className="size-5 shrink-0 text-coral" />{t}</li>
        ))}
      </ul>
    </section>
  );
}

export function About({ locale }: { locale: Locale }) {
  const a = getDict(locale).about;
  return (
    <section id="about" className="relative isolate overflow-hidden bg-ivory py-28 md:py-44">
      <Deco kind="halftone" tone="light" className="-left-24 bottom-0 w-[26rem]" />
      <Deco kind="topo" tone="light" className="-right-48 top-0 w-[46rem]" />
      <div className="container-x">
        <Reveal><Eyebrow>{a.eyebrow}</Eyebrow></Reveal>
        <ScrollText className="font-display max-w-5xl text-[clamp(1.7rem,4vw,3.4rem)] font-light leading-[1.18] tracking-[-0.015em] text-navy" text={a.scroll} />
        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <Reveal><p className="text-lg leading-relaxed text-ink-soft md:text-xl"><Rich text={a.body} em="font-semibold not-italic text-navy" /></p></Reveal>
          <ul className="divide-y divide-navy/10 border-y border-navy/10">
            {a.pillars.map((p, i) => {
              const Icon = [serviceIcons.residency, serviceIcons.transfers, serviceIcons.company][i];
              return (
                <Reveal key={p.t} delay={i * 0.08}>
                  <li className="flex items-start gap-5 py-6">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy text-sand"><Icon className="size-6" /></span>
                    <div><h3 className="font-display text-xl text-navy">{p.t}</h3><p className="mt-1 text-ink-soft">{p.d}</p></div>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ locale, heading = "h2" }: { locale: Locale; heading?: "h1" | "h2" }) {
  const d = getDict(locale);
  const s = d.servicesSection;
  const H = heading;
  return (
    <section id="services" className="grain relative isolate overflow-hidden bg-navy-deep py-28 text-ivory md:py-40">
      <Deco kind="truchet" className="-left-28 bottom-0 w-[28rem]" />
      <Deco kind="arcs" className="-right-32 top-24 w-[34rem]" />
      <div aria-hidden className="absolute -left-40 top-0 size-[40rem] rounded-full bg-navy-mid/30 blur-3xl" />
      <div className="container-x relative">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Reveal><Eyebrow dark>{s.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.08}><H className="font-display max-w-3xl text-[clamp(2.2rem,5.5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.025em]"><Rich text={s.title} /></H></Reveal>
          </div>
          <Reveal delay={0.16}><p className="max-w-sm text-ivory/65">{s.sub}</p></Reveal>
        </div>
        <ul className="mt-20 md:mt-24">
          {serviceKeys.map((k, i) => <ServiceCard key={k} index={i} id={k} title={d.services[k].name} text={d.services[k].card} href={href(locale, k)} cta={d.ui.learnMore} />)}
        </ul>
      </div>
    </section>
  );
}

export function Audience({ locale }: { locale: Locale }) {
  const a = getDict(locale).audience;
  return (
    <section className="relative isolate overflow-hidden bg-ivory py-28 md:py-40">
      <Deco kind="rays" tone="light" className="-right-32 -top-24 w-[30rem]" />
      <Deco kind="ribbons" tone="light" className="inset-x-0 bottom-0 h-40" />
      <div className="container-x">
        <Reveal><Eyebrow>{a.eyebrow}</Eyebrow></Reveal>
        <Reveal delay={0.08}><h2 className="font-display max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.03] tracking-[-0.025em] text-navy"><Rich text={a.title} em="italic text-sand-ink" /></h2></Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {a.items.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.07}>
              <li className="h-full rounded-3xl border border-navy/10 bg-paper p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(11,31,58,.35)]">
                <span className="font-display text-sm text-coral">0{i + 1}</span>
                <h3 className="font-display mt-6 text-2xl text-navy">{it.t}</h3>
                <p className="mt-3 text-ink-soft">{it.d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Why({ locale }: { locale: Locale }) {
  const w = getDict(locale).why;
  return (
    <section className="relative isolate overflow-hidden bg-paper py-28 md:py-40">
      <Deco kind="plus" tone="light" className="-left-40 top-1/4 w-[30rem]" />
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <div>
          <Reveal><Eyebrow>{w.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.08}><h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.03] tracking-[-0.025em] text-navy"><Rich text={w.title} em="italic text-sand-ink" /></h2></Reveal>
        </div>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {w.items.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.07}>
              <li className="border-t border-navy/15 pt-6">
                <h3 className="font-display text-xl text-navy">{it.t}</h3>
                <p className="mt-3 text-ink-soft">{it.d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TeamTeaser({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const tt = d.teamTeaser;
  return (
    <section className="relative isolate overflow-hidden bg-ivory py-28 md:py-40">
      <Deco kind="topo" tone="light" className="-left-40 -top-10 w-[40rem]" />
      <Deco kind="halftone" tone="light" className="-right-32 bottom-0 w-[30rem] rotate-180" />
      <div className="container-x">
        <Reveal><Eyebrow>{tt.eyebrow}</Eyebrow></Reveal>
        <Reveal delay={0.08}><h2 className="font-display max-w-3xl text-[clamp(2.2rem,5.5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.025em] text-navy"><Rich text={tt.title} em="italic text-sand-ink" /></h2></Reveal>
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:gap-16">
          <div>
            <Photo src="/images/nikolas.webp" alt={d.team.photoAltN} pos="50% 12%" />
            <p className="eyebrow mt-6 text-sand-ink">{d.team.attorneyRole}</p>
            <h3 className="font-display mt-2 text-3xl text-navy">{d.team.nikolasName}</h3>
            <p className="mt-3 max-w-md text-ink-soft">{d.team.nikolas[0].split(". ")[0]}.</p>
          </div>
          <div className="sm:mt-16">
            <Photo src="/images/mireille.webp" alt={d.team.photoAltM} pos="50% 25%" />
            <p className="eyebrow mt-6 text-sand-ink">{d.team.consultantRole}</p>
            <h3 className="font-display mt-2 text-3xl text-navy">{d.team.mireilleName}</h3>
            <p className="mt-3 max-w-md text-ink-soft">{d.team.mireille[0].split(". ")[0]}.</p>
          </div>
        </div>
        <Reveal className="mt-14"><Link href={href(locale, "team")} className="btn btn-dark">{tt.cta} <Arrow className="size-5" /></Link></Reveal>
      </div>
    </section>
  );
}

export function Faq({ items, title, dark = false, id }: { items: { q: string; a: string }[]; title: string; dark?: boolean; id?: string }) {
  return (
    <section id={id} aria-labelledby="faq-h" className={`relative isolate overflow-hidden ${dark ? "bg-navy-deep text-ivory" : "bg-ivory"} py-24 md:py-36`}>
      <Deco kind="arcs" tone={dark ? "dark" : "light"} className="-right-40 top-1/4 w-[32rem]" />
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <Reveal><h2 id="faq-h" className={`font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.05] tracking-[-0.02em] ${dark ? "" : "text-navy"}`}><Rich text={title} em={dark ? "italic text-sand" : "italic text-sand-ink"} /></h2></Reveal>
        <div className={`divide-y border-y ${dark ? "divide-ivory/15 border-ivory/15" : "divide-navy/15 border-navy/15"}`}>
          {items.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden md:text-xl">
                <h3 className="font-display text-xl font-normal md:text-2xl">{f.q}</h3>
                <span aria-hidden className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-current/30 transition-transform duration-300 group-open:rotate-45">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className={`mt-4 max-w-2xl leading-relaxed ${dark ? "text-ivory/75" : "text-ink-soft"}`}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
