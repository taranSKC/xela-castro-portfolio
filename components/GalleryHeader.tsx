"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { catalog } from "@/lib/catalog";
import { UI_COPY } from "@/lib/i18n";
import { useSite } from "./SiteProvider";

export function GalleryHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, soundOn, toggleSound, setSearchOpen } = useSite();
  const t = UI_COPY[lang];

  // Hide global header on /artwork/[id] because it has its own floating gallery bar
  if (pathname?.startsWith("/artwork/")) {
    return null;
  }

  const navItems = [
    { href: "/", label: t.nav.exhibition },
    { href: "/series/sons-do-mar", label: t.nav.series },
    { href: "/about", label: t.nav.about },
    { href: "/series/archivo", label: t.nav.archivo },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-sand/50 bg-gesso/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-10">
          {/* Brand */}
          <Link
            href="/"
            translate="no"
            className="notranslate group flex shrink-0 flex-col focus:outline-none"
          >
            <span className="whitespace-nowrap font-serif text-lg leading-none tracking-[0.08em] text-atlantic sm:text-2xl">
              XELA CASTRO
            </span>
            <span className="mt-1 whitespace-nowrap font-mono text-[8.5px] leading-none uppercase tracking-[0.14em] text-seagreen sm:text-[10px] sm:tracking-[0.2em]">
              {lang === "es" ? "Artista Contemporánea" : "Contemporary Artist"}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "font-medium text-atlantic underline decoration-seagreen underline-offset-8"
                      : "text-atlantic/70 hover:text-atlantic"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Controls: Sound + Lang + Search + Menu */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* Soundscape Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              title={t.sound.hint}
              aria-pressed={soundOn}
              aria-label={soundOn ? t.sound.on : t.sound.off}
              className={`flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[11px] tracking-[0.06em] transition-all ${
                soundOn
                  ? "border-seagreen bg-seagreen/15 text-atlantic"
                  : "border-sand/80 bg-gesso/60 text-atlantic/70 hover:border-seagreen/60 hover:text-atlantic"
              }`}
            >
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                <span
                  className={`w-[2px] rounded-full bg-current transition-all duration-300 ${
                    soundOn ? "h-3 animate-pulse" : "h-1.5 opacity-60"
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-current transition-all duration-500 ${
                    soundOn ? "h-2 animate-pulse" : "h-2.5 opacity-60"
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-current transition-all duration-300 ${
                    soundOn ? "h-3 animate-pulse" : "h-1 opacity-60"
                  }`}
                />
              </span>
              <span className="hidden lg:inline">
                {soundOn ? "432 Hz" : t.sound.off}
              </span>
            </button>

            {/* Bilingual ES / EN Toggle */}
            <div
              role="group"
              aria-label="Language"
              translate="no"
              className="notranslate flex h-8 items-center rounded-full border border-sand/80 bg-linen/70 p-0.5 font-mono text-[10px]"
            >
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`rounded-full px-2 py-0.5 transition-colors ${
                  lang === "es"
                    ? "bg-atlantic text-gesso"
                    : "text-atlantic/70 hover:text-atlantic"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2 py-0.5 transition-colors ${
                  lang === "en"
                    ? "bg-atlantic text-gesso"
                    : "text-atlantic/70 hover:text-atlantic"
                }`}
              >
                EN
              </button>
            </div>

            {/* Search Icon */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={lang === "es" ? "Buscar" : "Search"}
              className="flex h-8 w-8 items-center justify-center rounded-full text-atlantic/80 transition-colors hover:bg-linen hover:text-atlantic"
            >
              <svg
                className="h-[18px] w-[18px]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.6}
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
            </button>

            {/* Menu Button (Mobile & Full Index) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-atlantic/85 transition-colors hover:bg-linen md:hidden"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.6}
              >
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Gallery Index Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-abyss px-6 py-8 text-gesso">
          <div className="flex items-center justify-between">
            <span className="font-serif text-xl tracking-[0.08em]">
              XELA CASTRO
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-gesso/25 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-gesso/80"
            >
              ✕
            </button>
          </div>

          <div className="my-8 space-y-6">
            <nav className="flex flex-col gap-4">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline gap-4 border-b border-gesso/10 pb-3"
                >
                  <span className="font-mono text-xs text-seafoam">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-3xl font-normal tracking-wide text-gesso">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="pt-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-seafoam">
                {lang === "es" ? "Salas / Series" : "Rooms / Series"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {catalog.series.map((s) => (
                  <Link
                    key={s.id}
                    href={`/series/${s.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full border border-gesso/20 px-3.5 py-1.5 font-serif text-base text-gesso/85"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-gesso/15 pt-4 font-mono text-[11px] text-seafoam">
            <span>Vigo · Ourense · Galicia</span>
            <button
              type="button"
              onClick={toggleSound}
              className="underline underline-offset-4"
            >
              {soundOn ? t.sound.on : t.sound.off}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
