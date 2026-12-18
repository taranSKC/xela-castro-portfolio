import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Xela Castro · Pintura Contemporánea | Energía hecha materia",
  description:
    "Exposición viva y archivo de obra de Xela Castro (Vigo / Ourense, Galicia). Pintura contemporánea entre el Atlántico, la materia mineral y la escucha clínica.",
  openGraph: {
    title: "Xela Castro · Pintura Contemporánea",
    description:
      "El mar no como paisaje, sino como sistema de fuerzas. Descubre las series Sons do Mar, Mar Interior, Bosones, Galiza y Pequerrechos.",
    type: "website",
    locale: "es_ES",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F6F3EC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${jakarta.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen bg-gesso text-atlantic antialiased selection:bg-seagreen/20">
        {children}
      </body>
    </html>
  );
}
