import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { urlFor } from "@/lib/sanity/image";
import { SERIES_TYPE_LABELS, SERIES_STATUS_LABELS } from "@/constants";
import { ReadingStatus } from "@/features/tracker/ReadingStatus";
import { FavoriteButton } from "@/features/favorites/FavoriteButton";
import type { SanitySeries } from "@/types/sanity";
import type { SeriesType, SeriesStatus } from "@/types/common";

interface SeriesInfoProps {
  series: SanitySeries;
}

export function SeriesInfo({ series }: SeriesInfoProps) {
  return (
    <div className="flex flex-col gap-8 md:flex-row">
      <div className="relative aspect-[3/4] w-full max-w-xs shrink-0 overflow-hidden rounded-xl">
        {series.cover && (
          <Image
            src={urlFor(series.cover).width(400).height(550).url()}
            alt={series.title}
            fill
            className="object-cover"
            priority
          />
        )}
      </div>
      <div className="flex-1 space-y-6">
        <div>
          <h1 className="text-4xl font-bold">{series.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge>{SERIES_TYPE_LABELS[series.type as SeriesType]}</Badge>
            <Badge variant="secondary">
              {SERIES_STATUS_LABELS[series.status as SeriesStatus]}
            </Badge>
            {series.genres?.map((genre: Record<string, unknown>) => (
              <Badge key={genre._id as string} variant="outline">
                {genre.name as string}
              </Badge>
            ))}
          </div>
        </div>
        <p className="text-lg text-muted-foreground">{series.description?.[0]?.children?.[0]?.text}</p>
        <div className="flex items-center gap-4">
          <ReadingStatus seriesId={series._id} />
          <FavoriteButton seriesId={series._id} />
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {series.authors?.length > 0 && (
            <div>
              <span className="text-muted-foreground">Author{series.authors.length > 1 ? "s" : ""}: </span>
              {(series.authors as Record<string, unknown>[]).map((a) => a.name as string).join(", ")}
            </div>
          )}
          {series.publisher && (
            <div>
              <span className="text-muted-foreground">Publisher: </span>
              {(series.publisher as Record<string, unknown>).name as string}
            </div>
          )}
          {series.year && (
            <div>
              <span className="text-muted-foreground">Year: </span>
              {series.year}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
