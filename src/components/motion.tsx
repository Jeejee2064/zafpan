"use client";
import { LazyMotion, MotionConfig, domAnimation, m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

export const ease = [0.16, 1, 0.3, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </m.div>
  );
}

/** Lines that slide up from behind a mask. Pass lines as an array. */
export function MaskLines({ lines, className, delay = 0, onMount = false }: { lines: ReactNode[]; className?: string; delay?: number; onMount?: boolean }) {
  const anim = onMount ? { animate: { y: "0%" } } : { whileInView: { y: "0%" }, viewport: { once: true, margin: "-10% 0px" } };
  return (
    <span className={className} style={{ display: "block" }}>
      {lines.map((l, i) => (
        <span key={i} style={{ display: "block", overflow: "hidden", paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
          <m.span style={{ display: "block" }} initial={{ y: "110%" }} {...anim} transition={{ duration: 1.1, delay: delay + i * 0.12, ease }}>
            {l}
          </m.span>
        </span>
      ))}
    </span>
  );
}

export function Parallax({ children, offset = 60, className }: { children: ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <div ref={ref} className={className}>
      <m.div style={{ y }}>{children}</m.div>
    </div>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <m.span style={{ opacity }} className="inline-block will-change-[opacity]">{word}&nbsp;</m.span>;
}

/** Scroll-linked word-by-word text highlight. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <h2 ref={ref} className={className} aria-label={text}>
      <span aria-hidden>
        {words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]} />)}
      </span>
    </h2>
  );
}
