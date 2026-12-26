"use client";
import { useState } from "react";
import { Deco } from "./Deco";
import Link from "next/link";
import { href, serviceKeys, type Locale } from "@/lib/i18n";
import { getDict } from "@/content";
import { site, wa } from "@/lib/site";
import { Arrow, Mail, Phone, Pin, Shield, WhatsApp } from "./icons";
import { Reveal } from "./motion";
import { Rich } from "./rich";

const field = "w-full rounded-xl border border-ivory/20 bg-ivory/5 px-4 py-3.5 text-ivory placeholder:text-ivory/40 transition-colors focus:border-sand focus:bg-ivory/10 focus:outline-none";
const ring = "grid size-12 shrink-0 place-items-center rounded-full border border-sand/40 text-sand transition-colors group-hover:bg-sand group-hover:text-navy-deep";

export function ContactSection({ locale, h1 = false }: { locale: Locale; h1?: boolean }) {
  const d = getDict(locale);
  const c = d.contact;
  const [sent, setSent] = useState(false);
  const H = h1 ? "h1" : "h2";
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(wa(c.waGreeting(String(f.get("name")), String(f.get("service")), String(f.get("message")), String(f.get("email")))), "_blank", "noopener");
    setSent(true);
  }
  return (
    <section id="contact" className={`grain relative isolate overflow-hidden bg-navy-deep text-ivory ${h1 ? "pb-28 pt-40 md:pb-36" : "py-28 md:py-40"}`}>
      <Deco kind="topo" className="-left-40 -top-24 w-[40rem]" />
      <Deco kind="ribbons" className="inset-x-0 bottom-0 h-44" />
      <div aria-hidden className="absolute -right-40 bottom-24 size-[44rem] rounded-full bg-navy-mid/30 blur-3xl" />
      <div className="container-x relative grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div>
          <Reveal><p className="eyebrow mb-6 flex items-center gap-4 text-sand"><span className="h-px w-12 bg-sand" />{c.eyebrow}</p></Reveal>
          <Reveal delay={0.08}><H className="font-display text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1] tracking-[-0.025em]"><Rich text={h1 ? d.contactPage.h1 : c.title} em="italic text-coral" /></H></Reveal>
          <Reveal delay={0.16}><p className="mt-6 max-w-md text-lg text-ivory/70">{h1 ? d.contactPage.lead : c.sub}</p></Reveal>
          <Reveal delay={0.24}>
            <ul className="mt-12 space-y-6">
              <li><a href={wa()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5"><span className={ring}><WhatsApp className="size-5" /></span><span><span className="block text-xs uppercase tracking-widest text-ivory/50">WhatsApp</span><span className="text-xl">{site.phoneDisplay}</span></span></a></li>
              <li><a href={`tel:+${site.phoneRaw}`} className="group flex items-center gap-5"><span className={ring}><Phone className="size-5" /></span><span><span className="block text-xs uppercase tracking-widest text-ivory/50">{d.ui.phone}</span><span className="text-xl">{site.phoneDisplay}</span></span></a></li>
              <li><a href={`mailto:${site.email}`} className="group flex items-center gap-5"><span className={ring}><Mail className="size-5" /></span><span><span className="block text-xs uppercase tracking-widest text-ivory/50">{d.ui.email}</span><span className="text-xl">{site.email}</span></span></a></li>
              <li><a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5"><span className={ring}><Pin className="size-5" /></span>
                <address className="not-italic"><span className="block text-xs uppercase tracking-widest text-ivory/50">{d.ui.office}</span><span className="text-lg leading-snug">{d.ui.officeLine}<br />{site.address.street}, {site.address.postal} {site.address.city}, {site.address.country}</span><span className="mt-1 block text-sm text-sand underline-offset-4 group-hover:underline">{d.ui.openMaps}</span></address></a></li>
              <li><a href={site.kycUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5"><span className={ring}><Shield className="size-5" /></span><span><span className="block text-xs uppercase tracking-widest text-ivory/50">{d.ui.kyc}</span><span className="text-xl">{d.ui.kycLine}</span><span className="mt-1 block text-sm text-sand underline-offset-4 group-hover:underline">kyc.ynselegal.com</span></span></a></li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <form onSubmit={onSubmit} className="rounded-3xl border border-ivory/10 bg-ivory/[.04] p-6 backdrop-blur sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block"><span className="mb-2 block text-sm text-ivory/70">{c.name}</span><input name="name" required autoComplete="name" className={field} placeholder={c.placeholderName} /></label>
              <label className="block"><span className="mb-2 block text-sm text-ivory/70">{c.email}</span><input name="email" type="email" required autoComplete="email" className={field} placeholder="you@email.com" /></label>
            </div>
            <label className="mt-5 block"><span className="mb-2 block text-sm text-ivory/70">{c.interest}</span>
              <select name="service" className={`${field} cursor-pointer`} defaultValue={d.services.residency.name}>
                {serviceKeys.map((k) => <option key={k} className="text-ink" value={d.services[k].name}>{d.services[k].name}</option>)}
                <option className="text-ink" value={c.other}>{c.other}</option>
              </select>
            </label>
            <label className="mt-5 block"><span className="mb-2 block text-sm text-ivory/70">{c.message}</span><textarea name="message" rows={4} required className={`${field} resize-y`} placeholder={c.placeholderMsg} /></label>
            <button type="submit" className="btn btn-sand mt-8 w-full"><WhatsApp className="size-5" /> {c.send} <Arrow className="size-5" /></button>
            <p className="mt-4 text-center text-sm text-ivory/55" role="status">{sent ? c.sent : c.hint}</p>
            <p className="mt-3 text-center text-xs text-ivory/40"><Link href={href(locale, "privacy")} className="underline-offset-4 hover:underline">{d.ui.privacy}</Link></p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
