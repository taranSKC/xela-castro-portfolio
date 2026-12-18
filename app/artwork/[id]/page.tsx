import { notFound } from "next/navigation";
import { getAllWorks, getArtworkById } from "@/lib/catalog";
import { ArtworkDetailView } from "@/components/ArtworkDetailView";

export function generateStaticParams() {
  return getAllWorks().map((w) => ({
    id: w.id,
  }));
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const artwork = getArtworkById(id);
  if (!artwork) notFound();

  return <ArtworkDetailView artwork={artwork} />;
}
