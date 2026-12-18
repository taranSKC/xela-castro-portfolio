"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Artwork, getAllWorks } from "@/lib/catalog";
import {
  UI_COPY,
  translateDimensions,
  translateMaterials,
} from "@/lib/i18n";
import { useSite } from "./SiteProvider";

const DETAIL_CROPS = [
  { labelEs: "Detalle I", position: "20% 25%" },
  { labelEs: "Detalle II", position: "55% 45%" },
  { labelEs: "Detalle III", position: "80% 75%" },
];

export function ArtworkDetailView({ artwork }: { artwork: Artwork }) {
  const { lang } = useSite();
  const t = UI_COPY[lang].viewer;

  const [loupeActive, setLoupeActive] = useState(false);
  const [wallScale, setWallScale] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [loupeState, setLoupeState] = useState({
    px: 0,
    py: 0,
    w: 0,
    h: 0,
    visible: false,
  });
  const stageRef = useRef<HTMLDivElement | null>(null);

  const ZOOM = 2.6;
  const LOUPE_SIZE = 164;

  const allWorks = getAllWorks();
  const idx = allWorks.findIndex((w) => w.id === artwork.id);
  const prevWork = idx > 0 ? allWorks[idx - 1] : allWorks[allWorks.length - 1];
  const nextWork = idx < allWorks.length - 1 ? allWorks[idx + 1] : allWorks[0];

  const updatePointerPos = (
    clientX: number,
    clientY: number,
    pointerType?: string
  ) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const touchOffset = pointerType === "touch" ? 56 : 0;
    const px = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const py = Math.max(
      0,
      Math.min(rect.height, clientY - rect.top - touchOffset)
    );
    setLoupeState({
      px,
      py,
      w: rect.width,
      h: rect.height,
      visible: true,
    });
  };

  const toggleLoupe = () => {
    setWallScale(false);
    setLoupeActive((prev) => {
      const next = !prev;
      if (next && stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect();
        setLoupeState({
          px: rect.width / 2,
          py: rect.height / 2,
          w: rect.width,
          h: rect.height,
          visible: true,
        });
      } else {
        setLoupeState((s) => ({ ...s, visible: false }));
      }
      return next;
    });
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${artwork.title} · Xela Castro`,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore
    }
  };

  const statusLabel =
    artwork.status === "available"
      ? t.available
      : artwork.status === "private_collection"
      ? t.privateCollection
      : t.unavailable;

  const inquireHref = `/contact?piece=${encodeURIComponent(
    `${artwork.title} — ${artwork.seriesTitle}${
      artwork.catalogCode ? ` (${artwork.catalogCode})` : ""
    }`
  )}`;

  return (
    <div className="min-h-screen bg-gesso text-atlantic">
      <div className="mx-auto grid max-w-7xl lg:min-h-screen lg:grid-cols-12">
        {/* LEFT / TOP: FULL-BLEED ARTWORK STAGE */}
        <div className="relative flex flex-col items-center justify-center bg-linen/50 lg:col-span-7 lg:min-h-screen lg:p-10">
          {/* Floating Back & Share Controls */}
          <div className="fixed top-4 left-4 right-4 z-30 flex items-center justify-between lg:absolute lg:top-6 lg:left-6 lg:right-6">
            <Link
              href={`/series/${artwork.series}`}
              aria-label={t.close}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-sand/80 bg-gesso/90 text-atlantic shadow-sm backdrop-blur-md transition-colors hover:bg-atlantic hover:text-gesso"
            >
              ←
            </Link>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share"
              className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-sand/80 bg-gesso/90 px-3.5 text-xs text-atlantic shadow-sm backdrop-blur-md transition-colors hover:bg-atlantic hover:text-gesso"
            >
              {copiedLink ? (
                <span className="font-mono text-[10px] uppercase">OK</span>
              ) : (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6}
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
                </svg>
              )}
            </button>
          </div>

          {wallScale ? (
            <div className="flex w-full max-w-xl flex-col items-center px-5 pt-20 pb-8 lg:pt-8">
              <div className="relative flex h-[340px] w-full flex-col items-center justify-center rounded-sm border border-sand/70 bg-gradient-to-b from-gesso to-linen/80 p-6 sm:h-[440px]">
                <div className="absolute right-4 bottom-8 flex items-center gap-1.5 font-mono text-[10px] text-seagreen/80">
                  <span className="h-[1px] w-4 bg-seagreen/50" />
                  <span>170 cm</span>
                </div>
                <div className="relative w-44 shadow-[0_24px_50px_-14px_rgba(14,42,56,0.28)]">
                  <Image
                    src={artwork.image}
                    alt={artwork.title}
                    width={900}
                    height={1100}
                    className="h-auto w-full object-contain"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-6 border-t border-sand/60 bg-sand/25" />
              </div>
              <p className="mt-3 font-mono text-[11px] text-seagreen">
                {translateDimensions(artwork.dimensions, lang)}
              </p>
            </div>
          ) : (
            <div className="flex w-full flex-col items-center">
              <div
                ref={stageRef}
                onPointerDown={(e) => {
                  if (!loupeActive) return;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updatePointerPos(e.clientX, e.clientY, e.pointerType);
                }}
                onPointerMove={(e) => {
                  if (!loupeActive) return;
                  updatePointerPos(e.clientX, e.clientY, e.pointerType);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== "touch") {
                    setLoupeState((s) => ({ ...s, visible: false }));
                  }
                }}
                className={`relative inline-block overflow-hidden bg-linen/40 lg:rounded-sm lg:shadow-[0_28px_65px_-20px_rgba(14,42,56,0.28)] ${
                  loupeActive ? "cursor-none touch-none select-none" : ""
                }`}
              >
                <Image
                  src={artwork.image}
                  alt={artwork.title}
                  width={1200}
                  height={1400}
                  priority
                  draggable={false}
                  className="block h-auto max-h-[68vh] w-screen max-w-full object-cover select-none lg:max-h-[76vh] lg:w-auto lg:object-contain"
                />

                {loupeActive && loupeState.visible && loupeState.w > 0 && (
                  <div
                    aria-hidden="true"
                    style={{
                      width: `${LOUPE_SIZE}px`,
                      height: `${LOUPE_SIZE}px`,
                      left: `${loupeState.px - LOUPE_SIZE / 2}px`,
                      top: `${loupeState.py - LOUPE_SIZE / 2}px`,
                    }}
                    className="pointer-events-none absolute overflow-hidden rounded-full border-2 border-gesso/95 bg-gesso shadow-[0_16px_40px_rgba(8,26,36,0.45)] ring-1 ring-atlantic/25"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={artwork.image}
                      alt=""
                      draggable={false}
                      style={{
                        width: `${loupeState.w * ZOOM}px`,
                        height: `${loupeState.h * ZOOM}px`,
                        maxWidth: "none",
                        transform: `translate(${
                          LOUPE_SIZE / 2 - loupeState.px * ZOOM
                        }px, ${LOUPE_SIZE / 2 - loupeState.py * ZOOM}px)`,
                      }}
                      className="pointer-events-none block select-none"
                    />
                    <span className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gesso/80 bg-atlantic/30" />
                  </div>
                )}
              </div>

              {loupeActive && (
                <p className="mt-3 px-4 text-center font-mono text-[11px] text-seagreen">
                  {t.loupeHint}
                </p>
              )}
            </div>
          )}
        </div>

        {/* RIGHT / BOTTOM: CATALOG PLATE, CTA, TEXTURE CROPS & STORY */}
        <div className="flex flex-col justify-between px-5 py-7 sm:px-8 sm:py-10 lg:col-span-5 lg:border-l lg:border-sand/70 lg:px-10 lg:py-14">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-seagreen">
              <Link
                href={`/series/${artwork.series}`}
                className="hover:text-atlantic"
              >
                {artwork.seriesTitle}
              </Link>
              {artwork.catalogCode && (
                <>
                  <span>·</span>
                  <span>{artwork.catalogCode}</span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-serif text-4xl font-normal tracking-tight text-atlantic sm:text-5xl">
              {artwork.title}
            </h1>
            <p className="mt-1.5 text-sm text-atlantic/70">
              {translateMaterials(artwork.materials, lang)}
            </p>

            {/* Spec Table */}
            <dl className="mt-6 space-y-3 border-y border-sand/80 py-4 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-atlantic/65">{t.dimensions}</dt>
                <dd className="font-medium text-atlantic">
                  {translateDimensions(artwork.dimensions, lang)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-atlantic/65">{t.materials}</dt>
                <dd className="text-right text-atlantic/90">
                  {translateMaterials(artwork.materials, lang)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-atlantic/65">{t.availability}</dt>
                <dd className="flex items-center gap-2 font-medium">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      artwork.status === "available"
                        ? "bg-seagreen"
                        : "bg-ochre"
                    }`}
                  />
                  <span>{statusLabel}</span>
                </dd>
              </div>
            </dl>

            {/* Primary Pill CTA */}
            <div className="mt-6">
              <Link
                href={inquireHref}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-atlantic px-6 py-3.5 text-xs uppercase tracking-[0.16em] text-gesso transition-all hover:bg-abyss"
              >
                <span>{t.inquirePiece}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Cropped Impasto Detail Strip + Explore Details Button */}
            <div className="mt-6">
              <div className="grid grid-cols-3 gap-2.5">
                {DETAIL_CROPS.map((crop, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={toggleLoupe}
                    aria-label={crop.labelEs}
                    className="relative aspect-[16/10] overflow-hidden rounded-md border border-sand/80 bg-linen transition-transform hover:scale-[1.02]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={artwork.image}
                      alt=""
                      style={{
                        objectPosition: crop.position,
                        transform: "scale(2.2)",
                      }}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={toggleLoupe}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs tracking-[0.06em] transition-all ${
                    loupeActive && !wallScale
                      ? "border-atlantic bg-atlantic text-gesso"
                      : "border-sand bg-gesso text-atlantic hover:border-seagreen"
                  }`}
                >
                  <span>{loupeActive && !wallScale ? t.loupeOn : t.loupeOff}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoupeActive(false);
                    setWallScale((v) => !v);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs tracking-[0.06em] transition-all ${
                    wallScale
                      ? "border-atlantic bg-atlantic text-gesso"
                      : "border-sand bg-gesso text-atlantic hover:border-seagreen"
                  }`}
                >
                  <span>{wallScale ? t.scaleOn : t.scaleOff}</span>
                </button>
              </div>
            </div>

            {/* The Story */}
            <div className="mt-8 border-t border-sand/70 pt-6">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-seagreen">
                {t.storyTitle}
              </h2>
              <div className="mt-3 space-y-3.5 text-[15px] leading-relaxed text-atlantic/85">
                {artwork.story.length > 0 ? (
                  artwork.story.map((p, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? "font-serif text-lg italic leading-relaxed text-atlantic"
                          : ""
                      }
                    >
                      {p}
                    </p>
                  ))
                ) : (
                  <p className="font-serif text-lg italic text-atlantic/75">
                    {artwork.seriesTitle} — {artwork.title}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Prev / Next Painting Footer */}
          <div className="mt-10 flex items-center justify-between border-t border-sand/70 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-seagreen">
            <Link
              href={`/artwork/${prevWork.id}`}
              className="hover:text-atlantic"
            >
              ← {prevWork.title}
            </Link>
            <Link
              href={`/artwork/${nextWork.id}`}
              className="hover:text-atlantic"
            >
              {nextWork.title} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
