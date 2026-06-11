import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { urlFor } from "@/lib/sanity/image";
import { SERIES_TYPE_LABELS } from "@/constants";
import type { SanitySeries } from "@/types/sanity";
import type { SeriesType } from "@/types/common";

interface SeriesCardProps {
  series: SanitySeries;
  variant?: "default" | "compact";
}

export function SeriesCard({ series, variant = "default" }: SeriesCardProps) {
  return (
    <Link
      href={`/series/${series.slug.current}`}
      className="group block space-y-2"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
        {series.cover && (
          <Image
            src={urlFor(series.cover).width(300).height(400).url()}
            alt={series.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
        <Badge className="absolute left-2 top-2" variant="secondary">
          {SERIES_TYPE_LABELS[series.type as SeriesType] || series.type}
        </Badge>
      </div>
      <div>
        <h3 className="line-clamp-1 text-sm font-medium">{series.title}</h3>
        {variant === "default" && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{series.rating?.toFixed(1)}</span>
            {series.year && <span>{series.year}</span>}
          </div>
        )}
      </div>
    </Link>
  );
}
