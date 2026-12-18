"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Artwork, catalog, getAllWorks } from "@/lib/catalog";
import { Lang, UI_COPY } from "@/lib/i18n";
import { soundscape } from "@/lib/soundscape";
import { AtlanticTideCanvas } from "./AtlanticTideCanvas";
import { GalleryHeader } from "./GalleryHeader";
import { SeriesRoom } from "./SeriesRoom";
import { MacroLoupeViewer } from "./MacroLoupeViewer";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";

export function PortfolioExperience() {
  const [lang, setLang] = useState<Lang>("es");
  const [soundOn, setSoundOn] = useState(false);
  const [activeArtwork, setActiveArtwork] = useState<Artwork | null>(null);
  const [inquiryArtwork, setInquiryArtwork] = useState<Artwork | null>(null);

  const allWorks = useMemo(() => getAllWorks(), []);
  const t = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      soundscape.stop();
    };
  }, []);

  const handleToggleSound = useCallback(async () => {
    const next = await soundscape.toggle();
    setSoundOn(next);
  }, []);

  const handleSelectNeighbor = useCallback(
    (dir: -1 | 1) => {
      if (!activeArtwork) return;
      const idx = allWorks.findIndex((w) => w.id === activeArtwork.id);
      if (idx === -1) return;
      const nextIdx = (idx + dir + allWorks.length) % allWorks.length;
      setActiveArtwork(allWorks[nextIdx]);
    },
    [activeArtwork, allWorks]
  );

  const handleInquireFromViewer = useCallback((artwork: Artwork) => {
    setInquiryArtwork(artwork);
    setActiveArtwork(null);
    requestAnimationFrame(() => {
      document
        .getElementById("contacto")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  return (
    <div className="gesso-grain min-h-screen">
      <GalleryHeader
        lang={lang}
        onToggleLang={setLang}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
      />

      <main>
        {/* ACT I: THE THRESHOLD (HERO) */}
        <section
          id="exposicion"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-10 sm:pt-28 sm:pb-12"
        >
          {/* Living WebGL Atlantic Tide Wash */}
          <div className="absolute inset-0 -z-10">
            <AtlanticTideCanvas />
          </div>

          <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
            {/* Hero Text */}
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-seagreen">
                {t.hero.kicker}
              </span>
              <h1 className="mt-4 font-serif text-5xl leading-[1.03] font-normal tracking-tight text-atlantic sm:text-6xl lg:text-7xl">
                {t.hero.headline}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-atlantic/80 sm:text-lg">
                {t.hero.subline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#salas"
                  className="rounded-full bg-atlantic px-7 py-3.5 text-xs uppercase tracking-[0.16em] text-gesso shadow-sm transition-all hover:bg-abyss"
                >
                  {t.hero.enter}
                </a>
                <button
                  type="button"
                  onClick={handleToggleSound}
                  className="rounded-full border border-atlantic/25 bg-gesso/70 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-atlantic backdrop-blur-sm transition-colors hover:border-seagreen"
                >
                  {soundOn ? t.sound.on : t.sound.off}
                </button>
              </div>
            </div>

            {/* Hero Featured Canvas */}
            <div className="lg:col-span-6">
              <div className="animate-tide-breath mx-auto max-w-md lg:max-w-lg">
                <div className="rounded-sm border border-sand/90 bg-gesso/90 p-3 shadow-[0_32px_70px_-20px_rgba(14,42,56,0.28)] sm:p-5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-linen">
                    <Image
                      src={catalog.heroLocalImage || "/images/xela-hero.jpeg"}
                      alt="Xela Castro — Vrao"
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen">
                    <span>Mar Interior · Vrao</span>
                    <span>Ourense / Vigo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Series Quick-Jump Index Rail */}
          <div
            id="salas"
            className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-10"
          >
            <div className="flex flex-col gap-3 border-t border-atlantic/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-seagreen">
                {t.journey.actLabel} · {t.hero.scrollCue}
              </span>
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                {catalog.series.map((s, idx) => (
                  <a
                    key={s.id}
                    href={`#sala-${s.id}`}
                    className="shrink-0 rounded-full border border-sand bg-gesso/80 px-3.5 py-1.5 font-mono text-[11px] text-atlantic transition-colors hover:border-atlantic hover:bg-atlantic hover:text-gesso"
                  >
                    0{idx + 1} · {s.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ACT II: THE CURATED SERIES ROOMS */}
        {catalog.series.map((series, idx) => (
          <SeriesRoom
            key={series.id}
            series={series}
            roomNumber={idx + 1}
            lang={lang}
            onSelectArtwork={setActiveArtwork}
            darkVariant={series.id === "mar-interior" || series.id === "bosones"}
          />
        ))}

        {/* ACT III: THE ARTIST & CLINICAL LISTENING */}
        <AboutSection lang={lang} />

        {/* ACT IV: PRIVATE COLLECTION ARCHIVE */}
        <SeriesRoom
          series={catalog.archivo}
          roomNumber={null}
          lang={lang}
          onSelectArtwork={setActiveArtwork}
          darkVariant
        />

        {/* ACT V: COLLECTOR INQUIRY & STUDIO CONTACT */}
        <ContactSection
          key={inquiryArtwork?.id || "default"}
          lang={lang}
          preselectedArtwork={inquiryArtwork}
        />
      </main>

      {/* Quiet Museum Footer */}
      <footer className="border-t border-sand bg-linen/50 py-10 text-atlantic">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <div>
            <p className="font-serif text-lg tracking-[0.06em]">XELA CASTRO</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen">
              {t.footer.madeWith}
            </p>
          </div>
          <p className="text-xs text-atlantic/65">
            © 2026 Xela Castro · {t.footer.rights}
          </p>
        </div>
      </footer>

      {/* Intimate Viewing Room + Macro Texture Loupe */}
      <MacroLoupeViewer
        artwork={activeArtwork}
        lang={lang}
        onClose={() => setActiveArtwork(null)}
        onSelectNeighbor={handleSelectNeighbor}
        onInquire={handleInquireFromViewer}
      />
    </div>
  );
}
