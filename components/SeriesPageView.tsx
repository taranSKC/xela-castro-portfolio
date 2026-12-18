"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Series, catalog } from "@/lib/catalog";
import { UI_COPY, translateDimensions } from "@/lib/i18n";
import { useSite } from "./SiteProvider";
import { Footer } from "./Footer";

export function SeriesPageView({ series }: { series: Series }) {
  const { lang } = useSite();
  const [selectedGroup, setSelectedGroup] = useState<string>("ALL");
  const t = UI_COPY[lang];

  const localizedSeries =
    t.seriesTranslations[series.id as keyof typeof t.seriesTranslations];

  const groups = useMemo(() => {
    const set = new Set<string>();
    series.works.forEach((w) => {
      if (w.group) set.add(w.group);
    });
    return Array.from(set);
  }, [series.works]);

  const filteredWorks = useMemo(() => {
    if (selectedGroup === "ALL") return series.works;
    return series.works.filter((w) => w.group === selectedGroup);
  }, [series.works, selectedGroup]);

  const subtitle =
    lang === "es"
      ? series.subtitle || localizedSeries?.subtitle || ""
      : localizedSeries?.subtitle || series.subtitle;

  const introParagraphs =
    lang === "es"
      ? series.intro.length > 0
        ? series.intro
        : localizedSeries?.intro || []
      : localizedSeries?.intro || series.intro;

  const heroImg = series.works[0]?.image || "/images/xela-hero.jpeg";

  const allCollections = [...catalog.series, catalog.archivo];
  const currentIdx = allCollections.findIndex((s) => s.id === series.id);
  const nextSeries =
    allCollections[(currentIdx + 1) % allCollections.length];

  return (
    <div className="gesso-grain min-h-screen bg-gesso text-atlantic">
      {/* Atmospheric Series Banner */}
      <section className="relative overflow-hidden bg-abyss pt-28 pb-16 text-gesso sm:pt-36 sm:pb-24">
        <Image
          src={heroImg}
          alt={series.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/70 to-abyss/40" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-seafoam transition-colors hover:text-gesso"
          >
            <span aria-hidden="true">←</span>
            <span>{lang === "es" ? "Volver a inicio" : "Back to home"}</span>
          </Link>

          <h1 className="mt-5 font-serif text-5xl font-normal tracking-tight sm:text-6xl lg:text-7xl">
            {series.title}
          </h1>

          {subtitle && (
            <p className="mt-3 max-w-2xl font-serif text-xl italic text-seafoam sm:text-2xl">
              {subtitle}
            </p>
          )}

          <div className="mt-6 max-w-2xl space-y-3 text-sm leading-relaxed text-gesso/80 sm:text-base">
            {introParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Works Grid */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        {groups.length > 0 && (
          <div className="no-scrollbar mb-8 flex items-center gap-2 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => setSelectedGroup("ALL")}
              className={`shrink-0 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                selectedGroup === "ALL"
                  ? "border-atlantic bg-atlantic text-gesso"
                  : "border-sand text-atlantic/75 hover:border-seagreen"
              }`}
            >
              {t.journey.allFilter} ({series.works.length})
            </button>
            {groups.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setSelectedGroup(grp)}
                className={`shrink-0 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  selectedGroup === grp
                    ? "border-atlantic bg-atlantic text-gesso"
                    : "border-sand text-atlantic/75 hover:border-seagreen"
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {filteredWorks.map((work) => (
            <Link
              key={work.id}
              href={`/artwork/${work.id}`}
              className="group flex flex-col"
            >
              <div className="relative overflow-hidden rounded-sm border border-sand/70 bg-linen/50 p-3 transition-all duration-500 gallery-ease group-hover:border-seagreen/60 group-hover:shadow-[0_24px_50px_-18px_rgba(14,42,56,0.2)] sm:p-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gesso/40">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                    className="object-cover transition-transform duration-700 gallery-ease group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <h2 className="font-serif text-2xl font-normal text-atlantic">
                  {work.title}
                </h2>
                {work.catalogCode && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-seagreen">
                    {work.catalogCode}
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-[11px] text-atlantic/60">
                {translateDimensions(work.dimensions, lang)}
              </p>
              {work.story[0] && (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-atlantic/75">
                  {work.story[0]}
                </p>
              )}
            </Link>
          ))}
        </div>

        {/* Next Collection Link */}
        {nextSeries && (
          <div className="mt-16 flex items-center justify-between border-t border-sand pt-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-seagreen">
              {lang === "es" ? "Siguiente sala" : "Next room"}
            </span>
            <Link
              href={`/series/${nextSeries.id}`}
              className="group inline-flex items-center gap-2 font-serif text-2xl italic text-atlantic"
            >
              <span>{nextSeries.title}</span>
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
