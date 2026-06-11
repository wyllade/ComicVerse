import { notFound } from "next/navigation";
import { getSeries } from "@/lib/sanity";
import { SeriesInfo } from "@/features/series/SeriesInfo";
import { SeriesStats } from "@/features/series/SeriesStats";
import { ReviewList } from "@/features/reviews/ReviewList";
import { ExplorerSection } from "./explorer-section";

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const series = await getSeries(slug);

  if (!series) notFound();

  return (
    <div className="container mx-auto px-4 py-8">
      <SeriesInfo series={series} />
      <SeriesStats series={series} />
      <div className="mt-16">
        <ExplorerSection seriesId={series._id} seriesTitle={series.title} />
      </div>
      <div className="mt-16">
        <ReviewList seriesId={series._id} />
      </div>
    </div>
  );
}
