import { Deco } from "./Deco";
import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/content";
import { href, serviceKeys, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { LangSwitch } from "./LangSwitch";

export function Footer({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const col = "text-sm text-ivory/60 transition-colors hover:text-sand";
  return (
    <footer className="relative isolate overflow-hidden bg-navy-deep pb-10 text-ivory/60">
      <Deco kind="rays" className="-right-24 -top-10 w-[26rem]" />
      <Deco kind="ribbons" className="inset-x-0 bottom-0 h-32" />
      <div className="container-x border-t border-ivory/10 pt-14">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Image src="/images/logo-light.png" alt="Zafpan Consultancy Services" width={3192} height={884} sizes="180px" className="h-11 w-auto" loading="lazy" />
            <p className="mt-5 max-w-xs text-sm">{d.ui.footerTag}</p>
            <p className="mt-5 text-sm"><a href={`mailto:${site.email}`} className={col}>{site.email}</a><br /><a href={`tel:+${site.phoneRaw}`} className={col}>{site.phoneDisplay}</a></p>
            <p className="mt-3 text-sm">{site.address.street}, {site.address.city}, {site.address.country}</p>
          </div>
          <nav aria-label={d.ui.services}>
            <p className="eyebrow mb-5 text-ivory/90">{d.ui.services}</p>
            <ul className="space-y-3">{serviceKeys.map((k) => <li key={k}><Link href={href(locale, k)} className={col}>{d.services[k].name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Zafpan">
            <p className="eyebrow mb-5 text-ivory/90">Zafpan</p>
            <ul className="space-y-3">
              <li><Link href={href(locale, "team")} className={col}>{d.ui.team}</Link></li>
              <li><Link href={href(locale, "contact")} className={col}>{d.ui.contact}</Link></li>
              <li><Link href={href(locale, "privacy")} className={col}>{d.ui.privacy}</Link></li>
            </ul>
            <LangSwitch locale={locale} label={d.ui.language} className="mt-8 text-ivory" />
          </nav>
        </div>
        <p className="mt-14 text-sm">© {new Date().getFullYear()} {site.legalName} {d.ui.rights}</p>
      </div>
    </footer>
  );
}
