"use client";

import Image from "next/image";
import Link from "next/link";
import { catalog } from "@/lib/catalog";
import { UI_COPY } from "@/lib/i18n";
import { useSite } from "@/components/SiteProvider";
import { Footer } from "@/components/Footer";

const BIO_EN = [
  "Xela Castro (Vigo) is a painter and ENT (Otolaryngology) medical specialist.",
  "She develops a pictorial practice centered on energy as matter: the sea not as landscape, but as a system of forces—matter as a record of processes that occur before the eye can capture them.",
  "She works with layers of acrylic, gesso, sand, mineral pigments, and micas on canvas and sheet metal, creating surfaces that sediment, crack, and accumulate time.",
  "Her medical training does not run parallel to this work—it inhabits it. Clinical listening, attention to what the body registers before naming it, and rigor in observing invisible processes are the very same operation in the laboratory and in the studio.",
  "She develops four active series—Sons do Mar, Bosones, Mar Interior, and Galiza—alongside an ongoing investigation into the relationship between color, frequency, and perception.",
  "She lives and works in Ourense, Galicia.",
];

const STATEMENT_EN = [
  "My painting does not begin with landscape, but with observing how energy organizes itself until it produces form.",
  "The sea is the natural system where that process becomes visible. Within it appear currents, turbulences, and condensations that continuously transform matter.",
  "In my works I use the ocean as a language to explore these processes. Foam, erosion, and rock fractures do not function as descriptive elements, but as records of interacting forces.",
  "Through layers of painterly matter—sand, pigment, glazes—I seek to reproduce the behavior of those dynamic systems.",
  "The earliest works emerged from direct observation of the sea in the Sons do Mar series. Later, the language concentrated on the emergence of nuclei and structures in Bosones. In both cases, painting investigates the same phenomenon: the moment energy organizes itself and gives rise to form.",
  "My work does not seek to represent the ocean, but to think through it.",
];

const STUDIO_GALLERY = [
  { src: "/images/xela-gallery/xela-01.jpeg", captionEs: "En el caballete", captionEn: "At the easel" },
  { src: "/images/xela-gallery/xela-04.jpeg", captionEs: "Los pinceles", captionEn: "The brushes" },
  { src: "/images/xela-gallery/xela-05.jpeg", captionEs: "Frente al horizonte", captionEn: "Before the horizon" },
  { src: "/images/xela-gallery/xela-06.jpeg", captionEs: "Espátula y mirada", captionEn: "Palette knife & gaze" },
  { src: "/images/xela-gallery/xela-03.jpeg", captionEs: "Silencio en el estudio", captionEn: "Quiet in the studio" },
  { src: "/images/xela-gallery/xela-07.jpeg", captionEs: "Materia viva", captionEn: "Living matter" },
  { src: "/images/xela-gallery/xela-08.jpeg", captionEs: "El umbral", captionEn: "The threshold" },
  { src: "/images/xela-gallery/xela-02.jpeg", captionEs: "Color y pulso", captionEn: "Color & pulse" },
];

export default function AboutPage() {
  const { lang } = useSite();
  const t = UI_COPY[lang].about;
  const bioParas = lang === "es" ? catalog.about.paragraphs : BIO_EN;
  const statementParas =
    lang === "es" ? catalog.statement.paragraphs : STATEMENT_EN;

  return (
    <div className="gesso-grain min-h-screen bg-gesso text-atlantic">
      <main className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-sand bg-linen/50 p-3 shadow-[0_24px_60px_-20px_rgba(14,42,56,0.18)] sm:p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-linen">
                <Image
                  src="/images/xela-gallery/xela-05.jpeg"
                  alt="Xela Castro"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-seagreen">
              Vigo · Ourense · Galicia
            </p>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-seagreen">
              {t.kicker}
            </span>
            <h1 className="mt-2 font-serif text-4xl font-normal tracking-tight sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>
            <p className="mt-2 font-serif text-xl italic text-seagreen sm:text-2xl">
              {t.subtitle}
            </p>

            <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-atlantic/85 sm:text-base">
              {bioParas.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Artist Statement */}
            <div id="manifiesto" className="mt-12 border-t border-sand pt-10">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-seagreen">
                {t.statementTitle}
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-atlantic/80 sm:text-base">
                {statementParas.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === statementParas.length - 1
                        ? "font-serif text-2xl italic text-atlantic"
                        : ""
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/series/sons-do-mar"
                className="rounded-full bg-atlantic px-7 py-3.5 text-xs uppercase tracking-[0.16em] text-gesso transition-colors hover:bg-abyss"
              >
                {lang === "es" ? "Explorar las series" : "Explore the series"} →
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-sand px-7 py-3.5 text-xs uppercase tracking-[0.16em] text-atlantic transition-colors hover:border-seagreen"
              >
                {lang === "es" ? "Contactar con el estudio" : "Contact the studio"}
              </Link>
            </div>
          </div>
        </div>

        {/* Studio Portrait Gallery — All 8 Intimate Frames */}
        <section id="galeria-estudio" className="mt-20 border-t border-sand pt-14">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-seagreen">
              {lang === "es" ? "En el Estudio" : "In the Studio"}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
              {lang === "es"
                ? "La escucha, el gesto y la materia."
                : "Listening, gesture and matter."}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {STUDIO_GALLERY.map((item, idx) => (
              <figure
                key={idx}
                className={`group overflow-hidden rounded-xl border border-sand/80 bg-linen/50 p-2 shadow-sm transition-transform duration-500 hover:-translate-y-1 ${
                  idx % 2 === 1 ? "sm:translate-y-4" : ""
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-abyss">
                  <Image
                    src={item.src}
                    alt={lang === "es" ? item.captionEs : item.captionEn}
                    fill
                    sizes="(max-width: 640px) 45vw, 22vw"
                    className="object-cover transition-transform duration-700 gallery-ease group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-2.5 px-1 font-serif text-sm italic text-atlantic/80">
                  {lang === "es" ? item.captionEs : item.captionEn}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
