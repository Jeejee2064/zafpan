"use client";
import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ease } from "./motion";

export function Photo({ src, alt, pos, priority = false }: { src: string; alt: string; pos: string; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  return (
    <m.div ref={ref} initial={{ clipPath: "inset(12% 12% 12% 12% round 2rem)", opacity: 0 }} whileInView={{ clipPath: "inset(0% 0% 0% 0% round 2rem)", opacity: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1.4, ease }} className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand-soft">
      <m.div style={{ scale }} className="absolute inset-0">
        <Image src={src} alt={alt} fill priority={priority} sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" style={{ objectPosition: pos }} />
      </m.div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-deep/50 to-transparent" />
    </m.div>
  );
}
