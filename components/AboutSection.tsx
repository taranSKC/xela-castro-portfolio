"use client";

import Image from "next/image";
import { catalog } from "@/lib/catalog";
import { Lang, UI_COPY } from "@/lib/i18n";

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

export function AboutSection({ lang }: { lang: Lang }) {
  const t = UI_COPY[lang].about;
  const bioParas = lang === "es" ? catalog.about.paragraphs : BIO_EN;
  const statementParas =
    lang === "es" ? catalog.statement.paragraphs : STATEMENT_EN;

  return (
    <section
      id="artista"
      className="border-t border-sand/70 bg-linen/45 py-16 text-atlantic sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-sand bg-gesso p-3 shadow-[0_24px_60px_-20px_rgba(14,42,56,0.16)] sm:p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-linen">
                <Image
                  src={catalog.about.localImage || "/images/xela-about.jpeg"}
                  alt="Xela Castro"
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-seagreen">
              Vigo · Ourense · Galicia
            </p>
          </div>

          {/* Bio + Statement */}
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-seagreen">
              {t.kicker}
            </span>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-2 font-serif text-xl italic text-seagreen">
              {t.subtitle}
            </p>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-atlantic/85 sm:text-base">
              {bioParas.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Artist Statement Block */}
            <div className="mt-10 border-t border-sand pt-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-seagreen">
                {t.statementTitle}
              </h3>
              <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-atlantic/80">
                {statementParas.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === statementParas.length - 1
                        ? "font-serif text-xl italic text-atlantic"
                        : ""
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
