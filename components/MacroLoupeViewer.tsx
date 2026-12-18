"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Artwork } from "@/lib/catalog";
import {
  Lang,
  UI_COPY,
  translateDimensions,
  translateMaterials,
} from "@/lib/i18n";

interface MacroLoupeViewerProps {
  artwork: Artwork | null;
  lang: Lang;
  onClose: () => void;
  onSelectNeighbor: (dir: -1 | 1) => void;
  onInquire: (artwork: Artwork) => void;
}

function parseSizeCm(dimensions: string): { w: number; h: number } {
  const match = dimensions.match(/(\d+)\s*[x×]\s*(\d+)/i);
  if (!match) return { w: 40, h: 50 };
  return { w: Number(match[1]), h: Number(match[2]) };
}

export function MacroLoupeViewer({
  artwork,
  lang,
  onClose,
  onSelectNeighbor,
  onInquire,
}: MacroLoupeViewerProps) {
  const [loupeActive, setLoupeActive] = useState(false);
  const [wallScale, setWallScale] = useState(false);
  const [loupeState, setLoupeState] = useState<{
    px: number;
    py: number;
    w: number;
    h: number;
    touchOffset: number;
    visible: boolean;
  }>({ px: 0, py: 0, w: 0, h: 0, touchOffset: 0, visible: false });
  const stageRef = useRef<HTMLDivElement | null>(null);

  const t = UI_COPY[lang].viewer;
  const ZOOM = 2.6;
  const LOUPE_SIZE = 160;

  useEffect(() => {
    if (!artwork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onSelectNeighbor(-1);
      if (e.key === "ArrowRight") onSelectNeighbor(1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [artwork, onClose, onSelectNeighbor]);

  if (!artwork) return null;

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
      touchOffset,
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
          touchOffset: 0,
          visible: true,
        });
      } else {
        setLoupeState((s) => ({ ...s, visible: false }));
      }
      return next;
    });
  };

  const sizeCm = parseSizeCm(artwork.dimensions);
  // Scale relative to a 200cm tall wall viewport
  const maxDim = Math.max(sizeCm.w, sizeCm.h);
  const scaleFactor = Math.min(1, Math.max(0.22, maxDim / 110));

  const statusLabel =
    artwork.status === "available"
      ? t.available
      : artwork.status === "private_collection"
      ? t.privateCollection
      : t.unavailable;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
      className="fixed inset-0 z-50 flex flex-col bg-gesso text-atlantic"
    >
      {/* Top Viewing Room Bar */}
      <div className="flex items-center justify-between border-b border-sand bg-gesso/95 px-4 py-3 backdrop-blur-sm sm:px-8">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-atlantic/80 transition-colors hover:text-atlantic"
        >
          <span aria-hidden="true">←</span>
          <span>{t.close}</span>
        </button>

        <div className="hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-seagreen sm:flex">
          <span>{artwork.seriesTitle}</span>
          {artwork.catalogCode && (
            <>
              <span>·</span>
              <span>{artwork.catalogCode}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectNeighbor(-1)}
            aria-label={t.prevWork}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-sand text-sm text-atlantic/80 transition-colors hover:border-atlantic hover:text-atlantic"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => onSelectNeighbor(1)}
            aria-label={t.nextWork}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-sand text-sm text-atlantic/80 transition-colors hover:border-atlantic hover:text-atlantic"
          >
            ›
          </button>
        </div>
      </div>

      {/* Main Viewing Room Body */}
      <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
        {/* Left: Artwork Stage */}
        <div className="relative flex flex-col items-center justify-center bg-linen/55 px-4 py-6 sm:px-10 sm:py-10 lg:col-span-7">
          {wallScale ? (
            /* Wall Scale View */
            <div className="flex w-full max-w-xl flex-col items-center">
              <div className="relative flex h-[340px] w-full flex-col items-center justify-center rounded-sm border border-sand/70 bg-gradient-to-b from-gesso to-linen/80 p-6 sm:h-[440px]">
                {/* Subtle gallery wall baseboard & 170cm reference */}
                <div className="absolute right-4 bottom-8 flex items-center gap-1.5 font-mono text-[10px] text-seagreen/80">
                  <span className="h-[1px] w-4 bg-seagreen/50" />
                  <span>170 cm</span>
                </div>
                <div
                  style={{
                    width: `${Math.round(scaleFactor * 220)}px`,
                  }}
                  className="relative shadow-[0_24px_50px_-14px_rgba(14,42,56,0.28)] transition-all duration-500"
                >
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
            /* Intimate Artwork & Macro Loupe Stage */
            <div className="flex w-full max-w-xl flex-col items-center">
              <div className="flex w-full items-center justify-center rounded-sm bg-gesso p-2 shadow-[0_26px_60px_-18px_rgba(14,42,56,0.24)] sm:p-3">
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
                  className={`relative inline-block overflow-hidden bg-linen/40 ${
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
                    className="block h-auto max-h-[56vh] w-auto max-w-full object-contain select-none sm:max-h-[64vh]"
                  />

                  {/* Macro Magnifier Loupe */}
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
              </div>

              {loupeActive && (
                <p className="mt-3 text-center font-mono text-[11px] text-seagreen">
                  {t.loupeHint}
                </p>
              )}
            </div>
          )}

          {/* Stage Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={toggleLoupe}
              className={`rounded-full border px-4 py-2 text-xs tracking-[0.06em] transition-all ${
                loupeActive && !wallScale
                  ? "border-atlantic bg-atlantic text-gesso"
                  : "border-sand bg-gesso text-atlantic hover:border-seagreen"
              }`}
            >
              {loupeActive && !wallScale ? t.loupeOn : t.loupeOff}
            </button>
            <button
              type="button"
              onClick={() => {
                setLoupeActive(false);
                setWallScale((v) => !v);
              }}
              className={`rounded-full border px-4 py-2 text-xs tracking-[0.06em] transition-all ${
                wallScale
                  ? "border-atlantic bg-atlantic text-gesso"
                  : "border-sand bg-gesso text-atlantic hover:border-seagreen"
              }`}
            >
              {wallScale ? t.scaleOn : t.scaleOff}
            </button>
          </div>
        </div>

        {/* Right: Story & Museum Catalog Plate */}
        <div className="flex flex-col justify-between border-t border-sand/70 bg-gesso px-5 py-7 sm:px-10 sm:py-10 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div>
            {/* Availability + Series */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-seagreen">
                {artwork.seriesTitle}
                {artwork.group ? ` · ${artwork.group}` : ""}
              </span>
              <span
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                  artwork.status === "available"
                    ? "bg-seagreen/15 text-seagreen"
                    : "bg-linen text-atlantic/65"
                }`}
              >
                {statusLabel}
              </span>
            </div>

            {/* Title */}
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-atlantic sm:text-4xl">
              {artwork.title}
            </h2>

            {/* Catalog Plate */}
            <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-sand/80 py-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen">
                  {t.dimensions}
                </dt>
                <dd className="mt-0.5 text-atlantic">
                  {translateDimensions(artwork.dimensions, lang)}
                </dd>
              </div>
              {artwork.catalogCode && (
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen">
                    {t.catalog}
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs text-atlantic/85">
                    {artwork.catalogCode}
                  </dd>
                </div>
              )}
              <div className="sm:col-span-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen">
                  {t.materials}
                </dt>
                <dd className="mt-0.5 text-atlantic/90">
                  {translateMaterials(artwork.materials, lang)}
                </dd>
              </div>
            </dl>

            {/* The Story */}
            <div className="mt-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-seagreen">
                {t.storyTitle}
              </h3>
              <div className="mt-3 space-y-3.5 text-[15px] leading-relaxed text-atlantic/85">
                {artwork.story.length > 0 ? (
                  artwork.story.map((para, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "font-serif text-lg italic leading-relaxed text-atlantic"
                          : ""
                      }
                    >
                      {para}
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

          {/* Collector Inquiry CTA */}
          <div className="mt-8 border-t border-sand/70 pt-6">
            <button
              type="button"
              onClick={() => onInquire(artwork)}
              className="w-full rounded-full bg-atlantic px-6 py-3.5 text-xs uppercase tracking-[0.16em] text-gesso transition-all hover:bg-abyss active:scale-[0.99]"
            >
              {t.inquirePiece}
            </button>
            <p className="mt-2.5 text-center font-mono text-[10px] tracking-[0.08em] text-seagreen">
              {t.inquireNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
