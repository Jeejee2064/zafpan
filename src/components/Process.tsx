"use client";
import { m, useScroll, useTransform } from "framer-motion";
import { Deco } from "./Deco";
import { useRef } from "react";
import { Reveal } from "./motion";
import { Rich } from "./rich";
import type { TD } from "@/content/types";

export function Process({ eyebrow, title, steps, dark = false, id }: { eyebrow: string; title: string; steps: TD[]; dark?: boolean; id?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id={id} aria-labelledby="process-h" className={`relative isolate overflow-hidden ${dark ? "bg-navy-deep text-ivory" : "bg-paper"} py-24 md:py-36`}>
      <Deco kind="spiral" tone={dark ? "dark" : "light"} className="-right-40 top-10 w-[30rem]" />
      <div className="container-x grid gap-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
        <div className="md:sticky md:top-32 md:self-start">
          <Reveal><p className={`eyebrow mb-6 flex items-center gap-4 ${dark ? "text-sand" : "text-sand-ink"}`}><span className={`h-px w-12 ${dark ? "bg-sand" : "bg-sand-ink/60"}`} />{eyebrow}</p></Reveal>
          <Reveal delay={0.08}><h2 id="process-h" className={`font-display text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.03] tracking-[-0.025em] ${dark ? "" : "text-navy"}`}><Rich text={title} em={dark ? "italic text-sand" : "italic text-sand-ink"} /></h2></Reveal>
        </div>
        <ol ref={ref} className="relative space-y-14 pl-12 md:pl-16">
          <span aria-hidden className={`absolute bottom-2 left-[1.15rem] top-2 w-px md:left-[1.65rem] ${dark ? "bg-ivory/15" : "bg-navy/15"}`} />
          <m.span aria-hidden style={{ height: h }} className="absolute left-[1.15rem] top-2 w-px bg-coral md:left-[1.65rem]" />
          {steps.map((s, i) => (
            <li key={s.t} className="relative">
              <span aria-hidden className={`absolute -left-12 top-0 grid size-10 place-items-center rounded-full border text-xs font-semibold md:-left-16 md:size-[3.25rem] ${dark ? "border-ivory/25 bg-navy-deep text-ivory" : "border-navy/20 bg-paper text-navy"}`}>0{i + 1}</span>
              <Reveal delay={i * 0.04}>
                <h3 className={`font-display text-2xl md:text-3xl ${dark ? "" : "text-navy"}`}>{s.t}</h3>
                <p className={`mt-3 max-w-lg md:text-lg ${dark ? "text-ivory/70" : "text-ink-soft"}`}>{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
