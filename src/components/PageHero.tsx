import type { ReactNode } from "react";
import { Deco } from "./Deco";
import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/content";
import { href, type Locale } from "@/lib/i18n";
import { Arrow, WhatsApp } from "./icons";
import { Reveal } from "./motion";
import { Rich } from "./rich";
import { wa } from "@/lib/site";

export type Crumb = { name: string; href?: string };

export function Breadcrumbs({ locale, items, compact = false }: { locale: Locale; items: Crumb[]; compact?: boolean }) {
  const d = getDict(locale);
  return (
    <nav aria-label={d.ui.breadcrumbs} className={compact ? "mb-5" : "mb-8"}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-ivory/60">
        <li><Link href={href(locale, "home")} className="hover:text-sand">{d.ui.home}</Link></li>
        {items.map((c, i) => (
          <li key={c.name} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {c.href && i < items.length - 1 ? <Link href={c.href} className="hover:text-sand">{c.name}</Link> : <span aria-current="page" className="text-ivory/90">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ locale, crumbs, h1, lead, cta = true, compact = false, badge, actions }: { locale: Locale; crumbs: Crumb[]; h1: string; lead: string; cta?: boolean; compact?: boolean; badge?: ReactNode; actions?: { label: string; href: string; meta?: string }[] }) {
  const d = getDict(locale);
  return (
    <section className={`grain relative isolate overflow-hidden bg-navy-deep text-ivory ${compact ? "pb-12 pt-28 md:pb-14 md:pt-32" : "pb-20 pt-36 md:pb-28 md:pt-44"}`}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_90%_0%,rgba(36,86,150,.5),transparent_60%)]" />
      <Deco kind="topo" className="-left-32 -top-24 w-[34rem]" />
      <Image aria-hidden src="/images/mark-light.png" alt="" width={868} height={884} sizes="30rem" className="pointer-events-none absolute -right-16 top-1/2 -z-10 w-[26rem] -translate-y-1/2 opacity-[.05] md:w-[34rem]" />
      <div className="container-x">
        <Breadcrumbs locale={locale} items={crumbs} compact={compact} />
        {badge}
        <Reveal><h1 className={`font-display max-w-4xl font-light ${compact ? "text-[clamp(2rem,4vw,3.25rem)]" : "text-[clamp(2.4rem,6vw,5rem)]"} leading-[1.05] tracking-[-0.025em]`}><Rich text={h1} /></h1></Reveal>
        <Reveal delay={0.1}><p className={`max-w-2xl leading-relaxed text-ivory/75 ${compact ? "mt-5 text-base md:text-lg" : "mt-8 text-lg md:text-xl"}`}>{lead}</p></Reveal>
        {actions && (
          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            {actions.map((a, i) => (
              <a key={a.href} href={a.href} className={`btn ${i === 0 ? "btn-sand" : "btn-ghost"}`}>
                {a.label}{a.meta && <span className="text-xs font-normal opacity-70">{a.meta}</span>}<Arrow className="size-5 rotate-90" />
              </a>
            ))}
          </Reveal>
        )}
        {cta && (
          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-sand"><WhatsApp className="size-5" /> {d.ui.bookCta}</a>
            <Link href={href(locale, "contact")} className="btn btn-ghost">{d.ui.contact} <Arrow className="size-5" /></Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function CtaBand({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <section className="grain relative isolate overflow-hidden bg-navy py-24 text-ivory md:py-32">
      <Deco kind="ribbons" className="inset-x-0 bottom-0 h-40" />
      <div aria-hidden className="absolute -right-32 -top-32 size-[30rem] rounded-full bg-navy-mid/40 blur-3xl" />
      <div className="container-x relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <Reveal><p className="eyebrow mb-4 text-sand">{d.ui.ready}</p><h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-light leading-[1.05] tracking-[-0.02em]">{d.ui.readyTitle}</h2></Reveal>
          <Reveal delay={0.1}><p className="mt-5 text-ivory/70">{d.ui.readySub}</p></Reveal>
        </div>
        <Reveal delay={0.15}><a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-sand shrink-0"><WhatsApp className="size-5" /> {d.ui.bookCta}</a></Reveal>
      </div>
    </section>
  );
}
