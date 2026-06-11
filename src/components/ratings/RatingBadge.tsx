import { cn } from "@/lib/utils/cn";

interface RatingBadgeProps {
  rating: number;
  className?: string;
}

export function RatingBadge({ rating, className }: RatingBadgeProps) {
  const getColorClass = (r: number) => {
    if (r >= 4) return "bg-green-500/10 text-green-500";
    if (r >= 3) return "bg-yellow-500/10 text-yellow-500";
    if (r >= 2) return "bg-orange-500/10 text-orange-500";
    return "bg-red-500/10 text-red-500";
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        getColorClass(rating),
        className,
      )}
    >
      {rating.toFixed(1)}
    </span>
  );
}
