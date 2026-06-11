"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StarRating } from "@/components/ratings/StarRating";
import { formatDate } from "@/lib/utils";

interface ReviewCardProps {
  review: Record<string, unknown>;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const user = review.user as Record<string, unknown> | null;

  return (
    <div className="rounded-lg border p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user?.avatar_url as string} />
            <AvatarFallback>
              {((user?.username as string)?.[0])?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{user?.username as string}</p>
            <div className="flex items-center gap-2">
              <StarRating rating={review.rating as number} size="sm" />
              <span className="text-xs text-muted-foreground">
                {formatDate(review.created_at as string)}
              </span>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm">{review.content as string}</p>
      <div className="mt-3 flex items-center gap-2">
        <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
          <Heart className="h-4 w-4" />
          {(review.likes_count as number) || 0}
        </Button>
      </div>
    </div>
  );
}
