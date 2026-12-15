import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "es"];

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1];
  if (locales.includes(first)) return NextResponse.next();

  // Pick a locale from the visitor's browser language; default to English.
  // First (highest-priority) language in the browser's Accept-Language header decides; default English.
  const first_lang = (req.headers.get("accept-language") ?? "").split(",")[0]?.trim().toLowerCase() ?? "";
  const locale = first_lang.startsWith("es") ? "es" : "en";
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language");
  return res;
}

export const config = { matcher: ["/((?!_next|api|images|.*\\..*).*)"] };
