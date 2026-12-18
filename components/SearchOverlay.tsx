"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { catalog, searchArtworks } from "@/lib/catalog";
import { useSite } from "./SiteProvider";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, lang } = useSite();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => searchArtworks(query).slice(0, 12), [query]);

  if (!searchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === "es" ? "Buscar obra" : "Search artworks"}
      className="fixed inset-0 z-50 flex flex-col bg-gesso/98 backdrop-blur-xl"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-6 sm:px-8 sm:py-10">
        {/* Top Search Bar */}
        <div className="flex items-center justify-between border-b border-sand pb-4">
          <div className="flex flex-1 items-center gap-3">
            <svg
              className="h-5 w-5 text-seagreen"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "es"
                  ? "Buscar por título, serie, arena, mica, oro..."
                  : "Search by title, series, sand, mica, gold..."
              }
              className="w-full bg-transparent font-serif text-2xl text-atlantic placeholder:text-atlantic/35 focus:outline-none sm:text-3xl"
            />
          </div>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="ml-4 rounded-full border border-sand px-3.5 py-1.5 font-mono text-xs text-atlantic/75 hover:border-atlantic hover:text-atlantic"
          >
            ESC
          </button>
        </div>

        {/* Quick Series Pills when empty */}
        {!query.trim() ? (
          <div className="mt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-seagreen">
              {lang === "es" ? "Explorar colecciones" : "Explore collections"}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {catalog.series.map((s) => (
                <Link
                  key={s.id}
                  href={`/series/${s.id}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between rounded-sm border border-sand/80 bg-linen/50 px-4 py-3.5 transition-colors hover:border-seagreen"
                >
                  <span className="font-serif text-xl text-atlantic">
                    {s.title}
                  </span>
                  <span className="font-mono text-[11px] text-seagreen">
                    {s.works.length} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          /* Results */
          <div className="mt-6 flex-1 overflow-y-auto pr-1">
            {results.length === 0 ? (
              <p className="mt-8 text-center font-serif text-xl italic text-atlantic/60">
                {lang === "es"
                  ? "No se encontraron obras para esa búsqueda."
                  : "No artworks found for that search."}
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {results.map((w) => (
                  <Link
                    key={w.id}
                    href={`/artwork/${w.id}`}
                    onClick={() => setSearchOpen(false)}
                    className="group flex items-center gap-4 rounded-sm border border-sand/70 bg-linen/40 p-2.5 transition-all hover:border-seagreen hover:bg-linen/80"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-linen">
                      <Image
                        src={w.image}
                        alt={w.title}
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-seagreen">
                        {w.seriesTitle}
                      </span>
                      <h3 className="truncate font-serif text-xl text-atlantic">
                        {w.title}
                      </h3>
                      <p className="truncate font-mono text-[11px] text-atlantic/60">
                        {w.dimensions}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
