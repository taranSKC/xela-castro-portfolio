"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Artwork, Series } from "@/lib/catalog";
import { Lang, UI_COPY, translateDimensions } from "@/lib/i18n";

interface SeriesRoomProps {
  series: Series;
  roomNumber: number | null;
  lang: Lang;
  onSelectArtwork: (artwork: Artwork) => void;
  darkVariant?: boolean;
}

export function SeriesRoom({
  series,
  roomNumber,
  lang,
  onSelectArtwork,
  darkVariant = false,
}: SeriesRoomProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>("ALL");
  const [expanded, setExpanded] = useState<boolean>(series.works.length <= 13);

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

  const visibleWorks = expanded ? filteredWorks : filteredWorks.slice(0, 6);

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

  return (
    <section
      id={series.id === "archivo" ? "archivo" : `sala-${series.id}`}
      className={`relative border-t py-16 sm:py-24 lg:py-28 ${
        darkVariant
          ? "border-gesso/10 bg-abyss text-gesso"
          : "border-sand/70 bg-gesso text-atlantic"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Room Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span className={darkVariant ? "text-seafoam" : "text-seagreen"}>
                {roomNumber !== null
                  ? `${t.journey.roomPrefix} 0${roomNumber}`
                  : t.nav.archivo}
              </span>
              <span className={darkVariant ? "text-gesso/30" : "text-sand"}>
                —
              </span>
              <span className={darkVariant ? "text-gesso/60" : "text-atlantic/60"}>
                {series.works.length}{" "}
                {series.works.length === 1
                  ? t.journey.workCountSingle
                  : t.journey.worksCount}
              </span>
            </div>

            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight sm:text-5xl lg:text-6xl">
              {series.title}
            </h2>

            {subtitle && (
              <p
                className={`mt-3 font-serif text-xl italic sm:text-2xl ${
                  darkVariant ? "text-seafoam" : "text-seagreen"
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <div
              className={`space-y-3 text-sm leading-relaxed sm:text-[15px] ${
                darkVariant ? "text-gesso/75" : "text-atlantic/80"
              }`}
            >
              {introParagraphs.slice(0, 2).map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Optional Subgroup Filter Pills */}
        {groups.length > 0 && (
          <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => {
                setSelectedGroup("ALL");
                setExpanded(true);
              }}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                selectedGroup === "ALL"
                  ? darkVariant
                    ? "border-gesso bg-gesso text-abyss"
                    : "border-atlantic bg-atlantic text-gesso"
                  : darkVariant
                  ? "border-gesso/20 text-gesso/70 hover:border-gesso/50"
                  : "border-sand text-atlantic/70 hover:border-seagreen"
              }`}
            >
              {t.journey.allFilter} ({series.works.length})
            </button>
            {groups.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => {
                  setSelectedGroup(grp);
                  setExpanded(true);
                }}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  selectedGroup === grp
                    ? darkVariant
                      ? "border-gesso bg-gesso text-abyss"
                      : "border-atlantic bg-atlantic text-gesso"
                    : darkVariant
                    ? "border-gesso/20 text-gesso/70 hover:border-gesso/50"
                    : "border-sand text-atlantic/70 hover:border-seagreen"
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        )}

        {/* Artwork Grid — Generous Museum Pacing */}
        <div
          className={`mt-10 grid gap-8 sm:gap-10 ${
            series.works.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleWorks.map((work) => {
            const firstStoryLine = work.story[0] || "";
            return (
              <article
                key={work.id}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectArtwork(work)}
                  className="text-left focus:outline-none"
                >
                  {/* Matted Frame */}
                  <div
                    className={`relative overflow-hidden rounded-sm border p-3 transition-all duration-500 gallery-ease sm:p-4 ${
                      darkVariant
                        ? "border-gesso/15 bg-atlantic/40 group-hover:border-seafoam/50 group-hover:shadow-[0_24px_50px_-15px_rgba(0,0,0,0.6)]"
                        : "border-sand/70 bg-linen/55 group-hover:border-seagreen/50 group-hover:shadow-[0_24px_50px_-18px_rgba(14,42,56,0.18)]"
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-gesso/40">
                      <Image
                        src={work.image}
                        alt={work.title}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                        className="object-cover transition-transform duration-700 gallery-ease group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  {/* Catalog Caption */}
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl font-normal tracking-tight">
                      {work.title}
                    </h3>
                    {work.catalogCode && (
                      <span
                        className={`shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] ${
                          darkVariant ? "text-seafoam/80" : "text-seagreen"
                        }`}
                      >
                        {work.catalogCode}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-1 font-mono text-[11px] ${
                      darkVariant ? "text-gesso/60" : "text-atlantic/60"
                    }`}
                  >
                    {translateDimensions(work.dimensions, lang)}
                  </p>

                  {firstStoryLine && (
                    <p
                      className={`mt-2 line-clamp-2 text-sm leading-relaxed ${
                        darkVariant ? "text-gesso/75" : "text-atlantic/75"
                      }`}
                    >
                      {firstStoryLine}
                    </p>
                  )}

                  <span
                    className={`mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-transform duration-300 group-hover:translate-x-1 ${
                      darkVariant ? "text-seafoam" : "text-seagreen"
                    }`}
                  >
                    <span>{t.journey.readStory}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>

        {/* Expand / Show All Button for large series */}
        {!expanded && filteredWorks.length > visibleWorks.length && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className={`rounded-full border px-7 py-3 font-mono text-xs uppercase tracking-[0.16em] transition-all ${
                darkVariant
                  ? "border-gesso/30 text-gesso hover:border-gesso hover:bg-gesso hover:text-abyss"
                  : "border-atlantic/30 text-atlantic hover:border-atlantic hover:bg-atlantic hover:text-gesso"
              }`}
            >
              {lang === "es"
                ? `Ver las ${filteredWorks.length} obras de ${series.title}`
                : `View all ${filteredWorks.length} works in ${series.title}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
