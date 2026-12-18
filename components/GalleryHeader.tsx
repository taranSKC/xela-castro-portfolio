"use client";

import { useState } from "react";
import { Lang, UI_COPY } from "@/lib/i18n";

interface GalleryHeaderProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  soundOn: boolean;
  onToggleSound: () => void;
}

export function GalleryHeader({
  lang,
  onToggleLang,
  soundOn,
  onToggleSound,
}: GalleryHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  const navItems = [
    { href: "#exposicion", label: t.nav.exhibition },
    { href: "#salas", label: t.nav.series },
    { href: "#artista", label: t.nav.about },
    { href: "#archivo", label: t.nav.archivo },
    { href: "#contacto", label: t.nav.contact },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-sand/60 bg-gesso/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
          {/* Brand */}
          <a
            href="#exposicion"
            className="group flex flex-col focus:outline-none"
          >
            <span className="font-serif text-xl tracking-[0.06em] text-atlantic sm:text-2xl">
              XELA CASTRO
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-seagreen sm:block">
              {t.brandRole}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.16em] text-atlantic/75 transition-colors hover:text-atlantic"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Controls: Sound + Lang + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Soundscape Toggle */}
            <button
              type="button"
              onClick={onToggleSound}
              title={t.sound.hint}
              aria-pressed={soundOn}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] tracking-[0.08em] transition-all ${
                soundOn
                  ? "border-seagreen bg-seagreen/10 text-atlantic"
                  : "border-sand bg-gesso/60 text-atlantic/70 hover:border-seagreen/50 hover:text-atlantic"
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
              <span className="hidden sm:inline">
                {soundOn ? t.sound.on : t.sound.off}
              </span>
            </button>

            {/* Bilingual ES / EN Toggle */}
            <div
              role="group"
              aria-label="Language"
              className="flex items-center rounded-full border border-sand bg-linen/60 p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => onToggleLang("es")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === "es"
                    ? "bg-atlantic text-gesso"
                    : "text-atlantic/70 hover:text-atlantic"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => onToggleLang("en")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === "en"
                    ? "bg-atlantic text-gesso"
                    : "text-atlantic/70 hover:text-atlantic"
                }`}
              >
                EN
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-gesso text-atlantic md:hidden"
            >
              <span className="sr-only">Menu</span>
              <div className="flex flex-col gap-1.5">
                <span
                  className={`block h-[1.5px] w-4 bg-atlantic transition-transform ${
                    menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 bg-atlantic transition-transform ${
                    menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Gallery Index Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-abyss px-6 py-8 text-gesso md:hidden">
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

          <nav className="flex flex-col gap-5">
            {navItems.map((item, idx) => (
              <a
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
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between border-t border-gesso/15 pt-4 font-mono text-[11px] text-seafoam">
            <span>Vigo · Ourense · Galicia</span>
            <button
              type="button"
              onClick={onToggleSound}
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
