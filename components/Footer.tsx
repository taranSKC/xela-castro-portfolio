"use client";

import Link from "next/link";
import { useSite } from "./SiteProvider";
import { UI_COPY } from "@/lib/i18n";

export function Footer() {
  const { lang } = useSite();
  const t = UI_COPY[lang];

  return (
    <footer className="border-t border-sand/80 bg-linen/45 py-12 text-atlantic">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-12">
        <div>
          <Link
            href="/"
            className="font-serif text-2xl tracking-[0.06em] text-atlantic"
          >
            XELA CASTRO
          </Link>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-seagreen">
            {t.footer.madeWith}
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.14em] text-atlantic/75">
          <Link href="/" className="hover:text-atlantic">
            {t.nav.exhibition}
          </Link>
          <Link href="/series/sons-do-mar" className="hover:text-atlantic">
            Sons do Mar
          </Link>
          <Link href="/series/mar-interior" className="hover:text-atlantic">
            Mar Interior
          </Link>
          <Link href="/about" className="hover:text-atlantic">
            {t.nav.about}
          </Link>
          <Link href="/series/archivo" className="hover:text-atlantic">
            {t.nav.archivo}
          </Link>
          <Link href="/contact" className="hover:text-atlantic">
            {t.nav.contact}
          </Link>
        </div>

        <p className="text-xs text-atlantic/60">
          © 2026 Xela Castro · {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
