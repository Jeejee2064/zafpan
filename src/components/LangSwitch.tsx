"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, locales, parsePathname, type Locale } from "@/lib/i18n";

export function LangSwitch({ locale, label, className = "" }: { locale: Locale; label: string; className?: string }) {
  const pathname = usePathname();
  const key = parsePathname(pathname)?.key ?? "home";
  return (
    <div role="group" aria-label={label} className={`flex items-center gap-1 text-xs font-semibold tracking-widest ${className}`}>
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className="opacity-30">/</span>}
          {l === locale ? (
            <span aria-current="true" className="px-1">{l.toUpperCase()}</span>
          ) : (
            <Link href={href(l, key)} hrefLang={l} lang={l} className="px-1 opacity-60 transition-opacity hover:opacity-100">{l.toUpperCase()}</Link>
          )}
        </span>
      ))}
    </div>
  );
}
