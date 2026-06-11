"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

interface FavoriteButtonProps {
  seriesId: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function FavoriteButton({ seriesId }: FavoriteButtonProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setIsFavorited(!isFavorited)}
      aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart
        className={cn(
          "h-5 w-5 transition-colors",
          isFavorited && "fill-red-500 text-red-500",
        )}
      />
    </Button>
  );
}
