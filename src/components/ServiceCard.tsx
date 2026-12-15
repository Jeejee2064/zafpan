"use client";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight } from "./icons";
import type { ServiceKey } from "@/lib/i18n";
import { ease } from "./motion";

export function ServiceCard({ title, text, href, cta, index }: { id: ServiceKey; title: string; text: string; href: string; cta: string; index: number }) {
  return (
    <m.li initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-6% 0px" }} transition={{ duration: 0.9, ease }}
      className="group relative border-b border-ivory/15 first:border-t">
      {/* gold hairline drawn on hover */}
      <span aria-hidden className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-sand transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -inset-x-6 bg-gradient-to-r from-sand/[.07] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <Link href={href} className="relative grid items-baseline gap-x-8 gap-y-3 py-9 md:grid-cols-[4.5rem_1.1fr_1fr_auto] md:py-11">
        <span className="font-display text-sm italic tracking-wide text-sand/70 md:text-base">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="font-display text-[1.7rem] font-light leading-tight tracking-[-0.01em] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-2 md:text-[2.1rem]">{title}</h3>
        <p className="max-w-md text-[.95rem] leading-relaxed text-ivory/55 transition-colors duration-500 group-hover:text-ivory/80">{text}</p>
        <span className="mt-2 inline-flex items-center gap-3 text-sm font-medium text-sand md:mt-0 md:justify-self-end">
          <span className="md:translate-x-3 md:opacity-0 md:transition-all md:duration-500 md:group-hover:translate-x-0 md:group-hover:opacity-100">{cta}</span>
          <span className="grid size-11 place-items-center rounded-full border border-sand/40 transition-colors duration-500 group-hover:border-sand group-hover:bg-sand group-hover:text-navy-deep">
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </span>
      </Link>
    </m.li>
  );
}
