"use client";
import Image from "next/image";
import { Deco } from "./Deco";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Arrow, WhatsApp } from "./icons";
import { MaskLines, ease } from "./motion";
import { Rich } from "./rich";
import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import { getDict } from "@/content";
import { wa } from "@/lib/site";

export function Hero({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const markY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const markRot = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-deep text-ivory">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_85%_10%,rgba(36,86,150,.55),transparent_60%),radial-gradient(40rem_30rem_at_0%_100%,rgba(214,184,140,.12),transparent_60%)]" />
      <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full opacity-[.07]" xmlns="http://www.w3.org/2000/svg">
        <defs><pattern id="lines" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M0 30h60M30 0v60" stroke="#f5f1ea" strokeWidth=".5" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#lines)" />
      </svg>
      <Deco kind="topo" className="-left-40 bottom-[-12rem] w-[48rem] md:w-[60rem]" />
      <m.div aria-hidden style={{ y: markY, rotate: markRot }} className="pointer-events-none absolute -right-24 top-1/2 -z-10 w-[34rem] -translate-y-1/2 opacity-[.06] md:-right-10 md:w-[46rem]">
        <Image src="/images/mark-light.png" alt="" width={868} height={884} sizes="46rem" priority />
      </m.div>

      <m.div style={{ y: textY, opacity: fade }} className="container-x pb-20 pt-32 md:pt-36">
        <m.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }} className="eyebrow mb-6 flex items-center gap-4 text-sand">
          <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-coral opacity-60" /><span className="relative inline-flex size-2.5 rounded-full bg-coral" /></span>
          {d.hero.eyebrow}
        </m.p>
        <h1 className="font-display text-[clamp(2.9rem,min(8.6vw,12svh),7.6rem)] font-light leading-[.98] tracking-[-0.03em]">
          <MaskLines onMount delay={0.45} lines={d.hero.lines.map((l, i) => <Rich key={i} text={l} />)} />
        </h1>
        <m.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.2, ease }} className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/75 md:text-xl">{d.hero.sub}</m.p>
        <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.4, ease }} className="mt-8 flex flex-wrap gap-4">
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-sand"><WhatsApp className="size-5" /> {d.hero.cta1}</a>
          <Link href={href(locale, "services")} className="btn btn-ghost">{d.hero.cta2} <Arrow className="size-5" /></Link>
        </m.div>
      </m.div>

      <m.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[.65rem] uppercase tracking-[.3em] text-ivory/50 md:flex">
        {d.ui.scroll}
        <span className="relative h-10 w-px overflow-hidden bg-ivory/20">
          <m.span className="absolute inset-x-0 top-0 h-4 bg-sand" animate={{ y: ["-100%", "250%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </m.div>
    </section>
  );
}
