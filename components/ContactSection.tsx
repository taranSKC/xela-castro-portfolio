"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { Artwork, catalog } from "@/lib/catalog";
import { Lang, UI_COPY } from "@/lib/i18n";

interface ContactSectionProps {
  lang: Lang;
  preselectedArtwork: Artwork | null;
}

function formatPreselectedPiece(artwork: Artwork | null): string {
  if (!artwork) return "";
  const code = artwork.catalogCode ? ` (${artwork.catalogCode})` : "";
  return `${artwork.title} — ${artwork.seriesTitle}${code}`;
}

export function ContactSection({
  lang,
  preselectedArtwork,
}: ContactSectionProps) {
  const t = UI_COPY[lang].contact;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<keyof typeof t.interests>("piece");
  const [piece, setPiece] = useState(() =>
    formatPreselectedPiece(preselectedArtwork)
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const summaryText = [
    `${t.nameLabel}: ${name}`,
    `${t.emailLabel}: ${email}`,
    `${t.interestLabel}: ${t.interests[interest]}`,
    piece ? `${t.pieceLabel}: ${piece}` : "",
    `${t.messageLabel}: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:hola@xelacastro.com?subject=${encodeURIComponent(
    piece
      ? `Xela Castro · ${piece}`
      : `Xela Castro · ${t.interests[interest]}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="contacto"
      className="border-t border-sand/70 bg-gesso py-16 text-atlantic sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Context & Atmospheric Photo */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-seagreen">
              {t.kicker}
            </span>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-atlantic/80">
              {t.subtitle}
            </p>

            <div className="mt-8 overflow-hidden rounded-sm border border-sand bg-linen/50 p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={catalog.contact.localImage || "/images/xela-contact.jpg"}
                  alt="Estudio de Xela Castro en Galicia"
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Collector Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-sand bg-linen/40 p-6 sm:p-10">
              {submitted ? (
                <div className="space-y-5">
                  <span className="inline-block rounded-full bg-seagreen/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen">
                    {t.sentTitle}
                  </span>
                  <p className="text-base leading-relaxed text-atlantic/85">
                    {t.sentBody}
                  </p>
                  <pre className="whitespace-pre-wrap rounded-sm border border-sand bg-gesso p-4 font-mono text-xs leading-relaxed text-atlantic/80">
                    {summaryText}
                  </pre>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="rounded-full bg-atlantic px-6 py-3 text-xs uppercase tracking-[0.16em] text-gesso transition-colors hover:bg-abyss"
                    >
                      {t.openMail}
                    </a>
                    <button
                      type="button"
                      onClick={copySummary}
                      className="rounded-full border border-sand bg-gesso px-5 py-3 text-xs uppercase tracking-[0.14em] text-atlantic hover:border-seagreen"
                    >
                      {copied ? t.copied : t.copyText}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-3 py-3 text-xs underline underline-offset-4 text-seagreen"
                    >
                      {t.reset}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen"
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="mt-2 w-full border-b border-sand bg-transparent py-2.5 text-sm text-atlantic placeholder:text-atlantic/40 focus:border-atlantic focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen"
                      >
                        {t.emailLabel}
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="mt-2 w-full border-b border-sand bg-transparent py-2.5 text-sm text-atlantic placeholder:text-atlantic/40 focus:border-atlantic focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-interest"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen"
                      >
                        {t.interestLabel}
                      </label>
                      <select
                        id="inquiry-interest"
                        value={interest}
                        onChange={(e) =>
                          setInterest(e.target.value as keyof typeof t.interests)
                        }
                        className="mt-2 w-full border-b border-sand bg-transparent py-2.5 text-sm text-atlantic focus:border-atlantic focus:outline-none"
                      >
                        {(
                          Object.keys(t.interests) as Array<
                            keyof typeof t.interests
                          >
                        ).map((key) => (
                          <option key={key} value={key}>
                            {t.interests[key]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-piece"
                        className="block font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen"
                      >
                        {t.pieceLabel}
                      </label>
                      <input
                        id="inquiry-piece"
                        type="text"
                        value={piece}
                        onChange={(e) => setPiece(e.target.value)}
                        placeholder={t.piecePlaceholder}
                        className="mt-2 w-full border-b border-sand bg-transparent py-2.5 text-sm text-atlantic placeholder:text-atlantic/40 focus:border-atlantic focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-seagreen"
                    >
                      {t.messageLabel}
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.messagePlaceholder}
                      className="mt-2 w-full resize-none border-b border-sand bg-transparent py-2.5 text-sm text-atlantic placeholder:text-atlantic/40 focus:border-atlantic focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-atlantic px-7 py-3.5 text-xs uppercase tracking-[0.16em] text-gesso transition-all hover:bg-abyss sm:w-auto"
                    >
                      {t.submit}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
