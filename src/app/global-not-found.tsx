import Link from "next/link";
import type { Metadata } from "next";
import { fraunces, manrope } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "404 | Zafpan", robots: { index: false, follow: false } };

// Rendered for any URL that matches no route. The locale is unknown here, so the page is bilingual.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <main className="grid min-h-svh place-items-center bg-navy-deep px-6 text-center text-ivory">
          <div>
            <p className="font-display text-[8rem] font-light leading-none text-sand">404</p>
            <h1 className="font-display mt-4 text-4xl">Page not found · Página no encontrada</h1>
            <p className="mx-auto mt-4 max-w-md text-ivory/70">The page you are looking for does not exist. · La página que busca no existe.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/en" className="btn btn-sand">English</Link>
              <Link href="/es" className="btn btn-sand">Español</Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
