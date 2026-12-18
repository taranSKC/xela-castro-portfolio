import rawCatalog from "@/src/data/catalog.json";

export interface Artwork {
  id: string;
  series: string;
  seriesTitle: string;
  group: string | null;
  title: string;
  dimensions: string;
  catalogCode: string;
  materials: string;
  available: boolean;
  status: "available" | "private_collection" | "unavailable";
  story: string[];
  image: string;
}

export interface Series {
  id: string;
  title: string;
  subtitle: string;
  intro: string[];
  works: Artwork[];
}

export interface CatalogData {
  about: {
    paragraphs: string[];
    image: string;
    localImage?: string;
  };
  statement: {
    paragraphs: string[];
  };
  contact: {
    paragraphs: string[];
    image: string;
    localImage?: string;
  };
  heroImage: string;
  heroLocalImage?: string;
  series: Series[];
  archivo: Series;
}

export const catalog = rawCatalog as CatalogData;

export function getAllWorks(): Artwork[] {
  return [
    ...catalog.series.flatMap((s) => s.works),
    ...catalog.archivo.works,
  ];
}

export function getSeriesById(id: string): Series | undefined {
  if (id === "archivo") return catalog.archivo;
  return catalog.series.find((s) => s.id === id);
}

export function getArtworkById(id: string): Artwork | undefined {
  return getAllWorks().find((w) => w.id === id);
}

export function searchArtworks(query: string): Artwork[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getAllWorks().filter(
    (w) =>
      w.title.toLowerCase().includes(q) ||
      w.seriesTitle.toLowerCase().includes(q) ||
      w.materials.toLowerCase().includes(q) ||
      w.catalogCode.toLowerCase().includes(q) ||
      w.story.some((p) => p.toLowerCase().includes(q))
  );
}
