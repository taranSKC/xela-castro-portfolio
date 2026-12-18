import { notFound } from "next/navigation";
import { catalog, getSeriesById } from "@/lib/catalog";
import { SeriesPageView } from "@/components/SeriesPageView";

export function generateStaticParams() {
  return [...catalog.series, catalog.archivo].map((s) => ({
    id: s.id,
  }));
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const series = getSeriesById(id);
  if (!series) notFound();

  return <SeriesPageView series={series} />;
}
