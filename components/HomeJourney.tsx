"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { catalog } from "@/lib/catalog";
import { useSite } from "./SiteProvider";
import { AtlanticTideCanvas } from "./AtlanticTideCanvas";
import { Footer } from "./Footer";

const HERO_SLIDES = [
  {
    id: "01",
    image: "/images/hero-impasto-muse.jpg",
    titleEs: "Donde el mar se vuelve memoria.",
    titleEn: "Where the sea becomes memory.",
    subEs:
      "Explorando la relación entre el mar, la luz, la textura y la memoria a través de la pintura.",
    subEn:
      "Exploring the relationship between sea, light, texture and memory through painting.",
    ctaHref: "/series/sons-do-mar",
    ctaEs: "Explorar la colección",
    ctaEn: "Explore the Collection",
    objectPos: "object-[70%_25%] md:object-center",
  },
  {
    id: "02",
    image: "/images/xela-hero.jpeg",
    titleEs: "La energía hecha materia.",
    titleEn: "Energy made matter.",
    subEs:
      "Capas de gesso mineral, arena y mica sobre lienzo que registran lo que ocurre antes de que la vista lo capte.",
    subEn:
      "Layers of mineral gesso, sand and mica on canvas recording what happens before the eye can name it.",
    ctaHref: "/series/mar-interior",
    ctaEs: "Entrar en Mar Interior",
    ctaEn: "Enter Mar Interior",
    objectPos: "object-center",
  },
  {
    id: "03",
    image: "/artworks/galiza/galiza-1.jpeg",
    titleEs: "El mar es una voz.",
    titleEn: "The sea is a voice.",
    subEs:
      "Desde Vigo y Ourense: mitología gallega, escucha clínica y frecuencias del Atlántico.",
    subEn:
      "From Vigo and Ourense: Galician mythology, clinical listening and Atlantic frequencies.",
    ctaHref: "/series/galiza",
    ctaEs: "Descubrir Galiza",
    ctaEn: "Discover Galiza",
    objectPos: "object-center",
  },
];

