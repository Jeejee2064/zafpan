"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { href, serviceKeys, type Locale } from "@/lib/i18n";
import { getDict } from "@/content";
import { wa } from "@/lib/site";
import { ChevronDown, Close, Menu, WhatsApp } from "./icons";
import { LangSwitch } from "./LangSwitch";

export function Header({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dd, setDd] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.2 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  const link = "group relative rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink";
  const underline = <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-coral transition-transform duration-500 group-hover:scale-x-100" />;

  return (
    <>
      <m.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
        <div className={`relative flex w-full max-w-5xl items-center justify-between rounded-full border pl-5 pr-2 transition-[height,background-color,box-shadow,border-color] duration-500 ${scrolled ? "h-14 border-ink/10 bg-ivory/95 shadow-[0_10px_40px_-15px_rgba(11,31,58,.35)] backdrop-blur-xl" : "h-16 border-transparent bg-ivory/95 backdrop-blur-md"}`}>
          <Link href={href(locale, "home")} aria-label="Zafpan" className="flex items-center">
            <Image src="/images/logo-dark.png" alt="Zafpan Consultancy Services" width={3192} height={884} priority sizes="140px" className="h-8 w-auto sm:h-9" />
          </Link>
          <nav aria-label={d.ui.primaryNav} className="hidden items-center gap-1 md:flex">
            <div className="relative" onMouseMove={() => setDd(true)} onMouseLeave={() => setDd(false)} onFocus={() => setDd(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDd(false); }} onKeyDown={(e) => e.key === "Escape" && setDd(false)}>
              <Link href={href(locale, "services")} className={`${link} inline-flex items-center gap-1`}>
                {d.ui.services}<ChevronDown className={`size-4 transition-transform ${dd ? "rotate-180" : ""}`} />{underline}
              </Link>
              <div className={`absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3 transition-[opacity,visibility] duration-300 ${dd ? "visible opacity-100" : "pointer-events-none invisible opacity-0"}`}>
                <ul className="rounded-2xl border border-ink/10 bg-paper p-2 shadow-[0_30px_60px_-20px_rgba(11,31,58,.35)]">
                  {serviceKeys.map((k) => (
                    <li key={k}><Link href={href(locale, k)} onClick={() => { setDd(false); (document.activeElement as HTMLElement | null)?.blur(); }} className="block rounded-xl px-4 py-2.5 text-sm text-ink-soft transition-colors hover:bg-navy hover:text-ivory">{d.services[k].name}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
            <Link href={href(locale, "team")} className={link}>{d.ui.team}{underline}</Link>
            <Link href={href(locale, "contact")} className={link}>{d.ui.contact}{underline}</Link>
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <LangSwitch locale={locale} label={d.ui.language} className="text-ink" />
            <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-dark hidden !min-h-11 !px-5 !text-sm sm:inline-flex">
              <WhatsApp className="size-4" /> {d.ui.whatsapp}
            </a>
            <button onClick={() => setOpen(true)} aria-label={d.ui.menu} aria-expanded={open} className="grid size-11 cursor-pointer place-items-center rounded-full text-ink hover:bg-ink/5 md:hidden">
              <Menu className="size-6" />
            </button>
          </div>
          <m.span style={{ scaleX }} className="absolute inset-x-6 bottom-0 h-[2px] origin-left bg-sand" aria-hidden />
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div role="dialog" aria-modal="true" aria-label={d.ui.menu} className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy-deep px-6 pb-10 pt-6 text-ivory"
            initial={{ clipPath: "circle(0% at 90% 5%)" }} animate={{ clipPath: "circle(150% at 90% 5%)" }} exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <div className="flex items-center justify-between">
              <Image src="/images/logo-light.png" alt="Zafpan" width={3192} height={884} className="h-9 w-auto" />
              <button autoFocus onClick={() => setOpen(false)} aria-label={d.ui.closeMenu} className="grid size-11 cursor-pointer place-items-center rounded-full border border-ivory/25"><Close className="size-6" /></button>
            </div>
            <nav className="mt-10 flex flex-1 flex-col" aria-label={d.ui.primaryNav}>
              {[{ k: "services" as const, label: d.ui.services }, { k: "team" as const, label: d.ui.team }, { k: "contact" as const, label: d.ui.contact }].map((n, i) => (
                <m.div key={n.k} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                  <Link href={href(locale, n.k)} onClick={() => setOpen(false)} className="font-display block border-b border-ivory/10 py-4 text-4xl">{n.label}</Link>
                  {n.k === "services" && (
                    <ul className="grid gap-1 py-3 sm:grid-cols-2">
                      {serviceKeys.map((k) => <li key={k}><Link href={href(locale, k)} onClick={() => setOpen(false)} className="block py-1.5 text-ivory/70">{d.services[k].name}</Link></li>)}
                    </ul>
                  )}
                </m.div>
              ))}
            </nav>
            <a href={wa()} className="btn btn-sand w-full"><WhatsApp className="size-5" /> {d.ui.bookCta}</a>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
