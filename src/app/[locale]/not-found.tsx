"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDict } from "@/content";
import { href, isLocale } from "@/lib/i18n";

export default function NotFound() {
  const seg = usePathname().split("/")[1];
  const locale = isLocale(seg) ? seg : "en";
  const d = getDict(locale);
  return (
    <section className="grid min-h-[80svh] place-items-center bg-navy-deep px-6 pt-24 text-center text-ivory">
      <div>
        <p className="font-display text-[8rem] font-light leading-none text-sand">404</p>
        <h1 className="font-display mt-4 text-4xl">{d.ui.notFoundTitle}</h1>
        <p className="mx-auto mt-4 max-w-md text-ivory/70">{d.ui.notFoundText}</p>
        <Link href={href(locale, "home")} className="btn btn-sand mt-8">{d.ui.backHome}</Link>
      </div>
    </section>
  );
}