export function HomeJourney() {
  const { lang } = useSite();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[slideIdx];
  const allCollections = [...catalog.series, catalog.archivo];

  return (
    <div className="gesso-grain min-h-screen bg-gesso text-atlantic">
      {/* ACT I: VIVID EDITORIAL MULTI-SLIDE HERO */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-8 sm:pt-24 sm:pb-10">
        {/* Background Layer: Stacked Cross-Dissolve Paintings with Ken Burns */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-gesso">
          {HERO_SLIDES.map((s, i) => {
            const isActive = i === slideIdx;
            return (
              <div
                key={s.id}
                className={`absolute inset-y-0 right-0 w-full transition-opacity duration-1000 ease-out md:w-[68%] lg:w-[62%] ${
                  isActive ? "z-10 opacity-100" : "z-0 opacity-0"
                }`}
              >
                <div
                  key={`${s.id}-${isActive ? "active" : "idle"}`}
                  className={`relative h-full w-full ${
                    isActive ? "animate-ken-burns" : ""
                  }`}
                >
                  <Image
                    src={s.image}
                    alt={lang === "es" ? s.titleEs : s.titleEn}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 768px) 100vw, 65vw"
                    className={`object-cover ${s.objectPos} contrast-[1.06] saturate-[1.08]`}
                  />
                </div>
                {/* Soft localized left-edge feathering ONLY so painting stays vivid */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, #F6F3EC 0%, rgba(246,243,236,0.78) 24%, rgba(246,243,236,0.18) 55%, rgba(246,243,236,0) 85%)",
                  }}
                />
                {/* Subtle top & bottom edge polish */}
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gesso/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-gesso/85 via-gesso/25 to-transparent" />
              </div>
            );
          })}

          {/* Subtle living WebGL tide shimmer blended gently */}
          <div className="absolute inset-0 z-20 opacity-20 mix-blend-multiply">
            <AtlanticTideCanvas />
          </div>
        </div>

        {/* Hero Foreground Typography — Re-animates smoothly on slide change */}
        <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
          <div key={slide.id} className="animate-hero-reveal max-w-lg">
            <span className="inline-block rounded-full border border-atlantic/15 bg-gesso/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-seagreen backdrop-blur-sm">
              {lang === "es"
                ? `Sala 0${slideIdx + 1} · Galicia`
                : `Room 0${slideIdx + 1} · Galicia`}
            </span>

            <h1 className="mt-4 font-serif text-5xl leading-[0.96] font-normal tracking-tight text-atlantic drop-shadow-[0_1px_12px_rgba(246,243,236,0.9)] sm:text-6xl lg:text-7xl">
              {lang === "es" ? slide.titleEs : slide.titleEn}
            </h1>

            <p className="mt-5 max-w-md rounded-sm bg-gesso/55 px-1 py-0.5 text-base leading-relaxed text-atlantic/90 backdrop-blur-[2px] sm:bg-transparent sm:px-0 sm:text-lg sm:backdrop-blur-none">
              {lang === "es" ? slide.subEs : slide.subEn}
            </p>

            <div className="mt-7">
              <Link
                href={slide.ctaHref}
                className="group inline-flex items-center gap-3 rounded-full bg-atlantic px-6 py-3 text-xs uppercase tracking-[0.16em] text-gesso shadow-[0_12px_30px_-10px_rgba(14,42,56,0.45)] transition-all hover:bg-abyss"
              >
                <span>{lang === "es" ? slide.ctaEs : slide.ctaEn}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: 01 / 03 Live Progress Indicator + Circular Down Cue */}
        <div className="relative z-30 mx-auto flex w-full max-w-7xl items-end justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <div className="flex flex-col font-mono text-xs leading-tight text-atlantic">
              <span className="font-medium">{slide.id}</span>
              <span className="text-atlantic/45">0{HERO_SLIDES.length}</span>
            </div>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${s.id}`}
                  onClick={() => setSlideIdx(i)}
                  className="relative h-[3px] w-10 overflow-hidden rounded-full bg-atlantic/20 transition-all hover:bg-atlantic/35"
                >
                  {i === slideIdx && (
                    <span
                      key={`prog-${slideIdx}`}
                      className="animate-slide-progress absolute inset-0 bg-atlantic"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <a
            href="#colecciones"
            aria-label={
              lang === "es" ? "Bajar a colecciones" : "Scroll to collections"
            }
            className="flex h-11 w-11 items-center justify-center rounded-full border border-atlantic/30 bg-gesso/85 text-atlantic shadow-sm backdrop-blur-sm transition-all hover:border-atlantic hover:bg-atlantic hover:text-gesso"
          >
            ↓
          </a>
        </div>
      </section>

      {/* ACT II: OUR COLLECTIONS — ATMOSPHERIC BANNER STACK */}
      <section
        id="colecciones"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="max-w-xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-seagreen">
            {lang === "es" ? "Nuestras Colecciones" : "Our Collections"}
          </span>
          <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-atlantic sm:text-5xl">
            {lang === "es"
              ? "Un mundo en cada cuadro."
              : "A world in every painting."}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {allCollections.map((series, idx) => {
            const cover = series.works[0]?.image || "/images/xela-hero.jpeg";
            return (
              <Link
                key={series.id}
                href={`/series/${series.id}`}
                className={`group relative block overflow-hidden rounded-xl border border-sand/60 bg-abyss shadow-[0_20px_50px_-20px_rgba(14,42,56,0.28)] transition-transform duration-500 hover:-translate-y-1 ${
                  idx === 0
                    ? "aspect-[16/10] sm:col-span-2 sm:aspect-[21/9]"
                    : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={cover}
                  alt={series.title}
                  fill
                  sizes={
                    idx === 0
                      ? "(max-width: 768px) 95vw, 90vw"
                      : "(max-width: 768px) 95vw, 45vw"
                  }
                  className="object-cover transition-transform duration-700 gallery-ease group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/25 to-transparent transition-opacity duration-500 group-hover:from-abyss/95" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-gesso sm:p-7">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-seafoam">
                      {series.works.length}{" "}
                      {lang === "es" ? "obras" : "works"}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl italic tracking-wide sm:text-3xl">
                      {series.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gesso/25 bg-gesso/10 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-gesso backdrop-blur-sm transition-all duration-300 group-hover:bg-gesso group-hover:text-abyss">
                    <span>{lang === "es" ? "Explorar" : "Explore"}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ACT III: ABOUT THE ARTIST — EDITORIAL SPLIT */}
      <section className="border-t border-sand/60 bg-linen/45 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-seagreen">
              {lang === "es" ? "Sobre la Artista" : "About the Artist"}
            </span>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal tracking-tight text-atlantic sm:text-5xl">
              {lang === "es"
                ? "Una conexión de por vida con el mar."
                : "A lifelong connection with the sea."}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-atlantic/80 sm:text-base">
              {lang === "es"
                ? "Pintora y médica especialista en Otorrinolaringología en Galicia. A través de capas de gesso, arena y mica, explora la escucha clínica y la energía del Atlántico."
                : "Painter and ENT medical specialist in Galicia. Through layers of gesso, sand and mica, she explores clinical listening and the energy of the Atlantic."}
            </p>
            <div className="mt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 border-b border-atlantic/50 pb-1 text-sm tracking-[0.05em] text-atlantic transition-colors hover:border-atlantic"
              >
                <span>
                  {lang === "es" ? "Leer mi historia" : "Read my story"}
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-sand bg-gesso shadow-[0_28px_60px_-20px_rgba(14,42,56,0.22)] sm:aspect-[16/11]">
              <Image
                src={catalog.about.localImage || "/images/xela-about.jpeg"}
                alt="Xela Castro"
                fill
                sizes="(max-width: 1024px) 95vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ACT IV: THE STUDIO — ATMOSPHERIC FEATURE */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Link
          href="/about#manifiesto"
          className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-abyss shadow-[0_32px_70px_-20px_rgba(14,42,56,0.35)] sm:aspect-[16/9]"
        >
          <Image
            src="/images/studio-atmosphere.jpg"
            alt={
              lang === "es" ? "El estudio de Xela Castro" : "Xela Castro Studio"
            }
            fill
            sizes="(max-width: 768px) 95vw, 90vw"
            className="object-cover transition-transform duration-1000 gallery-ease group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-abyss/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-gesso sm:p-10 lg:p-14">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-seafoam">
              {lang === "es" ? "El Estudio · Ourense" : "The Studio · Ourense"}
            </span>
            <h2 className="mt-2 max-w-lg font-serif text-4xl leading-tight font-normal sm:text-5xl">
              {lang === "es"
                ? "Un lugar donde las ideas fluyen."
                : "A place where ideas flow."}
            </h2>
            <span className="mt-5 inline-flex items-center gap-3 rounded-full border border-gesso/35 bg-gesso/10 px-5 py-2.5 text-xs uppercase tracking-[0.14em] backdrop-blur-sm transition-colors group-hover:bg-gesso group-hover:text-abyss">
              <span>
                {lang === "es"
                  ? "Leer el manifiesto pictórico"
                  : "Read the artist statement"}
              </span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      </section>

      {/* ACT V: GET IN TOUCH — EDITORIAL CLOSING */}
      <section className="border-t border-sand/60 bg-gesso py-16 sm:py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-start px-5 sm:items-center sm:px-8 sm:text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-seagreen">
            {lang === "es" ? "Contacto" : "Get in Touch"}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-atlantic sm:text-5xl">
            {lang === "es" ? "Hablemos de arte." : "Let’s talk about art."}
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-atlantic/75 sm:text-base">
            {lang === "es"
              ? "Para consultas sobre obra disponible, encargos, visitas al estudio o propuestas expositivas."
              : "For inquiries, available works, studio visits or exhibition opportunities, feel free to reach out."}
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-atlantic px-8 py-3.5 text-xs uppercase tracking-[0.16em] text-gesso transition-all hover:bg-abyss"
            >
              <span>{lang === "es" ? "Contactar" : "Contact Me"}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
