import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { urlFor } from "@/lib/sanity/image";
import type { SanitySeries } from "@/types/sanity";

interface RecommendationCardProps {
  series: SanitySeries;
  score?: number;
}

export function RecommendationCard({ series, score }: RecommendationCardProps) {
  return (
    <Link
      href={`/series/${series.slug?.current || String(series.slug)}`}
      className="group flex items-center gap-4 rounded-lg border p-3 transition-colors hover:bg-muted/50"
    >
      <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-md">
        {series.cover && (
          <Image
            src={urlFor(series.cover).width(112).height(160).url()}
            alt={series.title}
            fill
            className="object-cover"
          />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-medium group-hover:text-primary">{series.title}</h3>
        <div className="mt-1 flex flex-wrap gap-1">
          {series.genres?.slice(0, 3).map((genre: Record<string, unknown>) => {
            const key = (genre._id as string) || JSON.stringify(genre);
            const name = (genre.name as string) || String(genre);
            return (
              <Badge key={key} variant="outline" className="text-xs">
                {name}
              </Badge>
            );
          })}
        </div>
        {score && (
          <p className="mt-1 text-xs text-muted-foreground">
            Match: {Math.round(score * 100)}%
          </p>
        )}
      </div>
    </Link>
  );
}
