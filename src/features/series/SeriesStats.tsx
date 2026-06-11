import { formatNumber } from "@/lib/utils";
import { StarRating } from "@/components/ratings/StarRating";
import type { SanitySeries } from "@/types/sanity";

interface SeriesStatsProps {
  series: SanitySeries;
}

export function SeriesStats({ series }: SeriesStatsProps) {
  return (
    <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
      <div className="rounded-lg border p-4 text-center">
        <p className="text-2xl font-bold">{series.rating?.toFixed(1) || "N/A"}</p>
        <StarRating rating={Math.round(series.rating || 0)} />
        <p className="mt-1 text-xs text-muted-foreground">Rating</p>
      </div>
      <div className="rounded-lg border p-4 text-center">
        <p className="text-2xl font-bold">{formatNumber(series.views || 0)}</p>
        <p className="mt-1 text-xs text-muted-foreground">Views</p>
      </div>
      <div className="rounded-lg border p-4 text-center">
        <p className="text-2xl font-bold">{formatNumber(series.popularity || 0)}</p>
        <p className="mt-1 text-xs text-muted-foreground">Popularity</p>
      </div>
      <div className="rounded-lg border p-4 text-center">
        <p className="text-2xl font-bold">{series.characters?.length || 0}</p>
        <p className="mt-1 text-xs text-muted-foreground">Characters</p>
      </div>
    </div>
  );
}
