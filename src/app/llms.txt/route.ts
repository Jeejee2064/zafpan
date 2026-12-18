import { getDict } from "@/content";
import { href, serviceKeys } from "@/lib/i18n";
import { abs } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const en = getDict("en");
  const lines = [
    "# Zafpan",
    "",
    "> Zafpan, S.A. is a Panama-based relocation and immigration services company. A Panamanian attorney (Yersil Nikolas Sánchez Espino) and an expat consultant, South African attorney Mireille Robinson, help people move to Panama: residency visas, tax registration, bank account opening, import of goods, company/foundation/trust incorporation, property, vehicle and vessel transfers, and driver's and skipper's licences.",
    "",
    `Contact: ${site.email} · WhatsApp +${site.phoneRaw} · Big Creek, Isla Colón, Bocas del Toro, Panama. Languages: English, Spanish.`,
    "",
    "## Services (English)",
    ...serviceKeys.map((k) => `- [${en.services[k].name}](${abs(href("en", k))}): ${en.services[k].card}`),
    "",
    "## Servicios (Español)",
    ...serviceKeys.map((k) => `- [${getDict("es").services[k].name}](${abs(href("es", k))}): ${getDict("es").services[k].card}`),
    "",
    "## About",
    `- [Who we are](${abs(href("en", "team"))}): founders and credentials`,
    `- [Quiénes somos](${abs(href("es", "team"))})`,
    `- [Contact](${abs(href("en", "contact"))})`,
    "",
    "Note: information on the site is general and is not legal advice; requirements are set by Panamanian authorities and change over time.",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
